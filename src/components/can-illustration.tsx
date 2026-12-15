import type { CSSProperties } from "react";

import type { FlavorId } from "@/lib/content";

interface CanIllustrationProps {
  flavor: FlavorId;
  label: string;
  className?: string;
}

export function CanIllustration({ flavor, label, className = "" }: CanIllustrationProps) {
  const style = {
    "--can": `var(--flavor-${flavor})`,
    "--can-ink": `var(--flavor-${flavor}-ink)`,
    "--can-fruit": `var(--flavor-${flavor}-fruit)`,
  } as CSSProperties;

  return (
    <svg
      viewBox="0 0 280 360"
      role="img"
      aria-label={label}
      className={className}
      style={style}
    >
      <ellipse cx="140" cy="330" rx="82" ry="13" fill="currentColor" opacity="0.12" />
      <g className="origin-center transition-transform duration-500 group-hover:-rotate-2 group-hover:scale-[1.025]">
        <rect x="52" y="18" width="176" height="306" rx="54" fill="var(--can)" />
        <path d="M74 42C82 28 98 24 112 23H168C192 23 210 32 217 49" fill="none" stroke="var(--can-ink)" strokeWidth="3" opacity="0.18" />
        <ellipse cx="140" cy="35" rx="69" ry="18" fill="var(--muted)" stroke="var(--foreground)" strokeWidth="3" strokeOpacity="0.18" />
        <ellipse cx="140" cy="35" rx="43" ry="10" fill="none" stroke="var(--foreground)" strokeWidth="2" strokeOpacity="0.16" />
        <path d="M139 27h26c8 0 8 13 0 13h-26c-8 0-8-13 0-13Z" fill="var(--background)" stroke="var(--foreground)" strokeWidth="2" strokeOpacity="0.2" />
        <path d="M83 58c-9 48-9 182 0 231" fill="none" stroke="var(--background)" strokeWidth="10" strokeLinecap="round" opacity="0.28" />
        <path d="M193 58c9 48 9 182 0 231" fill="none" stroke="var(--can-ink)" strokeWidth="7" strokeLinecap="round" opacity="0.08" />
        <path d="M65 278c38 18 112 18 150 0v12c0 19-15 34-34 34H99c-19 0-34-15-34-34v-12Z" fill="var(--can-ink)" opacity="0.07" />
        <text x="140" y="148" textAnchor="middle" fill="var(--can-ink)" fontFamily="var(--font-heading)" fontSize="46" fontWeight="800" letterSpacing="-3">hÄppi</text>
        <text x="140" y="172" textAnchor="middle" fill="var(--can-ink)" fontFamily="var(--font-body)" fontSize="12" fontWeight="800" letterSpacing="5">CLUB</text>
        <path d="M104 192c9 12 18 18 36 18s27-6 36-18" fill="none" stroke="var(--can-ink)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="113" cy="188" r="3.5" fill="var(--can-ink)" />
        <circle cx="167" cy="188" r="3.5" fill="var(--can-ink)" />
        <g fill="var(--can-fruit)" stroke="var(--can-ink)" strokeWidth="2" strokeOpacity="0.22">
          <circle cx="108" cy="250" r="23" />
          <circle cx="144" cy="263" r="27" />
          <circle cx="177" cy="244" r="20" />
        </g>
        <path d="M143 230c4-14 14-20 29-17-4 13-13 20-29 17Z" fill="var(--accent)" stroke="var(--can-ink)" strokeWidth="2" strokeOpacity="0.25" />
        <path d="m196 94 4 10 10 4-10 4-4 10-4-10-10-4 10-4 4-10Z" fill="var(--can-ink)" opacity="0.72" />
        <circle cx="83" cy="105" r="6" fill="var(--can-ink)" opacity="0.35" />
        <circle cx="202" cy="187" r="4" fill="var(--can-ink)" opacity="0.35" />
      </g>
    </svg>
  );
}
