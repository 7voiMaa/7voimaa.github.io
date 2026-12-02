import { useEffect, useMemo, useState, type ReactNode } from "react";
import { DateTime } from "luxon";
import { Layout, Tag, go, useHash } from "../../components/ui";
import { OCCULT_BY_ID, OCCULT_PLANETS, type OccultPlanet } from "../../data/occult";
import { formatArchonPair } from "../../data/archon-pairs";
import { planetTrump } from "../../data/tarot";
import { PLANET_FI, PLANET_GLYPH, colorForPlanet, type PlanetId } from "../../lib/signs";
import {
  HOURS_ZONE,
  formatHm,
  formatRange,
  hourAt,
  hoursForOffset,
  nextHourOf,
  nextPrincipalHour,
  type HoursOfDay,
  type PlanetaryHour,
} from "../../lib/planetaryHours";
import { t } from "../../i18n";
import { KameaSvg } from "./KameaSvg";

type Tab = "seals" | "rituals" | "meditations";

function useNow(ms = 15000): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), ms);
    return () => window.clearInterval(id);
  }, [ms]);
  return now;
}

function formatDayShort(at: Date): string {
  return DateTime.fromJSDate(at, { zone: HOURS_ZONE }).setLocale("fi").toFormat("cccc d.M.");
}

function sameHour(a: PlanetaryHour | null | undefined, b: PlanetaryHour | null | undefined): boolean {
  return !!a && !!b && a.start.getTime() === b.start.getTime();
}

function planetFromPath(raw: string | undefined): OccultPlanet | undefined {
  if (!raw) return undefined;
  const id = decodeURIComponent(raw) as PlanetId;
  return OCCULT_BY_ID[id];
}

function HourCaption({ hour, now }: { hour: PlanetaryHour | null; now: Date }) {
  const m = t();
  if (!hour) return <span>{m.occult.hoursUnavailable}</span>;
  const live = now >= hour.start && now < hour.end;
  return (
    <span>
      {PLANET_GLYPH[hour.ruler]} {PLANET_FI[hour.ruler]}
      {" · "}
      {formatRange(hour.start, hour.end)}
      {live ? ` · ${m.occult.now}` : ""}
    </span>
  );
}

function CurrentHourCard({ now }: { now: Date }) {
  const m = t();
  const table = useMemo(() => hoursForOffset(0), []);
  const hour = hourAt(now, table);
  return (
    <div className="card occ-live">
      <Tag kind="tahtitieteellinen" />
      <h3>{m.occult.currentHour}</h3>
      {table && hour ? (
        <>
          <p className="serif occ-live-line">
            <HourCaption hour={hour} now={now} />
          </p>
          <p className="fine">
            {m.occult.dayRuler}: {PLANET_GLYPH[table.dayRuler]} {PLANET_FI[table.dayRuler]}
            {" · "}
            {m.occult.sunrise} {formatHm(table.sunrise)}
            {" · "}
            {m.occult.sunset} {formatHm(table.sunset)}
            {" · "}
            Helsinki
          </p>
        </>
      ) : (
        <p>{m.occult.hoursUnavailable}</p>
      )}
    </div>
  );
}

function Suitability({ id, now }: { id: PlanetId; now: Date }) {
  const m = t();
  const next = nextHourOf(id, now);
  const principal = nextPrincipalHour(id, now);
  const current = hourAt(now);
  const isNow = !!current && current.ruler === id && current.end > now;
  return (
    <div className="card">
      <Tag kind="tahtitieteellinen" />
      <h3>{m.occult.ritualSuitable}</h3>
      {next ? (
        <p>
          {isNow && sameHour(next, current)
            ? `${m.occult.now}: ${formatRange(next.start, next.end)}`
            : `${formatDayShort(next.start)} ${formatRange(next.start, next.end)}`}
        </p>
      ) : (
        <p>{m.occult.hoursUnavailable}</p>
      )}
      {principal && !sameHour(principal, next) && (
        <p className="fine">
          {m.occult.nextPrincipal}: {formatDayShort(principal.start)} {formatRange(principal.start, principal.end)}
        </p>
      )}
      <p className="fine">{m.occult.principalNote}</p>
    </div>
  );
}

