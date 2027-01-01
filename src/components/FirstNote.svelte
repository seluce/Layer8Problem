<!--
  One of the two yellow notes for whoever is new, in Müller's hand
  (engine/notes.js says when). It hangs beside its button and never over an
  answer; a click takes it off. No `data-option`: no number key presses it.
-->
<script>
    import { state as game } from '../engine/engine_state.svelte.js';
    import { engine } from '../engine.js';
    import { t } from '../i18n/i18n.svelte.js';
    import { noteHangs } from '../engine/notes.js';

    let { which, class: extra = '' } = $props();
    // i18n-uses: note.excuse, note.watch
</script>

{#if noteHangs(game, which)}
    <button type="button" class={['first-note font-hand fade-in', which, extra, { px: game.stageLive }]} title={t('note.off')}
            onclick={() => engine.noteDone(which)}>{t(`note.${which}`)}</button>
{/if}

<style>
    .first-note {
        display: block; width: 14.5rem; max-width: 100%; padding: 0.5rem 0.875rem 0.625rem; border: 0; cursor: pointer;
        background: #fff27a; color: #1e3a8a; font-size: 1rem; line-height: 1.375rem; text-align: left; overflow-wrap: break-word; text-wrap: pretty;
        rotate: 1.2deg; box-shadow: 2px 4px 7px rgb(0 0 0 / 0.35);
    }
    .first-note.px { box-shadow: 4px 4px 0 rgb(0 0 0 / 0.35); }
    .first-note.watch { rotate: -1.2deg; }
    .first-note:hover { background: #fff7a8; }
    /* beside the excuse, where the window is not a tall one: wide instead of
       tall, or its last line lay under the terminal's edge */
    @media (min-width: 1024px) and (max-height: 1000px) {
        .first-note.excuse:not(.px) { flex: 1 1 14.5rem; max-width: 22.5rem; padding: 0.25rem 0.75rem 0.375rem; line-height: 1.25rem; rotate: 0.6deg; }
    }
</style>
