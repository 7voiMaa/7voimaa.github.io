import type { NatalChart } from "../../lib/astro";
import { PLANET_GLYPH, PLANET_IDS, colorForPlanet, signIndex, type PlanetId } from "../../lib/signs";
import { HOUSES } from "../../content/fi/houses";
import { glyph } from "./glyph";

const cx = 180;
const cy = 180;
const rOut = 150;
const rIn = 54;

function polar(r: number, deg: number) {
  const a = (deg * Math.PI) / 180;
  return { x: cx + r * Math.cos(a), y: cy - r * Math.sin(a) };
}

const FILL = {
  kentron: "rgba(196, 163, 90, 0.17)",
  epanaphora: "rgba(184, 180, 192, 0.07)",
  apoklima: "rgba(60, 80, 140, 0.20)",
} as const;

export function HouseWheel({
  chart,
  selected,
  onSelect,
}: {
  chart: NatalChart | null;
  selected: number | null;
  onSelect: (n: number) => void;
}) {
  const hasHouses = !!chart?.houses;
  return (
    <svg viewBox="0 0 360 360" className="house-wheel" role="img" aria-label="Kaksitoista huonetta">
      {HOUSES.map((h) => {
        const a0 = 180 + (h.n - 1) * 30;
        const a1 = a0 + 30;
        const p0 = polar(rOut, a0);
        const p1 = polar(rOut, a1);
        const p2 = polar(rIn, a1);
        const p3 = polar(rIn, a0);
        const d = `M ${p0.x} ${p0.y} A ${rOut} ${rOut} 0 0 0 ${p1.x} ${p1.y} L ${p2.x} ${p2.y} A ${rIn} ${rIn} 0 0 1 ${p3.x} ${p3.y} Z`;
        const on = selected === h.n;
        const mid = a0 + 15;
        const num = polar(rOut - 14, mid);
        const inner = polar(rIn + 17, mid);
        let planets: PlanetId[] = [];
        let cuspGlyph = "";
        if (hasHouses && chart) {
          planets = PLANET_IDS.filter((id) => chart.byId[id].house === h.n);
          cuspGlyph = glyph(signIndex(chart.houses!.cusps[h.n]));
        } else {
          cuspGlyph = glyph(h.n - 1);
        }
        return (
          <g key={h.n} onClick={() => onSelect(h.n)} style={{ cursor: "pointer" }}>
            <path
              d={d}
              fill={FILL[h.angle]}
              stroke={on ? "#d4af37" : "rgba(196,163,90,0.45)"}
              strokeWidth={on ? 2.2 : 0.8}
            />
            <text x={num.x} y={num.y + 4} textAnchor="middle" fontSize="12" fill={on ? "#d4af37" : "#c4a35a"} fontFamily="Cormorant, serif" fontWeight="600">
              {h.n}
            </text>
            <text x={inner.x} y={inner.y + 5} textAnchor="middle" fontSize="13" fill="rgba(184,180,192,0.55)">
              {cuspGlyph}
            </text>
            {planets.map((id, i) => {
              const k = planets.length;
              const spread = Math.min(22, 80 / Math.max(k, 1));
              const off = (i - (k - 1) / 2) * spread;
              const pos = polar(rIn + 54, mid + off * 0.9);
              return (
                <text
                  key={id}
                  x={pos.x}
                  y={pos.y + 5}
                  textAnchor="middle"
                  fontSize="17"
                  fill={colorForPlanet(id)}
                >
                  {PLANET_GLYPH[id]}
                </text>
              );
            })}
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={rIn - 6} fill="none" stroke="rgba(196,163,90,0.3)" strokeWidth="0.8" />
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11" letterSpacing="2" fill="#8a7340" fontFamily="Cormorant, serif">
        ✦
      </text>
      {[
        { t: "AC", d: 180 },
        { t: "IC", d: 270 },
        { t: "DC", d: 0 },
        { t: "MC", d: 90 },
      ].map((a) => {
        const pos = polar(rOut + 17, a.d);
        return (
          <text key={a.t} x={pos.x} y={pos.y + 4} textAnchor="middle" fontSize="12" letterSpacing="1.5" fill="#b8b4c0" fontFamily="Cormorant, serif" fontWeight="600">
            {a.t}
          </text>
        );
      })}
    </svg>
  );
}
