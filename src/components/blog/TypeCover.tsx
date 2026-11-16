import type { CSSProperties } from "react";

/* The cover a post gets when it has no image: its title set large on its tint. */
export default function TypeCover({ title, tint }: { title: string; tint: string }) {
  return (
    <div className="type-cover" style={{ "--tint": tint } as CSSProperties}>
      <span className="display">{title}</span>
    </div>
  );
}
