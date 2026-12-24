# Design: Kayra Bulbul portfolio

A portfolio that looks and works like a terminal program, for a backend and
infrastructure engineer whose main project is a terminal app. The audience is
recruiters and other developers. The site's job is to show real work quickly,
surface recent writing, and make contact easy.

## Principles

- **One font size.** A terminal has one size of text, so this site does too.
  Weight, colour, and position show hierarchy. Anything bigger has to be drawn
  with characters, which is how the homepage name and the archive titles are made.
- **The scene is the one loud thing.** The homepage opens on Melbourne drawn in
  text, with Kayra's name in the sky. Everything below it stays plain.
- **Drawings explain.** Each project's drawing shows what the project does: the
  chat app's is its real architecture, and the maze is a solved depth-first maze.
- **Reverse video means "you are here".** The current page, the selected row, and
  keyboard focus swap ink and paper.
- **It works from the keyboard.** The bar at the bottom lists the keys and can turn
  them off. It hides on touch screens and narrow windows.

## Tokens

Canonical values live in `tokens.css`. The colours come from Melbourne's older
W-class trams: bottle green, cream, and ochre.

| Role                         | Light     | Dark      |
| ---------------------------- | --------- | --------- |
| Paper                        | `#e4ebdf` | `#0f211b` |
| Surface                      | `#d5dfd0` | `#1a332b` |
| Ink                          | `#12291f` | `#f1e8cf` |
| Muted                        | `#4a6054` | `#9db3a4` |
| Rule                         | `#9db09f` | `#3d5c51` |
| Accent, for text             | `#7f4a00` | `#f0b63c` |
| Glow, for the scene only     | `#b87400` | `#f0b63c` |
| Water, also code strings     | `#2a6573` | `#79b0bb` |

Ink, muted, accent, and water all meet 4.5:1 contrast on paper and surface.

`npm run dev` adds a colour switcher in the bottom right corner, and `p` steps
through the sets. They live in `src/dev/palettes.css` and are left out of builds.
To adopt one, copy its values into `tokens.css`.

## Type

**Iosevka**, the font Kayra's own terminal uses. It is served from
`public/fonts` as regular and bold, cut down to Latin, box-drawing, block, and
arrow characters (22 KB each). Any other character falls back to a system font
and will not line up in a drawing.

Text is 16px on phones and 18px from 60rem. Spacing is counted in `ch` and
`--line`, so everything sits on a character grid.

## The scene

- `src/scene/art.txt` holds the landmarks as named sprites.
- `src/scene/letters.txt` is the alphabet for big titles. It only has the letters
  in use. Add a column to use a new one.
- `src/scene/melbourne.ts` places the sprites and paints a frame. A frame depends
  only on the time, weather, and theme, so there is no state to keep.
- `src/components/Scene.tsx` runs it at 10 frames a second. Each colour is one
  `<pre>` stacked on the others.

The weather is Melbourne's current weather from Open-Meteo, which is free for
non-commercial use and needs no key. If the request fails, the scene is sunny and
the caption leaves out the weather. Light mode is day and dark mode is night.

The scene starts paused for people who prefer reduced motion, everyone gets a
pause button, and it stops drawing when scrolled out of view.

## Layout

- A 112-character page. Prose is capped at 76 characters.
- Header: the path to the current page, which is also the breadcrumb, then
  Projects, Devlog, Resume, and Theme.
- Home: scene, intro, then projects and recent posts sharing one preview pane,
  the layout Trail uses. Below 60rem the preview goes away and each project shows
  its description in the list.
- From 60rem the intro and contact sections split into two columns at the same
  point as the lists and the preview, so the page keeps one vertical line.
- About lists the skills in four columns with a rule beside each, or two on phones.
- Panes are boxes with their title set into the top border.
- The footer is the contact section on every page.
- Archives (`/projects`, `/devlog`): title search plus a checklist of
  technologies or tags. Matching is "any selected tag".
- Article headings keep their Markdown `##` marks, which show the level without a
  size change.

## Theme

With no stored preference, the site follows `prefers-color-scheme`. The toggle
stores an explicit choice in `localStorage.theme`, and a script in `index.html`
applies the `.dark` class before first paint.
