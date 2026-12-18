import type { ReactNode } from "react";
import { Sticky } from "@/components/nudge/chrome";

/* A side comment on a sticky note: in the right margin on wide screens, inline below. */
export default function Aside({ children, color = "#f6e3af" }: { children: ReactNode; color?: string }) {
  return (
    <Sticky color={color} rotate={2} className="post-aside">
      {children}
    </Sticky>
  );
}
