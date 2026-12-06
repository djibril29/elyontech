"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Effets globaux, sans dépendance :
 * - apparition des éléments [data-reveal] au défilement (délai via la variable CSS --reveal-delay posée dans le JSX)
 * - halo cyan qui suit le pointeur sur les éléments .spotlight
 */
export function Effects() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const done = new WeakSet<Element>();

    const reveal = (el: HTMLElement) => {
      if (done.has(el)) return;
      done.add(el);
      const delay = parseFloat(getComputedStyle(el).getPropertyValue("--reveal-delay")) || 0;
      // Web Animations : n'écrit aucun attribut dans le DOM (pas de conflit d'hydratation React)
      el.animate([{}, { opacity: 1, translate: "0 0", scale: "1", filter: "blur(0px)" }], {
        duration: reduce ? 0 : 900,
        delay: reduce ? 0 : delay,
        easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
        fill: "forwards",
      });
    };

    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window) || reduce) {
      els.forEach(reveal);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            reveal(e.target as HTMLElement);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const onMove = (ev: PointerEvent) => {
      const el = (ev.target as Element | null)?.closest?.<HTMLElement>(".spotlight");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${ev.clientX - r.left}px`);
      el.style.setProperty("--my", `${ev.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  return null;
}
