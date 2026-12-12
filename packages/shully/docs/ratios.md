# Ratios

Shapes, and fixed sizes for social posts.

```bash
shully app.ts --ratio 16:9
```

By default, the image is sized to the code. `--ratio` gives it a shape, widening or heightening the background around the window to fit.

## Shapes

| Ratio  | Shape             |
| ------ | ----------------- |
| `auto` | Sized to the code |
| `1:1`  | Square            |
| `4:3`  | Landscape         |
| `3:4`  | Portrait          |
| `16:9` | Wide              |
| `9:16` | Story             |

## Fixed sizes

These come out at exactly their size in pixels, ready to post:

| Ratio              | Size        |
| ------------------ | ----------- |
| `x-post`           | 1200 × 675  |
| `linkedin-post`    | 1200 × 627  |
| `instagram-square` | 1080 × 1080 |
| `instagram-story`  | 1080 × 1920 |

The window is centered and keeps its proportions. Long code is scaled down to fit, and short code is never drawn larger than twice its layout size.

`shully ratios` lists them all.
