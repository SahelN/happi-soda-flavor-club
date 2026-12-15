import { localeNames, locales, type Locale } from "@/lib/content";
import { useLanguage } from "@/lib/i18n";

export function LanguageSwitcher() {
  const { locale, setLocale, copy } = useLanguage();

  return (
    <div className="flex items-center rounded-full border border-foreground/10 bg-background/80 p-1" role="group" aria-label={copy.header.language}>
      {locales.map((item: Locale) => (
        <button
          key={item}
          type="button"
          title={localeNames[item]}
          aria-label={localeNames[item]}
          aria-pressed={locale === item}
          onClick={() => setLocale(item)}
          className={`min-w-8 rounded-full px-1.5 py-1 text-[0.66rem] font-extrabold tracking-wide transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:min-w-9 sm:text-xs ${
            locale === item ? "bg-foreground text-background shadow-sm" : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
