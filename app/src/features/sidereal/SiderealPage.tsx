import { useMemo, useState } from "react";
import { t } from "../../i18n";
import { Layout, go, goToSettings } from "../../components/ui";
import { useActiveChart, useStore } from "../../lib/hooks";
import { isProfileComplete } from "../../lib/storage";
import { PLANET_FI, PLANET_GLYPH, colorForPlanet, formatZodiac, type PlanetId } from "../../lib/signs";
import { AYANAMSA_FI, computeSidereal, formatDms, type AyanamsaId, type SiderealRow } from "../../lib/sidereal";
import { composeSidereal } from "./composeSidereal";

const AYAN_KEY = "seitseman-voimaa:ayanamsa";

function loadAyanamsa(): AyanamsaId {
  try {
    return localStorage.getItem(AYAN_KEY) === "fagan" ? "fagan" : "lahiri";
  } catch {
    return "lahiri";
  }
}

export function SiderealPage() {
  const ui = t();
  const s = ui.sidereal;
  const store = useStore();
  const chart = useActiveChart();
  const profile = store.profiles.find((p) => p.id === store.settings.activeProfileId);
  const [ayan, setAyan] = useState<AyanamsaId>(loadAyanamsa);

  const sid = useMemo(() => (chart ? computeSidereal(chart, ayan) : null), [chart, ayan]);
  const blocks = useMemo(() => (chart && sid ? composeSidereal(chart, sid) : []), [chart, sid]);

  const choose = (id: AyanamsaId) => {
    setAyan(id);
    try {
      localStorage.setItem(AYAN_KEY, id);
    } catch {
      /* ignore */
    }
  };

  if (!chart || !sid || !profile || !isProfileComplete(profile)) {
    return (
      <Layout title={s.title} subtitle={s.subtitle}>
        <h1>{s.title}</h1>
        <p className="lede">{s.lede}</p>
        <p>{s.needData}</p>
        <button className="btn" onClick={() => goToSettings("/sideerinen")}>
          {s.enterBirth}
        </button>
      </Layout>
    );
  }

  const label = (r: SiderealRow) => {
    if (r.key === "asc") return { glyph: "AC", name: s.asc, color: "var(--gold)" };
    if (r.key === "mc") return { glyph: "MC", name: s.mc, color: "var(--gold)" };
    const id = r.key as PlanetId;
    return { glyph: PLANET_GLYPH[id], name: PLANET_FI[id], color: colorForPlanet(id) };
  };

  return (
    <Layout title={s.title} subtitle={s.subtitle}>
      <div className="sidereal">
        <h1>{s.title}</h1>
        <p className="lede">{s.lede}</p>
        <p className="muted">
          {profile.name} · {profile.date} {profile.timeUnknown ? ui.common.unknownTime : profile.time}
        </p>

        <div className="seg" role="tablist" aria-label={s.methodLabel}>
          {(["lahiri", "fagan"] as AyanamsaId[]).map((id) => (
            <button key={id} role="tab" aria-selected={ayan === id} className={ayan === id ? "on" : ""} onClick={() => choose(id)}>
              {AYANAMSA_FI[id]}
            </button>
          ))}
        </div>

        <div className="card sid-ayan">
          <div className="sid-ayan-label">{s.ayanamsaAtBirth}</div>
          <div className="sid-ayan-value serif">{formatDms(sid.ayanamsa)}</div>
          <p className="fine">{s.ayanamsaNote}</p>
        </div>

        {chart.timeUnknown && <p className="notice">{s.noTime}</p>}

        <div className="card">
          <h3>{s.placements}</h3>
          <ul className="sid-list">
            {sid.rows.map((r) => {
              const l = label(r);
              return (
                <li key={r.key} className={r.changed ? "changed" : ""}>
                  <span className="sid-glyph" style={{ color: l.color }}>
                    {l.glyph}
                  </span>
                  <span className="sid-main">
                    <span className="sid-name">{l.name}</span>
                    <span className="sid-pos">
                      {formatZodiac(r.siderealLon)}
                      {r.retrograde ? `, ${ui.chart.retrograde}` : ""}
                    </span>
                    {r.changed && (
                      <span className="sid-shift">
                        ◆ {s.changed} · {s.tropicalWas} {r.tropicalSign}
                      </span>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="fine">{s.legend}</p>
        </div>

        <h2 className="sid-analysis-title">{s.analysis}</h2>
        {blocks.map((b) => (
          <details key={b.id} className="acc" open>
            <summary>{b.title}</summary>
            <div className="card">
              {b.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </details>
        ))}

        <div className="btn-row">
          <button className="btn ghost" onClick={() => go("/kartta")}>
            {s.openTropical}
          </button>
        </div>
      </div>
    </Layout>
  );
}
