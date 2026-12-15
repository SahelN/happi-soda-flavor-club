import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";

import { FlavorCard } from "@/components/flavor-card";
import { flavorOrder } from "@/lib/content";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/smaker")({
  head: () => ({
    meta: [
      { title: "Smaker — hÄppi Club" },
      { name: "description", content: "Explore Raspberry, Pineapple Orange, Elderflower Lemon and Apple from the colorful hÄppi Club concept soda range." },
      { property: "og:title", content: "Four colorful flavors — hÄppi Club" },
      { property: "og:description", content: "High fiber, no added sugar and a flavor for every mood. Find your favorite hÄppi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FlavorsPage,
});

function FlavorsPage() {
  const { copy } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl px-4 pb-8 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      <header className="relative isolate overflow-hidden rounded-[2rem] bg-accent/40 px-6 py-10 text-center sm:rounded-[2.5rem] sm:px-10 sm:py-14">
        <div className="texture-dots absolute inset-0 -z-10 opacity-30" />
        <Sparkles className="mx-auto mb-4 size-8 text-primary" />
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary">{copy.flavorsPage.eyebrow}</p>
        <h1 className="mx-auto mt-3 max-w-3xl font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.055em] sm:text-6xl">{copy.flavorsPage.title}</h1>
        <p className="mx-auto mt-5 max-w-2xl leading-7 text-muted-foreground sm:text-lg">{copy.flavorsPage.intro}</p>
      </header>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:mt-12 lg:gap-8">
        {flavorOrder.map((id) => (
          <FlavorCard key={id} id={id} flavor={copy.flavors[id]} tasteNotesLabel={copy.flavorsPage.tasteNotes} />
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-[2rem] bg-secondary/35 p-6 text-center sm:flex-row sm:p-8 sm:text-left">
        <div>
          <h2 className="font-display text-2xl font-extrabold">{copy.mocktailsPage.eyebrow}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{copy.mocktailsPage.title}</p>
        </div>
        <Link to="/mocktails" className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-foreground px-6 py-3.5 font-extrabold text-background transition-transform hover:-translate-y-0.5">
          {copy.flavorsPage.mocktailCta}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
