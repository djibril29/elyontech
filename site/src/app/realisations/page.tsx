import type { Metadata } from "next";
import Image from "next/image";
import { realisations, testimonials } from "@/lib/realisations";
import { getService } from "@/lib/services";
import { DotField } from "@/components/DotField";
import { Badge, Button, PageHero, SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Réalisations — projets et références",
  description:
    "Projets de vidéosurveillance, contrôle d’accès, câblage réseau et tracking GPS réalisés par ELYONTECH au Sénégal.",
};

const shapes = ["chevron", "ring", "stack"] as const;

// Fiches d’attente affichées tant qu’aucune réalisation n’est publiée
const placeholders = [
  { label: "Vidéosurveillance", src: "/images/camera-exterieure.jpg" },
  { label: "Câblage réseau", src: "/images/baie-serveur.jpg" },
  { label: "Contrôle d’accès", src: "/images/controle-acces-biometrique.jpg" },
];

export default function RealisationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Réalisations"
        image={{ src: "/images/camera-exterieure.jpg", alt: "Caméra de surveillance extérieure installée" }}
        title="La preuve par le terrain"
        text="Chaque installation fait l’objet d’un dossier technique. Découvrez quelques-uns de nos projets."
      />

      <section className="container-x pb-24 sm:pb-32">
        <SectionHeader label="Projets" index="01" />
        {realisations.length > 0 ? (
          <div className="grid gap-6 pt-12 sm:grid-cols-2 lg:grid-cols-3">
            {realisations.map((r, i) => (
              <article key={r.title} className="overflow-hidden rounded-card bg-ash">
                <div className="relative aspect-[4/3] bg-ink">
                  {r.image ? (
                    <Image src={r.image} alt={r.title} fill className="object-cover" sizes="(min-width:1024px) 33vw, 100vw" />
                  ) : (
                    <DotField shape={shapes[i % 3]} tone="dark" className="absolute inset-0 h-full w-full p-6" />
                  )}
                </div>
                <div className="p-5">
                  <p className="text-[13px] text-ink-soft">
                    {r.sector}
                    {r.year ? ` · ${r.year}` : ""}
                  </p>
                  <h2 className="mt-1 text-[19px] font-medium">{r.title}</h2>
                  <p className="mt-2 line-clamp-3 text-[15px] text-ink-soft">{r.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {r.services.map((slug) => (
                      <Badge key={slug} tone="mist">
                        {getService(slug)?.title ?? slug}
                      </Badge>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid gap-6 pt-12 sm:grid-cols-2 lg:grid-cols-3">
            {placeholders.map((ph, i) => (
              <div
                key={ph.label}
                data-reveal
                style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}
                className="overflow-hidden rounded-card border border-mist bg-canvas"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                  <Image
                    src={ph.src}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                    className="scale-105 object-cover opacity-70 blur-[2px]"
                  />
                  <div className="tech-grid-dark absolute inset-0" />
                  <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-ink-deep/70 px-3 py-1 font-mono text-[12px] text-cyan backdrop-blur">
                    <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-cyan" />
                    BIENTÔT
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-[13px] text-ink-soft">{ph.label}</p>
                  <p className="mt-1 text-[19px] font-medium">Projet en cours de publication</p>
                  <p className="mt-2 text-[15px] text-ink-soft">
                    Photos, détails techniques et témoignage client arrivent très bientôt.
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {testimonials.length > 0 && (
        <section className="container-x pb-24 sm:pb-32">
          <SectionHeader label="Témoignages" index="02" />
          <div className="grid gap-4 pt-12 lg:grid-cols-2">
            {testimonials.map((t) => (
              <figure key={t.author} className="rounded-card border border-mist p-8">
                <blockquote className="heading text-[24px]">« {t.quote} »</blockquote>
                <figcaption className="mt-6 text-[15px] text-ink-soft">
                  <span className="font-medium text-ink">{t.author}</span> — {t.role}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="container-x pb-24 sm:pb-32">
        <div className="flex flex-col items-start gap-6 rounded-card bg-ash p-8 sm:flex-row sm:items-center sm:justify-between sm:p-12">
          <p className="heading max-w-xl text-[28px] sm:text-[36px]">Votre site pourrait être notre prochaine référence.</p>
          <Button href="/contact" variant="ink">
            Démarrer un projet
          </Button>
        </div>
      </section>
    </>
  );
}
