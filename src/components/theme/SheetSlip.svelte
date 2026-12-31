<!--
  The company's sheet on a morning of a theme week, as one line (8.3): what it
  is headed, and a way into the folder, where the whole of it lies on top. The
  sheet itself stood here at first and had to be scrolled past on every one of
  the five mornings.

  Going on without reading costs nothing: the folder in the header carries its
  yellow mark until the new sheet has been looked at.
-->
<script>
    import { state as game } from '../../engine/engine_state.svelte.js';
    import { engine } from '../../engine.js';
    import { renderRecipe } from '../../engine/recipe.js';
    import { sheetOf } from '../../engine/theme_folder.js';
    import { t } from '../../i18n/i18n.svelte.js';

    let { theme, day } = $props();
    // The pool may still be on its way when a morning begins: read once it is there.
    const head = $derived(game.weeksThere ? renderRecipe(sheetOf(theme, day, game.answers).head) : null);

    // It lets go of the focus, or the Space that is to begin the day after the
    // folder has been shut would open it again.
    const read = (e) => { e.currentTarget.blur(); engine.openFolder(); };
</script>

{#if head}
    <button type="button" data-folder class={['slip', { px: game.stageLive }]} onclick={read}>
        <span class="what"><b>{t('folder.sheet')}</b> {head}</span><span class="read">{t('folder.read')}</span>
    </button>
{/if}

<style>
    .slip { display: flex; align-items: center; gap: 0.875rem; width: 100%; padding: 0.5rem 0.625rem 0.5rem 0.875rem; background: #fdfbf4; color: #1b2338; font-size: 0.9375rem; font-weight: 700; line-height: 1.35; text-align: left; cursor: pointer; }
    .slip:hover { background: #fff; }
    .what { flex: 1; min-width: 0; overflow-wrap: break-word; }
    b { margin-right: 0.375rem; color: #1f5c72; }
    .read { flex-shrink: 0; padding: 0.125rem 0.625rem; background: #fff1bf; color: #7a4a08; }
    .slip:hover .read { background: #ffe48a; }
    .slip.px { width: auto; margin: 3px; box-shadow: 0 0 0 3px var(--px-ink); font: 700 1.125rem/1.35 var(--px-font); }
    .px b { display: block; margin: 0; font-size: 0.9375rem; }
</style>
