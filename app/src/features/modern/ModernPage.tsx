import { Layout, Tag, go } from "../../components/ui";
import { content } from "../../content";
import { t } from "../../i18n";
import { PLANET_FI, PLANET_GLYPH, colorForPlanet } from "../../lib/signs";

export function ModernPage() {
  const m = t();
  return (
    <Layout title={m.modern.title}>
      <h1>{m.modern.title}</h1>
      <p>{m.modern.intro}</p>
      {content().modern.map((p) => (
        <div key={p.id} className="card">
          <h3 style={{ color: colorForPlanet(p.id) }}>
            {PLANET_GLYPH[p.id]} {PLANET_FI[p.id]}
          </h3>
          {p.blocks.map((b) => (
            <div key={b.title}>
              <h4 className="serif">{b.title}</h4>
              <Tag kind={b.kind} />
              <p>{b.body}</p>
            </div>
          ))}
          <button className="btn ghost" onClick={() => go("/voimat/" + p.id)}>
            {m.powers.open}
          </button>
        </div>
      ))}
    </Layout>
  );
}
