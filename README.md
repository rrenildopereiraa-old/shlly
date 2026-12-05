# shlly

Code images from the terminal, for people and AI agents.

```bash
npx shlly app.ts
```

## Layout

This is a Vite+ workspace:

| Folder           | Package      | What it is    |
| ---------------- | ------------ | ------------- |
| `apps/web`       | `@shlly/web` | The docs site |
| `packages/shlly` | `shlly`      | The CLI       |

## Development

```bash
vp install
vp -C apps/web run dev
```

From the root, `vp check` formats, lints and type checks every package, and `vp test` runs every test. Check the website's Yumma CSS classes with `vp -C apps/web run validate`.

## License

MIT
