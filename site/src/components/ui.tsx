import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "./Icons";

type BtnProps = {
  href: string;
  children: React.ReactNode;
  variant?: "gold" | "ink" | "outline" | "light" | "ghost-light";
  className?: string;
};

/**
 * Bouton pilule avec pastille fléchée.
 * gold        → action principale (devis), ombre dorée + reflet
 * ink         → action secondaire, lueur cyan au survol
 * outline     → contour bleu marine
 * light       → sur fond sombre
 * ghost-light → contour clair sur fond sombre
 */
export function Button({ href, children, variant = "ink", className = "" }: BtnProps) {
  const styles = {
    gold: "bg-gold text-ink shadow-gold hover:shadow-gold-lg hover:-translate-y-0.5",
    ink: "bg-ink text-canvas hover:-translate-y-0.5 hover:shadow-cyan",
    outline: "border border-ink text-ink hover:bg-ink hover:text-canvas",
    light: "bg-canvas text-ink hover:-translate-y-0.5 hover:shadow-cyan",
    "ghost-light": "border border-canvas/25 text-canvas hover:border-cyan hover:shadow-cyan",
  }[variant];
  const dot = {
    gold: "bg-ink text-gold",
    ink: "bg-canvas text-ink group-hover:bg-cyan",
    outline: "bg-ink text-canvas group-hover:bg-cyan group-hover:text-ink",
    light: "bg-ink text-canvas",
    "ghost-light": "bg-canvas text-ink group-hover:bg-cyan",
  }[variant];
  const isExternal = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  const cls = `shine group inline-flex items-center gap-3 rounded-[44px] py-1.5 pl-1.5 pr-5 text-[15px] font-medium tracking-[0.01em] transition-all duration-300 ${styles} ${className}`;
  const inner = (
    <>
      <span
        className={`relative grid h-8 w-8 place-items-center rounded-full transition-all duration-300 group-hover:rotate-45 ${dot}`}
      >
        <ArrowIcon className="h-4 w-4" />
      </span>
      <span className="relative">{children}</span>
    </>
  );
  return isExternal ? (
    <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener">
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** Libellé en capitales espacées précédé d'un point cyan « en ligne ». */
export function Eyebrow({ children, tone = "ink", className = "" }: { children: React.ReactNode; tone?: "ink" | "light"; className?: string }) {
  return (
    <p className={`eyebrow inline-flex items-center gap-3 ${tone === "light" ? "!text-canvas/70" : ""} ${className}`}>
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan shadow-[0_0_10px_var(--color-cyan)]" />
      </span>
      {children}
    </p>
  );
}

/** En-tête de section : pastille + libellé, numéro, filet avec une pointe cyan. */
export function SectionHeader({ label, index, tone = "ink" }: { label: string; index: string; tone?: "ink" | "light" }) {
  const light = tone === "light";
  return (
    <div data-reveal className={`relative pb-4 ${light ? "text-canvas" : "text-ink"}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span
            className={`grid h-6 w-6 place-items-center rounded-full ${light ? "bg-cyan text-ink-deep" : "bg-ink text-canvas"}`}
          >
            <ArrowIcon className="h-3.5 w-3.5" />
          </span>
          <span className="eyebrow !text-current">{label}</span>
        </div>
        <span className="font-mono text-[14px] tabular-nums opacity-80">[{index}]</span>
      </div>
      <span className={`absolute bottom-0 left-0 h-px w-full ${light ? "bg-canvas/15" : "bg-mist"}`} />
      <span className="absolute bottom-0 left-0 h-px w-1/3 bg-gradient-to-r from-cyan to-transparent" />
    </div>
  );
}

export function Badge({ children, tone = "gold" }: { children: React.ReactNode; tone?: "gold" | "mist" | "cyan" }) {
  const t = {
    gold: "bg-gold text-ink",
    mist: "border border-mist text-ink-soft",
    cyan: "bg-cyan/15 text-cyan-deep ring-1 ring-cyan/40",
  }[tone];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-0.5 text-[12px] font-medium uppercase tracking-[0.14em] ${t}`}>
      {children}
    </span>
  );
}

/** Titre découpé mot à mot, chaque mot glisse depuis le bas. */
export function AnimatedTitle({ text, delay = 0, step = 0.07 }: { text: string; delay?: number; step?: number }) {
  return (
    <>
      {text.split(" ").map((w, i, arr) => (
        <span key={i} className="word">
          <span style={{ "--d": `${delay + i * step}s` } as React.CSSProperties}>
            {w}
            {i < arr.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </>
  );
}

/** Fond futuriste : grille technique + halos cyan / or. */
export function TechBackdrop({ variant = "light" }: { variant?: "light" | "dark" }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className={`absolute inset-0 ${variant === "dark" ? "tech-grid-dark" : "tech-grid"}`} />
      <div className="orb -left-24 top-10 h-80 w-80 bg-cyan/25" />
      <div className="orb right-[-6rem] top-40 h-96 w-96 bg-gold/20 [animation-delay:-6s]" />
    </div>
  );
}

/** Hero de page intérieure — avec photo optionnelle (à droite sur grand écran, dessous sur mobile). */
export function PageHero({
  eyebrow,
  title,
  text,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  image?: { src: string; alt: string };
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden">
      <TechBackdrop />
      <div
        className={`container-x pb-14 pt-32 sm:pb-20 sm:pt-40 ${
          image ? "grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14" : ""
        }`}
      >
        <div>
          <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
          <h1
            className={`display max-w-5xl text-[40px] sm:text-[64px] ${image ? "lg:text-[72px]" : "lg:text-[88px]"}`}
          >
            <AnimatedTitle text={title} delay={0.1} />
          </h1>
          {text && (
            <p
              data-reveal
              style={{ "--reveal-delay": "350ms" } as React.CSSProperties}
              className="mt-6 max-w-2xl text-lg text-ink-soft sm:mt-8 sm:text-xl"
            >
              {text}
            </p>
          )}
          {children && (
            <div
              data-reveal
              style={{ "--reveal-delay": "500ms" } as React.CSSProperties}
              className="mt-8 flex flex-wrap gap-3 sm:mt-10"
            >
              {children}
            </div>
          )}
        </div>
        {image && (
          <div
            data-reveal="scale"
            style={{ "--reveal-delay": "250ms" } as React.CSSProperties}
            className="relative aspect-[4/3] overflow-hidden rounded-card bg-ink shadow-[0_40px_80px_-40px_rgb(14_143_163_/_0.6)] ring-1 ring-cyan/20 lg:aspect-[4/5]"
          >
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/50 via-transparent to-transparent" />
            <span className="absolute inset-x-0 h-px animate-scan bg-cyan shadow-[0_0_16px_3px_var(--color-cyan)]" />
            <span className="hud-corner left-4 top-4 border-l-2 border-t-2" />
            <span className="hud-corner right-4 top-4 border-r-2 border-t-2" />
            <span className="hud-corner bottom-4 left-4 border-b-2 border-l-2" />
            <span className="hud-corner bottom-4 right-4 border-b-2 border-r-2" />
          </div>
        )}
      </div>
    </section>
  );
}
