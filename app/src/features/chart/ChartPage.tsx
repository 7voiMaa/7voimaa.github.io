import { useEffect, useState } from "react";
import { t } from "../../i18n";
import { NatalWheel, type WheelSel } from "../../components/NatalWheel";
import { Tag } from "../../components/Tag";
import { BlogDeeperLink } from "../../components/BlogDeeperLink";
import { Layout, go, goToSettings, useHash } from "../../components/ui";
import { content } from "../../content";
import {
  ASPECT_FI,
  ASPECT_GLYPH,
  describePlacement,
  formatZodiac,
} from "../../lib/astro";
import { elementColor } from "../../lib/colors";
import {
  DIGNITY_FI,
  DOMICILE_RULER,
  PLANET_FI,
  PLANET_GLYPH,
  colorForPlanet,
  type PlanetId,
} from "../../lib/signs";
import { useActiveChart, useStore } from "../../lib/hooks";
import { isProfileComplete } from "../../lib/storage";
import { normalizePlanetId, normalizeSignName, signSlug } from "../../lib/topics";

function planetFromPath(path: string): PlanetId | null {
  const m = path.match(/^\/kartta\/planeetta\/([^/]+)$/);
  return m ? normalizePlanetId(decodeURIComponent(m[1])) : null;
}

function signFromPath(path: string) {
  const m = path.match(/^\/kartta\/merkki\/([^/]+)$/);
  return m ? normalizeSignName(decodeURIComponent(m[1])) : null;
}

