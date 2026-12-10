# shlly

Generate awesome code images from the terminal.

```bash
npx shlly app.ts
```

## Docs

- [Installation](packages/shlly/docs/install.md): install shlly and make your first images.
- [For AI agents](packages/shlly/docs/agents.md): let Claude or another agent make code images for you.
- [Render](packages/shlly/docs/render.md): every flag, output format and exit code.
- [Themes](packages/shlly/docs/themes.md): the themes, and light and dark mode.
- [Ratios](packages/shlly/docs/ratios.md): shapes, and fixed sizes for social posts.

Agents: read [`packages/shlly/docs/agents.md`](packages/shlly/docs/agents.md), or run `npx shlly docs agents`.

## Development

This is a Vite+ workspace, with the CLI in `packages/shlly`.

```bash
vp install
vp test
```

`vp check` formats, lints and type checks, and `vp test` runs every test. `vp -C packages/shlly run build` builds the CLI.

## License

MIT
