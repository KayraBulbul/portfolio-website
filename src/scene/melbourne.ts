import raw from "./art.txt?raw";
import { bigText } from "./letters";

export const weathers = ["sun", "cloud", "rain", "storm"] as const;
export type Weather = (typeof weathers)[number];

// Each colour is its own layer of text. The names match the .scene CSS classes.
export const colors = ["far", "near", "ink", "accent", "water"] as const;
type Color = (typeof colors)[number];

type Cell = { char: string; color: Color } | undefined;

const WATER_ROWS = 6;
const NAME_TOP = 6;

const sprites: Record<string, string[]> = Object.fromEntries(
  raw
    .split(/^@/m)
    .slice(1)
    .map((block) => {
      const [name, ...lines] = block.trimEnd().split("\n");
      return [name, lines];
    }),
);

// A repeatable random number from 0 to 1, so the city looks the same on every visit.
function noise(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

export function createScene(cols: number, rows: number) {
  const middle = Math.floor(cols / 2);
  const bank = rows - WATER_ROWS;
  const city: Cell[][] = Array.from({ length: rows }, () => Array(cols).fill(undefined));

  function put(grid: Cell[][], x: number, y: number, char: string, color: Color) {
    if (x >= 0 && x < cols && y >= 0 && y < rows) grid[y][x] = { char, color };
  }

  // Sprites are solid between their first and last character in each row.
  // A "$" marks gold cladding.
  function draw(grid: Cell[][], lines: string[], left: number, top: number, color: Color) {
    lines.forEach((line, row) => {
      for (let i = line.search(/\S/); i >= 0 && i < line.trimEnd().length; i++) {
        if (line[i] === "$") put(grid, left + i, top + row, "#", "accent");
        else put(grid, left + i, top + row, line[i], color);
      }
    });
  }

  const stand = (name: string, left: number, color: Color = "near") =>
    draw(city, sprites[name], middle + left, bank - sprites[name].length, color);

  // Generic towers behind the landmarks, spreading out to any width.
  for (let i = -Math.ceil(middle / 8); i * 8 < middle; i++) {
    const width = 7 + Math.floor(noise(i) * 6);
    const height = 4 + Math.floor(noise(i + 50) * 8);
    const wall = noise(i + 90) > 0.5 ? ":" : ".";
    const tower = [
      ` ${"_".repeat(width)} `,
      ...Array<string>(height).fill(`|${wall.repeat(width)}|`),
    ];
    draw(city, tower, middle + i * 8, bank - tower.length, "far");
  }

  stand("eureka", -88);
  stand("spire", -66);
  stand("rialto", -26);
  stand("collins", 72);
  stand("cathedral", 88);
  stand("station", 26);
  stand("bridge", -42);

  const oneLine = cols >= 142;
  const name = oneLine ? bigText("Kayra Bulbul") : [...bigText("Kayra"), "", ...bigText("Bulbul")];
  const nameLeft = middle - Math.floor(name[name.length - 1].length / 2);
  name.forEach((line, row) =>
    [...line].forEach((char, i) => char !== " " && put(city, nameLeft + i, NAME_TOP + row, char, "ink")),
  );

  const nameBottom = NAME_TOP + name.length;

  // Rain stops at the first solid thing below it in each column.
  const ground = Array.from({ length: cols }, (_, x) => {
    const top = city.findIndex((row) => row[x]);
    return top === -1 ? bank : top;
  });

  return { cols, rows, middle, bank, city, ground, nameLeft, nameBottom, put, draw };
}

export type Scene = ReturnType<typeof createScene>;

// Paints one moment of the scene and returns one block of text per colour.
export function paint(scene: Scene, seconds: number, weather: Weather, night: boolean) {
  const { cols, rows, middle, bank, city, ground, nameLeft, nameBottom, put, draw } = scene;
  const grid: Cell[][] = Array.from({ length: rows }, () => Array(cols).fill(undefined));
  const wet = weather === "rain" || weather === "storm";

  if (night && !wet) {
    for (let i = 0; i < cols / 2; i++) {
      const x = Math.floor(noise(i + 0.7) * cols);
      const y = Math.floor(noise(i + 0.3) * bank * 0.7);
      const lit = noise(i + Math.floor(seconds / 3 + noise(i) * 9)) > 0.15;
      if (lit) put(grid, x, y, i % 6 ? "." : "+", "near");
    }
  }

  // The sun sits beside the name, or above it and smaller when there is no room.
  const beside = nameLeft > 20;

  if (!wet) {
    // The sun is a full disc. The moon is the same disc with a bite out of it.
    const radius = beside ? 4 : 3;
    const sunX = Math.min(cols - 12, middle + 80);
    const sunY = beside ? 6 : 3;
    for (let y = -4; y <= 4; y++) {
      for (let x = -10; x <= 10; x++) {
        const distance = Math.hypot(x / 2.4, y);
        const bite = night && Math.hypot((x + 5) / 2.4, y) < radius * 0.9;
        const char = "@%#*"[Math.floor(distance) + 4 - radius];
        if (distance < radius && !bite) put(grid, sunX + x, sunY + y, char, "accent");
      }
    }
  }

  const cloudCount = { sun: 2, cloud: 7, rain: 8, storm: 10 }[weather];
  for (let i = 0; i < cloudCount; i++) {
    const lines = sprites[i % 2 ? "cloud" : "cloud2"];
    const lap = cols + 24;
    const x = (noise(i + 20) * lap + seconds * (1 + noise(i))) % lap;
    draw(grid, lines, Math.floor(x) - 22, Math.floor(noise(i + 40) * 4), "near");
  }

  // Keep the sky behind the name empty so the letters stay readable. When the
  // name nearly fills the width, clear the whole row so no slivers are left over.
  const clearFrom = beside ? nameLeft : 0;
  for (let y = NAME_TOP; y < nameBottom; y++) grid[y]?.fill(undefined, clearFrom, cols - clearFrom);

  city.forEach((row, y) =>
    row.forEach((cell, x) => {
      if (!cell) return;
      const lit = night && cell.char === ":" && noise(x * 3.7 + y * 91.3) > 0.62;
      grid[y][x] = lit ? { char: ":", color: "accent" } : cell;
    }),
  );

  draw(grid, sprites.bird, nameLeft + 1, NAME_TOP - sprites.bird.length, "accent");

  const lap = 96;
  const tramX = middle - 60 + Math.floor((seconds * 6) % lap);
  sprites.tram.forEach((line, row) =>
    [...line].forEach((char, i) => {
      const x = tramX + i;
      const onBridge = x > middle - 42 && x < middle + 22;
      if (onBridge && i >= line.search(/\S/)) put(grid, x, bank - 7 + row, char, "ink");
    }),
  );

  if (wet) {
    const speed = weather === "storm" ? 34 : 22;
    for (let i = 0; i < cols * (weather === "storm" ? 1.6 : 0.8); i++) {
      const x = Math.floor(noise(i + 0.1) * cols);
      const y = Math.floor((noise(i + 0.6) * bank + seconds * speed * (0.8 + noise(i) * 0.4)) % bank);
      if (y === ground[x] - 1) put(grid, x, y, "'", "water");
      else if (y < ground[x]) put(grid, x, y, weather === "storm" ? "/" : "|", "water");
    }
  }

  if (weather === "storm" && seconds % 5 < 0.5) {
    const strike = Math.floor(seconds / 5);
    let x = Math.floor(noise(strike) * cols);
    for (let y = 2; y < ground[x]; y++) {
      const step = noise(strike * 31 + y) > 0.5 ? 1 : -1;
      put(grid, x, y, step > 0 ? "\\" : "/", "accent");
      x += step;
    }
  }

  // The river mirrors the city, squashed and shaken sideways by the ripples.
  for (let y = 0; y < WATER_ROWS; y++) {
    const source = city[bank - 1 - Math.floor(y * 2.2)];
    const shake = Math.round(Math.sin(y * 1.9 + seconds * 1.4) * (1 + y / 2));
    for (let x = 0; x < cols; x++) {
      const above = source[x + shake];
      const ripple = noise(x * 1.3 + y * 57 + Math.floor(seconds * 1.5 + noise(x)));
      const glint = night && above?.char === ":" && ripple > 0.6;
      if (glint) put(grid, x, bank + y, "~", "accent");
      else if (above && ripple > 0.25) put(grid, x, bank + y, ripple > 0.6 ? "~" : "-", "water");
      else if (ripple > 0.8) put(grid, x, bank + y, "~", "far");
    }
  }

  return colors.map((color) =>
    grid
      .map((row) => row.map((cell) => (cell?.color === color ? cell.char : " ")).join(""))
      .join("\n"),
  );
}
