<!--
  The folder of a theme week (8.3): on the left the company's sheets, a tab for
  every morning so far, on the right what the week is about, case by case.

  Everything on it is worked out while it is open, from the theme and the
  answers (engine/theme_folder.js); nothing is kept but which sheet has been
  seen. Each theme has a cardboard of its own.
-->
<script>
    import { state as game } from '../../engine/engine_state.svelte.js';
    import { dayName } from '../../engine/engine_week.js';
    import { renderRecipe } from '../../engine/recipe.js';
    import { casesOf, euros, knownOf, ledgerOf, LAST_SHEET, topSheet } from '../../engine/theme_folder.js';
    import { t, tf, tree } from '../../i18n/i18n.svelte.js';
    import ClosingSheet from './ClosingSheet.svelte';
    import WeekSheet from './WeekSheet.svelte';

    const theme = $derived(game.folderOpen ? game.week.theme : null);
    const words = $derived(theme ? tree().weeks?.[theme.id] : null);
    const today = $derived(game.week.dayIndex);
    const newest = $derived(theme ? topSheet(theme, today, game.answers) : 0);
    const over = $derived(newest === LAST_SHEET);
    const rows = $derived(theme ? casesOf(theme, today, game.answers) : []);
    const known = $derived(theme ? knownOf(theme, today) : []);
    const ledger = $derived(theme ? ledgerOf(theme, today, game.answers) : null);

    // Which sheet lies on top: today's when it is opened, and on Friday the
    // last one as soon as there is one.
    let picked = $state(0);
    $effect(() => { if (game.folderOpen) picked = 0; });
    const tabs = $derived([...Array.from({ length: today }, (_, i) => ({ no: i + 1, name: t(SHORT[i]) })), ...(over ? [{ no: LAST_SHEET, name: t('folder.closing') }] : [])]);
    const top = $derived(picked || newest);

    // i18n-uses: week.short.mon, week.short.tue, week.short.wed, week.short.thu, week.short.fri
    const SHORT = ['week.short.mon', 'week.short.tue', 'week.short.wed', 'week.short.thu', 'week.short.fri'];
</script>

