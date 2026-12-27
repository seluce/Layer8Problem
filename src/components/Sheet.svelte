<!--
  A sheet of paper beside a window (8.1): what was picked, large, with
  everything there is to know about it. The archive puts its finds and badges
  on one (archive/ArchiveSheet.svelte), the backpack its items (ItemSheet).

  The styles reach into what is laid on it: heading, picture, sections and
  buttons look alike on every sheet, so they stand here and nowhere else. In
  :where(), which weighs nothing, so that what a sheet says itself wins.
-->
<script>
    import { state as game } from '../engine/engine_state.svelte.js';
    import { t } from '../i18n/i18n.svelte.js';

    let { onclose, children, foot } = $props();
</script>

<article class={['sheet', game.stageLive ? 'sheet-px' : 'sheet-classic']}>
    <button type="button" class="shut" onclick={onclose} aria-label={t('common.close')} title={t('common.close')}>✕</button>
    <div class="pages" aria-live="polite">{@render children()}</div>
    <footer>{@render foot()}</footer>
</article>

<style>
    .sheet { position: relative; display: flex; flex-direction: column; width: 100%; min-height: 0; background: #efe6cf; color: #2b2430; font-size: 0.9375rem; line-height: 1.42; }
    .sheet-px { box-shadow: 0 0 0 4px #14141f, inset 0 -5px 0 0 #cdbf9c; }
    .sheet-classic { border-radius: 4px; background: linear-gradient(#f5eeda, #ebe1c6); box-shadow: 0 18px 40px rgb(0 0 0 / 0.55), 0 1px 0 #fff inset; }
    .pages { flex: 1 1 auto; min-height: 0; overflow-y: auto; scrollbar-width: thin; scrollbar-color: #b9a97c transparent; padding: 1.25rem 1.375rem 0.5rem; display: flex; flex-direction: column; --gap: 0.8125rem; gap: var(--gap); }
    .sheet-px :global(:where(h3, h4, .kick, .go, .back)) { font-family: var(--px-font); }
    .sheet :global(:where(.kick)) { color: #5f5560; font-size: 0.875rem; line-height: 1.2; }
    .sheet :global(:where(h3)) { margin-top: 0.25rem; padding-right: 2.25rem; color: #8f3f2a; font-weight: 700; font-size: 1.375rem; line-height: 1.12; text-transform: uppercase; overflow-wrap: break-word; }
    .sheet-px :global(:where(h3)) { font-size: 1.5625rem; }
    .sheet :global(:where(h4)) { margin-bottom: 0.25rem; font-weight: 700; font-size: 1rem; line-height: 1.15; }
    .sheet :global(:where(section)) { padding-top: 0.625rem; border-top: 4px solid #d5c8a5; }
    .sheet-classic :global(:where(section)) { border-top: 1px solid #c9bb95; }
    .sheet :global(:where(.flavor)) { color: #4d4450; font-style: italic; }
    .sheet :global(:where(.warn)) { color: #8a2a1c; }

    .sheet :global(:where(.show)) { flex: 0 1 15.5rem; min-height: 7rem; display: flex; align-items: center; justify-content: center; margin: 0 4px; }
    .sheet-px :global(:where(.show)) { box-shadow: 0 0 0 4px #14141f; }
    .sheet-classic :global(:where(.show)) { margin: 0; border-radius: 6px; }
    /* the band of an item hangs on the picture (ItemValues.svelte) */
    .sheet-classic :global(:where(.show:has(+ .band))) { border-radius: 6px 6px 0 0; }
    .sheet :global(:where(.show img)) { height: 88%; width: 88%; object-fit: contain; }
    /* a trophy lies on the petrol of its shelf (ArchiveView.svelte): on gold the golden ones went under */
    .sheet-px :global(:where(.show.trophy)) { background: linear-gradient(#2f8699 0 50%, #2a788a 0); }
    .sheet-classic :global(:where(.show.trophy)) { background: radial-gradient(#318a9e, #2b7c8f); }
    .sheet :global(:where(.icon)) { font-size: 5rem; line-height: 1; }

    .shut { position: absolute; right: 0.75rem; top: 0.75rem; z-index: 1; width: 2.25rem; height: 2.25rem; display: flex; align-items: center; justify-content: center; color: #5f5560; font-size: 1.125rem; line-height: 1; }
    .shut:is(:hover, :focus-visible) { background: #d5c8a5; color: #14141f; }
    footer { flex: none; display: flex; align-items: center; gap: 0.75rem; padding: 0.625rem 1.375rem 1rem; }
    footer :global(:where(.go, .back)) { flex: 1 1 auto; padding: 0.5625rem 0.75rem 0.625rem; font-weight: 700; font-size: 0.9375rem; line-height: 1.2; }
    footer :global(:where(.go)) { background: #2f3b63; color: #f3ead2; }
    footer :global(:where(.go:is(:hover, :focus-visible))) { background: #3d4d80; }
    footer :global(:where(.back)) { color: #5f5560; font-size: 0.875rem; text-wrap: balance; }
    footer :global(:where(.back:is(:hover, :focus-visible))) { background: #d5c8a5; color: #14141f; }
    .sheet-px footer :global(:where(.go)) { box-shadow: 0 0 0 3px #14141f, inset 0 4px 0 0 #54659b, inset 0 -4px 0 0 #1f2947; }
    .sheet-classic footer :global(:where(.go, .back)) { border-radius: 4px; }
    .shut:focus-visible, footer :global(:where(:is(.go, .back):focus-visible)) { outline: 3px solid #b45309; outline-offset: 2px; }

    @media (max-width: 1024px) { .sheet :global(:where(.show)) { flex: none; height: 7.75rem; } }
    /* a low window: closer lines before anybody has to scroll */
    @media (min-width: 1025px) and (max-height: 820px) {
        .sheet { font-size: 0.875rem; line-height: 1.35; }
        .pages { --gap: 0.5625rem; padding-block: 0.875rem 0.25rem; }
        .sheet :global(:where(section)) { padding-top: 0.4375rem; border-top-width: 3px; }
        footer { padding-block: 0.4375rem 0.75rem; }
    }
</style>
