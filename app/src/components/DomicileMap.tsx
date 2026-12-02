import { t } from "../i18n";
import { Tag } from "./Tag";
import {
  DOMICILE_RULER,
  DOMICILE_SECT,
  PLANET_DOMICILES,
  PLANET_FI,
  PLANET_GLYPH,
  SIGN_GLYPH,
  SIGN_NAMES,
  colorForPlanet,
  type PlanetId,
  type SignName,
} from "../lib/signs";

export function DomicileMap({ onPlanet }: { onPlanet?: (id: PlanetId) => void }) {
  const ui = t();
  const left: SignName[] = ["Rapu", "Kaksoset", "Härkä", "Oinas", "Kalat", "Vesimies"];
  const right: SignName[] = ["Leijona", "Neitsyt", "Vaaka", "Skorpioni", "Jousimies", "Kauris"];
  return (
    <div className="card">
      <h3>{ui.domicile.title}</h3>
      <p className="lede">{ui.domicile.intro}</p>
      <svg viewBox="0 0 360 210" width="100%" role="img" aria-label={ui.domicile.title}>
        <text x="180" y="16" textAnchor="middle" fill="#9a958c" fontSize="10">
          yön puoli ← Rapu | Leijona → päivän puoli
        </text>
        <line x1="180" y1="26" x2="180" y2="200" stroke="#c4a35a55" />
        {left.map((sign, level) => stair(sign, 170 - (28 + level * 24), 50 + level * 24))}
        {right.map((sign, level) => stair(sign, 190 + (28 + level * 24), 50 + level * 24))}
      </svg>
      <div className="stack">
        {(["sun", "moon", "mercury", "venus", "mars", "jupiter", "saturn"] as PlanetId[]).map((id) => (
          <button
            key={id}
            onClick={() => onPlanet?.(id)}
            style={{
              background: "transparent",
              border: `1px solid ${colorForPlanet(id)}66`,
              color: colorForPlanet(id),
              borderRadius: 10,
              padding: "8px 10px",
              textAlign: "left",
              cursor: "pointer",
            }}
          >
            <span className="glyph">{PLANET_GLYPH[id]}</span> {PLANET_FI[id]}:{" "}
            {PLANET_DOMICILES[id]
              .map((s) => {
                const sect = DOMICILE_SECT[s];
                const tag = sect === "valo" ? "valo" : sect === "paiva" ? "päivä" : "yö";
                return `${s} (${tag})`;
              })
              .join(" · ")}
          </button>
        ))}
      </div>
      <p style={{ marginTop: 12 }}>
        <Tag kind="astrologinen" /> Hallinta on ptolemaiolainen / Thema Mundi -kaava.
      </p>
      <p>
        <Tag kind="gnostilainen" /> {ui.domicile.gnosticNote}
      </p>
    </div>
  );
}

function stair(sign: SignName, x: number, y: number) {
  const color = colorForPlanet(DOMICILE_RULER[sign]);
  return (
    <g key={sign}>
      <circle cx={x} cy={y} r="13" fill="#0a0a0c" stroke={color} />
      <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="middle" fill={color} fontSize="12">
        {SIGN_GLYPH[SIGN_NAMES.indexOf(sign)]}
      </text>
    </g>
  );
}
