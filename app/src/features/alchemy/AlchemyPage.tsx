import { Layout, Tag } from "../../components/ui";
import { content } from "../../content";
import { t } from "../../i18n";
import { alchemyColor } from "../../lib/colors";
import { CLASSICAL_SEVEN, PLANET_FI, PLANET_METAL, colorForPlanet } from "../../lib/signs";

export function AlchemyPage() {
  const m = t();
  const stages = content().stages;
  return (
    <Layout title={m.alchemy.title}>
      <h1>{m.alchemy.title}</h1>
      <p>{m.alchemy.intro}</p>
      <Tag kind="alkemistinen" />
      {stages.map((s) => (
        <div key={s.id} className="card" style={{ borderColor: alchemyColor[s.color] }}>
          <h3 style={{ color: s.color === "nigredo" ? "#aaa" : alchemyColor[s.color] }}>{s.title}</h3>
          <p>{s.body}</p>
        </div>
      ))}
      <h2>Metallit</h2>
      {CLASSICAL_SEVEN.map((id) => (
        <p key={id}>
          <span className="planet-dot" style={{ background: colorForPlanet(id), color: colorForPlanet(id) }} />
          {PLANET_FI[id]} — {PLANET_METAL[id]}
        </p>
      ))}
    </Layout>
  );
}
