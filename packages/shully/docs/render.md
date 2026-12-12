# Render

Every flag, output format and exit code.

```bash
shully <file> [flags]
```

Renders a file into an image. `shully render <file>` does the same.

## Input

| Flag      | Short | What it does                                                                              | Default            |
| --------- | ----- | ----------------------------------------------------------------------------------------- | ------------------ |
| `<file>`  |       | The file to render, or `-` to read from stdin                                             |                    |
| `--lines` | `-L`  | Only these lines: `12`, `12-40`, or `12-` for line 12 to the end                          | every line         |
| `--lang`  | `-l`  | The language, as a [Shiki language](https://shiki.style/languages) id or alias, or `text` | from the file name |

shully detects the language from the file's extension. Code from stdin, or a file it doesn't recognize, renders as plain text unless you pass `--lang`.

## Output

| Flag       | Short | What it does                                                            | Default      |
| ---------- | ----- | ----------------------------------------------------------------------- | ------------ |
| `--output` | `-o`  | Where to write the image. The ending picks the format: `.png` or `.svg` | `<file>.png` |
| `--json`   |       | Print the result, or the error, as JSON                                 |              |

PNGs are drawn at twice their layout size, so they stay sharp on high-density screens. A [fixed-size ratio](./ratios.md) comes out at exactly its size instead.

## Look

| Flag        | Short | What it does                                      | Default |
| ----------- | ----- | ------------------------------------------------- | ------- |
| `--theme`   | `-t`  | A theme from [Themes](./themes.md)                | `mono`  |
| `--mode`    | `-m`  | `light` or `dark`, for themes that have both      | `dark`  |
| `--padding` | `-p`  | Space around the window, in pixels, from 0 to 512 | `64`    |
| `--ratio`   | `-r`  | A shape or size from [Ratios](./ratios.md)        | `auto`  |

## Other commands

| Command                  | What it does                                 |
| ------------------------ | -------------------------------------------- |
| `shully themes`          | Lists themes. Add `--json` for their colors. |
| `shully ratios`          | Lists ratios and fixed sizes.                |
| `shully docs [page]`     | Lists these docs, or prints a page.          |
| `shully --help`, `-h`    | Shows every flag.                            |
| `shully --version`, `-v` | Shows the version.                           |

## Output and exit codes

In a terminal, shully shows a spinner and then a summary:

```text
✓ shot.png  1200 × 675 · Nord · typescript · 84 KB
```

In a pipe, a script or an agent's shell, it prints only the path it wrote. Set `NO_COLOR` to turn colors off in a terminal too.

| Exit code | Meaning                                                 |
| --------- | ------------------------------------------------------- |
| `0`       | Done                                                    |
| `2`       | A mistake in the command, like an unknown flag or theme |
| `1`       | Anything else, like a file it can't write               |

## Mistakes

When a flag, theme, ratio or language doesn't exist, shully says what it didn't recognize and suggests the closest one:

```text
error: Unknown flag --pad. Did you mean "--padding"? Run shully --help to see every flag.
```
