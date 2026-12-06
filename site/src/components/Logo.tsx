import Link from "next/link";

/** Emblème ELYONTECH redessiné en SVG (arc marine + double chevron or). */
export function LogoMark({ className = "", withText = false }: { className?: string; withText?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" fill="none">
      <path
        d="M26.5 24 A38 38 0 1 0 73.5 24"
        stroke="currentColor"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M36 23.5 L50 8 L64 23.5 M31 41 L50 22 L69 41"
        stroke="var(--color-gold)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {withText && (
        <text
          x="50"
          y="58"
          textAnchor="middle"
          fontSize="9"
          fontWeight="700"
          letterSpacing="1.6"
          fill="currentColor"
          fontFamily="var(--font-inter), sans-serif"
        >
          ELYONTECH
        </text>
      )}
    </svg>
  );
}

export function Logo({ tone = "ink" }: { tone?: "ink" | "light" }) {
  return (
    <Link
      href="/"
      className={`group flex items-center gap-2.5 ${tone === "light" ? "text-canvas" : "text-ink"}`}
      aria-label="ELYONTECH — accueil"
    >
      <LogoMark className="h-9 w-9 transition-transform duration-500 group-hover:-translate-y-0.5" />
      <span className="text-[15px] font-semibold tracking-[0.32em]">ELYONTECH</span>
    </Link>
  );
}