{#if theme && words}
<div class={['folder', theme.id, game.stageLive ? 'folder-px' : 'folder-classic']}>
    <header>
        <h2>{words.name}</h2>
        <button type="button" class="shut" data-action="closeFolder" aria-label={t('common.close')} title={t('common.close')}>✕</button>
    </header>
    <div class="inside">
        <section class="left" aria-label={t('folder.sheets')}>
            <div class="tabs">
                {#each tabs as tab (tab.no)}<button type="button" class={{ on: top === tab.no }} aria-pressed={top === tab.no} onclick={() => { picked = tab.no; }}>{tab.name}</button>{/each}
            </div>
            {#if top === LAST_SHEET}<ClosingSheet {theme} day={today} />{:else}<WeekSheet {theme} day={top} />{/if}
        </section>
        <section class="right" aria-label={words.name}>
            <p class="rule">{words.rule}</p>
            <ol>
                {#each rows as row (row.on)}
                    <li class={{ empty: !row.come }}>
                        {#if row.come}
                            <img src={row.pic} alt="" width="52" height="52">
                            <div class="what">
                                <p class="name">{renderRecipe(row.name)}</p>
                                {#if row.traits}<p class="traits">{row.traits.map(renderRecipe).join(' · ')}</p>{/if}
                                {#if row.answer}
                                    <p class={['answer', theme.id === 'visit' && row.given]}>{#if theme.id === 'visit' && row.given}<i aria-hidden="true"></i>{/if}{renderRecipe(row.answer)}</p>
                                {/if}
                            </div>
                            {#if row.stamp}<span class={['stamp', { good: row.good }]}>{renderRecipe(row.stamp)}</span>{/if}
                            {#if row.amount != null}<span class="amount">{tf('folder.euros', { n: euros(row.amount) })}</span>{/if}
                        {:else}
                            <span class="blank" aria-hidden="true">?</span>
                            <div class="what"><p class="name">{dayName(row.on - 1)}</p><p class="answer">{t(row.today ? 'folder.today' : 'folder.later')}</p></div>
                        {/if}
                    </li>
                {/each}
            </ol>
            {#if theme.id === 'visit' && today < 5}
                <div class="known"><h3>{t('folder.known')}</h3><p>{known.length ? known.map(renderRecipe).join(' · ') : t('folder.nothing')}</p></div>
            {/if}
            {#if ledger}
                <dl class="known"><div><dt>{words.sum}</dt><dd>{tf('folder.euros', { n: euros(ledger.sum) })}</dd></div><div><dt>{words.cost}</dt><dd>{tf('folder.euros', { n: ledger.cost })}</dd></div></dl>
            {/if}
        </section>
    </div>
</div>
{/if}

<style>
    .folder { --card: #cf7a72; --lit: #e39a91; --dim: #a9564f; --ink: #14141f; position: relative; display: flex; flex-direction: column; width: min(68rem, 100%); max-height: min(46rem, 100dvh - 2rem); padding: 0 1.25rem 1.25rem; background: var(--card); color: #29324a; font-size: 0.9375rem; line-height: 1.4; }
    .folder.audit { --card: #8fb4c6; --lit: #b0cddb; --dim: #668ea3; }
    .folder.move { --card: #d3a873; --lit: #e6c598; --dim: #ab8150; }
    .folder.cuts { --card: #92bf97; --lit: #b3d6b6; --dim: #6a9a70; }
    .folder-classic { border-radius: 4px; box-shadow: 0 18px 50px rgb(0 0 0 / 0.55), inset 0 2px 0 var(--lit); }
    .folder-px { box-shadow: 0 0 0 4px var(--ink), inset 0 4px 0 0 var(--lit), inset 0 -4px 0 0 var(--dim); }

    header { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 0.875rem 0; }
    h2 { color: #1a1f2f; font-size: 1.375rem; font-weight: 800; line-height: 1.2; }
    .folder-px h2 { font: 700 1.625rem/1.1 var(--px-font); }
    .shut { flex: none; width: 2.375rem; height: 2.375rem; display: flex; align-items: center; justify-content: center; background: #2f3b63; color: #f3ead2; font-size: 1.125rem; line-height: 1; }
    .shut:is(:hover, :focus-visible) { background: #3d4d80; }
    .folder-px .shut { box-shadow: 0 0 0 3px var(--ink), inset 0 4px 0 0 #54659b, inset 0 -4px 0 0 #1f2947; }
    .folder-classic .shut { border-radius: 4px; }

    .inside { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 1.5rem; min-height: 0; overflow: hidden auto; overscroll-behavior: contain; padding: 0.25rem 0.5rem 0.625rem 0.25rem; scrollbar-width: thin; scrollbar-color: var(--dim) transparent; }
    .left, .right { min-width: 0; }

    .tabs { display: flex; flex-wrap: wrap; gap: 0.375rem; padding: 0 0.375rem; }
    .tabs button { min-width: 2.75rem; padding: 0.375rem 0.625rem 0.4375rem; background: #e6e0cd; color: #475069; font-size: 0.875rem; font-weight: 700; line-height: 1.2; }
    .tabs button.on { background: #fdfbf4; color: #1b2338; }
    .folder-classic .tabs button { border-radius: 4px 4px 0 0; }
    .folder-px .tabs button { font: 700 1rem/1.1 var(--px-font); box-shadow: 0 0 0 3px var(--ink); }

    .rule { padding: 0.5rem 0.75rem; margin-bottom: 0.75rem; background: #fff1bf; color: #4a3208; }
    ol { display: grid; gap: 0.5rem; }
    li { display: flex; align-items: center; gap: 0.75rem; min-width: 0; padding: 0.5rem 0.75rem 0.5rem 0.5rem; background: #fdfbf4; }
    .folder-px :is(li, .rule, .known) { box-shadow: 0 0 0 3px var(--ink); }
    .folder-px ol { gap: 0.75rem; }
    li.empty { background: rgb(253 251 244 / 0.72); }
    li img, .blank { flex: none; width: 3.25rem; height: 3.25rem; padding: 0.25rem; background: #cfe0e6; }
    .blank { display: flex; align-items: center; justify-content: center; background: #d9d6cb; color: #55617c; font-size: 1.5rem; font-weight: 800; }
    .what { flex: 1; min-width: 0; overflow-wrap: break-word; }
    .name { color: #1b2338; font-weight: 800; line-height: 1.25; }
    .traits { color: #475069; font-size: 0.875rem; }
    .answer { display: flex; align-items: center; gap: 0.375rem; color: #475069; font-size: 0.875rem; }
    .answer i { flex: none; width: 0.875rem; height: 0.875rem; background: var(--badge); box-shadow: 0 0 0 1px rgb(20 20 31 / 0.6); }
    .answer.gold { --badge: #f2b705; } .answer.blue { --badge: #3f7fd0; } .answer.yellow { --badge: #ffee6b; }
    .stamp { flex: none; padding: 0.1875rem 0.5rem 0.25rem; border: 3px solid currentcolor; color: #a3262c; font-size: 0.8125rem; font-weight: 800; line-height: 1.1; rotate: -4deg; }
    .stamp.good { color: #1c6b3c; }
    .folder-px .stamp { font: 700 1rem/1 var(--px-font); }
    .amount { flex: none; font-variant-numeric: tabular-nums; font-weight: 800; color: #1b2338; }
    .known { margin-top: 0.75rem; padding: 0.5rem 0.75rem 0.625rem; background: #fdfbf4; }
    .known h3 { color: #475069; font-size: 0.8125rem; font-weight: 700; }
    .known > div { display: flex; justify-content: space-between; gap: 1rem; }
    .known dd { font-variant-numeric: tabular-nums; font-weight: 800; }

    @media (max-width: 767px) {
        .folder { max-height: 100dvh; height: 100dvh; padding: 0 0.75rem 0.75rem; }
        .inside { grid-template-columns: minmax(0, 1fr); align-content: start; }
        li { flex-wrap: wrap; }
    }
</style>
