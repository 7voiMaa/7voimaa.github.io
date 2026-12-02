import { useState } from "react";
import { Layout } from "../../components/ui";
import { content } from "../../content";
import { t } from "../../i18n";

export function LibraryPage() {
  const m = t();
  const c = content();
  const [q, setQ] = useState("");
  const items = c.searchLibrary(q);
  return (
    <Layout title={m.library.title}>
      <h1>{m.library.title}</h1>
      <div className="card">
        <h2>{m.library.aboutTitle}</h2>
        <p>{m.library.aboutContent}</p>
      </div>
      <div className="field">
        <label>{m.library.search}</label>
        <input value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      {items.length === 0 && <p>{m.library.empty}</p>}
      {items.map((e) => (
        <div key={e.id} className="card">
          <h3>{e.title}</h3>
          <p className="fine">
            {e.author}
            {e.year ? `, ${e.year}` : ""} · {c.sourceKind[e.kind]}
          </p>
          <p>{e.summary}</p>
          <p className="fine">{e.tags.join(" · ")}</p>
        </div>
      ))}
    </Layout>
  );
}
