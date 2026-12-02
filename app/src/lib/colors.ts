/** Visual planetary colours — muted for the dark palette.
 *  Correspondences are documented in-app. */

export const planetColor: Record<string, string> = {
  sun: "#d4af37",
  moon: "#c5bdd4",
  mercury: "#c48a4a",
  venus: "#6a9a74",
  mars: "#b85a4c",
  jupiter: "#6e7ab8",
  saturn: "#7a78a0",
  uranus: "#5a9aa0",
  neptune: "#4a6a9a",
  pluto: "#6a4a5a",
};

export const elementColor = {
  tuli: "#c4724a",
  maa: "#8a7a4a",
  ilma: "#c4c0a0",
  vesi: "#4a6a8a",
} as const;

export const alchemyColor = {
  nigredo: "#1a1a1a",
  albedo: "#d8d4cc",
  citrinitas: "#d4c04a",
  rubedo: "#a33c38",
  prima: "#3a3a42",
  solve: "#6a8aaa",
  coagula: "#8a6a4a",
  opus: "#d4af37",
} as const;

export const knowledgeTag = {
  historiallinen: { label: "Lähde", color: "#c4a35a" },
  tahtitieteellinen: { label: "Havainto", color: "#7aa0c4" },
  astrologinen: { label: "Perinne", color: "#8a7ac0" },
  gnostilainen: { label: "Myytti", color: "#a85a6a" },
  alkemistinen: { label: "Alkemia", color: "#c4a04a" },
  moderni: { label: "Tulkinta", color: "#7a9a84" },
  synteesi: { label: "Synteesi", color: "#d4af37" },
} as const;

export type KnowledgeKind = keyof typeof knowledgeTag;
