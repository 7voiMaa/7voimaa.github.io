import { type NatalChart, type Placement } from "../lib/astro";
import {
  CLASSICAL_SEVEN,
  DOMICILE_RULER,
  PLANET_GLYPH,
  PLANET_IDS,
  SIGN_GLYPH,
  SIGN_NAMES,
  colorForPlanet,
  colorForSign,
  type PlanetId,
} from "../lib/signs";
import { t } from "../i18n";

type Sel = { kind: "planet"; id: PlanetId } | { kind: "asc" } | { kind: "mc" } | null;

export function NatalWheel({
  chart,
  selected,
  onSelect,
}: {
  chart: NatalChart;
  selected: Sel;
  onSelect: (s: Sel) => void;
}) {
  const cx = 200, cy = 200, rOut = 190, rSign = 158, rHouse = 128, rIn = 78;
  const asc = chart.asc ?? 0;
  // Rotate so Asc is at the left (9 o'clock), standard chart wheel
  const proj = (lon: number, r: number) => {
    const deg = 180 - (lon - asc); // left = asc
    const a = (deg * Math.PI) / 180;
    return { x: cx + r * Math.cos(a), y: cy - r * Math.sin(a) };
  };
  const signs = SIGN_NAMES.map((name, i) => {
    const start = i * 30;
    const mid = proj(start + 15, (rOut + rSign) / 2);
    const a0 = 180 - (start - asc);
    const a1 = 180 - (start + 30 - asc);
    const p0 = polar(cx, cy, rOut, a0);
    const p1 = polar(cx, cy, rOut, a1);
    const p2 = polar(cx, cy, rSign, a1);
    const p3 = polar(cx, cy, rSign, a0);
    const large = 0;
    const d = `M ${p0.x} ${p0.y} A ${rOut} ${rOut} 0 ${large} 0 ${p1.x} ${p1.y} L ${p2.x} ${p2.y} A ${rSign} ${rSign} 0 ${large} 1 ${p3.x} ${p3.y} Z`;
    return { name, d, mid, color: colorForSign(name), ruler: DOMICILE_RULER[name] };
  });

  const planets: (Placement & { xy: { x: number; y: number } })[] = chart.positions
    .filter((p) => (PLANET_IDS.includes(p.id) ? p.id : null))
    .map((p, idx) => {
      const classical = CLASSICAL_SEVEN.includes(p.id);
      const r = classical ? rHouse - 18 - (idx % 3) * 8 : rIn + 18;
      return { ...p, xy: proj(p.lon, r) };
    });

  return (
    <div className="wheel-wrap">
      <svg viewBox="0 0 400 400" role="img" aria-label={t().chart.title}>
        <circle cx={cx} cy={cy} r={rOut} fill="#0c0c12" stroke="#3a3a28" strokeWidth="1" />
        {signs.map((s) => (
          <path key={s.name} d={s.d} fill={s.color + "22"} stroke={s.color} strokeWidth="0.8" />
        ))}
        {signs.map((s) => (
          <text key={s.name + "g"} x={s.mid.x} y={s.mid.y} textAnchor="middle" dominantBaseline="middle" fill={s.color} fontSize="13" fontFamily="Cormorant, serif">
            {SIGN_GLYPH[SIGN_NAMES.indexOf(s.name)]}
          </text>
        ))}
        <circle cx={cx} cy={cy} r={rSign} fill="none" stroke="#2a2a36" />
        <circle cx={cx} cy={cy} r={rHouse} fill="none" stroke="#2a2a36" />
        {chart.houses &&
          [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((h) => {
            const p1 = proj(chart.houses!.cusps[h], rHouse);
            const p2 = proj(chart.houses!.cusps[h], rIn);
            const thick = h === 1 || h === 4 || h === 7 || h === 10;
            return <line key={h} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={thick ? "#c4a35a" : "#2a2a36"} strokeWidth={thick ? 1.4 : 0.7} />;
          })}
        <circle cx={cx} cy={cy} r={rIn} fill="#0a0a0c" stroke="#c4a35a55" />
        {planets.map((p) => (
          <g key={p.id} onClick={() => onSelect({ kind: "planet", id: p.id })} style={{ cursor: "pointer" }}>
            <circle cx={p.xy.x} cy={p.xy.y} r={selected?.kind === "planet" && selected.id === p.id ? 12 : 9} fill="#0a0a0c" stroke={colorForPlanet(p.id)} strokeWidth="1.4" />
            <text x={p.xy.x} y={p.xy.y + 1} textAnchor="middle" dominantBaseline="middle" fill={colorForPlanet(p.id)} fontSize="11">
              {PLANET_GLYPH[p.id]}
            </text>
          </g>
        ))}
        {chart.asc != null && (
          <g onClick={() => onSelect({ kind: "asc" })} style={{ cursor: "pointer" }}>
            {dotLabel(proj(chart.asc, rOut + 6), "Asc", "#c4a35a")}
          </g>
        )}
        {chart.mc != null && (
          <g onClick={() => onSelect({ kind: "mc" })} style={{ cursor: "pointer" }}>
            {dotLabel(proj(chart.mc, rOut + 6), "MC", "#b8b4c0")}
          </g>
        )}
        <text x={cx} y={cy + 4} textAnchor="middle" fill="#9a958c" fontSize="8">
          {t().chart.tapPlanet}
        </text>
      </svg>
    </div>
  );
}

function polar(cx: number, cy: number, r: number, deg: number) {
  const a = (deg * Math.PI) / 180;
  return { x: cx + r * Math.cos(a), y: cy - r * Math.sin(a) };
}

function dotLabel(p: { x: number; y: number }, label: string, color: string) {
  return (
    <>
      <circle cx={p.x} cy={p.y} r="3" fill={color} />
      <text x={p.x} y={p.y - 8} textAnchor="middle" fill={color} fontSize="9">
        {label}
      </text>
    </>
  );
}

export type WheelSel = Sel;
