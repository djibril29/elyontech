import Image from "next/image";
import Link from "next/link";
import { reasons, services } from "@/lib/services";
import { sectors } from "@/lib/sectors";
import { MethodSteps } from "@/components/blocks";
import { ScrollConnect } from "@/components/ScrollConnect";
import { ServicesCarousel } from "@/components/ServicesCarousel";
import { CountUp } from "@/components/CountUp";
import { ArrowIcon, ServiceIcon } from "@/components/Icons";
import { AnimatedTitle, Button, Eyebrow, SectionHeader, TechBackdrop } from "@/components/ui";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <TechBackdrop />
        <div className="container-x pt-36 text-center sm:pt-44">
          <Eyebrow className="mb-8">Sécurité · Réseaux · GPS · QHSE</Eyebrow>
          <h1 className="display mx-auto max-w-5xl text-[52px] sm:text-[88px] lg:text-[112px]">
            <AnimatedTitle text="Sécurisez." delay={0.1} />{" "}
            <span className="word">
              <span className="glow-underline" style={{ "--d": "0.22s" } as React.CSSProperties}>
                Connectez.
              </span>
            </span>
            <br />
            <AnimatedTitle text="Maîtrisez." delay={0.34} />
          </h1>
          <p
            data-reveal
            style={{ "--reveal-delay": "450ms" } as React.CSSProperties}
            className="mx-auto mt-8 max-w-2xl text-lg text-ink-soft sm:text-xl"
          >
            ELYONTECH conçoit, installe et maintient vos systèmes de sécurité électronique, vos réseaux et vos outils de
            suivi, avec un interlocuteur unique.
          </p>
          <div data-reveal style={{ "--reveal-delay": "600ms" } as React.CSSProperties} className="mt-10 flex flex-wrap justify-center gap-3">
            <Button href="/contact" variant="gold">
              Demander un devis
            </Button>
            <Button href="/services" variant="outline">
              Découvrir nos services
            </Button>
          </div>
        </div>

        {/* Visuel principal façon écran de supervision */}
        <div className="container-x mt-16 sm:mt-24">
          <div
            data-reveal="scale"
            style={{ "--reveal-delay": "200ms" } as React.CSSProperties}
            className="relative aspect-[4/5] overflow-hidden rounded-card bg-ink shadow-[0_40px_90px_-40px_rgb(14_143_163_/_0.6)] ring-1 ring-cyan/20 sm:aspect-[21/9]"
          >
            <Image
              src="/images/technicien-baie-brassage.jpg"
              alt="Technicien ELYONTECH raccordant des câbles dans une baie de brassage"
              fill
              priority
              sizes="(min-width:1240px) 1200px, 100vw"
              className="scroll-zoom object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/75 via-ink-deep/10 to-ink-deep/30" />
            <div className="tech-grid-dark absolute inset-0 opacity-60" />
            {/* Ligne de balayage */}
            <span className="absolute inset-x-0 h-px animate-scan bg-cyan shadow-[0_0_18px_3px_var(--color-cyan)]" />
            {/* Coins de viseur */}
            <span className="hud-corner left-5 top-5 border-l-2 border-t-2" />
            <span className="hud-corner right-5 top-5 border-r-2 border-t-2" />
            <span className="hud-corner bottom-5 left-5 border-b-2 border-l-2" />
            <span className="hud-corner bottom-5 right-5 border-b-2 border-r-2" />
            {/* Indicateurs HUD */}
            <div className="absolute left-8 top-8 flex items-center gap-2 rounded-full bg-ink-deep/60 px-3 py-1.5 font-mono text-[12px] tracking-wider text-canvas backdrop-blur">
              <span className="h-2 w-2 animate-pulse-dot rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]" />
              LIVE · SITE 01
            </div>
            <div className="absolute right-8 top-8 hidden rounded-full bg-ink-deep/60 px-3 py-1.5 font-mono text-[12px] tracking-wider text-cyan backdrop-blur sm:block">
              RÉSEAU ● 100% OPÉRATIONNEL
            </div>
            <div className="absolute bottom-8 left-8 right-8 flex flex-wrap gap-2">
              {["Installation", "Câblage", "Configuration", "Rapport d’intervention"].map((t, i) => (
                <span
                  key={t}
                  className="rounded-[48px] border border-canvas/20 bg-canvas/10 px-4 py-2 text-[14px] font-medium text-canvas backdrop-blur-md"
                  style={{ animationDelay: `${i * 0.2}s` }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bandeau défilant des expertises */}
      <section aria-label="Nos expertises" className="relative mt-20 overflow-hidden border-y border-mist bg-canvas py-5 sm:mt-28">
        <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
          {[...services, ...services].map((s, i) => (
            <span key={i} className="flex items-center gap-3 whitespace-nowrap text-[18px] font-medium sm:text-[22px]">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-cyan">
                <ServiceIcon name={s.icon} className="h-4.5 w-4.5" />
              </span>
              {s.title}
              <span aria-hidden="true" className="ml-6 h-1.5 w-1.5 rotate-45 bg-gold" />
            </span>
          ))}
        </div>
        <span className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-canvas to-transparent" />
        <span className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-canvas to-transparent" />
      </section>

      {/* (01) L’OFFRE — effet de révélation au défilement */}
      <div className="container-x pt-24 sm:pt-32">
        <SectionHeader label="Notre offre" index="01" />
      </div>
      <ScrollConnect />

      {/* (02) SERVICES */}
      <section className="container-x pb-24 pt-16 sm:pb-32 sm:pt-24">
        <SectionHeader label="Services" index="02" />
        <div data-reveal className="mx-auto max-w-3xl py-14 text-center sm:py-20">
          <h2 className="heading text-[36px] sm:text-[48px]">Sept expertises, un seul contrat.</h2>
          <p className="mt-5 text-ink-soft">
            Sécurité électronique, réseaux et communication, suivi GPS et management QHSE : choisissez un service ou
            combinez-les.
          </p>
        </div>
        <div className="-mx-5 sm:mx-0">
          <ServicesCarousel />
        </div>
        <div data-reveal className="mt-10 flex justify-center">
          <Button href="/services" variant="outline">
            Tous les services en détail
          </Button>
        </div>
      </section>

      {/* (03) MÉTHODE — section sombre futuriste */}
      <section className="relative isolate overflow-hidden bg-ink-deep py-24 text-canvas sm:py-32">
        <TechBackdrop variant="dark" />
        <div className="container-x">
          <SectionHeader label="Notre méthode" index="03" tone="light" />
          <div className="grid gap-12 pt-12 lg:grid-cols-2 lg:gap-16">
            <div data-reveal className="lg:sticky lg:top-32 lg:self-start">
              <h2 className="heading text-[36px] sm:text-[48px]">Chaque projet commence par une visite technique.</h2>
              <p className="mt-6 max-w-md text-canvas/65">
                Une démarche en cinq étapes, de l’audit sur site à la maintenance, avec un rapport technique clair à
                chaque intervention.
              </p>
              <div className="relative mt-10 aspect-[4/3] max-w-md overflow-hidden rounded-card ring-1 ring-cyan/25 shadow-[0_30px_70px_-30px_rgb(47_211_230_/_0.5)]">
                <Image
                  src="/images/technicien-cablage.jpg"
                  alt="Technicien raccordant des câbles réseau"
                  fill
                  sizes="(min-width:1024px) 28rem, 100vw"
                  className="object-cover"
                />
                <span className="hud-corner left-3 top-3 border-l-2 border-t-2" />
                <span className="hud-corner bottom-3 right-3 border-b-2 border-r-2" />
              </div>
              <div className="mt-8">
                <Button href="/a-propos" variant="ghost-light">
                  Qui sommes-nous
                </Button>
              </div>
            </div>
            <MethodSteps tone="dark" />
          </div>
        </div>
      </section>

      {/* SUR LE TERRAIN — mosaïque photo */}
      <section className="container-x py-24 sm:py-32">
        <div className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] lg:grid-cols-4">
          <figure
            data-reveal="scale"
            className="group relative col-span-2 row-span-2 overflow-hidden rounded-card bg-ash shadow-ink"
          >
            <Image
              src="/images/ingenieur-terrain.jpg"
              alt="Ingénieur en casque de chantier sur un site technique"
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover object-top transition-transform duration-1000 group-hover:scale-105"
            />
            <figcaption className="absolute bottom-4 left-4 flex items-center gap-2 rounded-[48px] bg-canvas/85 px-4 py-2 text-[14px] font-medium backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_8px_var(--color-cyan)]" />
              Des équipes sur le terrain
            </figcaption>
          </figure>
          <MosaicImg src="/images/fibre-optique.jpg" alt="Connecteurs de fibre optique raccordés sur un panneau" delay={100} />
          <MosaicImg src="/images/camera-exterieure.jpg" alt="Caméra de surveillance extérieure fixée sous un auvent" delay={200} />
          <div
            data-reveal
            style={{ "--reveal-delay": "300ms" } as React.CSSProperties}
            className="relative col-span-2 flex flex-col justify-between overflow-hidden rounded-card bg-ink p-6 text-canvas"
          >
            <div className="orb -bottom-20 -right-10 h-56 w-56 bg-cyan/30" />
            <p className="eyebrow relative !text-[12px] !text-cyan">Notre matériel</p>
            <p className="heading relative text-[24px] sm:text-[30px]">
              Caméras IP, lecteurs biométriques, centrales d’alarme, baies et fibre : du matériel professionnel, posé
              proprement et documenté.
            </p>
          </div>
        </div>
      </section>

      {/* (04) SECTEURS */}
      <section className="container-x pb-24 sm:pb-32">
        <SectionHeader label="Secteurs" index="04" />
        <div className="pt-12">
          <h2 data-reveal className="heading max-w-3xl text-[36px] sm:text-[48px]">
            Des solutions pensées pour votre activité.
          </h2>
          <ul className="mt-12 border-t border-mist">
            {sectors.map((s, i) => (
              <li key={s.slug} data-reveal style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}>
                <Link
                  href={`/secteurs#${s.slug}`}
                  className="group relative isolate grid grid-cols-[auto_1fr_auto] items-center gap-6 overflow-hidden border-b border-mist py-6 sm:px-4"
                >
                  {/* Remplissage qui glisse au survol */}
                  <span className="absolute inset-0 -z-10 origin-left scale-x-0 bg-ink transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  <span className="w-8 font-mono text-[13px] text-ink-soft transition-colors group-hover:text-cyan">
                    0{i + 1}
                  </span>
                  <span className="heading text-[22px] transition-all duration-500 group-hover:translate-x-2 group-hover:text-canvas sm:text-[32px]">
                    {s.title}
                  </span>
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-mist transition-all duration-500 group-hover:rotate-45 group-hover:border-cyan group-hover:bg-cyan group-hover:text-ink-deep group-hover:shadow-[0_0_20px_var(--color-cyan)]">
                    <ArrowIcon className="h-4 w-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* (05) POURQUOI */}
      <section className="container-x pb-24 sm:pb-32">
        <SectionHeader label="Pourquoi ELYONTECH" index="05" />
        <div className="grid gap-3 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <StatTile value={services.length} label="services intégrés" delay={0} />
          <StatTile value={1} label="interlocuteur unique" delay={100} />
          <StatTile value={5} label="étapes de méthode" delay={200} />
          <div
            data-reveal
            style={{ "--reveal-delay": "300ms" } as React.CSSProperties}
            className="group relative min-h-[190px] overflow-hidden rounded-card bg-ink shadow-ink"
          >
            <Image
              src="/images/technicien-materiel.jpg"
              alt="Technicien fixant un équipement réseau à la visseuse"
              fill
              sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
          </div>
        </div>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {reasons.map((r, i) => (
            <li
              key={r}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
              className="spotlight glow-border flex gap-4 overflow-hidden rounded-card border border-mist bg-canvas p-6"
            >
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan shadow-[0_0_10px_var(--color-cyan)]" />
              <span className="text-[17px]">{r}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function MosaicImg({ src, alt, delay = 0 }: { src: string; alt: string; delay?: number }) {
  return (
    <div
      data-reveal="scale"
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
      className="group relative overflow-hidden rounded-card bg-ash shadow-ink"
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width:1024px) 25vw, 50vw"
        className="object-cover transition-transform duration-1000 group-hover:scale-110"
      />
    </div>
  );
}

function StatTile({ value, label, delay }: { value: number; label: string; delay: number }) {
  return (
    <div
      data-reveal
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
      className="spotlight glow-border relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-card bg-ash p-6 sm:aspect-[4/3]"
    >
      <span className="display relative text-[88px] leading-none sm:text-[104px]">
        <CountUp to={value} />
      </span>
      <span className="relative flex items-center gap-2 text-[17px] font-medium">
        <span className="h-px w-6 bg-cyan-deep" />
        {label}
      </span>
    </div>
  );
}
