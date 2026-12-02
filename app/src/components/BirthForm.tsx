import { useMemo, useState } from "react";
import { t } from "../i18n";
import type { Place, Profile } from "../lib/storage";
import { formatPlace, searchCities, type City } from "../lib/cities";
import { COMMON_TIMEZONES } from "../lib/time";

export type BirthDraft = {
  name?: string;
  date: string;
  time: string;
  timeUnknown: boolean;
  place: Place | null;
};

export function BirthForm({
  value,
  onChange,
  showName,
}: {
  value: BirthDraft;
  onChange: (v: BirthDraft) => void;
  showName?: boolean;
}) {
  const ui = t();
  const [q, setQ] = useState("");
  const [manual, setManual] = useState(false);
  const hits = useMemo(() => (q.length ? searchCities(q) : []), [q]);

  const setPlace = (c: City | Place) => {
    onChange({
      ...value,
      place: {
        name: c.name,
        country: "country" in c ? c.country : value.place?.country,
        lat: c.lat,
        lon: c.lon,
        tz: c.tz,
      },
    });
    setQ("");
  };

  return (
    <div className="stack">
      {showName && (
        <div>
          <label>{ui.profiles.name}</label>
          <input value={value.name ?? ""} onChange={(e) => onChange({ ...value, name: e.target.value })} />
        </div>
      )}
      <div>
        <label>{ui.settings.date}</label>
        <input type="date" value={value.date} onChange={(e) => onChange({ ...value, date: e.target.value })} />
      </div>
      <label className="check">
        <input
          type="checkbox"
          checked={value.timeUnknown}
          onChange={(e) => onChange({ ...value, timeUnknown: e.target.checked })}
        />
        {ui.settings.timeUnknown}
      </label>
      <p className="muted">{ui.settings.timeUnknownHint}</p>
      {!value.timeUnknown && (
        <div>
          <label>{ui.settings.time}</label>
          <input type="time" value={value.time} onChange={(e) => onChange({ ...value, time: e.target.value })} />
        </div>
      )}
      <div>
        <label>{ui.settings.place}</label>
        {value.place && <p>{formatPlace(value.place)}</p>}
        <input
          type="search"
          placeholder={ui.settings.placeSearch}
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        {hits.length > 0 && (
          <ul className="search-list">
            {hits.map((c) => (
              <li key={c.id} onClick={() => setPlace(c)}>
                {c.name}
                {c.nameSv ? ` / ${c.nameSv}` : ""} — {c.country}
              </li>
            ))}
          </ul>
        )}
        <button type="button" className="btn secondary" style={{ marginTop: 8 }} onClick={() => setManual((v) => !v)}>
          {ui.settings.manual}
        </button>
        {manual && (
          <div className="stack" style={{ marginTop: 8 }}>
            <label>
              {ui.settings.lat}
              <input
                type="number"
                step="0.0001"
                value={value.place?.lat ?? ""}
                onChange={(e) =>
                  onChange({
                    ...value,
                    place: {
                      name: value.place?.name || "Koordinaatit",
                      lat: Number(e.target.value),
                      lon: value.place?.lon ?? 0,
                      tz: value.place?.tz ?? "Europe/Helsinki",
                    },
                  })
                }
              />
            </label>
            <label>
              {ui.settings.lon}
              <input
                type="number"
                step="0.0001"
                value={value.place?.lon ?? ""}
                onChange={(e) =>
                  onChange({
                    ...value,
                    place: {
                      name: value.place?.name || "Koordinaatit",
                      lat: value.place?.lat ?? 0,
                      lon: Number(e.target.value),
                      tz: value.place?.tz ?? "Europe/Helsinki",
                    },
                  })
                }
              />
            </label>
          </div>
        )}
        <label style={{ marginTop: 8 }}>
          {ui.settings.tz}
          <select
            value={value.place?.tz ?? "Europe/Helsinki"}
            onChange={(e) =>
              value.place && onChange({ ...value, place: { ...value.place, tz: e.target.value } })
            }
          >
            {COMMON_TIMEZONES.map((z) => (
              <option key={z.id} value={z.id}>
                {z.label}
              </option>
            ))}
          </select>
        </label>
        <p className="muted">{ui.settings.lmtHint}</p>
      </div>
    </div>
  );
}

export function draftFromProfile(p: Profile): BirthDraft {
  return { name: p.name, date: p.date, time: p.time, timeUnknown: p.timeUnknown, place: p.place };
}
