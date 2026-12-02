/**
 * Feature catalog — modules stay separable so a paid tier can gate them later.
 * Payments and entitlements are not implemented in v1: every flag is open.
 */
export type FeatureId =
  | "chart"
  | "analysis"
  | "powers"
  | "archons"
  | "alchemy"
  | "numerology"
  | "geometry"
  | "transits"
  | "modern"
  | "library"
  | "methodology"
  | "settings"
  | "profiles"
  | "export";

export type FeatureDef = {
  id: FeatureId;
  /** When a subscription is added, set true to require an entitlement. */
  premium: boolean;
  module: string;
};

export const FEATURES: Record<FeatureId, FeatureDef> = {
  chart: { id: "chart", premium: false, module: "features/chart" },
  analysis: { id: "analysis", premium: false, module: "features/analysis" },
  powers: { id: "powers", premium: false, module: "features/powers" },
  archons: { id: "archons", premium: false, module: "features/archons" },
  alchemy: { id: "alchemy", premium: false, module: "features/alchemy" },
  numerology: { id: "numerology", premium: false, module: "features/numerology" },
  geometry: { id: "geometry", premium: false, module: "features/geometry" },
  transits: { id: "transits", premium: false, module: "features/transits" },
  modern: { id: "modern", premium: false, module: "features/modern" },
  library: { id: "library", premium: false, module: "features/library" },
  methodology: { id: "methodology", premium: false, module: "features/methodology" },
  settings: { id: "settings", premium: false, module: "features/settings" },
  profiles: { id: "profiles", premium: false, module: "features/profiles" },
  export: { id: "export", premium: false, module: "lib/export" },
};

export function isFeatureEnabled(_id: FeatureId): boolean {
  return true;
}
