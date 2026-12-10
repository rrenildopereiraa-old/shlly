# Installation

Install shlly and make your first images.

shlly turns code into an image from the terminal. No browser, no editor: give it a file, get a PNG.

```bash
npx shlly app.ts
```

That writes `app.ts.png` where you ran it: your code, highlighted, in a window, on a background.

## Install

Run it once with `npx`, or install it to type `shlly` anywhere:

```bash
npm install --global shlly
```

shlly needs Node.js 22 or later.

## Your first images

Pick a theme, some room around the window, and a shape for where you'll post it:

```bash
shlly app.ts -t nord -p 96 -r x-post -o shot.png
```

Only part of a file, in light mode:

```bash
shlly server.go -L 20-48 -m light
```

From another command, as an SVG:

```bash
cat query.sql | shlly - -l sql -o query.svg
```

## What's next

- [Render](./render.md): every flag.
- [Themes](./themes.md): the themes, and how light and dark mode work.
- [Ratios](./ratios.md): shapes and fixed sizes for social posts.
- [For AI agents](./agents.md): let Claude or another agent make images for you.

In a terminal, `shlly docs` lists these pages and `shlly docs <page>` prints one.
