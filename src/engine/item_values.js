/**
 * What an item moves, for whoever shows it (components/ItemValues.svelte).
 *
 * Read off the numbers the engine books (`use`, `passive` in data_items.js) and
 * never off the prose: until 8.1 the sheet quoted "Lowers AGGRO by 15" out of a
 * sentence typed by hand, and nothing held the two together. What helps stands
 * in front of what it costs. No Svelte in here, the Node tests read it too.
 */
// i18n-uses: stat.aggro, stat.lazy, stat.boss.short
const BARS = [
    { key: 'a', name: 'stat.aggro',      img: 'assets/img/ui/ui_angry.webp' },
    { key: 'l', name: 'stat.lazy',       img: 'assets/img/ui/ui_lazy.webp' },
    { key: 'b', name: 'stat.boss.short', img: 'assets/img/ui/ui_eye.webp' }
];

export function valuesOf(item) {
    const from = item?.use ?? item?.passive ?? {};
    return BARS.filter(bar => from[bar.key]).map(bar => ({ ...bar, v: from[bar.key] }))
        .sort((x, y) => (x.v > 0) - (y.v > 0));
}
export const signed = (v) => (v > 0 ? '+' : '−') + Math.abs(v);
