import { createFileRoute } from "@tanstack/react-router";
import { Info, MapPin, Store } from "lucide-react";
import { z } from "zod";

import { exampleStores, getFilteredStores, storeCities } from "@/lib/content";
import { useLanguage } from "@/lib/i18n";

const storeSearchSchema = z.object({
  city: z.string().optional(),
});

export const Route = createFileRoute("/hitta-butik")({
  validateSearch: storeSearchSchema,
  head: () => ({
    meta: [
      { title: "Hitta butik — hÄppi Club" },
      { name: "description", content: "Browse fictional example stores by city in the hÄppi Club Swedish soda concept demo." },
      { property: "og:title", content: "Find your nearest fizz — hÄppi Club" },
      { property: "og:description", content: "Explore the example store finder and filter fictional hÄppi Club retailers by Swedish city." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StoresPage,
});

function StoresPage() {
  const { copy } = useLanguage();
  const { city } = Route.useSearch();
  const navigate = Route.useNavigate();
  const requestedCity = city ?? "all";
  const selectedCity = requestedCity === "all" || storeCities.includes(requestedCity) ? requestedCity : "all";
  const filteredStores = getFilteredStores(selectedCity);
  const filters = ["all", ...storeCities];

  const selectCity = (nextCity: string) => {
    void navigate({
      to: ".",
      replace: true,
      search: (previous) => ({ ...previous, city: nextCity === "all" ? undefined : nextCity }),
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      <header className="relative isolate overflow-hidden rounded-[2rem] bg-primary/10 px-6 py-10 text-center sm:rounded-[2.5rem] sm:px-10 sm:py-14">
        <div className="texture-dots absolute inset-0 -z-10 opacity-30" />
        <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground"><MapPin className="size-6" /></div>
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary">{copy.storesPage.eyebrow}</p>
        <h1 className="mx-auto mt-3 max-w-3xl font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.055em] sm:text-6xl">{copy.storesPage.title}</h1>
        <p className="mx-auto mt-5 max-w-2xl leading-7 text-muted-foreground sm:text-lg">{copy.storesPage.intro}</p>
      </header>

      <section className="mt-8" aria-labelledby="store-filter-heading">
        <h2 id="store-filter-heading" className="sr-only">{copy.storesPage.filterLabel}</h2>
        <div className="flex gap-2 overflow-x-auto pb-3" role="group" aria-label={copy.storesPage.filterLabel}>
          {filters.map((filter) => {
            const selected = selectedCity === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={selected}
                onClick={() => selectCity(filter)}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-extrabold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                  selected ? "border-foreground bg-foreground text-background" : "border-foreground/10 bg-card text-foreground hover:border-foreground/25 hover:bg-muted"
                }`}
              >
                {filter === "all" ? copy.storesPage.allCities : filter}
              </button>
            );
          })}
        </div>

        <p className="mt-3 text-sm font-semibold text-muted-foreground" aria-live="polite">
          {copy.storesPage.showing} {filteredStores.length} {copy.storesPage.of} {exampleStores.length} {copy.storesPage.exampleStores}
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredStores.map((store) => (
            <article key={store.id} className="group rounded-[1.5rem] border border-foreground/10 bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent/30 text-accent-foreground"><Store className="size-5" /></div>
                <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold text-muted-foreground">{store.city}</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-extrabold">{store.name}</h3>
              <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin className="size-4 shrink-0 text-primary" />{store.neighborhood}, {store.city}</p>
            </article>
          ))}
        </div>
      </section>

      <aside className="mt-8 flex items-start gap-3 rounded-[1.5rem] border border-secondary/50 bg-secondary/20 p-5 text-sm leading-6 text-secondary-foreground">
        <Info className="mt-0.5 size-5 shrink-0" />
        <div><h2 className="font-display font-extrabold">{copy.storesPage.noteTitle}</h2><p className="mt-1 opacity-80">{copy.storesPage.note}</p></div>
      </aside>
    </div>
  );
}
