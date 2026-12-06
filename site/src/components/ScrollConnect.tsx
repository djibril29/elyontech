"use client";

import { useEffect, useRef, useState } from "react";
import { arguments_, services } from "@/lib/services";
import { ServiceIcon } from "./Icons";
import { LogoMark } from "./Logo";
import { Button } from "./ui";

/** Positions des équipements (en % du panneau) reliés au hub central. */
const NODES = [
  { x: 14, y: 16 },
  { x: 42, y: 9 },
  { x: 84, y: 14 },
  { x: 72, y: 32 },
  { x: 20, y: 40 },
  { x: 90, y: 44 },
  { x: 60, y: 52 },
  { x: 8, y: 58 },
  { x: 36, y: 60 },
  { x: 80, y: 62 },
];
const HUB = { x: 50, y: 32 };

const clamp = (v: number) => Math.min(1, Math.max(0, v));
/** Progression locale d'un élément entre `start` et `start + span` de la progression globale. */
const local = (p: number, start: number, span = 0.1) => clamp((p - start) / span);

/**
 * « Notre offre » : la page défile normalement ; à mesure que la section traverse l'écran,
 * les équipements apparaissent, les liaisons se tracent vers le hub, les paquets de données
 * circulent et les services s'empilent. Les blocs de texte s'allument au passage.
 */
