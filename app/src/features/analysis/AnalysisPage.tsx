import { t } from "../../i18n";
import { Layout, go, goToSettings } from "../../components/ui";
import { composeAnalysis, analysisToText } from "./compose";
import { useOwnTransits } from "../../lib/hooks";
import { shareOrDownload } from "../../lib/export";
import { isFeatureEnabled } from "../../premium/features";

export function AnalysisPage() {
  const ui = t();
  const { natal, sky, hits } = useOwnTransits();
  if (!natal) {
    return (
      <Layout title={ui.analysis.title}>
        <h1>{ui.analysis.title}</h1>
        <p>{ui.analysis.needOwn}</p>
        <button className="btn" onClick={() => goToSettings()}>
          {ui.chart.openSettings}
        </button>
      </Layout>
    );
  }
  const blocks = composeAnalysis(natal, sky, hits);
  const exportIt = () => {
    if (!isFeatureEnabled("export")) return;
    const text = analysisToText(`${ui.app.name} — ${ui.analysis.title}`, blocks);
    void shareOrDownload(ui.analysis.title, text, ui.analysis.exportName);
  };
  return (
    <Layout title={ui.analysis.title}>
    <div>
      <h1>{ui.analysis.title}</h1>
      <p className="lede">{ui.analysis.intro}</p>
      <div className="btn-row">
        <button className="btn" onClick={exportIt}>
          {ui.common.export}
        </button>
        <button className="btn ghost" onClick={() => go("/huoneet")}>
          {ui.houses.openHouses}
        </button>
      </div>
      {blocks.map((b) => (
        <details key={b.id} className="acc" open={b.id === "overview" || b.id === "powers"}>
          <summary>{b.title}</summary>
          <div className="card">
            {b.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </details>
      ))}
    </div>
    </Layout>
  );
}
