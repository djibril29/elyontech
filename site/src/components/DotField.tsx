/**
 * Visuels génératifs en grilles de pastilles — remplacent les rendus 3D de
 * dotconnect en attendant les photos de chantier. Les pastilles dorées dessinent
 * une forme (double chevron du logo, ondes radar, colonnes montantes).
 */
type Shape = "chevron" | "ring" | "stack";

type Props = {
  shape?: Shape;
  cols?: number;
  rows?: number;
  className?: string;
  tone?: "light" | "dark";
};

function segDist(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax;
  const dy = by - ay;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

function inShape(shape: Shape, x: number, y: number, aspect: number): number {
  // retourne 0 (hors forme) ou une intensité 0..1
  if (shape === "chevron") {
    const X = x * aspect;
    const c = aspect / 2;
    // demi-largeurs proportionnelles à la hauteur (chevrons à ~45°, comme le logo)
    const lines: [number, number, number, number][] = [
      [c - 0.36, 0.5, c, 0.12],
      [c, 0.12, c + 0.36, 0.5],
      [c - 0.48, 0.9, c, 0.42],
      [c, 0.42, c + 0.48, 0.9],
    ];
    const d = Math.min(...lines.map(([ax, ay, bx, by]) => segDist(X, y, ax, ay, bx, by)));
    return d < 0.045 ? 1 : d < 0.07 ? 0.45 : 0;
  }
  if (shape === "ring") {
    const d = Math.hypot((x - 0.5) * aspect, y - 0.55);
    const r = d / 0.5;
    const band = Math.abs((r * 3) % 1 - 0.5);
    if (d < 0.05) return 1;
    return r < 1 && band < 0.12 ? 1 - r * 0.5 : 0;
  }
  // stack : colonnes montantes vers la droite
  const col = Math.floor(x * 7);
  const h = 0.25 + (col / 6) * 0.62;
  const inCol = (x * 7) % 1 > 0.18 && (x * 7) % 1 < 0.82;
  return inCol && y > 1 - h ? 1 : 0;
}

export function DotField({ shape = "chevron", cols = 22, rows = 14, className = "", tone = "light" }: Props) {
  const gap = 10;
  const w = cols * gap;
  const h = rows * gap;
  const aspect = cols / rows;
  const dots: { x: number; y: number; v: number; i: number }[] = [];
  let i = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = (c + 0.5) / cols;
      const y = (r + 0.5) / rows;
      dots.push({ x: (c + 0.5) * gap, y: (r + 0.5) * gap, v: inShape(shape, x, y, aspect), i: i++ });
    }
  }
  const base = tone === "dark" ? "rgba(248,247,243,0.14)" : "rgba(27,43,66,0.13)";
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} aria-hidden="true" role="presentation">
      {dots.map((d) =>
        d.v > 0 ? (
          <circle
            key={d.i}
            cx={d.x}
            cy={d.y}
            r={d.v === 1 ? 3.7 : 3}
            fill="var(--color-gold)"
            opacity={d.v === 1 ? 1 : 0.55}
            className={d.i % 9 === 0 ? "animate-pulse-dot" : undefined}
            style={d.i % 9 === 0 ? { animationDelay: `${(d.i % 7) * 0.4}s` } : undefined}
          />
        ) : (
          <circle key={d.i} cx={d.x} cy={d.y} r={1.6} fill={base} />
        ),
      )}
    </svg>
  );
}
