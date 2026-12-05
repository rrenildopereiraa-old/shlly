import Link from "next/link";
import { type Token, type Tokens, marked } from "marked";
import type { ReactNode } from "react";
import { MONO_STYLE } from "@/lib/fonts.ts";

const HEADING_CLASSES: Record<number, string> = {
  1: "fs:3xl fw:600 lh:1 mt:0 mb:4 c:label",
  2: "fs:xl fw:600 lh:1 mt:12 mb:3 c:label",
  3: "fs:lg fw:600 lh:1 mt:8 mb:2 c:label",
};

/** A link inside the site goes through Next's router; anything else opens as is. */
function DocLink({ href, children }: { href: string; children: ReactNode }) {
  const className = "c:accent td:u tuo:4 h:c:label";
  if (href.startsWith("/") && !href.endsWith(".md") && !href.endsWith(".txt")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

function inline(tokens: Token[] | undefined): ReactNode {
  return tokens?.map((token, index) => {
    switch (token.type) {
      case "strong":
        return (
          <strong key={index} className="fw:600 c:label">
            {inline((token as Tokens.Strong).tokens)}
          </strong>
        );
      case "em":
        return <em key={index}>{inline((token as Tokens.Em).tokens)}</em>;
      case "codespan":
        return (
          <code
            key={index}
            className="px:1 py:px br:sm bg:chip c:label fs:sm ws:nw"
            style={MONO_STYLE}
          >
            {(token as Tokens.Codespan).text}
          </code>
        );
      case "link": {
        const link = token as Tokens.Link;
        return (
          <DocLink key={index} href={link.href}>
            {inline(link.tokens)}
          </DocLink>
        );
      }
      case "br":
        return <br key={index} />;
      case "text": {
        const text = token as Tokens.Text;
        return text.tokens ? inline(text.tokens) : decode(text.text);
      }
      case "escape":
        return (token as Tokens.Escape).text;
      default:
        return "raw" in token ? decode(token.raw) : null;
    }
  });
}

/** marked escapes quotes and ampersands in text; React escapes them again on its own. */
function decode(text: string) {
  return text
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function block(token: Token, index: number): ReactNode {
  switch (token.type) {
    case "heading": {
      const heading = token as Tokens.Heading;
      const Tag = `h${Math.min(heading.depth, 3)}` as "h1" | "h2" | "h3";
      const className = HEADING_CLASSES[Math.min(heading.depth, 3)];
      return (
        <Tag key={index} className={className}>
          {inline(heading.tokens)}
        </Tag>
      );
    }
    case "paragraph":
      return (
        <p key={index} className="my:4 lh:5 c:hint">
          {inline((token as Tokens.Paragraph).tokens)}
        </p>
      );
    case "code":
      return (
        <pre
          key={index}
          className="my:5 p:4 br:lg bw:1 bs:s bc:line bg:surface o:auto fs:sm lh:4 c:label"
          style={MONO_STYLE}
        >
          <code>{(token as Tokens.Code).text}</code>
        </pre>
      );
    case "list": {
      const list = token as Tokens.List;
      const Tag = list.ordered ? "ol" : "ul";
      return (
        <Tag key={index} className="my:4 pl:5 lh:5 c:hint">
          {list.items.map((item, itemIndex) => (
            <li key={itemIndex} className="my:1">
              {item.tokens.map((child, childIndex) =>
                child.type === "text" ? (
                  <span key={childIndex}>{inline((child as Tokens.Text).tokens)}</span>
                ) : (
                  block(child, childIndex)
                ),
              )}
            </li>
          ))}
        </Tag>
      );
    }
    case "table": {
      const table = token as Tokens.Table;
      return (
        <div key={index} className="my:5 o:auto bw:1 bs:s bc:line br:lg">
          <table className="w:100% bc:c fs:sm">
            <thead>
              <tr className="bg:surface">
                {table.header.map((cell, cellIndex) => (
                  <th key={cellIndex} className="ta:l px:3 py:2 fw:600 c:label bbw:1 bs:s bc:line">
                    {inline(cell.tokens)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="px:3 py:2 c:hint va:t btw:1 bs:s bc:line">
                      {inline(cell.tokens)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    case "blockquote":
      return (
        <blockquote key={index} className="my:4 pl:4 blw:2 bs:s bc:line c:hint">
          {(token as Tokens.Blockquote).tokens.map(block)}
        </blockquote>
      );
    case "hr":
      return <hr key={index} className="my:8 bw:0 btw:1 bs:s bc:line" />;
    default:
      return null;
  }
}

/** Markdown as the site's own elements and Yumma CSS classes. */
export function Markdown({ source }: { source: string }) {
  return <>{marked.lexer(source).map(block)}</>;
}
