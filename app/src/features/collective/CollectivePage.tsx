import { useMemo, useState, type Dispatch, type SetStateAction } from "react";
import { DateTime } from "luxon";
import { Logo } from "../../components/Logo";
import { Layout, Tag } from "../../components/ui";
import { t } from "../../i18n";
import { ASPECT_FI, ASPECT_GLYPH } from "../../lib/astro";
import { PLANET_FI, PLANET_GLYPH, colorForPlanet } from "../../lib/signs";
import { ArchonPairLabel } from "../../components/ArchonPairLabel";
import { ZONE, composeCollective, dateFromOffset } from "./composeCollective";

export function CollectivePage() {
  const m = t();
  const [offset, setOffset] = useState(0);
  const cursor = useMemo(() => dateFromOffset(offset), [offset]);
  const reading = useMemo(
    () => composeCollective(cursor.at, cursor.iso, cursor.isToday),
    [cursor.at, cursor.iso, cursor.isToday]
  );

  return (
    <Layout>
      <div className="collective">
        <div className="collective-hero">
          <Logo variant="mark" className="collective-logo" />
          <h1 className="shimmer">{m.collective.title}</h1>
          <p className="lede">{m.collective.lede}</p>
        </div>

        <DayView reading={reading} setOffset={setOffset} />
      </div>
    </Layout>
  );
}

function DayView({
  reading,
  setOffset,
}: {
  reading: ReturnType<typeof composeCollective>;
  setOffset: Dispatch<SetStateAction<number>>;
}) {
  const m = t();
  const ruler = reading.dayRuler;
  const timeLine = DateTime.fromJSDate(reading.at, { zone: ZONE }).setLocale("fi").toFormat("d.M.yyyy 'klo' HH:mm");

  return (
    <>
      <div className="date-nav" aria-label={m.collective.dateNav}>
        <button type="button" className="icon-btn" aria-label={m.collective.prevDay} onClick={() => setOffset((n) => n - 1)}>
          ‹
        </button>
        <div className="date-nav-label">
          <strong>
            {reading.weekdayFi} {reading.dateLabel}
          </strong>
          <small>{reading.isToday ? m.collective.today : timeLine}</small>
        </div>
        <button type="button" className="icon-btn" aria-label={m.collective.nextDay} onClick={() => setOffset((n) => n + 1)}>
          ›
        </button>
      </div>
      {!reading.isToday && (
        <div className="btn-row" style={{ justifyContent: "center" }}>
          <button type="button" className="btn ghost" onClick={() => setOffset(0)}>
            {m.collective.backToday}
          </button>
        </div>
      )}

      <div className="card sky-card">
        <h2>{m.collective.skyNow}</h2>
        <p>
          <span style={{ color: colorForPlanet("sun") }}>{PLANET_GLYPH.sun}</span> {m.chart.sun} {reading.sunLine}
        </p>
        <p>
          <span style={{ color: colorForPlanet("moon") }}>{PLANET_GLYPH.moon}</span> {m.chart.moon} {reading.moonLine}
          <br />
          <span className="fine">
            {m.transits.phase}: {reading.phase}
          </span>
        </p>
        <p>
          <Tag kind="astrologinen" /> {m.collective.dayRuler}:{" "}
          <span style={{ color: colorForPlanet(ruler) }}>
            {PLANET_GLYPH[ruler]} {PLANET_FI[ruler]}
          </span>
          {" · "}
          <ArchonPairLabel id={ruler} />
        </p>
        <h3>{m.transits.retro}</h3>
        <p>
          {reading.retroClassical.length
            ? reading.retroClassical.map((id) => `${PLANET_GLYPH[id]} ${PLANET_FI[id]}`).join(", ")
            : "—"}
        </p>
        {reading.retroOuter.length > 0 && (
          <p className="fine">
            <Tag kind="tahtitieteellinen" /> {m.collective.outerLayer}:{" "}
            {reading.retroOuter.map((id) => `${PLANET_FI[id]}`).join(", ")} {m.collective.outerRetro}
          </p>
        )}

        <h3>{m.collective.ingresses}</h3>
        {reading.ingresses.length === 0 && <p className="fine">{m.collective.noIngress}</p>}
        {reading.ingresses.map((ev) => (
          <p key={ev.planet + ev.at.toISOString()} className="fine">
            <span style={{ color: colorForPlanet(ev.planet) }}>{PLANET_GLYPH[ev.planet]}</span> {PLANET_FI[ev.planet]}: {ev.fromSign} → {ev.toSign}
            {" · "}
            {DateTime.fromJSDate(ev.at, { zone: ZONE }).setLocale("fi").toFormat("HH:mm")}
          </p>
        ))}
        {reading.stations.map((st) => (
          <p key={st.planet + st.kind} className="fine">
            {PLANET_FI[st.planet]} {st.kind === "retrograde" ? m.collective.turnsRetro : m.collective.turnsDirect}
            {" · "}
            {DateTime.fromJSDate(st.at, { zone: ZONE }).setLocale("fi").toFormat("HH:mm")}
          </p>
        ))}

        <h3>{m.chart.aspects}</h3>
        {reading.classicalAspects.slice(0, 10).map((h) => (
          <p key={h.a + h.b + h.type} className="fine">
            {ASPECT_GLYPH[h.type]} {PLANET_FI[h.a]} {ASPECT_FI[h.type]} {PLANET_FI[h.b]} ({h.orb.toFixed(1)}°)
          </p>
        ))}
        {reading.classicalAspects.length === 0 && <p className="fine">—</p>}
        {reading.outerAspects.length > 0 && (
          <details className="acc">
            <summary>{m.collective.outerAspects}</summary>
            <p className="fine">{m.collective.outerLayerHint}</p>
            {reading.outerAspects.map((h) => (
              <p key={"o" + h.a + h.b + h.type} className="fine">
                {ASPECT_GLYPH[h.type]} {PLANET_FI[h.a]} {ASPECT_FI[h.type]} {PLANET_FI[h.b]} ({h.orb.toFixed(1)}°)
              </p>
            ))}
          </details>
        )}
      </div>

      <section className="card interp-card opp">
        <h2>{m.collective.opportunities}</h2>
        {reading.opportunities.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>

      <section className="card interp-card chl">
        <h2>{m.collective.challenges}</h2>
        {reading.challenges.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>

      <section className="card interp-card ovn">
        <h2>{m.collective.overcoming}</h2>
        {reading.overcoming.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>

      <section className="card interp-card ascent">
        <h2>{m.collective.ascentThread}</h2>
        <p>
          <Tag kind="synteesi" />
        </p>
        <p className="motto">{m.collective.motto}</p>
        <p>{reading.ascent}</p>
      </section>
    </>
  );
}
