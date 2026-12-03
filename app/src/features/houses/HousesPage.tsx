import { useEffect, useMemo, useRef, useState } from "react";
import { Layout, Tag, goToSettings, useHash } from "../../components/ui";
import { content } from "../../content";
import { ANGLE_INFO, HOUSES, SIGN_NOTE, type HouseEntry } from "../../content/fi/houses";
import { t } from "../../i18n";
import { useActiveChart } from "../../lib/hooks";
import { PLANET_FI, PLANET_GLYPH, SIGN_NAMES, colorForPlanet, type PlanetId, type SignName } from "../../lib/signs";
import type { NatalChart } from "../../lib/astro";
import { composeHousePersonal } from "./composeHouses";
import { HouseWheel } from "./HouseWheel";
import { glyph } from "./glyph";
import { BlogDeeperLink } from "../../components/BlogDeeperLink";

const signIdx = (s: SignName) => SIGN_NAMES.indexOf(s);

function houseFromPath(hash: string): number | null {
  const m = hash.split("?")[0].match(/^\/huoneet\/(\d{1,2})$/);
  if (!m) return null;
  const n = Number(m[1]);
  return n >= 1 && n <= 12 ? n : null;
}

export function HousesPage() {
  const ui = t();
  const m = ui.houses;
  const hash = useHash();
  const chart = useActiveChart();
  const intro = content().houses.HOUSES_INTRO;
  const fromPath = houseFromPath(hash);
  const [open, setOpen] = useState<Set<number>>(() => new Set(fromPath ? [fromPath] : []));
  const [selected, setSelected] = useState<number | null>(fromPath);
  const refs = useRef<Record<number, HTMLDetailsElement | null>>({});

  const reveal = (n: number) => {
    setSelected(n);
    setOpen((prev) => new Set(prev).add(n));
    window.setTimeout(() => refs.current[n]?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };

  useEffect(() => {
    if (fromPath) reveal(fromPath);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fromPath]);

  const noTime = !!chart && !chart.houses;

  return (
    <Layout title={m.title} subtitle={m.subtitle}>
      <div className="houses-page">
        <h1>
          {m.title} – {m.subtitle}
        </h1>
        <p className="lede">{m.lede}</p>
        <BlogDeeperLink topic={{ type: "house" }} />

        <HouseWheel chart={chart} selected={selected} onSelect={reveal} />
        <p className="fine center">{m.wheelHint}</p>

        {!chart && (
          <div className="notice">
            {m.needProfile}{" "}
            <button className="btn ghost" style={{ marginTop: 8 }} onClick={() => goToSettings()}>
              {m.openSettings}
            </button>
          </div>
        )}
        {noTime && <p className="notice">{m.noTime}</p>}
        {chart?.houseFallback && <p className="notice">{chart.houseFallback}</p>}

        <h2>{m.intro}</h2>
        {intro.map((b, i) => (
          <details key={b.id} className="acc" open={i === 0}>
            <summary>{b.title}</summary>
            <div className="house-body">
              <p>
                <Tag kind={b.tag} />
              </p>
              {b.paragraphs.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
              {b.id === "ilot" && <JoyChips />}
            </div>
          </details>
        ))}

        <h2>{m.cards}</h2>
        {HOUSES.map((h) => (
          <HouseCard
            key={h.n}
            h={h}
            chart={chart}
            isOpen={open.has(h.n)}
            setRef={(el) => {
              refs.current[h.n] = el;
            }}
            onToggle={(o) =>
              setOpen((prev) => {
                const next = new Set(prev);
                if (o) next.add(h.n);
                else next.delete(h.n);
                return next;
              })
            }
          />
        ))}
      </div>
    </Layout>
  );
}

function JoyChips() {
  const joys = useMemo(
    () => HOUSES.filter((h) => h.joy).map((h) => ({ planet: h.joy!.planet as PlanetId, n: h.n })),
    []
  );
  return (
    <div className="chips" style={{ marginBottom: 8 }}>
      {joys.map((j) => (
        <span key={j.planet} className="chip" style={{ color: colorForPlanet(j.planet), borderColor: colorForPlanet(j.planet) }}>
          {PLANET_GLYPH[j.planet]} {PLANET_FI[j.planet]} · {j.n}.
        </span>
      ))}
    </div>
  );
}

function HouseCard({
  h,
  chart,
  isOpen,
  setRef,
  onToggle,
}: {
  h: HouseEntry;
  chart: NatalChart | null;
  isOpen: boolean;
  setRef: (el: HTMLDetailsElement | null) => void;
  onToggle: (open: boolean) => void;
}) {
  const m = t().houses;
  const angle = ANGLE_INFO[h.angle];
  const personal = chart ? composeHousePersonal(chart, h.n) : null;
  return (
    <details
      id={`huone-${h.n}`}
      className="acc house-card"
      ref={setRef}
      open={isOpen}
      onToggle={(e) => onToggle((e.currentTarget as HTMLDetailsElement).open)}
    >
      <summary>
        <span className="house-num">{h.n}</span> {h.name}
        {personal && (
          <span className="house-sum">
            {glyph(signIdx(personal.cuspSign))}
            {personal.placements.map((p) => (
              <span key={p.id} style={{ color: colorForPlanet(p.id), marginLeft: 4 }}>
                {PLANET_GLYPH[p.id]}
              </span>
            ))}
          </span>
        )}
      </summary>
      <div className="house-body">
        <p className="house-names">
          <Tag kind="astrologinen" />
          <span className="serif">{angle.term}</span> {angle.greek} · {angle.fi}
          {h.greek && (
            <>
              <br />
              <span className="serif">
                {h.greek.name}
              </span>{" "}
              {h.greek.script} – {h.greek.gloss}
            </>
          )}
        </p>
        <h4 className="house-label">{m.traditional}</h4>
        <p>{h.area}</p>
        <h4 className="house-label">{m.human}</h4>
        <p>{h.human}</p>
        <h4 className="house-label">{m.mind}</h4>
        <p>{h.mind}</p>
        <h4 className="house-label">{m.cosmic}</h4>
        <p>{h.cosmic}</p>
        {h.joy && (
          <>
            <h4 className="house-label">{m.joy}</h4>
            <p>
              <span style={{ color: colorForPlanet(h.joy.planet) }}>{PLANET_GLYPH[h.joy.planet]}</span> {h.joy.text}
            </p>
          </>
        )}
        <h4 className="house-label">{m.naturalSign}</h4>
        <p>
          <Tag kind="moderni" />
          {glyph(h.n - 1)} {SIGN_NOTE[h.n]}
        </p>
        <h4 className="house-label">{m.operation}</h4>
        <p>
          <Tag kind="alkemistinen" />
          {h.operation.why}
        </p>
        <h4 className="house-label">{m.gnostic}</h4>
        <p>
          <Tag kind="gnostilainen" />
          {h.gnostic}
        </p>
        <p className="house-question">{h.question}</p>
        <BlogDeeperLink topic={{ type: "house", id: String(h.n) }} />

        {personal && (
          <div className="house-personal">
            <h4 className="house-label">
              <Tag kind="synteesi" />
              {m.personal}
            </h4>
            <p className="house-cusp">
              <strong>{m.cusp}:</strong> {glyph(signIdx(personal.cuspSign))} {personal.cuspSign}
              <br />
              <strong>{m.ruler}:</strong> {personal.rulerHeadline}
            </p>
            <p>{personal.rulerLine}</p>
            {personal.archonLine && <p>{personal.archonLine}</p>}
            {personal.placements.length > 0 && <h4 className="house-label">{m.planetsHere}</h4>}
            {personal.placements.map((p) => (
              <div key={p.id} className="house-placement" style={{ borderColor: colorForPlanet(p.id) }}>
                <h3 style={{ color: colorForPlanet(p.id) }}>
                  {PLANET_GLYPH[p.id]} {p.headline}
                </h3>
                <div className="pw-row">
                  <span>
                    <em>{m.power}</em> {p.power}
                  </span>
                  <span>
                    <em>{m.way}</em> {p.way}
                  </span>
                  <span>
                    <em>{m.field}</em> {p.field}
                  </span>
                </div>
                {p.paragraphs.map((x, i) => (
                  <p key={i}>{x}</p>
                ))}
              </div>
            ))}
            {personal.emptyLine && <p>{personal.emptyLine}</p>}
          </div>
        )}
      </div>
    </details>
  );
}