function HourTable({ table, now, highlight }: { table: HoursOfDay; now: Date; highlight: PlanetId }) {
  const m = t();
  const current = hourAt(now, table);
  const groups: { title: string; hours: PlanetaryHour[] }[] = [
    { title: m.occult.dayHours, hours: table.hours.filter((h) => h.kind === "paiva") },
    { title: m.occult.nightHours, hours: table.hours.filter((h) => h.kind === "yo") },
  ];
  return (
    <div className="card">
      <Tag kind="tahtitieteellinen" />
      <h3>{m.occult.hoursToday}</h3>
      <p className="fine">
        {m.occult.sunrise} {formatHm(table.sunrise)}
        {" · "}
        {m.occult.sunset} {formatHm(table.sunset)}
        {" · "}
        Helsinki
      </p>
      {groups.map((g) => (
        <div key={g.title} className="occ-hour-block">
          <h4>{g.title}</h4>
          <ol className="occ-hours">
            {g.hours.map((h) => {
              const on = sameHour(h, current);
              const mine = h.ruler === highlight;
              return (
                <li
                  key={h.index}
                  className={`occ-hour${on ? " on" : ""}${mine ? " mine" : ""}`}
                >
                  <span className="occ-hour-time">{formatRange(h.start, h.end)}</span>
                  <span className="occ-hour-name">
                    {PLANET_GLYPH[h.ruler]} {PLANET_FI[h.ruler]}
                    {on ? ` · ${m.occult.now}` : ""}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      ))}
    </div>
  );
}

function Links({ id }: { id: PlanetId }) {
  const m = t();
  const trump = planetTrump(id);
  const pair = formatArchonPair(id);
  return (
    <p className="fine occ-links">
      {pair && <span className="serif">{pair}</span>}
      {pair && " · "}
      <button className="text-link" type="button" onClick={() => go(`/voimat/${id}`)}>
        {m.occult.openPower}
      </button>
      {" · "}
      <button className="text-link" type="button" onClick={() => go("/arkonit")}>
        {m.occult.openArchons}
      </button>
      {trump && (
        <>
          {" · "}
          <button className="text-link" type="button" onClick={() => go(`/tarot/kortti/${trump.slug}`)}>
            {m.occult.openTarot}: {trump.numeral} {trump.name}
          </button>
        </>
      )}
    </p>
  );
}

function PlanetList({ tab }: { tab: Tab }) {
  const href = (id: PlanetId) =>
    tab === "rituals" ? `/kammio/rituaali/${id}` : tab === "meditations" ? `/kammio/meditaatio/${id}` : `/kammio/sinetti/${id}`;
  return (
    <div className="occ-list">
      {OCCULT_PLANETS.map((p) => (
        <button
          key={p.id}
          type="button"
          className="occ-row"
          onClick={() => go(href(p.id))}
          style={{ borderColor: colorForPlanet(p.id) }}
        >
          <span className="occ-glyph" style={{ color: colorForPlanet(p.id) }}>
            {PLANET_GLYPH[p.id]}
          </span>
          <span className="occ-row-body">
            <strong className="serif">{PLANET_FI[p.id]}</strong>
            <small>
              {p.weekdayFi}
              {" · "}
              {p.metal}
            </small>
          </span>
        </button>
      ))}
    </div>
  );
}

function Landing({ tab, setTab, now }: { tab: Tab; setTab: (t: Tab) => void; now: Date }) {
  const m = t();
  return (
    <div className="occ-page">
      <h1 className="shimmer">{m.occult.title}</h1>
      <p className="lede">{m.occult.lede}</p>
      <CurrentHourCard now={now} />
      <div className="seg" role="tablist" aria-label={m.occult.sections}>
        <button type="button" className={tab === "seals" ? "on" : ""} onClick={() => setTab("seals")}>
          {m.occult.seals}
        </button>
        <button type="button" className={tab === "rituals" ? "on" : ""} onClick={() => setTab("rituals")}>
          {m.occult.rituals}
        </button>
        <button type="button" className={tab === "meditations" ? "on" : ""} onClick={() => setTab("meditations")}>
          {m.occult.meditations}
        </button>
      </div>
      <p className="fine">{tab === "seals" ? m.occult.sealsLede : tab === "rituals" ? m.occult.ritualsLede : m.occult.meditationsLede}</p>
      <PlanetList tab={tab} />
    </div>
  );
}

function SealView({ planet, now }: { planet: OccultPlanet; now: Date }) {
  const m = t();
  const table = useMemo(() => hoursForOffset(0), []);
  return (
    <div className="occ-page">
      <p>
        <button className="text-link" type="button" onClick={() => go("/kammio")}>
          {m.occult.back}
        </button>
      </p>
      <h1 className="shimmer">
        {PLANET_GLYPH[planet.id]} {PLANET_FI[planet.id]}
      </h1>
      <div className="kamea-wrap">
        <KameaSvg id={planet.id} grid={planet.kamea} lineSum={planet.lineSum} totalSum={planet.totalSum} />
      </div>
      <div className="card">
        <Tag kind="astrologinen" />
        <p>
          <strong>{m.occult.intelligence}:</strong> {planet.intelligence}
          {planet.intelligenceNote ? `. ${planet.intelligenceNote}` : ""}
        </p>
        <p>
          <strong>{m.occult.spirit}:</strong> {planet.spirit}
        </p>
        {planet.extraNames?.map((n) => (
          <p key={n.name}>
            <strong>{n.label}:</strong> {n.name}
          </p>
        ))}
        <p>
          <strong>{m.occult.metal}:</strong> {planet.metal}
        </p>
        <p>
          <strong>{m.occult.colour}:</strong> {planet.colour}
        </p>
        <p>
          <strong>{m.occult.weekday}:</strong> {planet.weekdayFi}
        </p>
        <p>
          <strong>{m.occult.incense}:</strong> {planet.incense}
        </p>
        <p>
          <strong>{m.occult.stones}:</strong> {planet.stones}
        </p>
      </div>
      <Links id={planet.id} />
      <div className="occ-actions">
        <button className="btn full" type="button" onClick={() => go(`/kammio/rituaali/${planet.id}`)}>
          {m.occult.rituals}
        </button>
        <button className="btn ghost full" type="button" onClick={() => go(`/kammio/meditaatio/${planet.id}`)}>
          {m.occult.meditations}
        </button>
      </div>
      <Suitability id={planet.id} now={now} />
      {table ? <HourTable table={table} now={now} highlight={planet.id} /> : <p className="fine">{m.occult.hoursUnavailable}</p>}
    </div>
  );
}

function RitualView({ planet, now }: { planet: OccultPlanet; now: Date }) {
  const m = t();
  return (
    <div className="occ-page">
      <p>
        <button className="text-link" type="button" onClick={() => go("/kammio")}>
          {m.occult.back}
        </button>
      </p>
      <p className="fine">
        {PLANET_GLYPH[planet.id]} {PLANET_FI[planet.id]}
      </p>
      <h1 className="shimmer">{planet.ritual.title}</h1>
      <Suitability id={planet.id} now={now} />
      <div className="card">
        <Tag kind="synteesi" />
        <ol className="occ-steps">
          {planet.ritual.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
      <Links id={planet.id} />
      <p className="fine">
        <button className="text-link" type="button" onClick={() => go(`/kammio/sinetti/${planet.id}`)}>
          {m.occult.seals}
        </button>
        {" · "}
        <button className="text-link" type="button" onClick={() => go(`/kammio/meditaatio/${planet.id}`)}>
          {m.occult.meditations}
        </button>
      </p>
    </div>
  );
}

function MeditationView({ planet }: { planet: OccultPlanet }) {
  const m = t();
  const paras = planet.meditation.paragraphs;
  const totalMs = planet.meditation.minutes * 60 * 1000;
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!running) return;
    const origin = Date.now() - elapsed;
    const id = window.setInterval(() => {
      const next = Date.now() - origin;
      if (next >= totalMs) {
        setElapsed(totalMs);
        setRunning(false);
      } else {
        setElapsed(next);
      }
    }, 200);
    return () => window.clearInterval(id);
  }, [running, totalMs]); // elapsed intentionally not in deps; origin captures it at start

  const started = elapsed > 0 || running;
  const done = elapsed >= totalMs;
  const idx = started && !done ? Math.min(paras.length - 1, Math.floor((elapsed / totalMs) * paras.length)) : started && done ? paras.length - 1 : -1;
  const remain = Math.max(0, Math.ceil((totalMs - elapsed) / 1000));
  const mm = String(Math.floor(remain / 60)).padStart(1, "0");
  const ss = String(remain % 60).padStart(2, "0");

  return (
    <div className="occ-page">
      <p>
        <button className="text-link" type="button" onClick={() => go("/kammio")}>
          {m.occult.back}
        </button>
      </p>
      <p className="fine">
        {PLANET_GLYPH[planet.id]} {PLANET_FI[planet.id]}
      </p>
      <h1 className="shimmer">{planet.meditation.title}</h1>
      <p className="fine">{m.occult.timerHint}</p>
      <div className="occ-timer">
        <div className="occ-timer-track" aria-hidden="true">
          <div className="occ-timer-fill" style={{ width: `${Math.min(100, (elapsed / totalMs) * 100)}%` }} />
        </div>
        <p className="occ-timer-read serif">{done ? m.occult.done : `${mm}:${ss}`}</p>
        <div className="occ-actions">
          <button
            className="btn full"
            type="button"
            onClick={() => {
              if (done) {
                setElapsed(0);
                setRunning(true);
              } else {
                setRunning((v) => !v);
              }
            }}
          >
            {done ? m.occult.start : running ? m.occult.pause : m.occult.start}
          </button>
          <button
            className="btn ghost full"
            type="button"
            onClick={() => {
              setRunning(false);
              setElapsed(0);
            }}
          >
            {m.occult.reset}
          </button>
        </div>
      </div>
      <div className="card occ-med">
        <Tag kind="synteesi" />
        {paras.map((p, i) => {
          const cls = !started ? "occ-para" : i === idx ? "occ-para is-now" : "occ-para is-dim";
          return (
            <p key={p} className={cls}>
              {p}
            </p>
          );
        })}
      </div>
      <Links id={planet.id} />
    </div>
  );
}

function Missing() {
  const m = t();
  return (
    <div className="occ-page">
      <p>{m.occult.notFound}</p>
      <button className="text-link" type="button" onClick={() => go("/kammio")}>
        {m.occult.back}
      </button>
    </div>
  );
}

export function OccultPage() {
  const m = t();
  const path = useHash().split("?")[0] || "/kammio";
  const now = useNow(15000);
  const [tab, setTab] = useState<Tab>("seals");
  let body: ReactNode;
  const seal = path.match(/^\/kammio\/sinetti\/([^/]+)$/);
  const ritual = path.match(/^\/kammio\/rituaali\/([^/]+)$/);
  const meditation = path.match(/^\/kammio\/meditaatio\/([^/]+)$/);
  if (seal) {
    const planet = planetFromPath(seal[1]);
    body = planet ? <SealView planet={planet} now={now} /> : <Missing />;
  } else if (ritual) {
    const planet = planetFromPath(ritual[1]);
    body = planet ? <RitualView planet={planet} now={now} /> : <Missing />;
  } else if (meditation) {
    const planet = planetFromPath(meditation[1]);
    body = planet ? <MeditationView planet={planet} /> : <Missing />;
  } else {
    body = <Landing tab={tab} setTab={setTab} now={now} />;
  }
  return <Layout title={m.occult.title}>{body}</Layout>;
}
