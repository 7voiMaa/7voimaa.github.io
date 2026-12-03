import { useMemo } from "react";
import { Layout, Tag, goToSettings } from "../../components/ui";
import { t } from "../../i18n";
import {
  ASPECT_FI,
  computeChart,
  formatZodiac,
  moonPhaseLabel,
  natalTransits,
  snapshotSky,
  upcomingEvents,
} from "../../lib/astro";
import { formatHelsinki, formatUtc } from "../../lib/time";
import { CLASSICAL_SEVEN, PLANET_FI, PLANET_GLYPH, colorForPlanet } from "../../lib/signs";
import { getOwnProfile, getSettings, isProfileComplete } from "../../lib/storage";

export function TransitsPage() {
  const m = t();
  const now = useMemo(() => new Date(), []);
  const sky = useMemo(() => snapshotSky(now), [now]);
  const events = useMemo(() => upcomingEvents(now, 8), [now]);
  const own = getOwnProfile();
  const natal = useMemo(() => {
    if (!isProfileComplete(own) || !own.place) return null;
    return computeChart({
      date: own.date,
      time: own.time,
      timeUnknown: own.timeUnknown,
      place: own.place,
      houseSystem: getSettings().houseSystem,
    });
  }, [own.date, own.time, own.place?.lat, own.timeUnknown]);
  const hits = natal ? natalTransits(natal, sky) : [];
  const retro = sky.positions.filter((p) => p.retrograde);

  return (
    <Layout title={m.transits.title}>
      <h1>{m.transits.title}</h1>
      <p className="fine">
        {formatHelsinki(now)} · {formatUtc(now)}
      </p>
      <h2>{m.transits.now}</h2>
      <p>
        <Tag kind="tahtitieteellinen" /> {m.transits.phase}: {moonPhaseLabel(sky.moonPhaseDeg)}
      </p>
      {sky.positions.map((p) => (
        <p key={p.id} className="fine">
          <span style={{ color: colorForPlanet(p.id) }}>{PLANET_GLYPH[p.id]}</span> {PLANET_FI[p.id]} {formatZodiac(p.lon)}
          {p.retrograde ? ` · ${m.chart.retrograde}` : ""}
        </p>
      ))}
      <h3>{m.transits.retro}</h3>
      <p>{retro.length ? retro.map((p) => PLANET_FI[p.id]).join(", ") : "—"}</p>
      <h3>{m.chart.aspects}</h3>
      <p>
        <Tag kind="tahtitieteellinen" /> kulmat nyt (havainto) · <Tag kind="astrologinen" /> nimet ovat perinteen kieltä
      </p>
      {sky.aspects
        .filter((a) => CLASSICAL_SEVEN.includes(a.a) && CLASSICAL_SEVEN.includes(a.b))
        .slice(0, 12)
        .map((a, i) => (
          <p key={i} className="fine">
            {PLANET_FI[a.a]} {ASPECT_FI[a.type]} {PLANET_FI[a.b]} ({a.orb.toFixed(1)}°)
          </p>
        ))}

      <h2>{m.transits.toNatal}</h2>
      {!natal && (
        <p>
          {m.transits.noNatal}{" "}
          <button className="btn ghost" onClick={() => goToSettings()}>
            {m.chart.openSettings}
          </button>
        </p>
      )}
      {natal && (
        <>
          <p>
            <Tag kind="astrologinen" /> {m.chart.interpreted}
          </p>
          {hits
            .filter((h) => CLASSICAL_SEVEN.includes(h.a) || CLASSICAL_SEVEN.includes(h.b))
            .slice(0, 16)
            .map((h, i) => (
              <p key={i} className="fine">
                kauttakulkeva {PLANET_FI[h.a]} {ASPECT_FI[h.type]} syntymän {PLANET_FI[h.b]} ({h.orb.toFixed(1)}°)
              </p>
            ))}
        </>
      )}

      <h2>{m.transits.events}</h2>
      <p>
        <Tag kind="tahtitieteellinen" /> {m.chart.observed}
      </p>
      {events.slice(0, 24).map((e, i) => (
        <p key={i} className="fine">
          <strong>{formatHelsinki(e.at)}</strong> — {e.title}
          <br />
          {e.detail}
        </p>
      ))}
    </Layout>
  );
}
