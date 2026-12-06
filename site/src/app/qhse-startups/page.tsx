import type { Metadata } from "next";
import { getService } from "@/lib/services";
import Image from "next/image";
import { CheckIcon } from "@/components/Icons";
import { Badge, Button, SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "QHSE pour startups — qualité, hygiène, sécurité, environnement",
  description:
    "Structurez votre démarche QHSE dès le départ, sans alourdir votre organisation : diagnostic, procédures, formation et préparation ISO 9001, 45001, 14001 au Sénégal.",
};

const steps = [
  { title: "Diagnostic initial", text: "État des lieux de vos pratiques et évaluation des risques propres à votre activité." },
  { title: "Procédures utiles", text: "Des procédures et documents simples, réellement utilisables par vos équipes." },
  { title: "Sensibilisation", text: "Formation des équipes pour que la démarche vive au quotidien." },
  {
    title: "Préparation aux exigences",
    text: "Clients, investisseurs et normes ISO 9001, 45001, 14001 : vous êtes prêts quand on vous le demande.",
  },
];

const benefits = [
  { title: "Rassurer vos investisseurs", text: "Une organisation structurée est un signal fort lors d’une levée de fonds." },
  { title: "Gagner des marchés", text: "Répondre aux exigences QHSE des grands comptes et des appels d’offres." },
  { title: "Protéger vos équipes", text: "Identifier les risques avant qu’ils ne deviennent des incidents." },
  { title: "Grandir sans alourdir", text: "Une démarche souple et progressive, à la mesure de votre croissance." },
];

export default function QhsePage() {
  const qhse = getService("management-qhse")!;
  return (
    <>
      <section className="container-x pb-16 pt-36 sm:pb-24 sm:pt-44">
        <div className="mb-6 flex items-center gap-3">
          <p className="eyebrow">QHSE pour startups</p>
          <Badge>Nouveau</Badge>
        </div>
        <h1 className="display max-w-5xl text-[44px] sm:text-[72px] lg:text-[88px]">
          La rigueur d’un grand groupe, la souplesse d’une startup
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-ink-soft sm:text-xl">{qhse.intro}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/contact?service=management-qhse" variant="gold">
            Être accompagné
          </Button>
          <Button href="#etapes" variant="outline">
            Voir les étapes
          </Button>
        </div>
      </section>

      <section className="container-x pb-24 sm:pb-32">
        <div className="grid gap-3 lg:grid-cols-[1.2fr_1fr]">
          <div className="relative min-h-[300px] overflow-hidden rounded-card bg-ash">
            <Image src="/images/equipe-qhse.jpg" alt="Équipe de startup en réunion de travail" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-end rounded-card bg-ink px-6 py-12 text-canvas sm:px-10">
            <p className="eyebrow !text-canvas/60 mb-5">Q · H · S · E</p>
            <p className="heading text-[30px] sm:text-[40px]">
              Qualité, hygiène, sécurité et environnement : posez les bases dès maintenant, plutôt que de les reconstruire
              plus tard.
            </p>
          </div>
        </div>
      </section>

      <section id="etapes" className="container-x pb-24 sm:pb-32">
        <SectionHeader label="Les étapes" index="01" />
        <ol className="grid gap-4 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="flex min-h-[260px] flex-col justify-between rounded-card bg-ash p-7">
              <span className="display text-[64px] leading-none">
                {i + 1}
                
              </span>
              <div>
                <h3 className="heading text-[22px]">{s.title}</h3>
                <p className="mt-2 text-[15px] text-ink-soft">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-x pb-24 sm:pb-32">
        <SectionHeader label="Bénéfices" index="02" />
        <div className="grid gap-12 pt-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <h2 className="heading text-[36px] sm:text-[48px]">
            Une démarche qui sert votre croissance
          </h2>
          <ul className="divide-y divide-mist border-y border-mist">
            {benefits.map((b) => (
              <li key={b.title} className="flex gap-5 py-6">
                <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold text-ink">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-[19px] font-medium">{b.title}</h3>
                  <p className="mt-1 text-ink-soft">{b.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x pb-24 sm:pb-32">
        <SectionHeader label="Normes visées" index="03" />
        <div className="grid gap-4 pt-12 sm:grid-cols-3">
          {[
            ["ISO 9001", "Management de la qualité"],
            ["ISO 45001", "Santé et sécurité au travail"],
            ["ISO 14001", "Management environnemental"],
          ].map(([code, label]) => (
            <div key={code} className="rounded-card border border-mist p-7">
              <p className="heading text-[34px]">{code}</p>
              <p className="mt-2 text-ink-soft">{label}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-2xl text-[14px] text-ink-soft">
          Offre en cours de déploiement : contactez-nous pour faire partie des premières startups accompagnées.
        </p>
      </section>
    </>
  );
}
