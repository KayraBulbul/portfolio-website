import { useEffect, useRef, useState } from "react";
import { getMelbourneWeather } from "../lib/weather";
import { colors, createScene, paint, weathers, type Weather } from "../scene/melbourne";

const FRAME_MS = 100;

const conditions: Record<Weather, string> = {
  sun: "clear",
  cloud: "cloudy",
  rain: "raining",
  storm: "stormy",
};

export default function Scene() {
  const box = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState<Awaited<ReturnType<typeof getMelbourneWeather>>>();
  const [picked, setPicked] = useState<Weather>();
  const weather = picked ?? live?.weather ?? "sun";
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const clock = useRef(12);

  useEffect(() => {
    // Without a forecast the scene stays sunny and the caption leaves the weather out.
    getMelbourneWeather().then(setLive, () => {});
  }, []);

  useEffect(() => {
    const element = box.current!;
    const layers = Array.from(element.querySelectorAll("pre"));
    let scene = createScene(0, 0);
    let last = 0;
    let frame = 0;

    function show() {
      const night = document.documentElement.classList.contains("dark");
      paint(scene, clock.current, weather, night).forEach((text, i) => {
        if (layers[i].textContent !== text) layers[i].textContent = text;
      });
    }

    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      if (now - last < FRAME_MS) return;
      clock.current += Math.min(now - last, 2 * FRAME_MS) / 1000;
      last = now;
      if (element.getBoundingClientRect().bottom > 0) show();
    }

    // Iosevka characters are exactly half as wide as the font size.
    const resize = new ResizeObserver(() => {
      const { fontSize, lineHeight } = getComputedStyle(element);
      const cols = Math.ceil(element.clientWidth / (parseFloat(fontSize) / 2));
      scene = createScene(cols, Math.round(element.clientHeight / parseFloat(lineHeight)));
      show();
    });
    resize.observe(element);

    const theme = new MutationObserver(show);
    theme.observe(document.documentElement, { attributeFilter: ["class"] });
    if (!paused) frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      theme.disconnect();
    };
  }, [weather, paused]);

  return (
    <div className="scene">
      <div
        ref={box}
        className="scene__art"
        role="img"
        aria-label="The name Kayra Bulbul above the Melbourne skyline, drawn in text characters. A tram crosses Princes Bridge over the Yarra."
      >
        {colors.map((color) => (
          <pre key={color} className={`ascii scene__${color}`} />
        ))}
      </div>
      <p className="page scene__caption">
        {live && (
          <span>
            It&apos;s {live.celsius}°C and {conditions[live.weather]} in Melbourne.
          </span>
        )}
        <button
          type="button"
          className="link"
          onClick={() => setPicked(weathers[(weathers.indexOf(weather) + 1) % weathers.length])}
        >
          Change the weather
        </button>
        <button type="button" className="link" onClick={() => setPaused(!paused)}>
          {paused ? "Play" : "Pause"}
        </button>
      </p>
    </div>
  );
}
