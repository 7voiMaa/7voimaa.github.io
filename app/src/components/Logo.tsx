import { useId } from "react";
import { CHALDEAN_ORDER, type PlanetId } from "../lib/signs";

const COLORS: Record<string, string> = {
  saturn: "#7a78a0",
  jupiter: "#6e7ab8",
  mars: "#b85a4c",
  sun: "#d4af37",
  venus: "#6a9a74",
  mercury: "#c48a4a",
  moon: "#c5bdd4",
};

export function heptagramPoints(cx: number, cy: number, r: number, rot = -Math.PI / 2): [number, number][] {
  return Array.from({ length: 7 }, (_, i) => {
    const a = rot + (i * 2 * Math.PI) / 7;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
}

export function starPath(points: [number, number][], step: number): string {
  const n = points.length;
  let d = `M ${points[0][0].toFixed(2)} ${points[0][1].toFixed(2)}`;
  let i = 0;
  for (let k = 0; k < n; k++) {
    i = (i + step) % n;
    d += ` L ${points[i][0].toFixed(2)} ${points[i][1].toFixed(2)}`;
  }
  return d + " Z";
}

function polyPath(points: [number, number][]): string {
  return points.map((p, i) => `${i ? "L" : "M"} ${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(" ") + " Z";
}

function Glyph({ id, className }: { id: PlanetId; className?: string }) {
  const c = COLORS[id];
  const common = {
    fill: "none",
    stroke: c,
    strokeWidth: 7.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (id === "sun") {
    return (
      <g className={className}>
        <circle cx="0" cy="0" r="28" {...common} />
        <circle cx="0" cy="0" r="8" fill={c} stroke="none" />
      </g>
    );
  }
  if (id === "moon") {
    return (
      <g className={className}>
        <path d="M 12 -30 A 34 34 0 1 0 12 30 A 26 26 0 1 1 12 -30 Z" fill={c} stroke={c} strokeWidth="2" />
      </g>
    );
  }
  if (id === "mercury") {
    return (
      <g className={className}>
        <path d="M -24 -44 Q 0 -20 24 -44" {...common} />
        <path d="M -24 -44 L -20 -36 M 24 -44 L 20 -36" {...common} />
        <circle cx="0" cy="-2" r="18" {...common} />
        <path d="M 0 16 L 0 46 M -16 32 L 16 32" {...common} />
      </g>
    );
  }
  if (id === "venus") {
    return (
      <g className={className}>
        <circle cx="0" cy="-14" r="22" {...common} />
        <path d="M 0 8 L 0 44 M -16 28 L 16 28" {...common} />
      </g>
    );
  }
  if (id === "mars") {
    return (
      <g className={className}>
        <circle cx="-8" cy="10" r="22" {...common} />
        <path d="M 8 -6 L 32 -30 M 14 -30 L 32 -30 L 32 -12" {...common} />
      </g>
    );
  }
  if (id === "jupiter") {
    return (
      <g className={className}>
        <path d="M -30 -2 Q -28 -40 8 -40" {...common} />
        <path d="M 6 -48 L 6 40 M -18 8 L 36 8" {...common} />
      </g>
    );
  }
  return (
    <g className={className}>
      <path d="M -32 -10 L 12 -10 M -14 -32 L -14 8" {...common} />
      <path d="M 4 -10 Q 6 42 38 32" {...common} />
    </g>
  );
}

export type LogoVariant = "full" | "mark" | "splash" | "header";

export function Logo({
  className,
  variant = "mark",
  title = "Seitsemän voimaa",
}: {
  className?: string;
  variant?: LogoVariant;
  title?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const bg = `bgRad-${uid}`;
  const gold = `goldStroke-${uid}`;
  const goldSoft = `goldSoft-${uid}`;
  const glow = `glow-${uid}`;
  const anim = variant === "splash";

  const R_OUTER = 302;
  const R_RING2 = 286;
  const R_STAR = 236;
  const R_GLYPH = 268;
  const CX = 512;
  const CY = 512;

  const starPts = heptagramPoints(CX, CY, R_STAR);
  const heptPts = heptagramPoints(CX, CY, R_STAR);
  const glyphPts = heptagramPoints(CX, CY, R_GLYPH);
  const innerStarPts = heptagramPoints(CX, CY, 70);
  const tickOuter = heptagramPoints(CX, CY, R_OUTER);
  const tickInner = heptagramPoints(CX, CY, R_OUTER - 14);

  const d73 = starPath(starPts, 3);
  const d72 = starPath(starPts, 2);
  const dHept = polyPath(heptPts);
  const dInner = starPath(innerStarPts, 3);

  const glyphScale = 46 / 100;

  return (
    <svg
      viewBox="0 0 1024 1024"
      className={className}
      role="img"
      aria-hidden={variant === "header" || variant === "splash" ? true : undefined}
      aria-label={variant === "header" || variant === "splash" ? undefined : title}
    >
      <defs>
        <radialGradient id={bg} cx="50%" cy="46%" r="58%">
          <stop offset="0%" stopColor="#1a2744" />
          <stop offset="42%" stopColor="#10101a" />
          <stop offset="100%" stopColor="#0a0a0c" />
        </radialGradient>
        <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8a7340" />
          <stop offset="35%" stopColor="#e8d48a" />
          <stop offset="50%" stopColor="#c4a35a" />
          <stop offset="70%" stopColor="#f3e4b0" />
          <stop offset="100%" stopColor="#8a7340" />
        </linearGradient>
        <linearGradient id={goldSoft} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#8a7340" />
          <stop offset="50%" stopColor="#d4c07a" />
          <stop offset="100%" stopColor="#c4a35a" />
        </linearGradient>
        <filter id={glow} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {variant === "full" && (
        <>
          <rect width="1024" height="1024" fill="#0a0a0c" />
          <circle cx="512" cy="512" r="500" fill={`url(#${bg})`} />
        </>
      )}
      <circle cx="512" cy="512" r="340" fill="none" stroke="#c4a35a" strokeWidth="0.6" opacity="0.18" />
      <circle
        cx="512"
        cy="512"
        r={R_OUTER}
        fill="none"
        stroke={`url(#${gold})`}
        strokeWidth="1.35"
        opacity="0.85"
        className={anim ? "splash-circle" : undefined}
        filter={`url(#${glow})`}
      />
      <circle
        cx="512"
        cy="512"
        r={R_RING2}
        fill="none"
        stroke="#c4a35a"
        strokeWidth="0.7"
        opacity="0.45"
        className={anim ? "splash-circle" : undefined}
      />
      {tickOuter.map((p, i) => (
        <line
          key={i}
          x1={p[0]}
          y1={p[1]}
          x2={tickInner[i][0]}
          y2={tickInner[i][1]}
          stroke="#c4a35a"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.7"
        />
      ))}
      <path d={d72} fill="none" stroke="#c4a35a" strokeWidth="0.7" opacity="0.28" />
      <path d={dHept} fill="none" stroke="#c4a35a" strokeWidth="0.6" opacity="0.4" />
      <path
        d={d73}
        fill="rgba(196,163,90,0.045)"
        stroke={`url(#${gold})`}
        strokeWidth="2.15"
        strokeLinejoin="miter"
        strokeMiterlimit={8}
        pathLength={1}
        className={anim ? "splash-path gold-glow" : "gold-glow"}
        filter={`url(#${glow})`}
      />
      <circle
        cx="512"
        cy="512"
        r="92"
        fill="none"
        stroke={`url(#${goldSoft})`}
        strokeWidth="1.1"
        opacity="0.75"
        className={anim ? "splash-circle" : undefined}
      />
      <circle cx="512" cy="512" r="78" fill="none" stroke="#c4a35a" strokeWidth="0.5" opacity="0.35" />
      <path d={dInner} fill="none" stroke="#e8d48a" strokeWidth="0.9" opacity="0.7" />
      <circle cx="512" cy="512" r="28" fill="none" stroke={`url(#${gold})`} strokeWidth="1.2" opacity="0.9" />
      <circle cx="512" cy="512" r="6.5" fill="#e8d48a" stroke="none" filter={`url(#${glow})`} />
      {CHALDEAN_ORDER.map((id, i) => (
        <g
          key={id}
          className={anim ? `splash-glyph g${i}` : undefined}
          transform={`translate(${glyphPts[i][0].toFixed(2)} ${glyphPts[i][1].toFixed(2)}) scale(${glyphScale})`}
        >
          <Glyph id={id} />
        </g>
      ))}
    </svg>
  );
}

/** Compact header mark. */
export function BrandMark({ className = "brand-logo" }: { className?: string }) {
  return <Logo variant="mark" className={className} />;
}
