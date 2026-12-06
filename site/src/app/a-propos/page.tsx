import type { Metadata } from "next";
import { reasons, values } from "@/lib/services";
import { MethodSteps } from "@/components/blocks";
import Image from "next/image";
import { Button, PageHero, SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "À propos — vision, valeurs et méthode",
  description:
    "ELYONTECH accompagne les organisations qui veulent protéger ce qui compte : expertise terrain, rigueur documentaire et un interlocuteur unique au Sénégal.",
};

const problems = [
  "Des systèmes de sécurité posés par plusieurs prestataires, sans compatibilité entre eux.",
  "Une infrastructure réseau mal conçue, qui limite la fiabilité des équipements.",
  "Un manque de suivi des véhicules et des actifs mobiles.",
  "Des startups en croissance sans démarche structurée de qualité, hygiène, sécurité et environnement.",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos"
        image={{ src: "/images/technicien-materiel.jpg", alt: "Technicien ELYONTECH fixant un équipement réseau" }}
        title="Protéger ce qui compte, fiabiliser ce qui fonctionne"
        text="ELYONTECH accompagne les organisations qui veulent protéger ce qui compte et fiabiliser leur fonctionnement."
      />

      <section className="container-x pb-24 sm:pb-32">
        <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <div className="rounded-card border border-mist p-7 sm:p-10">
            <p className="eyebrow mb-6 !text-[12px]">Notre équipe</p>
            <p className="heading text-[26px] sm:text-[34px]">
              Une expertise de terrain en installation, câblage et configuration, alliée à une rigueur documentaire :
              chaque intervention est suivie d’un rapport technique clair.
            </p>
          </div>
          <div className="relative min-h-[320px] overflow-hidden rounded-card bg-ink">
            <Image src="/images/ingenieur-terrain.jpg" alt="Ingénieur en casque de chantier sur un site technique" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover object-top" />
          </div>
        </div>
      </section>

      <section className="container-x pb-24 sm:pb-32">
        <SectionHeader label="Vision" index="01" />
        <div className="grid gap-12 pt-12 lg:grid-cols-2 lg:gap-20">
          <h2 className="heading text-[36px] sm:text-[48px]">
            Devenir le partenaire technique de référence des organisations
          </h2>
          <p className="text-lg text-ink-soft">
            Celles qui souhaitent protéger leurs biens, leurs personnes et leurs activités, avec un interlocuteur unique
            du câblage jusqu’à la conformité.
          </p>
        </div>
        <div className="mt-14">
          <p className="eyebrow mb-5 !text-[12px] !text-ink-soft">Ce que nous résolvons</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {problems.map((p, i) => (
              <li key={p} className="flex gap-5 rounded-card bg-ash p-6">
                <span className="text-[13px] tabular-nums text-ink-soft">0{i + 1}</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x pb-24 sm:pb-32">
        <SectionHeader label="Nos valeurs" index="02" />
        <div className="grid gap-4 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <article key={v.title} className="flex min-h-[240px] flex-col justify-between rounded-card border border-mist p-7">
              <span className="text-[13px] tabular-nums text-ink-soft">({String(i + 1).padStart(2, "0")})</span>
              <div>
                <h3 className="heading text-[28px]">
                  {v.title}
                  
                </h3>
                <p className="mt-3 text-ink-soft">{v.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container-x pb-24 sm:pb-32">
        <SectionHeader label="Méthode de travail" index="03" />
        <div className="grid gap-12 pt-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="heading text-[36px] sm:text-[48px]">
              Cinq étapes, zéro zone d’ombre
            </h2>
            <p className="mt-6 max-w-md text-ink-soft">
              De l’audit sur site à la maintenance, vous savez à chaque instant où en est votre projet.
            </p>
          </div>
          <div className="rounded-card bg-ash p-4 sm:p-8">
            <MethodSteps />
          </div>
        </div>
      </section>

      <section className="container-x pb-24 sm:pb-32">
        <SectionHeader label="Nos engagements" index="04" />
        <ul className="grid gap-3 pt-12 sm:grid-cols-2">
          {reasons.map((r) => (
            <li key={r} className="flex gap-4 rounded-card border border-mist p-6">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" />
              <span className="text-[17px]">{r}</span>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <Button href="/services" variant="ink">
            Voir nos services
          </Button>
        </div>
      </section>
    </>
  );
}
