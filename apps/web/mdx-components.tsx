import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { Children, cloneElement, type ComponentProps, isValidElement, type ReactNode } from "react";
import { Callout } from "@/components/docs/callout.tsx";
import { Code } from "@/components/docs/code.tsx";
import { DISPLAY_STYLE, MONO_STYLE } from "@/lib/fonts.ts";

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

/** "Light and dark" → "light-and-dark", for the heading's anchor. */
function slugify(children: ReactNode): string {
  return textOf(children)
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function InlineCode({ heading, ...props }: ComponentProps<"code"> & { heading?: boolean }) {
  // In a heading, code keeps the heading's size.
  return (
    <code
      className={`px:1 br:md bw:1 bs:s bc:line bg:chip c:label ws:nw ${heading ? "" : "fs:sm"}`}
      style={MONO_STYLE}
      {...props}
    />
  );
}

const inHeading = (children: ReactNode) =>
  Children.map(children, (child) =>
    isValidElement(child) && child.type === InlineCode
      ? cloneElement(child as React.ReactElement<{ heading?: boolean }>, { heading: true })
      : child,
  );

/** A section heading with an anchor of its own, which the table of contents links to. */
function heading(Tag: "h2" | "h3", className: string) {
  return function Heading({ children }: { children?: ReactNode }) {
    const id = slugify(children);
    return (
      <Tag id={id} className={`p:r smt:20 ${className}`} style={DISPLAY_STYLE}>
        <a href={`#${id}`} className="c:current td:none h:c:accent">
          {inHeading(children)}
        </a>
      </Tag>
    );
  };
}

const components: MDXComponents = {
  Callout,
  Code,
  h2: heading("h2", "mt:12 mb:3 c:label fs:xxl fw:600 lh:2"),
  h3: heading("h3", "mt:8 mb:2 c:label fs:xl fw:600 lh:2"),
  p: (props) => <p className="my:4 c:hint lh:5" {...props} />,
  a: ({ href = "", ...props }) => {
    const className = "c:label fw:500 td:u tuo:4 tdc:dash h:tdc:label";
    // Pages go through Next's router; .md, .txt and other sites load as they are.
    return href.startsWith("/") && !/\.(md|txt)$/.test(href) ? (
      <Link href={href} className={className} {...props} />
    ) : (
      <a href={href} className={className} {...props} />
    );
  },
  ul: (props) => <ul className="my:4 pl:5 c:hint lh:5 lst:d" {...props} />,
  ol: (props) => (
    <ol className="my:4 pl:5 c:hint lh:5" style={{ listStyleType: "decimal" }} {...props} />
  ),
  li: (props) => <li className="my:1 pl:1" {...props} />,
  strong: (props) => <strong className="fw:600 c:label" {...props} />,
  code: InlineCode,
  hr: () => <hr className="my:10 bw:0 btw:1 bs:s bc:line" />,
  blockquote: (props) => (
    <blockquote className="my:4 mx:0 pl:4 blw:2 bs:s bc:line c:hint" {...props} />
  ),
  table: (props) => (
    <div className="my:6 o:auto">
      <table className="w:100% bc:c fs:sm" {...props} />
    </div>
  ),
  thead: (props) => <thead {...props} />,
  th: (props) => (
    <th
      className="pr:4 py:2 ta:l fw:400 c:hint fs:xs tt:u ls:2 ws:nw bbw:1 bs:s bc:line"
      style={MONO_STYLE}
      {...props}
    />
  ),
  td: (props) => <td className="pr:4 py:3 va:t c:hint bbw:1 bs:s bc:line" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
