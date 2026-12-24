import { useEffect, useState } from "react";
import "./palettes.css";

const palettes = [
  "newsprint",
  "tram",
  "harbour",
  "brick",
  "jacaranda",
  "amber",
  "catppuccin",
];
const wide = window.innerWidth >= 1600;

// Tries out the colour sets in palettes.css. App only loads it in dev.
export default function Palettes() {
  const [current, setCurrent] = useState(() => localStorage.getItem("palette") ?? "newsprint");

  useEffect(() => {
    document.documentElement.dataset.palette = current;
    localStorage.setItem("palette", current);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "p" || event.ctrlKey || event.metaKey || event.altKey) return;
      if ((event.target as HTMLElement).tagName === "INPUT") return;
      setCurrent(palettes[(palettes.indexOf(current) + 1) % palettes.length]);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [current]);

  return (
    <details className="palettes" open={wide}>
      <summary>Colours (p for next)</summary>
      {palettes.map((name) => (
        <button
          key={name}
          type="button"
          data-palette={name}
          aria-pressed={name === current}
          onClick={() => setCurrent(name)}
        >
          <span>{name}</span>
          <span aria-hidden="true">
            {["surface", "muted", "accent", "water"].map((token) => (
              <span key={token} style={{ color: `var(--${token})` }}>██</span>
            ))}
          </span>
        </button>
      ))}
    </details>
  );
}
