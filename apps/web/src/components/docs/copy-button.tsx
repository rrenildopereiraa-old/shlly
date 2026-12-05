"use client";

import { IconCheck, IconCopy } from "@tabler/icons-react";
import { useState } from "react";

/** Copies a code block's source, and says so for two seconds. */
export function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      aria-label={copied ? "Copied" : "Copy code"}
      className="d:f ai:c jc:c w:7 h:7 br:md bw:0 bg:transparent c:term-dim h:c:term-text h:bg:term-dot c:p fv:oc:term-text fv:os:s fv:ow:2"
    >
      {copied ? <IconCheck size={16} /> : <IconCopy size={16} />}
    </button>
  );
}
