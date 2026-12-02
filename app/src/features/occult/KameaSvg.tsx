import type { PlanetId } from "../../lib/signs";
import { PLANET_FI, PLANET_GLYPH } from "../../lib/signs";

const GOLD = "#c4a35a";
const GOLD_DIM = "#8a7340";
const INK = "#e8d9b0";
const FILL = "#0c0c10";

export function KameaSvg({
  id,
  grid,
  lineSum,
  totalSum,
}: {
  id: PlanetId;
  grid: number[][];
  lineSum: number;
  totalSum: number;
}) {
  const n = grid.length;
  const pad = 18;
  const header = 36;
  const footer = 26;
  const cell = n >= 9 ? 20 : n >= 8 ? 22 : n >= 7 ? 26 : n >= 6 ? 30 : n >= 5 ? 34 : n >= 4 ? 40 : 48;
  const inner = n * cell;
  const w = inner + pad * 2;
  const h = inner + pad * 2 + header + footer;
  const fs = n >= 9 ? 9 : n >= 8 ? 10 : n >= 7 ? 11.5 : n >= 6 ? 13 : n >= 5 ? 14 : 17;
  const originX = pad;
  const originY = pad + header;
  const name = PLANET_FI[id];
  const glyph = PLANET_GLYPH[id];
  const label = `${glyph}  ${name}  ·  ${n} × ${n}`;
  const sums = `Rivi ${lineSum}  ·  Taulu ${totalSum}`;

  return (
    <svg
      className="kamea-svg"
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={`${name}, kamea ${n} kertaa ${n}. Rivin summa ${lineSum}, taulun summa ${totalSum}.`}
    >
      <rect x="0.5" y="0.5" width={w - 1} height={h - 1} fill={FILL} stroke={GOLD_DIM} strokeWidth="1" />
      <rect x="4" y="4" width={w - 8} height={h - 8} fill="none" stroke={GOLD} strokeWidth="0.7" />
      <text
        x={w / 2}
        y={pad + 16}
        textAnchor="middle"
        fill={GOLD}
        fontFamily="Cormorant, Georgia, serif"
        fontSize={n >= 8 ? 13 : 15}
        letterSpacing="0.08em"
      >
        {label}
      </text>
      <rect
        x={originX}
        y={originY}
        width={inner}
        height={inner}
        fill="#101018"
        stroke={GOLD}
        strokeWidth="1.1"
      />
      {grid.map((row, r) =>
        row.map((num, c) => {
          const x = originX + c * cell;
          const y = originY + r * cell;
          return (
            <g key={`${r}-${c}`}>
              <rect
                x={x}
                y={y}
                width={cell}
                height={cell}
                fill="none"
                stroke={GOLD_DIM}
                strokeWidth="0.6"
              />
              <text
                x={x + cell / 2}
                y={y + cell / 2 + fs * 0.35}
                textAnchor="middle"
                fill={INK}
                fontFamily="Cormorant, Georgia, serif"
                fontSize={fs}
                fontWeight={600}
              >
                {num}
              </text>
            </g>
          );
        }),
      )}
      <text
        x={w / 2}
        y={h - pad + 4}
        textAnchor="middle"
        fill={GOLD_DIM}
        fontFamily="Cormorant, Georgia, serif"
        fontSize={11}
        letterSpacing="0.06em"
      >
        {sums}
      </text>
    </svg>
  );
}
