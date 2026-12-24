import raw from "./letters.txt?raw";

const [header, ...glyphRows] = raw.split("\n");

// Draws text in big letters. Each pixel is two characters wide and one line tall.
export function bigText(text: string): string[] {
  return glyphRows.slice(0, 7).map((row) =>
    [...text.toUpperCase()]
      .map((letter) => {
        if (letter === " ") return "    ";
        const start = header.indexOf(letter);
        const pixels = row.slice(start, start + 5).padEnd(5);
        return [...pixels].map((pixel) => (pixel === "#" ? "██" : "  ")).join("");
      })
      .join("  "),
  );
}
