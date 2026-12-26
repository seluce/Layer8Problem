<!--
  The day in four bars on the time card (EndScreen.svelte), and the one it
  broke on marked. Whoever got fired should see the boss radar, not four
  equally loud numbers.

  After a gala the bars are the day's, at 16:30: startParty() wipes the state
  and leaves them in closingFigures. The evening has a page of its own.
-->
<script>
    import { state as game } from '../engine/engine_state.svelte.js';
    import { t } from '../i18n/i18n.svelte.js';
    import EndMarks from './EndMarks.svelte';

    let { cause = null } = $props();

    // Which value ended the day? Clocking off and the party have no culprit.
    const CULPRIT = { rage: 'al', chef: 'cr', tickets: 'tickets' };
    const guilty = $derived(CULPRIT[cause] ?? null);

    const TICKET_MAX = 10;
    const figures = $derived(game.closingFigures ?? game);
    // i18n-uses: stat.lazy, stat.aggro, stat.radar.short
    const BARS = [
        { key: 'fl', img: 'assets/img/ui/ui_lazy.webp',  label: 'stat.lazy',        color: '#2f9d55' },
        { key: 'al', img: 'assets/img/ui/ui_angry.webp', label: 'stat.aggro',       color: '#e07b1f' },
        { key: 'cr', img: 'assets/img/ui/ui_eye.webp',   label: 'stat.radar.short', color: '#c0392f' }
    ];
</script>

<ul class={{ px: game.stageLive }}>
    {#each BARS as s (s.key)}
        {const value = $derived(Math.round(figures[s.key] ?? 0))}
        <li class={{ guilty: guilty === s.key }}>
            <img src={s.img} alt=""><span>{t(s.label)}</span>
            <span class="bar" aria-hidden="true"><i style="width: {Math.min(100, value)}%; background: {s.color}"></i></span><b>{value}%</b>
            {#if guilty === s.key}<em>{t('dayReport.endedHere')}</em>{/if}
        </li>
    {/each}
    <li class={{ guilty: guilty === 'tickets' }}>
        <img src="assets/img/ui/ui_ticket.webp" alt=""><span>{t('stat.tickets')}</span>
        <span class="heap" aria-hidden="true">{#each { length: TICKET_MAX } as _, i (i)}<i class={{ on: i < figures.tickets }}></i>{/each}</span><b>{figures.tickets}/{TICKET_MAX}</b>
        {#if guilty === 'tickets'}<em>{t('dayReport.endedHere')}</em>{/if}
    </li>
</ul>
<EndMarks />

<style>
    ul { flex: none; display: grid; gap: 1.5rem; }
    li { display: grid; grid-template-columns: 1.75rem 5.5rem minmax(0, 1fr) 5.75rem; gap: 0.125rem 0.75rem; align-items: center; font-size: 1rem; line-height: 1.2; }
    img { width: 1.75rem; height: 1.75rem; object-fit: contain; }
    b { text-align: right; white-space: nowrap; font-weight: 700; font-size: 1.25rem; font-variant-numeric: tabular-nums; }
    .px :is(b, em) { font-family: var(--px-font); }
    .px b { font-size: 1.625rem; }
    .guilty { margin: -0.4375rem -0.75rem; padding: 0.4375rem 0.75rem; background: #e6cdb0; }
    .guilty b { color: #a5211a; }
    em { grid-column: 2 / -1; color: #a5211a; font-style: normal; font-weight: 700; font-size: 0.875rem; }
    .px em { font-size: 1rem; }
    .bar { display: block; height: 0.875rem; background: #cdbf9c; border-radius: 999px; overflow: hidden; box-shadow: inset 0 1px 3px rgb(60 40 20 / 0.45); }
    .bar i { display: block; height: 100%; }
    .px .bar { height: 1.375rem; border-radius: 0; box-shadow: 0 0 0 3px #14141f; }
    .heap { display: flex; gap: 0.3125rem; }
    .heap i { flex: 1 1 0; height: 0.875rem; background: #cdbf9c; border-radius: 3px; }
    .heap .on { background: #8a4fc4; }
    .px .heap { gap: 0.4375rem; }
    .px .heap i { height: 1.375rem; border-radius: 0; box-shadow: 0 0 0 3px #14141f; }
    @media (min-width: 1025px) and (max-height: 820px) { ul { gap: 0.875rem; } }
    @media (max-width: 1024px) {
        ul { gap: 0.875rem; }
        li { grid-template-columns: 1.375rem 4.375rem minmax(0, 1fr) 3.5rem; gap: 0.125rem 0.5rem; font-size: 0.875rem; }
        img { width: 1.375rem; height: 1.375rem; }
        b { font-size: 1.0625rem; }
    }
</style>
