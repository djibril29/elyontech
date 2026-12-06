import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getPost, posts, type Block } from "@/lib/blog";
import { getService } from "@/lib/services";
import { site } from "@/lib/site";
import { ServiceIcon } from "@/components/Icons";
import { Button, SectionHeader } from "@/components/ui";
import { PostCard } from "../page";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      images: [{ url: post.image.src, alt: post.image.alt }],
    },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const service = post.service ? getService(post.service) : undefined;
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  // Données structurées (Article + fil d'Ariane) pour les résultats Google
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      image: `${site.url}${post.image.src}`,
      inLanguage: "fr-SN",
      keywords: post.keywords.join(", "),
      author: { "@type": "Organization", name: site.name, url: site.url },
      publisher: { "@type": "Organization", name: site.name, url: site.url },
      mainEntityOfPage: `${site.url}/blog/${post.slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: site.url },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: `${site.url}/blog/${post.slug}` },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <article>
        <header className="container-x pt-32 sm:pt-40">
          <nav aria-label="Fil d’Ariane" className="mb-10 text-[14px] text-ink-soft">
            <Link href="/" className="hover:text-ink">
              Accueil
            </Link>
            <span className="mx-2">/</span>
            <Link href="/blog" className="hover:text-ink">
              Blog
            </Link>
            <span className="mx-2">/</span>
            <span className="text-ink">{post.category}</span>
          </nav>
          <div className="max-w-4xl">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-ink-soft">
              <span className="rounded-lg bg-ink px-2 py-0.5 text-[12px] font-medium uppercase tracking-[0.14em] text-cyan">
                {post.category}
              </span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{post.readingMinutes} min de lecture</span>
            </p>
            <h1 className="display mt-6 text-[40px] sm:text-[60px]">{post.title}</h1>
            <p className="mt-6 max-w-2xl text-lg text-ink-soft sm:text-xl">{post.description}</p>
          </div>
          <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-card bg-ink shadow-ink ring-1 ring-cyan/20 sm:aspect-[21/9]">
            <Image src={post.image.src} alt={post.image.alt} fill priority sizes="(min-width:1240px) 1200px, 100vw" className="object-cover" />
            <span className="hud-corner left-4 top-4 border-l-2 border-t-2" />
            <span className="hud-corner bottom-4 right-4 border-b-2 border-r-2" />
          </div>
        </header>

        <div className="container-x grid gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_320px] lg:gap-20">
          <div className="max-w-[68ch]">
            {post.body.map((b, i) => (
              <BlockView key={i} block={b} />
            ))}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative overflow-hidden rounded-card bg-ink-deep p-7 text-canvas shadow-[0_30px_60px_-30px_rgb(47_211_230_/_0.5)]">
              <div className="orb -right-16 -top-16 h-48 w-48 bg-cyan/30" />
              <p className="eyebrow relative !text-[12px] !text-cyan">Besoin d’un expert ?</p>
              <p className="heading relative mt-4 text-[24px]">Une visite technique et un devis clair, sans engagement.</p>
              <div className="relative mt-6 flex flex-col gap-3">
                <Button href={`/contact${service ? `?service=${service.slug}` : ""}`} variant="gold">
                  Demander un devis
                </Button>
                <a href={site.contact.phoneHref} className="text-[15px] text-canvas/75 underline-offset-4 hover:text-cyan hover:underline">
                  ou appelez le {site.contact.phone}
                </a>
              </div>
            </div>
            {service && (
              <Link
                href={`/services/${service.slug}`}
                className="glow-border mt-4 flex items-center gap-4 rounded-card border border-mist p-5"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-cyan">
                  <ServiceIcon name={service.icon} className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-[13px] text-ink-soft">Service lié</span>
                  <span className="font-medium">{service.title}</span>
                </span>
              </Link>
            )}
          </aside>
        </div>
      </article>

      <section className="container-x pb-24 sm:pb-32">
        <SectionHeader label="À lire aussi" index="+" />
        <div className="grid gap-6 pt-12 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p, i) => (
            <PostCard key={p.slug} post={p} delay={i * 100} />
          ))}
        </div>
      </section>
    </>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return <h2 className="heading mb-4 mt-12 text-[28px] first:mt-0 sm:text-[34px]">{block.text}</h2>;
    case "h3":
      return <h3 className="heading mb-3 mt-8 text-[22px]">{block.text}</h3>;
    case "p":
      return <p className="mb-5 text-[18px] leading-[1.7] text-ink/85">{block.text}</p>;
    case "ul":
      return (
        <ul className="mb-6 space-y-3">
          {block.items.map((it) => (
            <li key={it} className="flex gap-3 text-[18px] leading-[1.6] text-ink/85">
              <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan shadow-[0_0_8px_var(--color-cyan)]" />
              {it}
            </li>
          ))}
        </ul>
      );
    case "tip":
      return (
        <aside className="relative my-8 overflow-hidden rounded-card border border-cyan/40 bg-ink p-6 text-canvas shadow-cyan">
          <p className="eyebrow mb-2 !text-[11px] !text-cyan">Conseil ELYONTECH</p>
          <p className="text-[17px] leading-relaxed">{block.text}</p>
        </aside>
      );
  }
}
