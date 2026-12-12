# shully

Generate awesome code images from the terminal.

```bash
npx shully app.ts
```

## Docs

- [Installation](packages/shully/docs/install.md): install shully and make your first images.
- [For AI agents](packages/shully/docs/agents.md): let Claude or another agent make code images for you.
- [Render](packages/shully/docs/render.md): every flag, output format and exit code.
- [Themes](packages/shully/docs/themes.md): the themes, and light and dark mode.
- [Ratios](packages/shully/docs/ratios.md): shapes, and fixed sizes for social posts.

Agents: read [`packages/shully/docs/agents.md`](packages/shully/docs/agents.md), or run `npx shully docs agents`.

## Development

This is a Vite+ workspace, with the CLI in `packages/shully`.

```bash
vp install
vp test
```

`vp check` formats, lints and type checks, and `vp test` runs every test. `vp -C packages/shully run build` builds the CLI.

## License

MIT
