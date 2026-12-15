import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { BrandMark } from "@/components/brand-mark";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage } from "@/lib/i18n";

type AppPath = "/" | "/smaker" | "/mocktails" | "/hitta-butik";

export function SiteHeader() {
  const { copy } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const links: Array<{ to: AppPath; label: string }> = [
    { to: "/", label: copy.nav.home },
    { to: "/smaker", label: copy.nav.flavors },
    { to: "/mocktails", label: copy.nav.mocktails },
    { to: "/hitta-butik", label: copy.nav.stores },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-foreground/5 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.75rem] max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label={copy.header.homeLabel} onClick={() => setMenuOpen(false)} className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
          <BrandMark />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {links.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "bg-muted text-foreground" }}
              inactiveProps={{ className: "text-muted-foreground hover:bg-muted/70 hover:text-foreground" }}
              className="rounded-full px-4 py-2 text-sm font-bold transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <Link to="/" hash="club" className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-extrabold text-primary-foreground transition-transform hover:-rotate-1 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:inline-flex">
            {copy.nav.join}
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-foreground/10 bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:hidden"
            aria-label={menuOpen ? copy.header.closeMenu : copy.header.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="mobile-navigation" className="border-t border-foreground/5 bg-background px-4 pb-5 pt-3 lg:hidden">
          <nav className="mx-auto grid max-w-7xl gap-1" aria-label="Mobile navigation">
            {links.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "bg-primary text-primary-foreground" }}
                inactiveProps={{ className: "bg-card text-foreground hover:bg-muted" }}
                className="rounded-2xl px-5 py-3.5 font-display text-lg font-bold"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/" hash="club" onClick={() => setMenuOpen(false)} className="mt-2 rounded-2xl bg-secondary px-5 py-3.5 text-center font-display text-lg font-extrabold text-secondary-foreground">
              {copy.nav.join}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
