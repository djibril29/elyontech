import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { site } from "@/lib/site";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import { AnimatedTitle, Eyebrow, TechBackdrop } from "@/components/ui";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact et devis — parlons de votre projet",
  description:
    "Demandez un devis à ELYONTECH : vidéosurveillance, contrôle d’accès, alarme, téléphonie IP, câblage réseau, GPS ou QHSE. Visite technique et proposition sur mesure au Sénégal.",
};

export default function ContactPage() {
  const c = site.contact;
  const items = [
    { icon: PhoneIcon, label: "Téléphone", value: c.phone, href: c.phoneHref },
    { icon: WhatsAppIcon, label: "WhatsApp", value: c.whatsapp, href: c.whatsappHref },
    { icon: MailIcon, label: "E-mail", value: c.email, href: `mailto:${c.email}` },
    { icon: PinIcon, label: "Adresse", value: c.address },
    { icon: ClockIcon, label: "Horaires", value: c.hours },
  ];

  return (
    <section className="relative isolate overflow-hidden">
      <TechBackdrop />
      <div className="container-x pb-24 pt-32 sm:pb-32 sm:pt-40">
      <Eyebrow className="mb-6">Contact / Devis</Eyebrow>
      <h1 className="display max-w-4xl text-[44px] sm:text-[80px] lg:text-[96px]">
        <AnimatedTitle text="Parlons de votre projet" delay={0.1} />
      </h1>
      <p
        data-reveal
        style={{ "--reveal-delay": "350ms" } as React.CSSProperties}
        className="mt-6 max-w-2xl text-lg text-ink-soft sm:mt-8 sm:text-xl"
      >
        Décrivez-nous votre besoin. Nous revenons vers vous rapidement pour planifier une visite technique et préparer
        votre devis.
      </p>

      <div className="mt-12 grid gap-6 sm:mt-16 lg:grid-cols-[1.6fr_1fr]">
        <Suspense fallback={<div className="min-h-[600px] rounded-card border border-mist" />}>
          <ContactForm />
        </Suspense>

        <aside className="overflow-hidden rounded-card bg-ash lg:self-start">
          <div className="relative aspect-[16/10] overflow-hidden bg-ink">
            <Image src="/images/telephonie-ip.jpg" alt="Conseillère ELYONTECH répondant au téléphone avec un casque" fill sizes="(min-width:1024px) 35vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/70 to-transparent" />
            <p className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-ink-deep/70 px-3 py-1.5 text-[13px] text-canvas backdrop-blur">
              <span className="h-2 w-2 animate-pulse-dot rounded-full bg-cyan shadow-[0_0_8px_var(--color-cyan)]" />
              Réponse rapide par téléphone et WhatsApp
            </p>
          </div>
          <div className="p-6 sm:p-8">
          <p className="eyebrow mb-6 !text-[12px]">Coordonnées</p>
          <ul className="divide-y divide-mist">
            {items.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4 py-4 first:pt-0">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-canvas">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-[13px] text-ink-soft">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener"
                      className="font-medium underline-offset-4 hover:underline"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="font-medium">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-4 border-t border-mist pt-5 text-[14px]">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} className="underline-offset-4 hover:underline">
                {s.label}
              </a>
            ))}
          </div>
          </div>
        </aside>
      </div>
      </div>
    </section>
  );
}
