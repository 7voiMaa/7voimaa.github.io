import { PLANET_DOCS, MODERN_DOCS, planetDoc } from "./fi/planets";
import * as interpretations from "./fi/interpretations";
import { ARCHONS } from "./fi/archons";
import { STAGES } from "./fi/alchemy";
import * as houses from "./fi/houses";
import { METHODOLOGY_SECTIONS, GEOMETRY_TEXT } from "./fi/methodology";
import { LIBRARY, searchLibrary, SOURCE_KIND_FI } from "../data/library";
import { getLocale } from "../i18n";

/** Content registry — add e.g. `en` here later. */
const pack = {
  fi: {
    planets: PLANET_DOCS,
    modern: MODERN_DOCS,
    planetDoc,
    interpretations,
    archons: ARCHONS,
    stages: STAGES,
    houses,
    methodology: METHODOLOGY_SECTIONS,
    geometry: GEOMETRY_TEXT,
    library: LIBRARY,
    searchLibrary,
    sourceKind: SOURCE_KIND_FI,
  },
};

export function content() {
  const loc = getLocale();
  return pack[loc] ?? pack.fi;
}
