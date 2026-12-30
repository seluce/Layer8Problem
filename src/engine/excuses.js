/**
 * The rules of the excuses (8.2): which sort each of the forty is, who believes
 * what, and what it costs when somebody does not.
 *
 * Imported by the game (engine_excuses.js), by both simulators and by lint-data,
 * so a number changed here is changed everywhere. No words in here: the sentence
 * he says is data_excuses.js, which is recorded and stays as it is; what comes of
 * it is data_alibis.js, by the ids below.
 */
import { PEOPLE, NAME_OF, idOf } from './favours.js';

/** Where one can be used: in a scene he walked into or a call, never in an emergency. */
export const EXCUSE_TYPES = ['coffee', 'server', 'sidequest', 'calls', 'rep'];

/** The five sorts, eight excuses each. Three different ones are laid out. */
export const KINDS = ['house', 'office', 'food', 'body', 'odd'];

/**
 * The forty, in the order of data_excuses.js: id, sort, how many minutes it
 * takes to really do it, and the picture on its card (assets/img/motifs).
 * lint-data holds the length against the list and every id against the texts.
 */
const ROWS = [
    ['lasagne', 'food', 5, 'tupper'], ['sockets', 'house', 15, 'socket'], ['microwave', 'food', 10, 'microwave'], ['desk', 'office', 15, 'desk'],
    ['windows', 'house', 10, 'pane'], ['soymilk', 'food', 10, 'milk'], ['decaf', 'food', 5, 'beans'], ['pigeon', 'odd', 10, 'pigeon'],
    ['wastepaper', 'odd', 10, 'scrap'], ['sunburn', 'odd', 10, 'plant'], ['rissole', 'food', 15, 'rissole'], ['throat', 'body', 15, 'firstaid'],
    ['fengshui', 'odd', 10, 'compass'], ['hello', 'odd', 5, 'shout'], ['blind', 'house', 5, 'blind'], ['scissors', 'office', 10, 'scissors'],
    ['noodles', 'food', 10, 'noodles'], ['static', 'body', 5, 'bolt'], ['spelling', 'odd', 15, 'note'], ['clock', 'house', 5, 'clock'],
    ['bless', 'body', 10, 'tissue'], ['tube', 'house', 10, 'tube'], ['notepad', 'office', 10, 'form'], ['water', 'food', 5, 'machine'],
    ['earlobe', 'body', 10, 'ear'], ['cushion', 'body', 10, 'cushion'], ['signature', 'office', 5, 'pen'], ['iron', 'body', 5, 'iron'],
    ['cooler', 'house', 15, 'cooler'], ['jacket', 'odd', 5, 'jacket'], ['punch', 'office', 5, 'punch'], ['eye', 'body', 5, 'eye'],
    ['radiator', 'house', 10, 'radiator'], ['clips', 'office', 15, 'clip'], ['roll', 'odd', 10, 'roll'], ['mug', 'food', 10, 'mug'],
    ['shredder', 'office', 15, 'shredder'], ['soap', 'house', 5, 'soap'], ['shoe', 'body', 5, 'shoe'], ['pens', 'office', 10, 'pens']
];
export const EXCUSES = ROWS.map(([id, kind, m, motif]) => ({ id, kind, m, l: m / 5 * 2, motif }));
export const EXCUSE_IDS = EXCUSES.map(x => x.id);
/** The picture of the n-th, a drawing of tools/make-motifs.mjs. */
export const excusePicture = (x) => `assets/img/motifs/${EXCUSES[x].motif}.svg`;

/**
 * Who believes what. Everybody has one sort that goes straight to the heart
 * (`likes`), two they swallow and two they do not. Laid out over the seven,
 * every sort is doubted by two or three of them, so no card is the safe one.
 */
export const BELIEFS = {
    kevin:   { likes: 'food',   doubts: ['office', 'body'] },
    chantal: { likes: 'body',   doubts: ['house', 'office'] },
    wichtig: { likes: 'odd',    doubts: ['food', 'body'] },
    egon:    { likes: 'house',  doubts: ['office', 'odd'] },
    elster:  { likes: 'office', doubts: ['house', 'food'] },
    markus:  { likes: 'food',   doubts: ['body', 'odd'] },
    gabi:    { likes: 'body',   doubts: ['house', 'odd'] }
};

/** How somebody takes it, and what that does: aggro, radar and standing. */
export const TAKES = {
    likes:  { a: -5, rep: 2 },
    buys:   {},
    doubts: { b: 3 },
    again:  { b: 5, rep: -2 }
};
export const HOWS = Object.keys(TAKES);

/**
 * How `who` takes an excuse of this sort. `told` is what he has said so far in
 * this run, [{ x, w }]: the same sort twice to the same person is known, however
 * much they liked it the first time.
 */
export function takenBy(who, kind, told = []) {
    if (!BELIEFS[who]) return null;
    if (told.some(lie => lie.w === who && EXCUSES[lie.x]?.kind === kind)) return 'again';
    return BELIEFS[who].likes === kind ? 'likes' : BELIEFS[who].doubts.includes(kind) ? 'doubts' : 'buys';
}

/** The colleague a scene has standing in front of him, by id, or null. */
export const listenerOf = (ev) => idOf(ev?.char) ?? null;

/**
 * In most scenes nobody of the seven stands in front of him. In this share of
 * those somebody is within earshot, and believes it or does not, like a
 * listener.
 */
export const EARSHOT = 0.5;
// Their names as both trees write them: the title is another one in English,
// and „Wichtig“ alone is a word.
const CALLED = PEOPLE.map(id => (id === 'wichtig' ? /Dr\.? Wichtig/ : new RegExp(NAME_OF[id].split(' ').at(-1))));
/**
 * Who may be within earshot of `ev`, as indices into PEOPLE. Nobody the scene
 * speaks of: it has its own idea of where they are. Nobody who is out of the
 * house (`out`, by id), and nobody at all where a colleague is listening.
 */
export function inEarshot(ev, out = []) {
    if (!ev || listenerOf(ev)) return [];
    const said = [ev.text, ...(ev.opts ?? []).map(o => o.t), ...Object.values(ev.nodes ?? {}).flatMap(n => [n.text, ...(n.opts ?? []).map(o => o.t)])].join(' ');
    return PEOPLE.flatMap((id, i) => (out.includes(id) || CALLED[i].test(said) ? [] : [i]));
}

/**
 * Three of three different sorts. `draw(eligible)` hands out one index of those
 * offered to it (draw_bag.js in the game, a die in the simulators).
 */
export function layOut(draw) {
    const out = [];
    while (out.length < 3) {
        const free = EXCUSES.flatMap((x, i) => (out.some(o => EXCUSES[o].kind === x.kind) ? [] : [i]));
        const i = draw(free);
        if (i == null) break;
        out.push(i);
    }
    return out;
}

/**
 * The scene he ran from is not solved. In a third of the cases it is waiting
 * for him: from RETURNS.gap minutes on, or on the next day of the week, it is
 * the next one of its pool.
 */
export const RETURNS = { share: 0.35, gap: 75 };
/** The owed scene of this pool, the one waiting longest, or null. */
export function owedScene(fled, pool, time, day) {
    const due = pool.filter(ev => fled?.[ev.id]?.owed && (fled[ev.id].d !== day || time - fled[ev.id].at >= RETURNS.gap));
    return due.sort((a, b) => fled[a.id].d - fled[b.id].d || fled[a.id].at - fled[b.id].at)[0] ?? null;
}

/** From so many minutes after it, the house has something to report (the ticker). */
export const ECHO_AFTER = 45;
