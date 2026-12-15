import { de } from '../text/de.js';
import { en } from '../text/en.js';

// The stage's words. Everything the stage writes is a key into
// src/text/<lang>.js, never the sentence itself: a log line keeps its key and
// its values and is worded when it is shown, so a language switch rewords the
// whole log. A value that is itself a key (a name, a day) is worded too, so a
// line about Ms Elster says "Ms Elster" in English and "Frau Elster" in German.

export const TEXT = { de, en };
export let LANG = 'de';
export const setLang = l => { if (TEXT[l]) LANG = l; };
export const lang = () => LANG;
export function tx(key, vars) {
  const s = TEXT[LANG][key] ?? TEXT.de[key] ?? key;
  return vars ? s.replace(/\{(\w+)\}/g, (m, k) => { const v = vars[k]; return v === undefined ? m : (TEXT.de[v] !== undefined ? tx(v) : String(v)); }) : s;
}
