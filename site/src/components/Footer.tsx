import Link from "next/link";
import { nav, site } from "@/lib/site";
import { services } from "@/lib/services";
import { LogoMark } from "./Logo";
import { Button, Eyebrow, TechBackdrop } from "./ui";

export function Footer() {
  const year = 2026;
  return (
    <footer className="relative isolate overflow-hidden bg-ink-deep text-canvas">
      <TechBackdrop variant="dark" />
      {/* Bandeau devis — présent sur chaque page */}
      <div className="container-x border-b border-canvas/10 py-20 sm:py-28">
        <Eyebrow tone="light" className="mb-6">Contact / Devis</Eyebrow>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <h2 data-reveal className="display max-w-3xl text-[44px] sm:text-[72px]">
            Parlons de votre projet
          </h2>
          <div className="flex flex-col gap-4 lg:items-end">
            <p className="max-w-sm text-canvas/70">
              Une visite technique, une proposition claire, un seul interlocuteur — du câblage jusqu’à la conformité.
            </p>
            <Button href="/contact" variant="gold">
              Demander un devis
            </Button>
          </div>
        </div>
      </div>

      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-3" aria-label="ELYONTECH — accueil">
            <LogoMark className="h-11 w-11 text-canvas drop-shadow-[0_0_14px_rgb(47_211_230_/_0.45)]" />
            <span className="text-[15px] font-semibold tracking-[0.32em]">ELYONTECH</span>
          </Link>
          <p className="mt-6 max-w-xs text-[15px] text-canvas/60">
            Sécurité électronique · Réseaux et communication · Suivi GPS · QHSE
          </p>
        </div>

        <FooterCol title="Navigation">
          {nav.map((n) => (
            <FooterLink key={n.href} href={n.href}>
              {n.label}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Services">
          {services.map((s) => (
            <FooterLink key={s.slug} href={`/services/${s.slug}`}>
              {s.title}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Coordonnées">
          <li>
            <a href={site.contact.phoneHref} className="hover:text-gold">
              {site.contact.phone}
            </a>
          </li>
          <li>
            <a href={`mailto:${site.contact.email}`} className="hover:text-gold">
              {site.contact.email}
            </a>
          </li>
          <li>{site.contact.address}</li>
          <li>{site.contact.hours}</li>
          <li className="flex gap-4 pt-2">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} className="underline-offset-4 hover:text-gold hover:underline">
                {s.label}
              </a>
            ))}
          </li>
        </FooterCol>
      </div>

      <div className="container-x flex flex-col gap-3 border-t border-canvas/10 py-6 pb-24 text-[13px] text-canvas/50 sm:flex-row sm:justify-between sm:pb-6">
        <p>© {year} ELYONTECH. Tous droits réservés.</p>
        <Link href="/mentions-legales" className="hover:text-canvas">
          Mentions légales
        </Link>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow !text-canvas/50 mb-5 !text-[12px]">{title}</p>
      <ul className="space-y-2.5 text-[15px] text-canvas/85">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="transition-colors hover:text-gold">
        {children}
      </Link>
    </li>
  );
}
