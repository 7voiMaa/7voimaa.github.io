import { Layout, Tag } from "../../components/ui";
import { content } from "../../content";
import { t } from "../../i18n";

export function MethodologyPage() {
  const m = t();
  return (
    <Layout title={m.methodology.title}>
      <h1>{m.methodology.title}</h1>
      {content().methodology.map((s) => (
        <div key={s.title} className="card">
          <h3>{s.title}</h3>
          <p>{s.body}</p>
        </div>
      ))}
      <p>
        <Tag kind="historiallinen" /> <Tag kind="tahtitieteellinen" /> <Tag kind="astrologinen" />{" "}
        <Tag kind="gnostilainen" /> <Tag kind="alkemistinen" /> <Tag kind="moderni" />
      </p>
    </Layout>
  );
}
