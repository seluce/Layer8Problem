<!--
  What tomorrow inherits, before and after sleep, and one line about the night
  itself. That it can all be read is the point: evenings are for planning.
-->
<script>
    import { state as game } from '../engine/engine_state.svelte.js';
    import { renderRecipe } from '../engine/recipe.js';
    import { t, tf } from '../i18n/i18n.svelte.js';

    /** `night` is computeNightCarry()'s report, `day` tomorrow by name. */
    let { night, day } = $props();

    // i18n-uses: stat.tickets, stat.aggro, stat.radar, stat.lazy, stat.excuses
    const percent = (v) => `${Math.round(v ?? 0)}%`;
    const rows = $derived([
        { img: 'assets/img/ui/ui_ticket.webp', label: 'stat.tickets', was: night.ticketsBefore, is: night.ticketsAfter, hot: night.ticketsAfter >= 3 },
        { img: 'assets/img/ui/ui_angry.webp',  label: 'stat.aggro',   was: percent(night.alBefore), is: percent(night.alAfter), hot: night.alAfter >= 50 },
        { img: 'assets/img/ui/ui_eye.webp',    label: 'stat.radar',   was: percent(night.crBefore), is: percent(night.crAfter), hot: night.crAfter >= 50 },
        { img: 'assets/img/ui/ui_lazy.webp',   label: 'stat.lazy',    was: percent(night.fl), is: percent(night.fl), hot: night.fl >= 50 },
        { img: 'assets/img/ui/ui_excuse.webp', label: 'stat.excuses', was: night.excusesBefore, is: night.excusesAfter }
    ]);
    // Prose from the data tree, so it arrives as a path into it.
    const sleep = $derived(!night.sleep ? '' : typeof night.sleep === 'string' ? night.sleep : renderRecipe(night.sleep) ?? '');
</script>

<section class={{ px: game.stageLive }}>
    <h3>{tf('end.carry.title', { day })}</h3>
    <ul>
        {#each rows as row (row.label)}
            <li><img src={row.img} alt=""><span>{t(row.label)}</span><span class="was">{row.was}</span><span class="to">→</span><b class={{ hot: row.hot }}>{row.is}</b></li>
        {/each}
    </ul>
</section>
{#if sleep}<p class={{ px: game.stageLive }}>{sleep}</p>{/if}

<style>
    section { flex: none; }
    h3 { margin-bottom: 0.25rem; color: #8f3f2a; font-weight: 700; font-size: 1rem; line-height: 1.2; }
    .px :is(h3, b) { font-family: var(--px-font); }
    .px h3 { font-size: 1.1875rem; }
    ul { display: grid; gap: 0.1875rem; }
    li { display: grid; grid-template-columns: 1.5rem minmax(0, 1fr) 4rem 1.5rem 4.5rem; gap: 0.625rem; align-items: center; line-height: 1.2; font-variant-numeric: tabular-nums; }
    img { width: 1.375rem; height: 1.375rem; object-fit: contain; }
    .was { color: #5f5560; text-align: right; white-space: nowrap; }
    .to { color: #5f5560; text-align: center; }
    b { text-align: right; white-space: nowrap; font-weight: 700; font-size: 1rem; }
    .px b { font-size: 1.25rem; }
    .hot { color: #a5211a; }
    p { flex: none; padding-top: 0.625rem; border-top: 1px solid #c9bb95; color: #1e3a8a; font: 400 1.0625rem/1.3 Kalam, cursive; }
    p.px { border-top: 4px solid #d5c8a5; }
    @media (min-width: 1025px) and (max-height: 820px) {
        ul { gap: 0; }
        img { width: 1.1875rem; height: 1.1875rem; }
        .px b { font-size: 1.125rem; }
        p { padding-top: 0.375rem; font-size: 0.9375rem; }
    }
    @media (max-width: 1024px) { li { grid-template-columns: 1.375rem minmax(0, 1fr) 3rem 1.25rem 3rem; gap: 0.375rem; } }
</style>
