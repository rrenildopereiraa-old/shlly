# shlly

Gorgeous code images from the terminal, for people and AI agents.

```bash
npx shlly app.ts
```

That writes `app.ts.png` next to you: your code, highlighted, in a window, on a background. No browser, no UI.

## Examples

```bash
shlly app.ts -t nord -p 96 -r x-post -o shot.png   # 1200 × 675, ready to post
shlly server.go -L 20-48 -m light                   # only lines 20 to 48, light mode
cat query.sql | shlly - -l sql -o query.svg         # from stdin, as SVG
shlly themes                                        # every theme, with swatches
```

## Flags

| Flag        | Short | What it does                                                  | Default            |
| ----------- | ----- | ------------------------------------------------------------- | ------------------ |
| `<file>`    |       | The file to render, or `-` for stdin                          |                    |
| `--lines`   | `-L`  | Only these lines: `12`, `12-40` or `12-`                      | every line         |
| `--lang`    | `-l`  | Language: any [Shiki language](https://shiki.style/languages) | from the file name |
| `--output`  | `-o`  | Where to write: `.png` or `.svg`                              | `<file>.png`       |
| `--json`    |       | Print the result (or the error) as JSON                       |                    |
| `--theme`   | `-t`  | A theme from `shlly themes`                                   | `lime`             |
| `--mode`    | `-m`  | `light` or `dark`, for themes with both                       | `dark`             |
| `--padding` | `-p`  | Space around the window, in px                                | `64`               |
| `--ratio`   | `-r`  | A shape or size from `shlly ratios`, like `16:9` or `x-post`  | `auto`             |

## For AI agents

shlly is built to be driven by an agent:

- **Plain output when nobody's watching.** In a pipe or an agent's shell, shlly prints only the path it wrote. In a terminal, it adds color and a summary.
- **`--json`** prints the output path, size, theme and language, or `{"error": "…"}`.
- **Errors say what to do.** `Unknown theme "lim". Did you mean "lime"?`
- **Exit codes:** `0` done, `2` a mistake in the command, `1` anything else.

## License

MIT
