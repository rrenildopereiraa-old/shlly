# For AI agents

Let Claude or another agent make code images for you.

shully is made to be run by Claude and other coding agents as much as by people. Ask your agent for a code image and it runs shully, checks the image and hands it back.

## Set it up

Add this to your project's `AGENTS.md` (or `CLAUDE.md`):

```markdown
## Code images

Make code images with shully. Run `npx shully --help` for every flag.

- `npx shully <file> -o <image>.png`: `-t` theme, `-m light|dark`, `-p` padding, `-r` ratio such as `x-post`, `-L 12-40` for some lines.
- `npx shully themes` and `npx shully ratios` list the values; `npx shully docs` has the full guide.
- Add `--json` to get the path, size and theme back as JSON.
- Look at the image before sharing it, and render again if something's off.
```

That's all an agent needs: the help text, the lists and the error messages cover the rest.

## What makes it agent-friendly

- **Plain output outside a terminal.** In an agent's shell, shully prints only the path it wrote: no colors or spinners to read past.
- **`--json` for results and errors.** A result has `output`, `format`, `width`, `height`, `bytes`, `theme`, `mode`, `lang` and `ratio`. An error is `{"error": "…"}`.
- **Errors that say what to do.** An unknown value comes with the closest ones that exist, so one retry fixes it.
- **Exit codes.** `2` means the command was wrong and needs changing; `1` means something else failed.
- **No prompts.** shully never waits for input, so it can't hang an agent.

## These docs, as text

`shully docs` lists these pages and `shully docs <page>` prints one, as Markdown. They also ship with the package, in `node_modules/shully/docs/`.
