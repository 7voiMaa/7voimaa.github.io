import { t } from "../../i18n";
import { content } from "../../content";
import { DomicileMap } from "../../components/DomicileMap";
import { Tag } from "../../components/Tag";
import { Layout, go, useHash } from "../../components/ui";
import { PLANET_FI, PLANET_GLYPH, PLANET_DOMICILES, colorForPlanet, type PlanetId } from "../../lib/signs";
import { ArchonPairLabel } from "../../components/ArchonPairLabel";
import { BlogDeeperLink } from "../../components/BlogDeeperLink";
import { formatArchonPair } from "../../data/archon-pairs";

export function PowersPage() {
  const ui = t();
  const c = content();
  return (
    <Layout title={ui.powers.title}>
      <h1>{ui.powers.title}</h1>
      <p className="lede">{ui.powers.intro}</p>
      <DomicileMap onPlanet={(id) => go(`/voimat/${id}`)} />
      {c.planets.map((p) => (
        <button
          key={p.id}
          className="card"
          style={{ display: "block", width: "100%", textAlign: "left", cursor: "pointer", borderColor: colorForPlanet(p.id) + "77" }}
          onClick={() => go(`/voimat/${p.id}`)}
        >
          <h3 style={{ color: colorForPlanet(p.id) }}>
            {PLANET_GLYPH[p.id]} {PLANET_FI[p.id]}
            {p.archon ? " — " : ""}
            {p.archon ? <ArchonPairLabel id={p.id} /> : null}
          </h3>
          <p className="muted">
            {ui.powers.domiciles}: {PLANET_DOMICILES[p.id].join(", ")}
          </p>
        </button>
      ))}
    </Layout>
  );
}

export function PowerDetailPage() {
  const ui = t();
  const hash = useHash();
  const id = (hash.split("/")[2] ?? "") as PlanetId;
  const doc = content().planetDoc(id);
  if (!doc) {
    return (
      <Layout title={ui.powers.title}>
        <p>Tuntematon voima.</p>
        <button className="btn" onClick={() => go("/voimat")}>{ui.nav.back}</button>
      </Layout>
    );
  }
  return (
    <Layout title={`${PLANET_FI[id]}`}>
      <button className="btn ghost" onClick={() => go("/voimat")}>{ui.nav.back}</button>
      <h1 style={{ color: colorForPlanet(id) }}>
        {PLANET_GLYPH[id]} {PLANET_FI[id]}
        {doc.archon ? " — " : ""}
        {doc.archon ? <ArchonPairLabel id={id} /> : null}
      </h1>
      {doc.classical && (
        <p>
          {ui.powers.domiciles}: {PLANET_DOMICILES[id].join(", ")}
          {doc.archon ? ` · ${formatArchonPair(id) ?? ""}` : ""}
        </p>
      )}
      <BlogDeeperLink topic={{ type: "planet", id }} />
      <BlogDeeperLink topic={{ type: "archon", id }} />
      {doc.blocks.map((b) => (
        <div className="card" key={b.title}>
          <div>
            <Tag kind={b.kind} />
          </div>
          <h3>{b.title}</h3>
          <p>{b.body}</p>
        </div>
      ))}
      <div className="card">
        <h3>{ui.powers.colors}</h3>
        {doc.colors.map((row) => (
          <p key={row.tradition}>
            <Tag kind={row.kind} />
            <strong> {row.tradition}.</strong> {row.text}
          </p>
        ))}
        <div style={{ height: 16, borderRadius: 8, marginTop: 8, background: colorForPlanet(id) }} />
      </div>
    </Layout>
  );
}

