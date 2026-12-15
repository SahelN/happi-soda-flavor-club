import type { CSSProperties } from "react";

import { CanIllustration } from "@/components/can-illustration";
import type { FlavorCopy, FlavorId } from "@/lib/content";

interface FlavorCardProps {
  id: FlavorId;
  flavor: FlavorCopy;
  tasteNotesLabel: string;
}

export function FlavorCard({ id, flavor, tasteNotesLabel }: FlavorCardProps) {
  const surfaceStyle = {
    "--can": `var(--flavor-${id})`,
    backgroundColor: `color-mix(in oklab, var(--flavor-${id}) 26%, var(--background))`,
  } as CSSProperties;

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-foreground/10 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10">
      <div className="texture-dots relative flex h-64 items-center justify-center overflow-hidden sm:h-72" style={surfaceStyle}>
        <div className="absolute left-5 top-5 rounded-full bg-background/75 px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-foreground/70 backdrop-blur-sm">
          hÄppi CLUB
        </div>
        <CanIllustration flavor={id} label={flavor.name} className="h-60 w-auto drop-shadow-xl sm:h-64" />
      </div>
      <div className="p-6 sm:p-7">
        <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{flavor.name}</h2>
        <p className="mt-3 min-h-20 text-sm leading-6 text-muted-foreground sm:text-base">{flavor.description}</p>
        <div className="mt-5 border-t border-foreground/10 pt-5">
          <p className="mb-3 text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-muted-foreground">{tasteNotesLabel}</p>
          <ul className="flex flex-wrap gap-2" aria-label={tasteNotesLabel}>
            {flavor.notes.map((note) => (
              <li key={note} className="rounded-full bg-muted px-3 py-1.5 text-xs font-bold text-foreground">{note}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
