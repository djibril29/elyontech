import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { sectors } from "@/lib/sectors";
import { getService } from "@/lib/services";
import { ServiceIcon } from "@/components/Icons";
import { Button, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Secteurs — commerce, industrie, transport, éducation, santé, startups",
  description:
    "ELYONTECH accompagne commerces, industries, sociétés de transport, écoles, établissements de santé et startups au Sénégal avec des solutions de sécurité, réseau, GPS et QHSE.",
};

export default function SectorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Secteurs"
        image={{ src: "/images/secteur-industrie.jpg", alt: "Rayonnages de stockage dans un entrepôt" }}
        title="Chaque activité a ses risques. Nous les connaissons"
        text="Retrouvez les solutions que nous déployons le plus souvent dans votre secteur."
      />

      <section className="container-x pb-24 sm:pb-32">
        {/* Sommaire rapide */}
        <nav aria-label="Secteurs" className="-mx-5 mb-10 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            {sectors.map((s) => (
              <li key={s.slug}>
                <a
                  href={`#${s.slug}`}
                  className="block whitespace-nowrap rounded-[48px] border border-mist px-4 py-2 text-[14px] transition-colors hover:border-cyan hover:shadow-cyan"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-6 sm:space-y-8">
          {sectors.map((sector, i) => (
            <article
              key={sector.slug}
              id={sector.slug}
              data-reveal
              className="glow-border grid overflow-hidden rounded-card border border-mist bg-canvas lg:grid-cols-2"
            >
              <div className={`group relative aspect-[16/10] overflow-hidden bg-ink lg:aspect-auto lg:min-h-[380px] ${i % 2 ? "lg:order-2" : ""}`}>
                <Image
                  src={sector.image.src}
                  alt={sector.image.alt}
                  fill
                  sizes="(min-width:1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/60 via-transparent to-transparent" />
                <span className="absolute left-5 top-5 rounded-full bg-ink-deep/70 px-3 py-1 font-mono text-[12px] text-cyan backdrop-blur">
                  SECTEUR {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-10">
                <h2 className="heading text-[28px] sm:text-[38px]">{sector.title}</h2>
                <p className="mt-4 max-w-md text-ink-soft">{sector.text}</p>
                <p className="eyebrow mb-4 mt-8 !text-[12px] !text-ink-soft">Solutions recommandées</p>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {sector.services.map((slug) => {
                    const s = getService(slug);
                    if (!s) return null;
                    return (
                      <li key={slug}>
                        <Link
                          href={`/services/${slug}`}
                          className="group/s flex items-center gap-3 rounded-[44px] border border-mist bg-canvas py-2 pl-2 pr-4 text-[15px] transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
                        >
                          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ash text-ink transition-colors group-hover/s:bg-cyan">
                            <ServiceIcon name={s.icon} className="h-4 w-4" />
                          </span>
                          {s.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-6">
          <p className="text-lg">Votre secteur n’apparaît pas ?</p>
          <Button href="/contact" variant="ink">
            Parlons-en
          </Button>
        </div>
      </section>
    </>
  );
}