export function ScrollConnect() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [p, setP] = useState(0);
  const [active, setActive] = useState(0);
  const [size, setSize] = useState({ w: 600, h: 500 });

  // Taille réelle du panneau → SVG en pixels (traits nets, tracé progressif fiable)
  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      setSize({ w: Math.round(width), h: Math.round(height) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setP(1);
      return;
    }
    const desktop = window.matchMedia("(min-width: 1024px)");
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      let next = 0;
      if (desktop.matches && sectionRef.current) {
        // Grand écran : le panneau reste visible (sticky) pendant que le texte défile
        const r = sectionRef.current.getBoundingClientRect();
        const start = vh * 0.75;
        const end = r.height - vh * 0.75;
        next = clamp((start - r.top) / (start + end));
      } else if (panelRef.current) {
        // Mobile : progression liée au passage du panneau dans l'écran
        const r = panelRef.current.getBoundingClientRect();
        next = clamp((vh * 0.95 - r.top) / (vh * 0.95 - vh * 0.1 + r.height * 0.15));
      }
      setP((prev) => (Math.abs(prev - next) > 0.002 ? next : prev));

      // Bloc de texte actif = le plus proche du centre de l'écran
      let best = 0;
      let bestDist = Infinity;
      blockRefs.current.forEach((b, i) => {
        if (!b) return;
        const r = b.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - vh * 0.5);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActive(best);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    desktop.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      desktop.removeEventListener("change", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const { w, h } = size;
  const hub = { x: (HUB.x / 100) * w, y: (HUB.y / 100) * h };
  const hubOn = local(p, 0, 0.08);
  // Chaque équipement : apparition puis tracé de sa liaison, échelonnés entre 6 % et 66 %
  const nodeStart = (i: number) => 0.06 + (i / NODES.length) * 0.6;
  // Services : s'empilent entre 20 % et 95 %
  const revealed = Math.max(0, Math.min(services.length, Math.floor(((p - 0.2) / 0.75) * services.length) + 1));

  return (
    <section ref={sectionRef} aria-label="Notre offre" className="relative">
      <div className="container-x grid gap-10 pb-24 pt-10 sm:pb-32 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:pt-16">
        {/* Panneau des connexions (en premier sur mobile, collant à droite sur grand écran) */}
        <div className="lg:order-2">
          <div
            ref={panelRef}
            className="relative h-[62svh] max-h-[560px] min-h-[380px] overflow-hidden rounded-card bg-ash ring-1 ring-ink/5 lg:sticky lg:top-28 lg:h-[calc(100svh-9rem)] lg:max-h-[680px]"
          >
            <div className="tech-grid absolute inset-0 opacity-70" />
            {/* Halo qui grandit avec la progression */}
            <div
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/25 blur-3xl transition-[width,height] duration-300"
              style={{ left: `${HUB.x}%`, top: `${HUB.y}%`, width: `${120 + p * 320}px`, height: `${120 + p * 320}px` }}
            />

            <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
              {NODES.map((n, i) => {
                const x = (n.x / 100) * w;
                const y = (n.y / 100) * h;
                const len = Math.hypot(x - hub.x, y - hub.y);
                const lp = local(p, nodeStart(i) + 0.03, 0.08); // tracé de la liaison
                const path = `M${x},${y} L${hub.x},${hub.y}`;
                return (
                  <g key={i}>
                    {/* Liaison qui se trace de l'équipement vers le hub */}
                    <line
                      x1={x}
                      y1={y}
                      x2={x + (hub.x - x) * lp}
                      y2={y + (hub.y - y) * lp}
                      stroke="var(--color-ink)"
                      strokeOpacity={0.18}
                      strokeWidth={1.5}
                    />
                    {/* Flux de données une fois connecté */}
                    <path
                      d={path}
                      fill="none"
                      stroke="var(--color-cyan-deep)"
                      strokeWidth={1.6}
                      strokeDasharray="4 8"
                      className="data-flow"
                      style={{ opacity: lp >= 1 ? 0.8 : 0, transition: "opacity .6s" }}
                    />
                    {/* Paquet de données qui voyage vers le hub */}
                    {lp >= 1 && (
                      <circle r={3} fill="var(--color-cyan)" style={{ filter: "drop-shadow(0 0 4px var(--color-cyan))" }}>
                        <animateMotion
                          dur={`${1.6 + (len / 400) * 1.2}s`}
                          begin={`${(i % 4) * 0.35}s`}
                          repeatCount="indefinite"
                          path={path}
                        />
                      </circle>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Hub central */}
            <div
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${HUB.x}%`, top: `${HUB.y}%`, opacity: 0.4 + hubOn * 0.6 }}
            >
              <span className="absolute inset-0 animate-ping rounded-full bg-cyan/30 [animation-duration:2.4s]" />
              <span
                className="relative grid h-16 w-16 place-items-center rounded-full bg-canvas sm:h-20 sm:w-20"
                style={{
                  boxShadow: `0 0 0 ${4 + p * 8}px rgb(47 211 230 / ${0.08 + p * 0.1}), 0 0 ${20 + p * 40}px rgb(47 211 230 / ${0.25 + p * 0.4})`,
                }}
              >
                <LogoMark className="h-10 w-10 text-ink sm:h-12 sm:w-12" />
              </span>
            </div>

            {/* Équipements */}
            {NODES.map((n, i) => {
              const np = local(p, nodeStart(i), 0.05);
              const on = np > 0;
              const svc = i < services.length ? services[i] : null;
              return (
                <span
                  key={i}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${n.x}%`, top: `${n.y}%` }}
                  aria-hidden="true"
                >
                  <span
                    className={`grid place-items-center rounded-full bg-ink text-cyan transition-transform duration-500 ease-[cubic-bezier(0.3,1.6,0.5,1)] ${
                      svc ? "h-9 w-9 sm:h-11 sm:w-11" : "h-5 w-5 sm:h-6 sm:w-6"
                    }`}
                    style={{
                      transform: `scale(${on ? 1 : 0})`,
                      boxShadow: local(p, nodeStart(i) + 0.03, 0.08) >= 1 ? "0 0 0 4px rgb(47 211 230 / .18), 0 8px 20px -6px rgb(14 143 163 / .6)" : "none",
                    }}
                  >
                    {svc && <ServiceIcon name={svc.icon} className="h-4 w-4 sm:h-5 sm:w-5" />}
                  </span>
                  {i === 4 && (
                    <span
                      className="absolute -right-1 -top-1 block h-3.5 w-3.5 rounded-full bg-gold shadow-gold transition-transform delay-200 duration-500 sm:h-4 sm:w-4"
                      style={{ transform: `scale(${on ? 1 : 0})` }}
                    />
                  )}
                  {on && (
                    <span className="absolute inset-0 animate-ping rounded-full bg-cyan/40 [animation-fill-mode:forwards] [animation-iteration-count:1]" />
                  )}
                </span>
              );
            })}

            {/* Services qui s'empilent */}
            <div className="absolute bottom-4 left-4 right-4 h-[150px] sm:bottom-6 sm:left-6 sm:right-auto sm:w-[340px]">
              {services.map((s, i) => {
                const slot = revealed - 1 - i; // 0 = dernier révélé (en bas)
                const shown = i < revealed && slot < 3;
                return (
                  <div
                    key={s.slug}
                    className={`absolute bottom-0 left-0 right-0 flex items-center gap-3 rounded-[48px] py-2 pl-2 pr-5 transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
                      slot === 0 ? "bg-canvas shadow-[0_12px_30px_-12px_rgb(27_43_66_/_0.35)]" : "bg-ash/90 ring-1 ring-ink/5"
                    }`}
                    style={{
                      transform: `translateY(${shown ? -slot * 52 : 40}px) scale(${shown ? 1 - slot * 0.04 : 0.95})`,
                      opacity: shown ? 1 - slot * 0.3 : 0,
                    }}
                    aria-hidden={!shown}
                  >
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${
                        slot === 0 ? "bg-ink text-cyan" : "bg-ink/90 text-canvas"
                      }`}
                    >
                      <ServiceIcon name={s.icon} className="h-4.5 w-4.5" />
                    </span>
                    <span className="truncate text-[16px] font-medium sm:text-[17px]">{s.title}</span>
                    {slot === 0 && (
                      <span className="ml-auto h-2 w-2 shrink-0 animate-pulse-dot rounded-full bg-cyan shadow-[0_0_8px_var(--color-cyan)]" />
                    )}
                  </div>
                );
              })}
            </div>

            <span className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-canvas/85 px-3 py-1 font-mono text-[11px] text-ink-soft backdrop-blur">
              <span className="relative h-1 w-10 overflow-hidden rounded-full bg-mist">
                <span className="absolute inset-y-0 left-0 bg-cyan-deep" style={{ width: `${p * 100}%` }} />
              </span>
              {Math.round(p * 100)
                .toString()
                .padStart(3, "0")}
              % CONNECTÉ
            </span>
          </div>
        </div>

        {/* Blocs de texte : défilent normalement et s'allument au passage */}
        <div className="relative lg:order-1 lg:py-[18vh]">
          <div className="relative flex flex-col gap-12 sm:gap-16 lg:gap-[22vh]">
            {/* Rail de progression */}
            <span className="absolute bottom-2 left-[15px] top-2 hidden w-px bg-mist sm:block" />
            <span
              className="absolute left-[15px] top-2 hidden w-px bg-cyan shadow-[0_0_8px_var(--color-cyan)] sm:block"
              style={{ height: `calc((100% - 1rem) * ${p})` }}
            />
            {arguments_.map((a, i) => {
              const on = i === active || p === 1;
              return (
                <div
                  key={a.title}
                  ref={(el) => {
                    blockRefs.current[i] = el;
                  }}
                  className="relative transition-all duration-700 ease-out sm:pl-14"
                  style={{ opacity: on ? 1 : 0.35 }}
                >
                  <span
                    className={`absolute left-0 top-1 hidden h-8 w-8 place-items-center rounded-full font-mono text-[12px] transition-all duration-500 sm:grid ${
                      on ? "bg-ink text-cyan shadow-[0_0_0_6px_rgb(47_211_230_/_0.15)]" : "bg-ash text-ink-soft ring-1 ring-mist"
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <p className="eyebrow mb-3 font-mono !tracking-[0.2em] text-cyan-deep sm:hidden">0{i + 1} / 0{arguments_.length}</p>
                  <h2 className="heading text-[32px] sm:text-[44px] lg:text-[52px]">{a.title}.</h2>
                  <p className="mt-3 max-w-lg text-[17px] text-ink-soft sm:mt-5 sm:text-xl">{a.text}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-10 sm:pl-14">
            <Button href="/a-propos" variant="ink">
              Notre approche
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
