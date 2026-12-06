import Link from "next/link";
import Image from "next/image";
import { method, services, type ServiceItem as Service } from "@/lib/services";
import { ArrowIcon, CheckIcon, ServiceIcon } from "./Icons";
import { Badge, Button } from "./ui";

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      data-reveal
      style={{ "--reveal-delay": `${(index % 4) * 90}ms` } as React.CSSProperties}
      className="spotlight glow-border group relative flex flex-col overflow-hidden rounded-card border border-mist bg-canvas hover:border-transparent"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ink">
        <Image
          src={service.image.src}
          alt={service.image.alt}
          fill
          sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
          className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:opacity-80"
        />
        {/* Voile cyan + ligne de balayage au survol */}
        <span className="absolute inset-0 bg-gradient-to-t from-ink-deep/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute inset-x-0 top-0 hidden h-px bg-cyan shadow-[0_0_14px_2px_var(--color-cyan)] group-hover:block group-hover:animate-scan" />
        <span className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-canvas/90 text-ink backdrop-blur transition-all duration-300 group-hover:bg-cyan group-hover:shadow-[0_0_20px_var(--color-cyan)]">
          <ServiceIcon name={service.icon} className="h-5 w-5" />
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-ink-deep/70 px-2 py-0.5 font-mono text-[12px] tabular-nums text-canvas backdrop-blur">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="relative z-[2] flex-1 p-5 pb-14 sm:p-6 sm:pb-14">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <h3 className="heading text-[24px]">{service.title}</h3>
          {service.badge && <Badge>{service.badge}</Badge>}
        </div>
        <p className="text-[15px] leading-relaxed text-ink-soft">{service.short}</p>
      </div>
      <span className="absolute bottom-5 right-5 z-[2] grid h-8 w-8 place-items-center rounded-full border border-mist transition-all duration-300 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-cyan">
        <ArrowIcon className="h-4 w-4" />
      </span>
    </Link>
  );
}

export function ServicesGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((s, i) => (
        <ServiceCard key={s.slug} service={s} index={i} />
      ))}
      <Link
        href="/contact"
        data-reveal
        style={{ "--reveal-delay": "270ms" } as React.CSSProperties}
        className="shine group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-card bg-gold p-6 text-ink shadow-gold transition-all duration-500 hover:-translate-y-1 hover:shadow-gold-lg sm:p-7"
      >
        <span aria-hidden="true" className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-ink/15" />
        <span aria-hidden="true" className="absolute -right-6 -top-6 h-28 w-28 rounded-full border border-ink/15" />
        <span className="eyebrow relative">Un projet ?</span>
        <div className="relative">
          <p className="heading text-[28px]">Combinez plusieurs services dans un seul contrat.</p>
          <span className="mt-5 inline-flex items-center gap-2 text-[15px] font-medium">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-gold transition-transform group-hover:rotate-45">
              <ArrowIcon className="h-4 w-4" />
            </span>
            Demander un devis
          </span>
        </div>
      </Link>
    </div>
  );
}

/** Les 5 étapes, reliées par une ligne lumineuse. tone="dark" pour les sections sombres. */
export function MethodSteps({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <ol className="relative space-y-3">
      <span
        aria-hidden="true"
        className="absolute bottom-6 left-[29px] top-6 w-px bg-gradient-to-b from-cyan via-cyan/50 to-gold shadow-[0_0_12px_var(--color-cyan)]"
      />
      {method.map((step, i) => (
        <li
          key={step.title}
          data-reveal
          style={{ "--reveal-delay": `${i * 110}ms` } as React.CSSProperties}
          className={`group relative flex items-center gap-4 rounded-[44px] border py-2 pl-2 pr-6 transition-all duration-300 ${
            dark
              ? "border-canvas/10 bg-canvas/[0.04] backdrop-blur hover:border-cyan/60 hover:bg-canvas/[0.07] hover:shadow-cyan"
              : "border-mist bg-canvas hover:border-cyan hover:shadow-cyan"
          }`}
        >
          <span
            className={`relative grid h-11 w-11 shrink-0 place-items-center rounded-full font-mono text-[15px] tabular-nums transition-all duration-300 group-hover:bg-cyan group-hover:text-ink-deep group-hover:shadow-[0_0_22px_var(--color-cyan)] ${
              dark ? "bg-ink-deep text-cyan ring-1 ring-cyan/40" : "bg-ink text-canvas"
            }`}
          >
            0{i + 1}
          </span>
          <div className="py-1">
            <p className="font-medium">{step.title}</p>
            <p className={`text-[14px] ${dark ? "text-canvas/60" : "text-ink-soft"}`}>{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Section détaillée d'un service : titre, intro, prestations, bouton devis. */
export function ServiceDetail({ service, index, headingLevel = "h2" }: { service: Service; index: number; headingLevel?: "h1" | "h2" }) {
  const H = headingLevel;
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <div>
        <div className="mb-6 flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-cyan shadow-[0_0_24px_-4px_var(--color-cyan)]">
            <ServiceIcon name={service.icon} className="h-6 w-6" />
          </span>
          <span className="eyebrow !text-ink-soft !text-[12px]">{service.family}</span>
          {service.badge && <Badge>{service.badge}</Badge>}
        </div>
        <H className="display text-[44px] sm:text-[60px]">
          {service.title}
        </H>
        <p className="mt-6 max-w-lg text-lg text-ink-soft">{service.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={`/contact?service=${service.slug}`} variant="gold">
            Demander un devis
          </Button>
        </div>
      </div>
      <div data-reveal="scale" className="overflow-hidden rounded-card bg-ash shadow-ink">
        <div className="relative aspect-[16/9] bg-mist">
          <Image
            src={service.image.src}
            alt={service.image.alt}
            fill
            sizes="(min-width:1024px) 50vw, 100vw"
            className="object-cover"
            priority={headingLevel === "h1"}
          />
          <span className="hud-corner left-4 top-4 border-l-2 border-t-2" />
          <span className="hud-corner right-4 top-4 border-r-2 border-t-2" />
          <span className="hud-corner bottom-4 left-4 border-b-2 border-l-2" />
          <span className="hud-corner bottom-4 right-4 border-b-2 border-r-2" />
        </div>
        <div className="p-6 sm:p-8">
        <p className="eyebrow mb-5 !text-[12px]">Nos prestations</p>
        <ul className="divide-y divide-mist">
          {service.items.map((item) => (
            <li key={item} className="flex gap-4 py-4 first:pt-0 last:pb-0">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-cyan">
                <CheckIcon className="h-3.5 w-3.5" />
              </span>
              <span className="text-[17px]">{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8 border-t border-mist pt-5 text-[13px] tabular-nums text-ink-soft">
          Service {String(index + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
        </p>
        </div>
      </div>
    </div>
  );
}
