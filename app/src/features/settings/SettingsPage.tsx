import { useEffect, useRef, useState } from "react";
import { t } from "../../i18n";
import { Layout, go, returnTarget } from "../../components/ui";
import { BirthForm, draftFromProfile, type BirthDraft } from "../../components/BirthForm";
import { getOwnProfile, saveOwnProfile, setHouseSystem, isProfileComplete } from "../../lib/storage";
import { useStore } from "../../lib/hooks";
import type { HouseSystem } from "../../lib/astro";

function persistDraft(draft: BirthDraft): void {
  saveOwnProfile({
    date: draft.date,
    time: draft.time,
    timeUnknown: draft.timeUnknown,
    place: draft.place,
  });
}

function sameDraft(draft: BirthDraft): boolean {
  const cur = getOwnProfile();
  return (
    cur.date === draft.date &&
    cur.time === draft.time &&
    cur.timeUnknown === draft.timeUnknown &&
    JSON.stringify(cur.place) === JSON.stringify(draft.place)
  );
}

export function SettingsPage() {
  const ui = t();
  const store = useStore();
  const [draft, setDraft] = useState<BirthDraft>(() => draftFromProfile(getOwnProfile()));
  const [msg, setMsg] = useState("");
  const draftRef = useRef(draft);
  draftRef.current = draft;

  const persistIfChanged = () => {
    const current = draftRef.current;
    if (!sameDraft(current)) persistDraft(current);
  };

  const onDraftChange = (next: BirthDraft) => {
    setDraft(next);
    persistDraft(next);
  };

  useEffect(() => {
    const onLeave = () => persistIfChanged();
    window.addEventListener("hashchange", onLeave);
    window.addEventListener("pagehide", onLeave);
    window.addEventListener("beforeunload", onLeave);
    return () => {
      persistIfChanged();
      window.removeEventListener("hashchange", onLeave);
      window.removeEventListener("pagehide", onLeave);
      window.removeEventListener("beforeunload", onLeave);
    };
  }, []);

  const save = () => {
    persistIfChanged();
    if (!draft.date || !draft.place) {
      setMsg(ui.settings.incomplete);
      return;
    }
    setMsg(ui.settings.saved);
    const next = returnTarget();
    if (next) go(next);
  };

  return (
    <Layout title={ui.settings.title}>
      <h1>{ui.settings.title}</h1>
      <div className="card">
        <h2>{ui.settings.ownProfile}</h2>
        <p className="lede">{ui.settings.ownIntro}</p>
        <BirthForm value={draft} onChange={onDraftChange} />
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
