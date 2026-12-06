"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { services } from "@/lib/services";
import { ArrowIcon, ServiceIcon } from "./Icons";
import { Badge } from "./ui";

/**
 * Carrousel des services : carte centrale nette, cartes voisines floues.
 * Navigation : flèches, clic sur une carte voisine, glisser (tactile/souris), clavier ← →.
 */
export function ServicesCarousel() {
  const n = services.length;
  const [index, setIndex] = useState(0);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false); // survol / focus / doigt posé
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false); // pause manuelle (bouton)
  const running = !hover && inView && !paused;

  const go = useCallback((dir: number) => setIndex((i) => (i + dir + n) % n), [n]);

  // Décalage circulaire le plus court entre la carte i et la carte active
  const offsetOf = (i: number) => {
    let d = i - index;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  // Défilement automatique uniquement quand le carrousel est à l'écran
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    const onVis = () => document.hidden && setInView(false);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  useEffect(() => {
    // précharge les visuels voisins
    [index - 1, index + 1].forEach((i) => {
      const img = new window.Image();
      img.src = services[(i + n) % n].image.src;
    });
  }, [index, n]);

  return (
    <div
      ref={rootRef}
      className="relative select-none"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setHover(false)}
      onTouchStart={() => setHover(true)}
      onTouchEnd={() => setTimeout(() => setHover(false), 2500)}
      role="region"
      aria-roledescription="carrousel"
      aria-label="Nos services"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onPointerDown={(e) => (drag.current = { x: e.clientX, moved: false })}
      onPointerUp={(e) => {
        if (!drag.current) return;
        const dx = e.clientX - drag.current.x;
        if (Math.abs(dx) > 50) {
          drag.current.moved = true;
          go(dx < 0 ? 1 : -1);
        }
        setTimeout(() => (drag.current = null), 0);
      }}
    >
      {/* Piste : toutes les cartes dans la même cellule de grille, décalées en X */}
      <div className="grid overflow-hidden py-6 [touch-action:pan-y]">
        {services.map((s, i) => {
          const off = offsetOf(i);
          const active = off === 0;
          const visible = Math.abs(off) <= 1;
          return (
            <article
              key={s.slug}
              aria-hidden={!active}
              aria-roledescription="diapositive"
              aria-label={`${i + 1} sur ${n} : ${s.title}`}
              onClickCapture={(e) => {
                if (drag.current?.moved) {
                  e.preventDefault();
                  e.stopPropagation();
                } else if (!active) {
                  e.preventDefault();
                  e.stopPropagation();
                  setIndex(i);
                }
              }}
              className={`col-start-1 row-start-1 w-[84%] justify-self-center transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] sm:w-[66%] lg:w-[64%] xl:w-[60%] [--step:103%] sm:[--step:106%] lg:[--step:104%] ${
                visible ? "" : "pointer-events-none"
              } ${active ? "z-10" : "z-0 cursor-pointer"}`}
              style={{
                transform: `translateX(calc(${off} * var(--step))) scale(${active ? 1 : 0.9})`,
                opacity: active ? 1 : visible ? 0.45 : 0,
                filter: active ? "none" : "blur(6px) saturate(0.6)",
              }}
            >
              <div
                className={`group flex h-full flex-col overflow-hidden rounded-card bg-ash transition-shadow duration-700 lg:grid lg:grid-cols-[1.05fr_1fr] ${
                  active ? "shadow-[0_40px_80px_-40px_rgb(14_143_163_/_0.55)] ring-1 ring-cyan/25" : ""
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-ink lg:aspect-auto lg:h-full lg:min-h-[400px]">
                  <Image
                    src={s.image.src}
                    alt={s.image.alt}
                    fill
                    draggable={false}
                    sizes="(min-width:1024px) 34vw, (min-width:640px) 66vw, 84vw"
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 grid h-12 w-12 place-items-center rounded-xl bg-ink-deep/85 text-cyan backdrop-blur">
                    <ServiceIcon name={s.icon} className="h-6 w-6" />
                  </span>
                  <span className="absolute right-3 top-3 rounded-full bg-ink-deep/70 px-2.5 py-1 font-mono text-[12px] text-canvas backdrop-blur">
                    {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="heading text-[26px] sm:text-[30px] lg:text-[34px]">{s.title}</h3>
                    {s.badge && <Badge>{s.badge}</Badge>}
                  </div>
                  <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.16em] text-cyan-deep">{s.family}</p>
                  <p className="mt-3 line-clamp-3 text-[16px] leading-relaxed text-ink-soft">{s.intro}</p>
                  <ul className="mt-4 hidden space-y-1.5 border-t border-mist pt-4 lg:block">
                    {s.items.slice(0, 3).map((it) => (
                      <li key={it} className="flex gap-3 text-[14px] text-ink">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan shadow-[0_0_6px_var(--color-cyan)]" />
                        <span className="line-clamp-1">{it}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services/${s.slug}`}
                    tabIndex={active ? 0 : -1}
                    draggable={false}
                    aria-label={`Découvrir : ${s.title}`}
                    className="group/btn mt-auto inline-flex w-fit items-center gap-4 pt-6"
                  >
                    {/* Bouton double pastille : or derrière, marine devant */}
                    <span className="relative flex h-12 w-[68px] items-center">
                      <span className="absolute left-0 h-12 w-12 rounded-full bg-gold shadow-gold transition-transform duration-300 group-hover/btn:-translate-x-1" />
                      <span className="absolute right-0 grid h-12 w-12 place-items-center rounded-full bg-ink text-canvas transition-all duration-300 group-hover/btn:translate-x-1 group-hover/btn:bg-cyan group-hover/btn:text-ink-deep">
                        <ArrowIcon className="h-5 w-5 rotate-45" />
                      </span>
                    </span>
                    <span className="text-[15px] font-medium underline-offset-4 group-hover/btn:underline">Découvrir</span>
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Flèches */}
      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Service précédent"
        className="absolute left-1 top-[30%] z-20 lg:top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-ink text-canvas transition-all hover:scale-105 hover:bg-cyan hover:text-ink-deep hover:shadow-cyan sm:left-2 sm:h-14 sm:w-14"
      >
        <ArrowIcon className="h-5 w-5 -rotate-[135deg]" />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Service suivant"
        className="absolute right-1 top-[30%] z-20 lg:top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-ink text-canvas transition-all hover:scale-105 hover:bg-cyan hover:text-ink-deep hover:shadow-cyan sm:right-2 sm:h-14 sm:w-14"
      >
        <ArrowIcon className="h-5 w-5 rotate-45" />
      </button>

      {/* Indicateurs : la pastille active se remplit, puis passe à la suivante */}
      <div className="mt-4 flex items-center justify-center gap-4">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choisir un service">
          {services.map((s, i) => (
            <button
              key={s.slug}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={s.title}
              onClick={() => setIndex(i)}
              className={`relative h-2 overflow-hidden rounded-full transition-all duration-500 ${
                i === index ? "w-12 bg-mist" : "w-2 bg-mist hover:bg-ink-soft"
              }`}
            >
              {i === index && (
                <span
                  key={index}
                  onAnimationEnd={() => go(1)}
                  className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-cyan shadow-[0_0_10px_var(--color-cyan)] carousel-progress"
                  style={{ animationPlayState: running ? "running" : "paused" }}
                />
              )}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-label={paused ? "Reprendre le défilement automatique" : "Mettre en pause le défilement automatique"}
          className="grid h-8 w-8 place-items-center rounded-full text-ink-soft ring-1 ring-mist transition-colors hover:bg-ink hover:text-canvas"
        >
          {paused ? (
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></svg>
          )}
        </button>
      </div>
    </div>
  );
}
