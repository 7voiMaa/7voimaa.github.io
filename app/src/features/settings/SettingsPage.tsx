import { useState } from "react";
import { t } from "../../i18n";
import { Layout, go, useHash } from "../../components/ui";
import { BirthForm, draftFromProfile, type BirthDraft } from "../../components/BirthForm";
import { getOwnProfile, saveOwnProfile, setHouseSystem, isProfileComplete } from "../../lib/storage";
import { useStore } from "../../lib/hooks";
import type { HouseSystem } from "../../lib/astro";

export function SettingsPage() {
  const ui = t();
  const store = useStore();
  const hash = useHash();
  const [draft, setDraft] = useState<BirthDraft>(() => draftFromProfile(getOwnProfile()));
  const [msg, setMsg] = useState("");
  const save = () => {
    if (!draft.date || !draft.place) {
      setMsg(ui.settings.incomplete);
      return;
    }
    saveOwnProfile({
      date: draft.date,
      time: draft.time,
      timeUnknown: draft.timeUnknown,
      place: draft.place,
    });
    setMsg(ui.settings.saved);
    const next = new URLSearchParams(hash.split("?")[1] || "").get("seuraava");
    if (next && next.startsWith("/") && !next.startsWith("//")) {
      go(next);
    }
  };
  return (
    <Layout title={ui.settings.title}>
      <h1>{ui.settings.title}</h1>
      <div className="card">
        <h2>{ui.settings.ownProfile}</h2>
        <p className="lede">{ui.settings.ownIntro}</p>
        <BirthForm value={draft} onChange={setDraft} />
        <div className="btn-row">
          <button className="btn" onClick={save}>
            {ui.common.save}
          </button>
        </div>
        {msg && <p className={isProfileComplete(getOwnProfile()) ? "muted" : "warn"}>{msg}</p>}
      </div>
      <div className="card">
        <h3>{ui.settings.houseSystem}</h3>
        <p className="lede">{ui.settings.houseHint}</p>
        <div className="chips">
          {(
            [
              ["whole", ui.settings.houseWhole],
              ["equal", ui.settings.houseEqual],
              ["placidus", ui.settings.housePlacidus],
            ] as [HouseSystem, string][]
          ).map(([id, label]) => (
            <button key={id} className={store.settings.houseSystem === id ? "chip on" : "chip"} onClick={() => setHouseSystem(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="card">
        <h2>{ui.library.aboutTitle}</h2>
        <p>{ui.library.aboutContent}</p>
        <button type="button" className="btn ghost" onClick={() => go("/menetelma")}>
          {ui.nav.methodology}
        </button>
      </div>
    </Layout>
  );
}
