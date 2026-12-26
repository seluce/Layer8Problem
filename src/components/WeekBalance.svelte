<!--
  The week on the time card: five rows, and each day stamped as it was got
  through. It stands under the night, where the week is still filling up, and
  under its end, with the totals (EndScreen.svelte puts the rows together).

  Numbers and ids only: the balance sheet is a snapshot taken before endWeek()
  empties the week (engine_week.buildWeekBalance), and every word is read here.
-->
<script>
    import { state as game } from '../engine/engine_state.svelte.js';
    import { dayName, WEEK_DAY_KEYS } from '../engine/engine_week.js';
    import { renderRecipe } from '../engine/recipe.js';
    import { t, tf } from '../i18n/i18n.svelte.js';
    import EndMarks from './EndMarks.svelte';

    /** @type {{ week: { rows: object[], coffee?: number, mails?: number }, cause: string|null }} */
    let { week, cause = null } = $props();

    // On a phone the pictures stand in for the words.
    // i18n-uses: stat.tickets, stat.lazy, stat.aggro, stat.boss.short
    const COLUMNS = [{ label: 'stat.tickets', img: 'assets/img/ui/ui_ticket.webp' }, { label: 'stat.lazy', img: 'assets/img/ui/ui_lazy.webp' }, { label: 'stat.aggro', img: 'assets/img/ui/ui_angry.webp' }, { label: 'stat.boss.short', img: 'assets/img/ui/ui_eye.webp' }];

    // The day the week broke on brings its cause instead of figures. They are
    // still in the state, and the cell it broke in is marked.
    const CULPRIT = { rage: 'a', chef: 'b', tickets: 'tickets' };
    const rows = $derived(WEEK_DAY_KEYS.map((key, day) => {
        const row = week.rows?.find(r => r.day === day);
        if (!row) return { key, day };
        const at = row.win ? row : { tickets: game.tickets, l: game.fl, a: game.al, b: game.cr };
        // i18n-uses: end.card.done
        return { key, day, there: true, now: row.now, win: row.win, stamp: row.win ? t('end.card.done') : renderRecipe(row.title) ?? '',
                 cells: ['tickets', 'l', 'a', 'b'].map(k => ({ k, text: k === 'tickets' ? `${at[k]}` : `${Math.round(at[k])}%`,
                     hot: row.win ? at[k] >= (k === 'tickets' ? 7 : 70) : CULPRIT[cause] === k })) };
    }));

    // i18n-uses: week.summary.totals, week.summary.totalsOne
    const totals = $derived(week.coffee === undefined ? null
        : tf(week.mails === 1 ? 'week.summary.totalsOne' : 'week.summary.totals', { coffee: week.coffee, mails: week.mails }));
</script>

<div class={['week', { px: game.stageLive }]}>
    <table>
        <thead><tr><th scope="col">{t('end.card.day')}</th><th></th>{#each COLUMNS as c (c.label)}<th scope="col"><span>{t(c.label)}</span><img src={c.img} alt=""></th>{/each}</tr></thead>
        <tbody>
            {#each rows as row (row.key)}
                <tr class={{ open: !row.there, now: row.now, lost: row.there && !row.win }}>
                    <th scope="row">{dayName(row.day)}</th>
                    <td class="how">{#if row.stamp}<span>{row.stamp}</span>{/if}</td>
                    {#each row.cells ?? [] as cell (cell.k)}<td class={{ hot: cell.hot }}>{cell.text}</td>{:else}<td colspan="4"></td>{/each}
                </tr>
            {/each}
        </tbody>
    </table>
    {#if totals}<p>{totals}</p>{/if}
</div>
<EndMarks />

<style>
    .week { flex: none; }
    table { width: 100%; border-collapse: collapse; font-size: 0.9375rem; line-height: 1.15; font-variant-numeric: tabular-nums; }
    :is(th, td) { padding: 0 0.375rem; text-align: right; white-space: nowrap; }
    thead img { display: none; }
    thead th { padding-bottom: 0.375rem; color: #5f5560; font-weight: 400; font-size: 0.75rem; }
    .px thead th { font-family: var(--px-font); font-size: 0.875rem; }
    :is(thead th:first-child, tbody th) { text-align: left; }
    tbody :is(th, td) { height: 2.25rem; border-top: 1px solid #c9bb95; }
    .px tbody :is(th, td) { border-top: 3px solid #d5c8a5; }
    tbody th { font-weight: 700; font-size: 1rem; }
    .px tbody th { font-family: var(--px-font); font-size: 1.25rem; }
    .open th { color: #857a5e; }
    .now :is(th, td) { background: #e3d5ad; }
    .lost :is(th, td) { background: #e6cdb0; }
    .hot { color: #a5211a; font-weight: 800; }
    .how { text-align: center; }
    .how span { display: inline-block; padding: 0.1875rem 0.4375rem 0.25rem; border: 2px solid; border-radius: 3px; color: #23793f; font-weight: 800; font-size: 0.6875rem; line-height: 1.05; white-space: nowrap; text-transform: uppercase; rotate: -3deg; }
    .px .how span { border-width: 3px; border-radius: 0; font: 700 0.875rem/1.05 var(--px-font); }
    .lost .how span { color: #b3261e; }
    p { margin-top: 0.5rem; color: #5f5560; font-size: 0.875rem; }
    @media (min-width: 1025px) and (max-height: 820px) {
        tbody :is(th, td) { height: 1.75rem; }
        thead th { padding-bottom: 0.1875rem; }
        p { margin-top: 0.3125rem; }
    }
    @media (max-width: 1024px) {
        table { font-size: 0.8125rem; }
        :is(th, td) { padding: 0 0.1875rem; }
        thead th span { position: absolute; clip-path: inset(50%); }
        thead img { display: inline; width: 1.25rem; height: 1.25rem; object-fit: contain; }
        tbody th { font-size: 0.875rem; }
        .how span { padding: 0.125rem 0.25rem; font-size: 0; }
        .how span::before { content: '✓'; font-size: 0.75rem; }
        .lost .how span::before { content: '✗'; }
    }
</style>
