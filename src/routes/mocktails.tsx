import { createFileRoute } from "@tanstack/react-router";
import { Check, Citrus, GlassWater, Sparkles } from "lucide-react";
import type { CSSProperties } from "react";

import { CanIllustration } from "@/components/can-illustration";
import { mocktailFlavors, mocktailOrder } from "@/lib/content";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/mocktails")({
  head: () => ({
    meta: [
      { title: "Mocktails — hÄppi Club" },
      { name: "description", content: "Four easy, colorful alcohol-free mocktail recipes made with hÄppi Club concept sodas." },
      { property: "og:title", content: "Mocktails with extra fizz — hÄppi Club" },
      { property: "og:description", content: "Mix a Pink Cloud, Sunset Spritz, Garden Fizz or Apple Pop with four simple recipes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MocktailsPage,
});

function MocktailsPage() {
  const { copy } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl px-4 pb-8 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      <header className="relative isolate overflow-hidden rounded-[2rem] bg-secondary/35 px-6 py-10 sm:rounded-[2.5rem] sm:px-10 sm:py-14 lg:flex lg:items-center lg:justify-between">
        <div className="texture-dots absolute inset-0 -z-10 opacity-30" />
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-primary"><Citrus className="size-4" />{copy.mocktailsPage.eyebrow}</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.055em] sm:text-6xl">{copy.mocktailsPage.title}</h1>
          <p className="mt-5 max-w-2xl leading-7 text-muted-foreground sm:text-lg">{copy.mocktailsPage.intro}</p>
        </div>
        <div className="mt-6 flex rotate-3 items-center gap-3 self-start rounded-2xl border-2 border-foreground/10 bg-card px-5 py-4 shadow-lg lg:mt-0 lg:shrink-0">
          <GlassWater className="size-8 text-primary" />
          <span className="max-w-48 font-display text-sm font-extrabold leading-tight">{copy.mocktailsPage.serve}</span>
        </div>
      </header>

      <div className="mt-8 grid items-start gap-7 lg:grid-cols-2 lg:gap-8">
        {mocktailOrder.map((id, index) => {
          const recipe = copy.mocktailsPage.items[id];
          const flavorId = mocktailFlavors[id];
          const surfaceStyle = {
            backgroundColor: `color-mix(in oklab, var(--flavor-${flavorId}) 25%, var(--background))`,
          } as CSSProperties;

          return (
            <article key={id} className="group overflow-hidden rounded-[2rem] border border-foreground/10 bg-card shadow-sm">
              <div className="relative flex min-h-52 items-center justify-between gap-3 overflow-hidden px-6 py-6 sm:px-8" style={surfaceStyle}>
                <div className="texture-dots absolute inset-0 opacity-25" />
                <div className="relative z-10 max-w-[65%]">
                  <span className="font-display text-xs font-extrabold tracking-[0.18em] text-foreground/55">RECIPE {String(index + 1).padStart(2, "0")}</span>
                  <h2 className="mt-2 font-display text-3xl font-extrabold leading-none tracking-[-0.04em] sm:text-4xl">{recipe.name}</h2>
                  <p className="mt-3 text-sm leading-6 text-foreground/70">{recipe.description}</p>
                </div>
                <CanIllustration flavor={flavorId} label={copy.flavors[flavorId].name} className="relative -mr-5 h-48 w-auto shrink-0 rotate-6 drop-shadow-xl sm:-mr-3 sm:h-52" />
              </div>

              <div className="border-y border-foreground/10 bg-muted/45 px-6 py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-muted-foreground sm:px-8">
                {copy.mocktailsPage.madeWith} {copy.flavors[flavorId].shortName}
              </div>

              <div className="grid gap-8 p-6 sm:grid-cols-2 sm:p-8">
                <div>
                  <h3 className="flex items-center gap-2 font-display text-lg font-extrabold"><Sparkles className="size-5 text-primary" />{copy.mocktailsPage.ingredients}</h3>
                  <ul className="mt-4 space-y-3">
                    {recipe.ingredients.map((ingredient) => (
                      <li key={ingredient} className="flex items-start gap-2.5 text-sm leading-5 text-muted-foreground">
                        <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/35 text-accent-foreground"><Check className="size-3" strokeWidth={3} /></span>
                        {ingredient}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-display text-lg font-extrabold">{copy.mocktailsPage.method}</h3>
                  <ol className="mt-4 space-y-4">
                    {recipe.steps.map((step, stepIndex) => (
                      <li key={step} className="flex items-start gap-3 text-sm leading-6 text-muted-foreground">
                        <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-foreground font-display text-xs font-extrabold text-background">{stepIndex + 1}</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
