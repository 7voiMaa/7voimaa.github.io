import { useMemo, useSyncExternalStore } from "react";
import { computeChart, snapshotSky, natalTransits, type NatalChart } from "./astro";
import {
  getActiveProfile,
  getOwnProfile,
  getSettings,
  getStore,
  isProfileComplete,
  type Profile,
} from "./storage";

function subscribe(cb: () => void) {
  window.addEventListener("sv-store", cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener("sv-store", cb);
    window.removeEventListener("storage", cb);
  };
}

export function bumpStore() {
  window.dispatchEvent(new Event("sv-store"));
}

export function useStore() {
  return useSyncExternalStore(subscribe, getStore, getStore);
}

export function chartOf(profile: Profile): NatalChart | null {
  if (!isProfileComplete(profile) || !profile.place) return null;
  return computeChart({
    date: profile.date,
    time: profile.time,
    timeUnknown: profile.timeUnknown,
    place: profile.place,
    houseSystem: getSettings().houseSystem,
  });
}

export function useOwnChart(): NatalChart | null {
  const s = useStore();
  const own = s.profiles.find((p) => p.isOwn) ?? getOwnProfile();
  return useMemo(() => chartOf(own), [own, s.settings.houseSystem]);
}

export function useActiveChart(): NatalChart | null {
  const s = useStore();
  const active = s.profiles.find((p) => p.id === s.settings.activeProfileId) ?? getActiveProfile();
  return useMemo(() => chartOf(active), [active, s.settings.houseSystem]);
}

export function useSky() {
  return useMemo(() => snapshotSky(new Date()), []);
}

export function useOwnTransits() {
  const natal = useOwnChart();
  const sky = useSky();
  const hits = natal ? natalTransits(natal, sky) : [];
  return { natal, sky, hits };
}

