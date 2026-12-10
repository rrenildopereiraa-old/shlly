# Pull Requests

Sessions are cleared after each solved issue and closed PR, so nothing carries over between them. A PR is the agent's to drive until it is merged or closed.

- Never commit to `main` directly. Every change goes through a PR.
- Open one PR per phase of work, each on its own branch named `feat/`, `fix/` or `chore/` plus a word or two of plain English: `feat/dark-mode`, `fix/nav-overflow`, `chore/agent-rules`. No hashes, no generated suffixes, nothing long. Use this name even when the session suggests a generated branch.
- After opening a PR, watch it right away (in Claude Code on the web, `subscribe_pr_activity`). Do not wait to be asked.
- Handle every review comment. Fix what is asked, push to the PR branch and reply under the comment with what changed. If a suggestion is wrong or cannot be done, reply with why instead of ignoring it.
- Handle every failed check. Read the job logs, fix the cause and push. Never skip, disable or delete a test, or loosen a lint rule, to get a check green.
- Run `vp check` and `vp test` before each push, so a push does not fail a check the agent could have caught.
- Stop watching once the PR is merged or closed, and say so.

## One Issue at a Time

- Work only on the issue or PR the user names. Do not start, change or comment on any other.
- If another open PR has unanswered review comments or failing checks, mention it in one line and leave it alone unless the user asks.
- Once the PR is merged or closed, recommend the next issue: list the open issues, pick one, and say why in a sentence or two. Do not start it until the user says so.
- To pick, follow the order the issues give first: a `priority:` label, a milestone, or an issue that says another blocks it. Without one, prefer an issue that unblocks others, then bugs over features, then the smallest change.

<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Built-in Commands vs Scripts

`vp <name>` runs a built-in command. `vp run <name>` runs a `package.json` script or a `vite.config.ts` task. Scripts cannot overwrite built-ins, so `vp dev` and `vp run dev` may do different things. Check `package.json` and `vite.config.ts` first, and run `vp run <name>` when the project defines a script or task with that name.

## Running Scripts

Run TypeScript and JavaScript files with `vpx <file>`, for example `vpx ./scripts/seed.ts --dry-run`. It handles enums, decorators, JSX, and tsconfig `paths`, so do not add `tsx` or `ts-node` to run scripts. `vpx --watch <file>` reruns the file when a file it uses changes, in place of `tsx watch`. `vp node <file>` runs plain Node.js.

## Tool Versions

Run `vp toolchain` to show versions and relationships in the active Vite+
release. Add a tool name to select part of the graph. For example, run
`vp toolchain vite`. Use `--global` to ignore the local `vite-plus` package. Use
`vp why <package>` to show the package-manager dependency graph.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->
