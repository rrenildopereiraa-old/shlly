import { describe, expect, it } from "vite-plus/test";
import { parse, parseLines, UsageError } from "./args.ts";

function render(argv: string[]) {
  const result = parse(argv);
  if (result.kind !== "render") throw new Error(`Expected a render, got ${result.kind}`);
  return result.render;
}

describe("parse", () => {
  it("renders a file with the defaults", () => {
    const args = render(["app.ts"]);
    expect(args.file).toBe("app.ts");
    expect(args.theme.id).toBe("lime");
    expect(args.theme.mode).toBe("dark");
    expect(args.padding).toBe(64);
    expect(args.ratio.id).toBe("auto");
    expect(args.lang).toBeUndefined();
    expect(args.output).toBeUndefined();
  });

  it("reads every v1 flag, long and short", () => {
    const long = render([
      "app.ts",
      "--theme",
      "nord",
      "--padding",
      "96",
      "--ratio",
      "x-post",
      "--output",
      "shot.png",
      "--lang",
      "tsx",
      "--lines",
      "3-9",
      "--mode",
      "light",
    ]);
    const short = render(
      "app.ts -t nord -p 96 -r x-post -o shot.png -l tsx -L 3-9 -m light".split(" "),
    );
    expect(short).toEqual(long);
    expect(long.theme.id).toBe("nord");
    expect(long.padding).toBe(96);
    expect(long.ratio.size).toEqual({ width: 1200, height: 675 });
    expect(long.lines).toEqual({ start: 3, end: 9 });
  });

  it("takes render as an explicit command", () => {
    expect(render(["render", "app.ts"]).file).toBe("app.ts");
  });

  it("follows --mode for a theme with both, and a variant picks its own", () => {
    expect(render(["a.ts", "-t", "github", "-m", "light"]).theme.shikiName).toBe("github-light");
    expect(render(["a.ts", "-t", "lime-light"]).theme.mode).toBe("light");
    expect(render(["a.ts", "-t", "nord", "-m", "light"]).theme.shikiName).toBe("nord");
  });

  it("shows help with no arguments, and for --help", () => {
    expect(parse([]).kind).toBe("help");
    expect(parse(["app.ts", "--help"]).kind).toBe("help");
  });

  it("lists themes and ratios", () => {
    expect(parse(["themes"]).kind).toBe("themes");
    expect(parse(["ratios", "--json"])).toEqual({ kind: "ratios", json: true });
  });

  it.each([
    [["app.ts", "--pad", "20"], /Unknown flag --pad\. Did you mean "--padding"\?/],
    [["app.ts", "-t", "lim"], /Unknown theme "lim"\. Did you mean "lime"/],
    [["app.ts", "-r", "xpost"], /Unknown ratio "xpost"\. Did you mean "x-post"\?/],
    [["app.ts", "-l", "typscript"], /Unknown language "typscript"\. Did you mean "typescript"/],
    [["app.ts", "-m", "drak"], /Did you mean "dark"\?/],
    [["app.ts", "-p", "-4"], /--padding needs a value after it/],
    [["app.ts", "-o"], /--output needs a value after it/],
    [["app.ts", "-p", "wide"], /--padding takes a number/],
    [["a.ts", "b.ts"], /one file at a time/],
    [["--json"], /Give a file to render/],
  ])("explains a mistake: %j", (argv, message) => {
    expect(() => parse(argv)).toThrow(UsageError);
    expect(() => parse(argv)).toThrow(message);
  });
});

describe("parseLines", () => {
  it("reads a line, a range and an open range", () => {
    expect(parseLines("12")).toEqual({ start: 12, end: 12 });
    expect(parseLines("12-40")).toEqual({ start: 12, end: 40 });
    expect(parseLines("12-")).toEqual({ start: 12, end: undefined });
  });

  it("rejects what isn't a range", () => {
    expect(() => parseLines("0")).toThrow(/starts at line 1/);
    expect(() => parseLines("9-3")).toThrow(/ends before it starts/);
    expect(() => parseLines("a-b")).toThrow(/like 12 or 12-40/);
  });
});
