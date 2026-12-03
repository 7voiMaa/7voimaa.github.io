import { HeptagramMark } from "../../components/Atmosphere";
import { Layout, go, goToSettings } from "../../components/ui";
import { t } from "../../i18n";
import { getOwnProfile, isProfileComplete } from "../../lib/storage";

export function HomePage() {
  const m = t();
  const ready = isProfileComplete(getOwnProfile());
  return (
    <Layout>
      <div className="center hero-home">
        <HeptagramMark />
        <h1 className="shimmer">{m.app.name}</h1>
        <p className="lede">{m.app.subtitle}</p>
        <p className="question">{m.app.question}</p>
        <p className="muted">{m.home.about}</p>
        <div className="btn-row" style={{ justifyContent: "center" }}>
          <button className="btn" type="button" onClick={() => go(ready ? "/analyysi" : "/kartta")}>
            {m.home.enter}
          </button>
          {!ready && (
            <button className="btn ghost" type="button" onClick={() => goToSettings()}>
              {m.home.setProfile}
            </button>
          )}
        </div>
      </div>
    </Layout>
  );
}
