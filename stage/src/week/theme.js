import { keepFresh } from '../core/fresh.js';
import { DAY, WRITTEN, given } from './calendar.js';

// The theme of the week, as far as the picture has to know it: which of the
// four it is, the four cases of it in their order (one a day, Monday to
// Thursday) and, in the week of the visit, who headquarters really is. All of
// it by id, from the game's src/engine/themes.js; the recorded days and the
// demo weeks have none. What becomes of a case is in the week's answers
// (calendar.js GIVEN), as with every other scene.
export const THEME = { id: null, telling: 0, cast: [], guest: null, audit: [] };
/** The week's theme, or none. `audit`: where they look on which day. */
export function setTheme(t = null) {
  Object.assign(THEME, { id: t?.id ?? null, telling: t?.telling ?? 0, cast: [...(t?.cast ?? [])], guest: t?.guest ?? null, audit: [...(t?.audit ?? [])] });
  WRITTEN.n++;
}
/** The chat of a case: visit, 'thermos' -> 'sq_visit_thermos'. */
export const themeChat = (id, name) => `sq_${id}_${name}`;
/** The case today's first errand is about, or null: Friday has none. */
export const caseToday = () => (DAY < 4 ? THEME.cast[DAY] ?? null : null);
/** True while today's case waits for its answer. */
export const caseWaits = () => { const c = caseToday(); return !!c && given(themeChat(THEME.id, c)) === null; };
keepFresh(THEME);
