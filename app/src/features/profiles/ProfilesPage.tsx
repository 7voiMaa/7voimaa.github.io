import { useState } from "react";
import { t } from "../../i18n";
import { Layout } from "../../components/ui";
import { BirthForm, type BirthDraft } from "../../components/BirthForm";
import {
  deleteProfile,
  newProfileId,
  saveProfile,
  setActiveProfile,
  type Profile,
} from "../../lib/storage";
import { useStore } from "../../lib/hooks";
import { formatPlace } from "../../lib/cities";

export function ProfilesPage() {
  const ui = t();
  const store = useStore();
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState<BirthDraft>({ date: "", time: "", timeUnknown: false, place: null, name: "" });
  const others = store.profiles.filter((p) => !p.isOwn);
  const saveNew = () => {
    if (!draft.name || !draft.date || !draft.place) return;
    const p: Profile = {
      id: newProfileId(),
      name: draft.name,
      isOwn: false,
      date: draft.date,
      time: draft.time,
      timeUnknown: draft.timeUnknown,
      place: draft.place,
    };
    saveProfile(p);
    setAdding(false);
    setDraft({ date: "", time: "", timeUnknown: false, place: null, name: "" });
  };
  return (
    <Layout title={ui.profiles.title}>
      <h1>{ui.profiles.title}</h1>
      <p className="lede">{ui.profiles.intro}</p>
      {store.profiles
        .filter((p) => p.isOwn)
        .map((p) => (
          <div className="card" key={p.id}>
            <h3>{ui.profiles.own}</h3>
            <ProfileLine p={p} active={store.settings.activeProfileId === p.id} />
            <button className="btn secondary" onClick={() => setActiveProfile(p.id)}>
              {store.settings.activeProfileId === p.id ? ui.profiles.using : ui.profiles.use}
            </button>
          </div>
        ))}
      {others.length === 0 && !adding && <p className="muted">{ui.profiles.empty}</p>}
      {others.map((p) => (
        <div className="card" key={p.id}>
          <h3>{p.name}</h3>
          <ProfileLine p={p} active={store.settings.activeProfileId === p.id} />
          <div className="btn-row">
            <button className="btn secondary" onClick={() => setActiveProfile(p.id)}>
              {store.settings.activeProfileId === p.id ? ui.profiles.using : ui.profiles.use}
            </button>
            <button className="btn secondary" onClick={() => deleteProfile(p.id)}>
              {ui.common.delete}
            </button>
          </div>
        </div>
      ))}
      {adding ? (
        <div className="card">
          <h3>{ui.profiles.add}</h3>
          <BirthForm value={draft} onChange={setDraft} showName />
          <div className="btn-row">
            <button className="btn" onClick={saveNew}>
              {ui.common.save}
            </button>
            <button className="btn secondary" onClick={() => setAdding(false)}>
              {ui.common.cancel}
            </button>
          </div>
        </div>
      ) : (
        <button className="btn" onClick={() => setAdding(true)}>
          {ui.profiles.add}
        </button>
      )}
    </Layout>
  );
}

function ProfileLine({ p, active }: { p: Profile; active: boolean }) {
  const ui = t();
  return (
    <p>
      {p.date || "—"} {p.timeUnknown ? ui.settings.timeUnknown : p.time}{" "}
      {p.place ? formatPlace(p.place) : ""}
      {active ? ` · ${ui.profiles.using}` : ""}
    </p>
  );
}

