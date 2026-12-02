import { Layout, Tag, go } from "../../components/ui";
import { ArchonPairLabel } from "../../components/ArchonPairLabel";
import { content } from "../../content";
import { t } from "../../i18n";
import {
  AJ_LONG_SEVEN,
  AJ_SHORT_SEVEN,
  PAIR_INTRO_FI,
  getArchonPair,
} from "../../data/archon-pairs";
import { PLANET_FI, PLANET_GLYPH, colorForPlanet } from "../../lib/signs";

export function ArchonsPage() {
  const m = t();
  const list = content().archons;
  return (
    <Layout title={m.archons.title}>
      <h1>{m.archons.title}</h1>
      <p>{m.archons.intro}</p>
      <p>
        <Tag kind="gnostilainen" /> <Tag kind="moderni" />
      </p>

      <section className="card">
        <h2>{PAIR_INTRO_FI.title}</h2>
        <p>
          <Tag kind="historiallinen" /> {PAIR_INTRO_FI.lede}
        </p>
        <p>{PAIR_INTRO_FI.androgyny}</p>
        <p>
          <Tag kind="astrologinen" /> {PAIR_INTRO_FI.planetsNote}
        </p>
        <p className="fine">{PAIR_INTRO_FI.yaldabaothNote}</p>
        <p className="fine">{PAIR_INTRO_FI.pronoiaNote}</p>
      </section>

      {list.map((a) => {
        const pair = getArchonPair(a.id);
        return (
          <div key={a.id} className="card" style={{ borderColor: colorForPlanet(a.id) + "55" }}>
            <h3 style={{ color: colorForPlanet(a.id) }}>
              {PLANET_GLYPH[a.id]} {PLANET_FI[a.id]}
            </h3>
            <p className="pair-line">
              <ArchonPairLabel id={a.id} />
            </p>
            {pair && (
              <>
                <p className="fine">
                  {pair.feminineGreek ? `${pair.feminineGreek} · ` : ""}
                  {m.archons.meaning}: {pair.feminineMeaningFi}
                  {" · "}
                  {pair.alignment === "lahteen-pari" ? m.archons.sourcePair : m.archons.interpretivePair}
                </p>
                <p className="fine">{pair.noteFi}</p>
              </>
            )}
            <p>
              <strong>{m.archons.original}</strong> {a.original}
            </p>
            <p>
              <strong>{m.archons.distortion}</strong> {a.distortion}
            </p>
            <p>
              <strong>{m.archons.path}</strong> {a.path}
            </p>
            <p>
              <strong>{m.archons.psyche}</strong> {a.psyche}
            </p>
            <p>
              <strong>{m.archons.collective}</strong> {a.collective}
            </p>
            <button className="btn ghost" onClick={() => go("/voimat/" + a.id)}>
              {m.powers.open}
            </button>
          </div>
        );
      })}

      <section className="card">
        <h2>{m.archons.unionTitle}</h2>
        <p>
          <Tag kind="synteesi" />
        </p>
        <p>{PAIR_INTRO_FI.alchemyUnion}</p>
      </section>

      <section className="card">
        <h2>{m.archons.sourceListLong}</h2>
        <p className="fine">
          <Tag kind="historiallinen" /> Johanneksen apokryfi, Nag Hammadi — laajempi versio.
        </p>
        <ol className="pair-ol">
          {AJ_LONG_SEVEN.map((s) => (
            <li key={s.order}>
              <span className="archon-pair">
                <span className="archon-masc">{s.masculine}</span>
                <span className="archon-swap"> ↔ </span>
                <span className="archon-fem">{s.feminineFi}</span>
              </span>
              {s.feminineGreek ? <span className="fine"> · {s.feminineGreek}</span> : null}
              {s.notes ? <span className="fine"> — {s.notes}</span> : null}
            </li>
          ))}
        </ol>
        <h2>{m.archons.sourceListShort}</h2>
        <p className="fine">
          <Tag kind="historiallinen" /> Johanneksen apokryfi, Nag Hammadi — lyhyempi versio.
        </p>
        <ol className="pair-ol">
          {AJ_SHORT_SEVEN.map((s) => (
            <li key={s.order}>
              <span className="archon-pair">
                <span className="archon-masc">{s.masculine}</span>
                <span className="archon-swap"> ↔ </span>
                <span className="archon-fem">{s.feminineFi}</span>
              </span>
              {s.feminineGreek ? <span className="fine"> · {s.feminineGreek}</span> : null}
              {s.notes ? <span className="fine"> — {s.notes}</span> : null}
            </li>
          ))}
        </ol>
      </section>
    </Layout>
  );
}
