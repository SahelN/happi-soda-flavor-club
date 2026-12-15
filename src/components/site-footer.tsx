import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { BrandMark } from "@/components/brand-mark";
import { useLanguage } from "@/lib/i18n";

type AppPath = "/" | "/smaker" | "/mocktails" | "/hitta-butik";

export function SiteFooter() {
  const { copy } = useLanguage();
  const links: Array<{ to: AppPath; label: string }> = [
    { to: "/", label: copy.nav.home },
    { to: "/smaker", label: copy.nav.flavors },
    { to: "/mocktails", label: copy.nav.mocktails },
    { to: "/hitta-butik", label: copy.nav.stores },
  ];

  return (
    <footer className="mt-20 bg-foreground text-background sm:mt-28">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-10 border-b border-background/15 pb-10 sm:grid-cols-[1.4fr_1fr] sm:items-start">
          <div>
            <Link to="/" aria-label={copy.header.homeLabel} className="inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background">
              <BrandMark inverted />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-background/70 sm:text-base">{copy.footer.tagline}</p>
          </div>
          <nav aria-label={copy.footer.navigation} className="sm:justify-self-end">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-background/50">{copy.footer.navigation}</p>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-1">
              {links.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="group inline-flex items-center gap-1.5 text-sm font-bold text-background/85 transition-colors hover:text-background">
                    {item.label}
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-xs leading-5 text-background/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} hÄppi Club</p>
          <p className="font-semibold text-background/80">{copy.footer.concept}</p>
        </div>
      </div>
    </footer>
  );
}
