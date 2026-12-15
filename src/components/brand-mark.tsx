import { Sparkles } from "lucide-react";

export function BrandMark({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5" aria-hidden="true">
      <span className={`font-display text-[1.45rem] font-extrabold tracking-[-0.075em] min-[360px]:text-[1.65rem] ${inverted ? "text-primary-foreground" : "text-foreground"}`}>
        hÄppi
      </span>
      <span className={`rounded-full px-2 py-0.5 font-display text-[0.58rem] font-extrabold tracking-[0.16em] ${inverted ? "bg-primary-foreground text-primary" : "bg-primary text-primary-foreground"}`}>
        CLUB
      </span>
      <Sparkles className={`hidden size-4 min-[360px]:inline ${inverted ? "text-primary-foreground" : "text-secondary"}`} strokeWidth={2.5} />
    </span>
  );
}
