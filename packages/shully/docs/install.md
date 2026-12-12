# Installation

Install shully and make your first images.

shully turns code into an image from the terminal. No browser, no editor: give it a file, get a PNG.

```bash
npx shully app.ts
```

That writes `app.ts.png` where you ran it: your code, highlighted, in a window, on a background.

## Install

Run it once with `npx`, or install it to type `shully` anywhere:

```bash
npm install --global shully
```

shully needs Node.js 22 or later.

## Your first images

Pick a theme, some room around the window, and a shape for where you'll post it:

```bash
shully app.ts -t nord -p 96 -r x-post -o shot.png
```

Only part of a file, in light mode:

```bash
shully server.go -L 20-48 -m light
```

From another command, as an SVG:

```bash
cat query.sql | shully - -l sql -o query.svg
```

## What's next

- [Render](./render.md): every flag.
- [Themes](./themes.md): the themes, and how light and dark mode work.
- [Ratios](./ratios.md): shapes and fixed sizes for social posts.
- [For AI agents](./agents.md): let Claude or another agent make images for you.

In a terminal, `shully docs` lists these pages and `shully docs <page>` prints one.
