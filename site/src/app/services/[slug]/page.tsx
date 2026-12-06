import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, services } from "@/lib/services";
import { sectors } from "@/lib/sectors";
import { MethodSteps, ServiceCard, ServiceDetail } from "@/components/blocks";
import { Button, SectionHeader } from "@/components/ui";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: `${service.title} au Sénégal`,
    description: `${service.intro} ELYONTECH : ${service.keyword}, installation, maintenance et rapports d’intervention.`,
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const index = services.indexOf(service);
  const related = services.filter((s) => s.slug !== slug).slice(0, 3);
  const forSectors = sectors.filter((s) => s.services.includes(slug));

  return (
    <>
      <div className="container-x pt-32 sm:pt-40">
        <nav aria-label="Fil d’Ariane" className="mb-10 text-[14px] text-ink-soft">
          <Link href="/" className="hover:text-ink">
            Accueil
          </Link>
          <span className="mx-2">/</span>
          <Link href="/services" className="hover:text-ink">
            Services
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink">{service.title}</span>
        </nav>
        <ServiceDetail service={service} index={index} headingLevel="h1" />
      </div>

      {forSectors.length > 0 && (
        <section className="container-x pt-24 sm:pt-32">
          <SectionHeader label="Pour qui" index="01" />
          <ul className="flex flex-wrap gap-2 pt-10">
            {forSectors.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/secteurs#${s.slug}`}
                  className="inline-block rounded-[48px] border border-mist px-5 py-2.5 transition-colors hover:border-ink"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="container-x pt-24 sm:pt-32">
        <SectionHeader label="Déroulement" index="02" />
        <div className="grid gap-12 pt-12 lg:grid-cols-2 lg:gap-16">
          <h2 className="heading text-[36px] sm:text-[48px]">
            Comment se passe votre projet {service.title.toLowerCase()}
            
          </h2>
          <div className="rounded-card bg-ash p-4 sm:p-8">
            <MethodSteps />
          </div>
        </div>
      </section>

      <section className="container-x py-24 sm:py-32">
        <SectionHeader label="Autres services" index="03" />
        <div className="grid gap-4 pt-12 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((s) => (
            <ServiceCard key={s.slug} service={s} index={services.indexOf(s)} />
          ))}
        </div>
        <div className="mt-10">
          <Button href="/services" variant="outline">
            Tous les services
          </Button>
        </div>
      </section>
    </>
  );
}
