<!--
  The company's sheet of one morning in a theme week (8.3), in the folder; the
  morning itself has one line about it (SheetSlip.svelte). What stands on it is
  worked out in engine/theme_folder.js; here is only the paper.
-->
<script>
    import { state as game } from '../../engine/engine_state.svelte.js';
    import { dayName } from '../../engine/engine_week.js';
    import { renderRecipe } from '../../engine/recipe.js';
    import { sheetOf } from '../../engine/theme_folder.js';
    import { t } from '../../i18n/i18n.svelte.js';

    let { theme, day } = $props();
    // The pool may still be on its way when a morning begins: read once it is there.
    const sheet = $derived(game.weeksThere ? sheetOf(theme, day, game.answers) : null);
    const more = $derived(sheet ? [
        { key: 'after', head: t('folder.after'), line: sheet.after },
        { key: 'box',   head: t('folder.box'),   line: sheet.box },
        { key: 'hint',  head: t('folder.hint'),  line: sheet.hint },
        { key: 'task',  head: t('folder.task'),  line: sheet.task },
        { key: 'rule',  head: t('folder.rule'),  line: sheet.rule },
    ].filter(x => x.line) : []);
</script>

{#if sheet}
    <article class={['sheet', { px: game.stageLive }]}>
        <header><span>{t('folder.sheet')}</span><span>{dayName(day - 1)}</span></header>
        <h3>{renderRecipe(sheet.head)}</h3>
        <p>{renderRecipe(sheet.text)}</p>
        <p class="from">{renderRecipe(sheet.from)}</p>
        {#if more.length}
            <dl>{#each more as { key, head, line } (key)}<div class={key}><dt>{head}</dt><dd>{renderRecipe(line)}</dd></div>{/each}</dl>
        {/if}
    </article>
{/if}

<style>
    .sheet { position: relative; padding: 0.875rem 1.125rem 1rem; background: #fdfbf4; color: #29324a; font-size: 0.9375rem; line-height: 1.42; text-align: left; overflow-wrap: break-word; hyphens: auto; box-shadow: 0 2px 8px rgb(0 0 0 / 0.35); }
    .sheet.px { box-shadow: 0 0 0 3px var(--px-ink), 5px 6px 0 2px rgb(0 0 0 / 0.3); }
    header { display: flex; justify-content: space-between; gap: 1rem; padding-bottom: 0.375rem; margin-bottom: 0.5rem; border-bottom: 3px solid #2f6f86; color: #1f5c72; font-size: 0.8125rem; font-weight: 700; }
    .px header { font: 700 1rem/1.1 var(--px-font); }
    h3 { margin-bottom: 0.375rem; color: #1b2338; font-size: 1.0625rem; font-weight: 800; line-height: 1.25; }
    .px h3 { font: 700 1.25rem/1.2 var(--px-font); }
    .from { margin-top: 0.1875rem; color: #55617c; font-size: 0.8125rem; font-style: italic; text-align: right; }
    dl { margin-top: 0.5rem; display: grid; gap: 0.4375rem; }
    dl > div { padding: 0.375rem 0.625rem 0.4375rem; border-left: 4px solid #a9b9c6; background: #eef2f4; }
    dt { margin-bottom: 0.125rem; color: #475069; font-size: 0.75rem; font-weight: 700; line-height: 1.3; }
    .px dt { font: 700 0.9375rem/1.2 var(--px-font); }
    dl > :is(.hint, .task) { border-color: #d99a1e; background: #fff1bf; }
    dl > :is(.hint, .task) dt { color: #7a4a08; }
    dl > .box { border-color: #b98a52; background: #f5e6cf; }
    dl > .box dt { color: #6d4a1e; }
</style>
