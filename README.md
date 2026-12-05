# shlly

Gorgeous code images, fully customizable from the UI.

## Layout

This is a Vite+ workspace:

| Folder       | Package      | What it is                                        |
| ------------ | ------------ | ------------------------------------------------- |
| `apps/web`   | `@shlly/web` | The website: the editor, and soon the docs        |
| `packages/*` |              | Published packages, starting with the `shlly` CLI |

## Development

```bash
vp install
vp -C apps/web run dev
```

From the root, `vp check` formats, lints and type checks every package, and `vp test` runs every test. Check the website's Yumma CSS classes with `vp -C apps/web run validate`.

## License

MIT