export function ChartPage() {
  const ui = t();
  const store = useStore();
  const chart = useActiveChart();
  const hash = useHash();
  const path = hash.split("?")[0] || "/kartta";
  const focusPlanet = planetFromPath(path);
  const focusSign = signFromPath(path);
  const [sel, setSel] = useState<WheelSel>(() => (focusPlanet ? { kind: "planet", id: focusPlanet } : null));
  const c = content();
  const profile = store.profiles.find((p) => p.id === store.settings.activeProfileId);

  useEffect(() => {
    if (focusPlanet) setSel({ kind: "planet", id: focusPlanet });
  }, [focusPlanet]);

  const pick = (next: WheelSel) => {
    setSel(next);
    if (next?.kind === "planet") go(`/kartta/planeetta/${next.id}`);
    else if (next?.kind === "asc" || next?.kind === "mc") go("/kartta");
  };

  if (!chart || !profile || !isProfileComplete(profile)) {
    const returnTo = focusPlanet
      ? `/kartta/planeetta/${focusPlanet}`
      : focusSign
        ? `/kartta/merkki/${signSlug(focusSign)}`
        : "/kartta";
    const need = focusPlanet
      ? ui.chart.needDataPlanet.replace("{planet}", PLANET_FI[focusPlanet])
      : focusSign
        ? ui.chart.needDataSign.replace("{sign}", focusSign)
        : ui.chart.needData;
    return (
      <Layout title={ui.chart.title}>
        <h1>{ui.chart.title}</h1>
        <p>{need}</p>
        <button className="btn" onClick={() => goToSettings(returnTo)}>
          {ui.chart.enterBirth}
        </button>
      </Layout>
    );
  }

  const selectedText = (() => {
    if (!sel && !focusSign) return <p className="muted">{ui.chart.tapPlanet}</p>;
    if (sel?.kind === "asc" && chart.asc != null) {
      const sign = chart.positions[0] && formatZodiac(chart.asc);
      const sname = sign.split(" ").slice(-1)[0] as keyof typeof c.interpretations.SIGN_TEXT;
      const st = c.interpretations.SIGN_TEXT[sname];
      const ruler = DOMICILE_RULER[sname];
      return (
        <div className="interp">
          <h3>
            {ui.chart.asc} {formatZodiac(chart.asc)}
          </h3>
          <p>
            <Tag kind="astrologinen" /> {st?.body} {ui.chart.ruler}: {PLANET_FI[ruler]}.
          </p>
          <BlogDeeperLink topic={{ type: "sign", id: signSlug(sname) }} />
        </div>
      );
    }
    if (sel?.kind === "mc" && chart.mc != null) {
      return (
        <div className="interp">
          <h3>
            {ui.chart.mc} {formatZodiac(chart.mc)}
          </h3>
          <p>
            <Tag kind="astrologinen" /> {c.interpretations.HOUSE_TEXT[10].body}
          </p>
          <BlogDeeperLink topic={{ type: "house", id: "10" }} />
        </div>
      );
    }
    if (sel?.kind === "planet") {
      const p = chart.byId[sel.id];
      const st = c.interpretations.SIGN_TEXT[p.sign];
      const ruler = DOMICILE_RULER[p.sign];
      const house = p.house ? c.interpretations.HOUSE_TEXT[p.house] : null;
      const asps = chart.aspects.filter((a) => a.a === p.id || a.b === p.id).slice(0, 6);
      return (
        <div className="interp">
          <h3 style={{ color: colorForPlanet(p.id) }}>
            {PLANET_GLYPH[p.id]} {describePlacement(p)}
          </h3>
          <p>
            <Tag kind="astrologinen" /> {st.body} {ui.chart.ruler}: {PLANET_FI[ruler]}.
            {p.dignity ? ` ${DIGNITY_FI[p.dignity]}.` : ""}
          </p>
          {house && (
            <p>
              {house.title}: {house.body}{" "}
              <button className="btn ghost" style={{ padding: "0.25rem 0.8rem", marginLeft: 4 }} onClick={() => go(`/huoneet/${p.house}`)}>
                {ui.houses.openHouse}
              </button>
            </p>
          )}
          {p.retrograde && (
            <p>
              <Tag kind="tahtitieteellinen" /> {ui.chart.retrograde}
            </p>
          )}
          {asps.map((a) => (
            <p key={a.a + a.b + a.type}>
              {ASPECT_GLYPH[a.type]} {PLANET_FI[a.a]} {ASPECT_FI[a.type]} {PLANET_FI[a.b]} ({a.orb.toFixed(1)}°) —{" "}
              {c.interpretations.ASPECT_TEXT[a.type]}
            </p>
          ))}
          <BlogDeeperLink topic={{ type: "planet", id: p.id }} />
        </div>
      );
    }
    return null;
  })();

  const signBlock = focusSign
    ? (() => {
        const here = chart.positions.filter((p) => p.sign === focusSign);
        const st = c.interpretations.SIGN_TEXT[focusSign];
        const ruler = DOMICILE_RULER[focusSign];
        return (
          <div className="interp">
            <h3>
              {focusSign} · {ui.chart.ruler}: {PLANET_FI[ruler]}
            </h3>
            {st && (
              <p>
                <Tag kind="astrologinen" /> {st.body}
              </p>
            )}
            <h4>{ui.chart.planetsInSign}</h4>
            {here.length === 0 && <p className="muted">{ui.chart.noneInSign}</p>}
            {here.map((p) => (
              <p key={p.id} style={{ color: colorForPlanet(p.id), cursor: "pointer" }} onClick={() => pick({ kind: "planet", id: p.id })}>
                {PLANET_GLYPH[p.id]} {describePlacement(p)}
              </p>
            ))}
            <BlogDeeperLink topic={{ type: "sign", id: signSlug(focusSign) }} />
          </div>
        );
      })()
    : null;

  const elSum = chart.elements.tuli + chart.elements.maa + chart.elements.ilma + chart.elements.vesi || 1;

  return (
    <Layout title={ui.chart.title}>
    <div>
      <h1>{ui.chart.title}</h1>
      <p className="muted">
        {profile.name} · {profile.date} {profile.timeUnknown ? ui.common.unknownTime : profile.time}
      </p>
      {chart.timeUnknown && <p className="notice">{ui.chart.hiddenTime}</p>}
      {chart.moonCuspWarning && <p className="notice warn">{ui.chart.moonUncertain}</p>}
      {chart.houseFallback && <p className="notice">{chart.houseFallback}</p>}
      <NatalWheel chart={chart} selected={sel} onSelect={pick} />
      {focusSign && !sel ? signBlock : selectedText}
      <div className="card">
        <h3>
          {ui.chart.sun} · {ui.chart.moon}
          {chart.asc != null ? ` · ${ui.chart.asc}` : ""}
        </h3>
        <p>
          {PLANET_GLYPH.sun} {formatZodiac(chart.byId.sun.lon)} · {PLANET_GLYPH.moon} {formatZodiac(chart.byId.moon.lon)}
          {chart.asc != null ? ` · AC ${formatZodiac(chart.asc)}` : ""}
        </p>
      </div>
      <div className="card">
        <h3>{ui.chart.placements}</h3>
        {chart.positions
          
          .map((p) => (
            <p key={p.id} style={{ color: colorForPlanet(p.id), marginBottom: 6, cursor: "pointer" }} onClick={() => pick({ kind: "planet", id: p.id })}>
              {PLANET_GLYPH[p.id]} {describePlacement(p)}
            </p>
          ))}
      </div>
      <div className="card">
        <h3>{ui.chart.elements}</h3>
        <div className="bar">
          <span style={{ width: `${(100 * chart.elements.tuli) / elSum}%`, background: elementColor.tuli }} />
          <span style={{ width: `${(100 * chart.elements.maa) / elSum}%`, background: elementColor.maa }} />
          <span style={{ width: `${(100 * chart.elements.ilma) / elSum}%`, background: elementColor.ilma }} />
          <span style={{ width: `${(100 * chart.elements.vesi) / elSum}%`, background: elementColor.vesi }} />
        </div>
        <p className="muted">
          tuli {chart.elements.tuli} · maa {chart.elements.maa} · ilma {chart.elements.ilma} · vesi {chart.elements.vesi}
        </p>
        <p className="muted">
          kardinaali {chart.modalities.kardinaali} · kiinteä {chart.modalities.kiinteä} · muuttuva {chart.modalities.muuttuva}
        </p>
      </div>
      <div className="btn-row">
        {chart.houses && (
          <button className="btn ghost" onClick={() => go("/huoneet")}>
            {ui.houses.openHouses}
          </button>
        )}
        <button className="btn ghost" onClick={() => go("/sideerinen")}>
          {ui.nav.sidereal}
        </button>
      </div>
      <div className="card">
        <h3>{ui.chart.aspects}</h3>
        {chart.aspects.slice(0, 18).map((a) => (
          <p key={a.a + a.b + a.type}>
            {ASPECT_GLYPH[a.type]} {PLANET_FI[a.a]} {ASPECT_FI[a.type]} {PLANET_FI[a.b]} ({a.orb.toFixed(1)}°,{" "}
            {a.applying ? ui.chart.applying : ui.chart.separating})
          </p>
        ))}
      </div>
    </div>
    </Layout>
  );
}
