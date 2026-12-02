import { useState } from "react";
import { Layout, Tag } from "../../components/ui";
import { t } from "../../i18n";
import {
  AGRIPPA_SQUARE,
  PLANET_NUMBERS_NOTE,
  birthDateNumbers,
  magicSquare,
  nameNumber,
} from "../../lib/numerology";
import { colorForPlanet, PLANET_FI, type PlanetId } from "../../lib/signs";
import { getOwnProfile } from "../../lib/storage";

export function NumerologyPage() {
  const m = t();
  const own = getOwnProfile();
  const [name, setName] = useState("");
  const [date, setDate] = useState(own.date);
  const pyth = name ? nameNumber(name, "pythagorean") : null;
  const ch = name ? nameNumber(name, "chaldean") : null;
  const life = date ? birthDateNumbers(date) : null;

  return (
    <Layout title={m.numerology.title}>
      <h1>{m.numerology.title}</h1>
      <p>{m.numerology.intro}</p>
      {PLANET_NUMBERS_NOTE.map((n) => (
        <p key={n.system} className="fine">
          <Tag kind={n.kind === "astrologinen" ? "astrologinen" : n.kind === "historiallinen" ? "historiallinen" : "moderni"} />{" "}
          <strong>{n.system}.</strong> {n.values}
        </p>
      ))}
      <h2>{m.numerology.kamea}</h2>
      {(Object.keys(AGRIPPA_SQUARE) as PlanetId[]).map((id) => {
        const meta = AGRIPPA_SQUARE[id];
        const sq = magicSquare(meta.n);
        return (
          <details key={id} className="acc">
            <summary style={{ color: colorForPlanet(id) }}>
              {PLANET_FI[id]} — {meta.label}
            </summary>
            <Tag kind="astrologinen" />
            <table className="kamea">
              <tbody>
                {sq.map((row, i) => (
                  <tr key={i}>
                    {row.map((n, j) => (
                      <td key={j}>{n}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        );
      })}
      <h2>{m.numerology.calc}</h2>
      <div className="field">
        <label>{m.numerology.name}</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      {pyth && (
        <p>
          {m.numerology.pyth}: {pyth.total} → {pyth.reduced}
        </p>
      )}
      {ch && (
        <p>
          {m.numerology.chaldean}: {ch.total} → {ch.reduced}
        </p>
      )}
      <div className="field">
        <label>{m.numerology.date}</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>
      {life && (
        <p>
          {m.numerology.lifePath}: {life.digitSum} → {life.lifePathPyth} (päivän luku {life.dayNumber})
        </p>
      )}
    </Layout>
  );
}
