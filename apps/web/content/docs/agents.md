# For AI agents

tdsh is made to be run by Claude and other coding agents as much as by people. Ask your agent for a code image and it runs tdsh, checks the image and hands it back.

## Set it up

Add this to your project's `AGENTS.md` (or `CLAUDE.md`):

```markdown
## Code images

Make code images with tdsh. Run `npx tdsh --help` for every flag.

- `npx tdsh <file> -o <image>.png`: `-t` theme, `-m light|dark`, `-p` padding, `-r` ratio such as `x-post`, `-L 12-40` for some lines.
- `npx tdsh themes` and `npx tdsh ratios` list the values.
- Add `--json` to get the path, size and theme back as JSON.
- Look at the image before sharing it, and render again if something's off.
```

That's all an agent needs: the help text, the lists and the error messages cover the rest.

## What makes it agent-friendly

- **Plain output outside a terminal.** In an agent's shell, tdsh prints only the path it wrote: no colors or spinners to read past.
- **`--json` for results and errors.** A result has `output`, `format`, `width`, `height`, `bytes`, `theme`, `mode`, `lang` and `ratio`. An error is `{"error": "…"}`.
- **Errors that say what to do.** An unknown value comes with the closest ones that exist, so one retry fixes it.
- **Exit codes.** `2` means the command was wrong and needs changing; `1` means something else failed.
- **No prompts.** tdsh never waits for input, so it can't hang an agent.

## These docs, as text

Every page is also plain Markdown: add `.md` to its address, like [/docs/render.md](/docs/render.md). [/llms.txt](/llms.txt) lists them all for tools that read it.
