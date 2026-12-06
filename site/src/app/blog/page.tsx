import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { formatDate, posts, type Post } from "@/lib/blog";
import { ArrowIcon } from "@/components/Icons";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Blog — conseils sécurité, réseau, GPS et QHSE",
  description:
    "Guides et conseils d’experts ELYONTECH : vidéosurveillance, contrôle d’accès, câblage réseau, tracking GPS et QHSE pour les entreprises au Sénégal.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const [featured, ...rest] = posts;
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Conseils d’experts pour protéger et connecter votre activité"
        text="Guides pratiques sur la sécurité électronique, les réseaux, le suivi GPS et le QHSE, écrits par nos techniciens."
      />

      <section className="container-x pb-24 sm:pb-32">
        {featured && (
          <Link
            href={`/blog/${featured.slug}`}
            data-reveal
            className="spotlight glow-border group grid overflow-hidden rounded-card border border-mist bg-canvas lg:grid-cols-[1.3fr_1fr]"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-ink lg:aspect-auto lg:min-h-[420px]">
              <Image
                src={featured.image.src}
                alt={featured.image.alt}
                fill
                priority
                sizes="(min-width:1024px) 60vw, 100vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <span className="absolute left-5 top-5 rounded-full bg-cyan px-3 py-1 text-[12px] font-medium uppercase tracking-[0.14em] text-ink-deep shadow-[0_0_20px_rgb(47_211_230_/_0.6)]">
                À la une
              </span>
            </div>
            <div className="relative z-[2] flex flex-col justify-between gap-8 p-7 sm:p-10">
              <Meta post={featured} />
              <div>
                <h2 className="heading text-[30px] sm:text-[40px]">{featured.title}</h2>
                <p className="mt-4 text-ink-soft">{featured.description}</p>
              </div>
              <ReadMore />
            </div>
          </Link>
        )}

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <PostCard key={p.slug} post={p} delay={(i % 3) * 100} />
          ))}
        </div>
      </section>
    </>
  );
}

export function PostCard({ post, delay = 0 }: { post: Post; delay?: number }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      data-reveal
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
      className="spotlight glow-border group flex flex-col overflow-hidden rounded-card border border-mist bg-canvas"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-ink">
        <Image
          src={post.image.src}
          alt={post.image.alt}
          fill
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
        />
      </div>
      <div className="relative z-[2] flex flex-1 flex-col gap-4 p-6">
        <Meta post={post} />
        <h3 className="heading text-[22px]">{post.title}</h3>
        <p className="line-clamp-3 text-[15px] text-ink-soft">{post.description}</p>
        <div className="mt-auto pt-2">
          <ReadMore />
        </div>
      </div>
    </Link>
  );
}

function Meta({ post }: { post: Post }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-ink-soft">
      <span className="rounded-lg bg-ink px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-cyan">
        {post.category}
      </span>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden="true">·</span>
      <span>{post.readingMinutes} min de lecture</span>
    </p>
  );
}

function ReadMore() {
  return (
    <span className="inline-flex items-center gap-2 text-[15px] font-medium">
      <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-canvas transition-all duration-300 group-hover:rotate-45 group-hover:bg-cyan group-hover:text-ink-deep">
        <ArrowIcon className="h-4 w-4" />
      </span>
      Lire l’article
    </span>
  );
}
