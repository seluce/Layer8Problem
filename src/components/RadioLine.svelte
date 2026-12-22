<!--
  What GlobalCorp FM is saying, in the header line where a headline would run:
  a piece at a time, cut to the width there is (engine/captions.js). One line
  in both looks, so nothing below it moves and nothing is covered.

  Not for a screen reader: whoever uses one hears the spot, and would hear
  every line of it twice.
-->
<script>
    import { fromAction } from 'svelte/attachments';
    import { state as game } from '../engine/engine_state.svelte.js';
    import { captionAt, captionPieces } from '../engine/captions.js';
    import { t } from '../i18n/i18n.svelte.js';

    // The font is JetBrains Mono, every letter 0.6 em wide: the width says how
    // many fit. Before it is measured, what a phone has room for.
    const EM = 0.6;
    let max = $state(36);
    const pieces = $derived(captionPieces(game.fmWords ?? '', max));
    const line = $derived(game.fmJingle ? `♪ ${t('fm.station')} ♪` : captionAt(pieces, game.fmDone));

    function fits(node) {
        const measure = () => {
            const letters = Math.floor(node.clientWidth / (parseFloat(getComputedStyle(node).fontSize) * EM));
            if (letters > 0) max = Math.max(16, letters);
        };
        const watch = new ResizeObserver(measure);
        watch.observe(node);
        measure();
        return { destroy: () => watch.disconnect() };
    }
</script>

<div class="news-strip flex items-center w-full min-w-0 h-5 text-[0.8125rem] text-left" aria-hidden="true">
    <span class="news-label hidden shrink-0 mr-3 text-amber-500 font-bold text-[0.625rem] {game.stageLive ? 'sm:inline' : ''}">{t('fm.station')}</span>
    <div class="news-run fm-line flex-1 min-w-0 truncate text-slate-200" {@attach fromAction(fits)}>{line}</div>
</div>

<style>
    .fm-line { font-family: 'JetBrains Mono', monospace; }
</style>
