import { SIGN_GLYPH } from "../../lib/signs";

/** Merkkiglyfi tekstimuodossa (VS15), ettei Android muuta sitä värilliseksi emojiksi. */
export const glyph = (i: number): string => SIGN_GLYPH[i] + "\uFE0E";
