import { state, formatClock } from './engine_state.svelte.js';
import { tree, t, tf } from '../i18n/i18n.svelte.js';
import { renderRecipe } from './recipe.js';
import { NAME_OF, GIVES, CLOSING, goingOn, alongWith, hasHook } from './favours.js';

/**
 * The faces at the displays (8.1): who owes him one and hangs where it helps,
 * and what a colleague is doing for him or to him just now.
 *
 * Worked out once here for both looks and for the phone's row; the components
 * only draw. It reads runes alone, so a $derived over it follows the day.
 *
 * Egon and Frau Elster have no place of their own: he turns up at a locked
 * answer (EventView.svelte), she at a result (VoidButton.svelte).
 */
export const SPOT_OF = { kevin: 'tickets', chantal: 'aggro', wichtig: 'radar', gabi: 'team', markus: 'backpack' };
/** Where something going on is shown: at what it changes. */
const EFFECT_AT = { calm: 'radar', watch: 'radar', heat: 'aggro', shut: 'backpack', later: 'tickets' };
const ORDER = ['tickets', 'aggro', 'radar', 'team', 'backpack'];
/** The little drawing on the sign: what the favour is about. */
export const ICON_OF = {
    kevin: 'assets/img/ui/ui_ticket.webp', chantal: 'assets/img/ui/ui_angry.webp', wichtig: 'assets/img/ui/ui_eye.webp', gabi: 'assets/img/ui/ui_message.webp', markus: 'assets/img/ui/ui_items.webp',
    egon: 'assets/img/ui/ui_items.webp', elster: 'assets/img/ui/ui_excuse.webp'
};

/** The colleague as the tree knows them: portrait, name, role. */
export const personOf = (id) => tree().chars?.find(c => c.name === NAME_OF[id]) ?? null;
const at = (min) => (min >= CLOSING ? t('favour.closing') : formatClock(min));

const SIGN = {
    kevin:   () => tf('favour.sign.kevin', { n: GIVES.kevin.tickets }),
    chantal: () => tf('favour.sign.chantal', { n: GIVES.chantal.a }),
    wichtig: () => t('favour.sign.wichtig'),
    markus:  () => tf('favour.sign.markus', { n: GIVES.markus.offer }),
    gabi:    () => tf('favour.sign.gabi', { n: GIVES.gabi.rep })
};

/**
 * Every face on the screen, in the order the displays stand in:
 * { key, who, spot, tone, sign, img, name, label, until }.
 *
 * tone   'owes' can be redeemed today, 'waits' tomorrow at the earliest,
 *        'calm' works for him, 'bad' against him
 */
export function favourFaces() {
    const f = state.favours;
    if (!f || state.isPartyMode || state.tutorialStep !== null || state.stageWatching) return [];
    const face = (who, spot, tone, sign, more = {}) => {
        const person = personOf(who);
        return { key: `${who}-${more.kind ?? 'owed'}`, who, spot, tone, sign, img: person?.img ?? null, name: person?.name ?? NAME_OF[who], ...more };
    };
    const owed = f.owed.filter(e => SPOT_OF[e.who]).map(({ who }) =>
        face(who, SPOT_OF[who], f.spent ? 'waits' : 'owes', f.spent ? t('favour.sign.tomorrow') : SIGN[who]()));
    const on = goingOn(f, state.time).map(({ who, kind, until, tickets }) =>
        face(who, EFFECT_AT[kind], kind === 'calm' ? 'calm' : 'bad',
             kind === 'later' ? tf('favour.sign.later', { until: at(until), n: tickets }) : tf('favour.sign.until', { until: at(until) }),
             { kind, until, tickets }));
    return [...on, ...owed].sort((a, b) => ORDER.indexOf(a.spot) - ORDER.indexOf(b.spot));
}
export const facesAt = (spot) => favourFaces().filter(f => f.spot === spot);
// i18n-uses: favour.on.calm, favour.on.watch, favour.on.heat, favour.on.shut, favour.on.later

/** One line of data_favours.js, with what it costs kept beside its name. */
export const lineOf = (id, key) => (tree().favours?.[id]?.[key] ?? '').replace(/ (?=\(?[+−]\d)/g, '\u00a0');

/** What the catch of a favour is right now: { text, none, pal }. */
export function catchOf(id) {
    const pal = alongWith(id, state.reputation);
    if (pal) return { none: true, pal, text: tf('favour.tip.pal', { name: renderRecipe({ k: `favour.name.${pal}` }) }) };
    if (!hasHook(id, state.reputation)) return { none: true, pal: null, text: t('favour.tip.noCatch') };
    return { none: false, pal: null, text: lineOf(id, 'catch') };
}
