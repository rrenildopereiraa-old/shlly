"use client";

import { IconMenu2 } from "@tabler/icons-react";
import { useState } from "react";
import Drawer from "@/components/ui/drawer.tsx";
import type { DocSection } from "@/lib/docs.ts";
import { DocsNav } from "./sidebar.tsx";

/** The docs' pages on phones and tablets, in a drawer from the left. */
export function MobileNav({ sections }: { sections: DocSection[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="@lg:d:none">
      <Drawer
        side="left"
        title="Docs"
        open={open}
        onOpenChange={setOpen}
        trigger="Menu"
        triggerIcon={<IconMenu2 size={16} />}
      >
        <DocsNav sections={sections} onNavigate={() => setOpen(false)} />
      </Drawer>
    </div>
  );
}
