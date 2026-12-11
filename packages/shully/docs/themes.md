# Themes

The themes, and light and dark mode.

```bash
shully app.ts --theme nord
```

| Theme        | Modes       |
| ------------ | ----------- |
| `mono`       | light, dark |
| `lime`       | light, dark |
| `eclipsa`    | dark        |
| `amber`      | dark        |
| `github`     | light, dark |
| `catppuccin` | light, dark |
| `rose-pine`  | light, dark |
| `vitesse`    | light, dark |
| `one`        | light, dark |
| `claude`     | light, dark |
| `dracula`    | dark        |
| `nord`       | dark        |

`mono`, black and white, is the default. `shully themes` lists them with color swatches in a terminal, and `shully themes --json` lists them with their colors.

## Light and dark

A theme with both modes follows `--mode`, which is `dark` unless you say otherwise:

```bash
shully app.ts -t github -m light
```

To pick a mode inside the theme's name instead, use the name of its light or dark version:

| Theme        | Light              | Dark               |
| ------------ | ------------------ | ------------------ |
| `mono`       | `mono-light`       | `mono-dark`        |
| `lime`       | `lime-light`       | `lime-dark`        |
| `github`     | `github-light`     | `github-dark`      |
| `catppuccin` | `catppuccin-latte` | `catppuccin-mocha` |
| `rose-pine`  | `rose-pine-dawn`   | `rose-pine`        |
| `vitesse`    | `vitesse-light`    | `vitesse-dark`     |
| `one`        | `one-light`        | `one-dark-pro`     |
| `claude`     | `claude-light`     | `claude-dark`      |

A theme with only one mode looks the same whatever `--mode` says.
