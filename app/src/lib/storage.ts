import type { HouseSystem } from "./astro";

export const OMA_ID = "oma";

export type Place = {
  name: string;
  country?: string;
  lat: number;
  lon: number;
  tz: string;
};

export type Profile = {
  id: string;
  name: string;
  isOwn: boolean;
  date: string;
  time: string;
  timeUnknown: boolean;
  place: Place | null;
};

export type Settings = {
  houseSystem: HouseSystem;
  activeProfileId: string;
};

const KEY = "seitseman-voimaa:v1";

type Store = {
  profiles: Profile[];
  settings: Settings;
};

function emptyOwn(): Profile {
  return {
    id: OMA_ID,
    name: "Oma profiili",
    isOwn: true,
    date: "",
    time: "",
    timeUnknown: false,
    place: null,
  };
}

function defaultStore(): Store {
  return {
    profiles: [emptyOwn()],
    settings: { houseSystem: "whole", activeProfileId: OMA_ID },
  };
}

/** Cached so useSyncExternalStore getSnapshot stays referentially stable. */
let memoRaw: string | null | undefined;
let memoStore: Store | null = null;

function load(): Store {
  try {
    const raw = typeof localStorage === "undefined" ? null : localStorage.getItem(KEY);
    if (raw === memoRaw && memoStore) return memoStore;
    if (!raw) {
      memoRaw = raw;
      memoStore = defaultStore();
      return memoStore;
    }
    const parsed = JSON.parse(raw) as Store;
    if (!parsed.profiles?.some((p) => p.id === OMA_ID && p.isOwn)) {
      parsed.profiles = [emptyOwn(), ...(parsed.profiles ?? [])];
    }
    if (!parsed.settings) parsed.settings = defaultStore().settings;
    memoRaw = raw;
    memoStore = parsed;
    return parsed;
  } catch {
    memoStore = defaultStore();
    memoRaw = null;
    return memoStore;
  }
}

function save(store: Store): void {
  memoStore = store;
  memoRaw = JSON.stringify(store);
  localStorage.setItem(KEY, memoRaw);
  if (typeof window !== "undefined") window.dispatchEvent(new Event("sv-store"));
}

export function getStore(): Store {
  return load();
}

export function getOwnProfile(): Profile {
  const s = load();
  return s.profiles.find((p) => p.id === OMA_ID) ?? emptyOwn();
}

export function isProfileComplete(p: Profile | null | undefined): boolean {
  if (!p) return false;
  return Boolean(p.date && p.place && (p.timeUnknown || p.time));
}

export function getActiveProfile(): Profile {
  const s = load();
  return s.profiles.find((p) => p.id === s.settings.activeProfileId) ?? getOwnProfile();
}

export function getSettings(): Settings {
  return load().settings;
}

export function listProfiles(): Profile[] {
  return load().profiles;
}

export function saveOwnProfile(patch: Partial<Omit<Profile, "id" | "isOwn">>): Profile {
  const s = load();
  const own = s.profiles.find((p) => p.id === OMA_ID) ?? emptyOwn();
  const next: Profile = { ...own, ...patch, id: OMA_ID, isOwn: true, name: "Oma profiili" };
  s.profiles = [next, ...s.profiles.filter((p) => p.id !== OMA_ID)];
  save(s);
  return next;
}

export function saveProfile(profile: Profile): void {
  const s = load();
  if (profile.id === OMA_ID) {
    saveOwnProfile(profile);
    return;
  }
  const i = s.profiles.findIndex((p) => p.id === profile.id);
  if (i >= 0) s.profiles[i] = profile;
  else s.profiles.push(profile);
  save(s);
}

export function deleteProfile(id: string): void {
  if (id === OMA_ID) return;
  const s = load();
  s.profiles = s.profiles.filter((p) => p.id !== id);
  if (s.settings.activeProfileId === id) s.settings.activeProfileId = OMA_ID;
  save(s);
}

export function setActiveProfile(id: string): void {
  const s = load();
  if (!s.profiles.some((p) => p.id === id)) return;
  s.settings.activeProfileId = id;
  save(s);
}

export function setHouseSystem(houseSystem: HouseSystem): void {
  const s = load();
  s.settings.houseSystem = houseSystem;
  save(s);
}

export function newProfileId(): string {
  return `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
