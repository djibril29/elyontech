import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/services";
import { ServiceDetail } from "@/components/blocks";
import { ServiceIcon } from "@/components/Icons";
import { Button, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services — contrôle d’accès, vidéosurveillance, réseau, GPS, QHSE",
  description:
    "Contrôle d’accès, vidéosurveillance, alarme intrusion, téléphonie IP, câblage réseau, tracking GPS et management QHSE au Sénégal : sept services, un seul prestataire.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        image={{ src: "/images/baie-serveur.jpg", alt: "Câbles réseau raccordés dans une baie serveur" }}
        title="Sept services, un seul interlocuteur"
        text="Chaque service peut être déployé seul ou combiné aux autres, dans un même contrat de maintenance."
      >
        <Button href="/contact" variant="gold">
          Demander un devis
        </Button>
      </PageHero>

      {/* Sommaire */}
      <nav aria-label="Sommaire des services" className="container-x pb-16">
        <ul className="flex flex-wrap gap-2">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`#${s.slug}`}
                className="inline-flex items-center gap-2 rounded-[48px] border border-mist py-2 pl-2.5 pr-4 text-[15px] transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
              >
                <ServiceIcon name={s.icon} className="h-4.5 w-4.5" />
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {services.map((s, i) => (
        <section key={s.slug} id={s.slug} className="border-t border-mist">
          <div className="container-x py-20 sm:py-28">
            <ServiceDetail service={s} index={i} />
            <Link
              href={`/services/${s.slug}`}
              className="mt-8 inline-block text-[15px] text-ink-soft underline decoration-mist underline-offset-4 hover:text-ink hover:decoration-ink"
            >
              Page dédiée : {s.title}
            </Link>
          </div>
        </section>
      ))}
    </>
  );
}
