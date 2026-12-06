"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./Icons";
import { Logo } from "./Logo";
import { Button } from "./ui";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Ferme le menu à chaque changement de page
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const links = nav.filter((n) => n.href !== "/contact");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        open
          ? "bg-transparent"
          : scrolled
            ? "border-b border-ink/10 bg-canvas/75 shadow-[0_10px_40px_-20px_rgb(27_43_66_/_0.35)] backdrop-blur-xl backdrop-saturate-150"
            : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-x relative z-[2] flex h-[68px] items-center justify-between gap-4 sm:h-[72px]">
        <div className={open ? "[&_a]:!text-canvas" : ""}>
          <Logo />
        </div>

        <nav aria-label="Navigation principale" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {links.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-2 text-[15px] transition-colors hover:bg-ink/5 hover:text-ink ${
                    isActive(item.href) ? "text-ink" : "text-ink-soft"
                  }`}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <span
                      className="absolute inset-x-3.5 -bottom-0.5 h-px bg-cyan shadow-[0_0_8px_var(--color-cyan)]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <span className={`hidden sm:block ${open ? "sm:hidden" : ""}`}>
            <Button href="/contact" variant="gold">
              Demander un devis
            </Button>
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`grid h-11 w-11 place-items-center rounded-full border transition-colors xl:hidden ${
              open ? "border-canvas/25 bg-canvas/10 text-canvas" : "border-mist bg-canvas/60 text-ink backdrop-blur"
            }`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 top-0 h-[1.6px] w-5 bg-current transition-transform duration-300 ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-[1.6px] w-5 bg-current transition-transform duration-300 ${
                  open ? "-translate-y-[5.5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Menu plein écran (mobile / tablette) */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[1] overflow-y-auto bg-ink-deep text-canvas transition-[opacity,visibility,clip-path] duration-500 xl:hidden ${
          open ? "visible opacity-100 [clip-path:circle(150%_at_100%_0)]" : "invisible opacity-0 [clip-path:circle(0%_at_100%_0)]"
        }`}
      >
        <div aria-hidden="true" className="tech-grid-dark pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="orb -right-24 top-24 h-80 w-80 bg-cyan/25" />
        <div aria-hidden="true" className="orb -left-24 bottom-10 h-72 w-72 bg-gold/15" />

        <nav aria-label="Navigation mobile" className="container-x relative flex min-h-full flex-col pb-10 pt-[96px]">
          <ul className="flex-1">
            {[{ label: "Accueil", href: "/" }, ...nav].map((item, i) => {
              const active = item.href === "/" ? pathname === "/" : isActive(item.href);
              return (
                <li
                  key={item.href}
                  className={`border-b border-canvas/10 transition-all duration-500 ${
                    open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                  }`}
                  style={{ transitionDelay: open ? `${120 + i * 50}ms` : "0ms" }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between gap-4 py-4 sm:py-5"
                  >
                    <span className="flex items-center gap-4">
                      <span className="font-mono text-[12px] text-cyan/80">{String(i + 1).padStart(2, "0")}</span>
                      <span
                        className={`heading text-[28px] transition-all duration-300 group-hover:translate-x-1 sm:text-[40px] ${
                          active ? "text-cyan" : ""
                        }`}
                      >
                        {item.label}
                      </span>
                    </span>
                    {active && <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_10px_var(--color-cyan)]" />}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div
            className={`mt-10 grid gap-3 transition-all duration-500 sm:grid-cols-3 ${open ? "opacity-100" : "opacity-0"}`}
            style={{ transitionDelay: open ? "550ms" : "0ms" }}
          >
            <Button href="/contact" variant="gold" className="justify-start">
              Demander un devis
            </Button>
            <a
              href={site.contact.phoneHref}
              className="flex items-center gap-3 rounded-[44px] border border-canvas/20 py-1.5 pl-1.5 pr-5 text-[15px] font-medium hover:border-cyan"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-canvas text-ink">
                <PhoneIcon className="h-4 w-4" />
              </span>
              {site.contact.phone}
            </a>
            <a
              href={site.contact.whatsappHref}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-3 rounded-[44px] border border-canvas/20 py-1.5 pl-1.5 pr-5 text-[15px] font-medium hover:border-[#25D366]"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#25D366] text-white">
                <WhatsAppIcon className="h-4 w-4" />
              </span>
              WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
