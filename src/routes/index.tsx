import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Sparkles, Wheat } from "lucide-react";

import { CanIllustration } from "@/components/can-illustration";
import { flavorOrder, type BenefitIcon } from "@/lib/content";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "hÄppi Club — Soda, but better" },
      { name: "description", content: "A playful Swedish soda concept with high fiber, no added sugar and four colorful flavors." },
      { property: "og:title", content: "hÄppi Club — Soda, but better" },
      { property: "og:description", content: "Big flavor, feel-good fizz and no added sugar. Explore the colorful world of hÄppi Club." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const benefitIcons = {
  fiber: Wheat,
  sugar: ShieldCheck,
  bubbles: Sparkles,
} satisfies Record<BenefitIcon, typeof Wheat>;

function HomePage() {
  const { copy } = useLanguage();

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div className="texture-dots absolute inset-0 -z-20 opacity-35" />
        <div className="absolute -right-24 -top-24 -z-10 size-80 rounded-full bg-secondary/25 blur-3xl sm:size-[32rem]" />
        <div className="absolute -bottom-32 -left-24 -z-10 size-80 rounded-full bg-primary/15 blur-3xl sm:size-[30rem]" />
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="relative z-10 text-center lg:text-left">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-primary">
              <Sparkles className="size-4" />
              {copy.home.eyebrow}
            </div>
            <h1 className="font-display text-[clamp(3.6rem,13vw,7.4rem)] font-extrabold leading-[0.84] tracking-[-0.075em]">
              Soda,<br /><span className="text-primary">but better</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8 lg:mx-0">
              {copy.home.pitch}
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Link to="/smaker" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 font-extrabold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                {copy.home.explore}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/" hash="club" className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-foreground/15 bg-card px-7 py-3 font-extrabold text-foreground transition-all hover:-translate-y-0.5 hover:border-foreground/30 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                {copy.home.join}
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-bold text-foreground/70 sm:text-sm lg:justify-start">
              <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-primary" />{copy.home.highFiber}</span>
              <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-accent" />{copy.home.noAddedSugar}</span>
            </div>
          </div>

          <div className="relative mx-auto h-[360px] w-full max-w-[32rem] sm:h-[440px] lg:h-[520px]" aria-label="hÄppi Club flavor cans">
            <div className="absolute left-1/2 top-1/2 size-[19rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/45 sm:size-[26rem]" />
            <div className="absolute left-1/2 top-1/2 size-[15rem] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-foreground/15 sm:size-[22rem]" />
            <div className="absolute -left-1 top-20 w-[43%] max-w-52 -rotate-12 sm:left-2 sm:top-24">
              <CanIllustration flavor="elderflower" label={copy.flavors.elderflower.name} className="animate-float-delayed h-auto w-full drop-shadow-2xl" />
            </div>
            <div className="absolute -right-1 top-16 w-[43%] max-w-52 rotate-12 sm:right-2 sm:top-20">
              <CanIllustration flavor="pineapple" label={copy.flavors.pineapple.name} className="animate-float h-auto w-full drop-shadow-2xl" />
            </div>
            <div className="group absolute left-1/2 top-1 z-10 w-[49%] max-w-60 -translate-x-1/2 -rotate-2 sm:top-3">
              <CanIllustration flavor="raspberry" label={copy.flavors.raspberry.name} className="h-auto w-full drop-shadow-2xl" />
            </div>
            <div className="absolute bottom-5 left-0 rotate-[-8deg] rounded-2xl border-2 border-foreground/10 bg-card px-4 py-2 font-display text-sm font-extrabold shadow-lg sm:bottom-12 sm:left-2 sm:text-base">
              {copy.home.highFiber} <span aria-hidden="true">✦</span>
            </div>
            <div className="absolute bottom-8 right-0 rotate-[7deg] rounded-2xl border-2 border-foreground/10 bg-secondary px-4 py-2 font-display text-sm font-extrabold text-secondary-foreground shadow-lg sm:bottom-16 sm:right-0 sm:text-base">
              {copy.home.noAddedSugar} <span aria-hidden="true">♡</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary">{copy.home.benefitsEyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-[-0.04em] sm:text-5xl">{copy.home.benefitsTitle}</h2>
          <p className="mt-4 leading-7 text-muted-foreground">{copy.home.benefitsIntro}</p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {copy.home.benefits.map((benefit, index) => {
            const Icon = benefitIcons[benefit.icon];
            const colors = ["bg-primary/10 text-primary", "bg-secondary/30 text-secondary-foreground", "bg-accent/35 text-accent-foreground"];
            return (
              <article key={benefit.title} className="rounded-[1.75rem] border border-foreground/10 bg-card p-6 sm:p-7">
                <div className={`mb-5 inline-flex size-12 items-center justify-center rounded-2xl ${colors[index] ?? colors[0]}`}>
                  <Icon className="size-6" strokeWidth={2.2} />
                </div>
                <h3 className="font-display text-xl font-extrabold">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{benefit.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-muted/65 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary">{copy.home.flavorsEyebrow}</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-[-0.04em] sm:text-5xl">{copy.home.flavorsTitle}</h2>
              <p className="mt-4 leading-7 text-muted-foreground">{copy.home.flavorsIntro}</p>
            </div>
            <Link to="/smaker" className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-foreground px-5 py-3 text-sm font-extrabold text-background transition-transform hover:-translate-y-0.5 sm:self-auto">
              {copy.home.allFlavors}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {flavorOrder.map((id) => (
              <Link key={id} to="/smaker" className="group rounded-[1.5rem] border border-foreground/10 bg-card p-3 transition-all hover:-translate-y-1 hover:shadow-lg sm:p-5">
                <CanIllustration flavor={id} label={copy.flavors[id].name} className="mx-auto h-40 w-auto sm:h-52" />
                <p className="mt-2 text-center font-display text-sm font-extrabold leading-tight sm:text-lg">{copy.flavors[id].shortName}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <div id="club" className="relative isolate scroll-mt-28 overflow-hidden rounded-[2rem] bg-primary px-6 py-10 text-primary-foreground sm:rounded-[2.5rem] sm:px-12 sm:py-14 lg:px-16">
          <div className="texture-dots absolute inset-0 -z-10 opacity-20" />
          <div className="absolute -right-14 -top-14 -z-10 size-52 rounded-full border-[2.5rem] border-primary-foreground/10" />
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary-foreground/75">{copy.home.clubEyebrow}</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-[-0.04em] sm:text-5xl">{copy.home.clubTitle}</h2>
            <p className="mt-5 leading-7 text-primary-foreground/85">{copy.home.clubText}</p>
            <p className="mt-4 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-3 text-sm font-semibold text-primary-foreground/90">{copy.home.clubNote}</p>
            <Link to="/smaker" className="group mt-6 inline-flex items-center gap-2 rounded-full bg-primary-foreground px-6 py-3.5 font-extrabold text-primary transition-transform hover:-translate-y-0.5">
              {copy.home.clubCta}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
