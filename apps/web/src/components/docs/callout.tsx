import { IconAlertTriangle, IconInfoCircle } from "@tabler/icons-react";
import type { ReactNode } from "react";

const KINDS = {
  note: { label: "Note", Icon: IconInfoCircle, box: "bc:accent/40 bg:accent/5", icon: "c:accent" },
  warning: {
    label: "Warning",
    Icon: IconAlertTriangle,
    box: "bc:warning/60 bg:warning/10",
    icon: "c:warning",
  },
};

/** A `:::note` or `:::warning` block. */
export function Callout({
  kind = "note",
  title,
  children,
}: {
  kind?: keyof typeof KINDS;
  title?: string;
  children: ReactNode;
}) {
  const { label, Icon, box, icon } = KINDS[kind] ?? KINDS.note;
  return (
    <aside aria-label={title ?? label} className={`d:f g:3 my:6 px:4 py:1 br:xl bw:1 bs:s ${box}`}>
      <Icon size={18} className={`fs:0 mt:4 ${icon}`} aria-hidden="true" />
      <div className="min-w:0">
        {title && <p className="mt:4 mb:0 fw:600 c:label">{title}</p>}
        {children}
      </div>
    </aside>
  );
}
