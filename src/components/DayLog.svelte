<!--
  The day's log on the end screen (7.1), beside the curve and the diary.

  The log panel on the right is covered the moment the day ends, and until now
  that was the last anyone saw of it - the one place that says, line by line,
  what the day did. Here it reads top to bottom, the way the day went, where
  the panel reads newest first. A button puts it on the clipboard as plain
  text; where the clipboard refuses, the lines are selected and copied the
  older way, and where that is refused too they stay selected, so a copy by
  hand is one key away.

  The lines are the same entries the panel shows, resolved the same way: a
  recipe repaints in the language on screen, and one that no longer resolves
  is left out rather than guessed at (see engine/recipe.js). How many a day
  keeps is LOG_MAX_ENTRIES in engine_ui.js.
-->
<script>
    // Renamed so the $state rune stays usable in this file - see CLAUDE.md.
    import { state as game } from '../engine/engine_state.svelte.js';
    import { renderRecipe } from '../engine/recipe.js';
    import { t } from '../i18n/i18n.svelte.js';

    let { of = '' } = $props();

    // The panel's colours are made for a dark ground; here the entry is ink.
    const INKS = [['red', /red|rose/], ['amber', /orange|amber|yellow/], ['green', /green|emerald|lime|teal/], ['blue', /blue|cyan|sky|indigo/], ['violet', /purple|violet|pink|fuchsia/]];
    const inkOf = (color) => INKS.find(([, is]) => is.test(color ?? ''))?.[0] ?? 'plain';

    const lines = $derived(
        game.logEntries
            .map(e => ({ id: e.id, time: e.time, ink: inkOf(e.color), text: renderRecipe(e) }))
            .filter(line => line.text !== null)
    );

    // 'ok' for a moment after a copy, 'failed' until the next try.
    let copied = $state(null);
    let reset = null;

    function selectLines() {
        const list = document.getElementById('day-log-lines');
        const sel = window.getSelection?.();
        if (!list || !sel) return;
        const range = document.createRange();
        range.selectNodeContents(list);
        sel.removeAllRanges();
        sel.addRange(range);
    }

    async function copy() {
        const text = lines.map(line => `[${line.time}] ${line.text}`).join('\n');
        clearTimeout(reset);
        let done = false;
        try { await navigator.clipboard.writeText(text); done = true; }
        catch {
            // The older way, which some embedded browsers still allow where
            // they refuse the clipboard API: copy what is selected. Selected
            // either way, so a failure leaves the lines ready for a copy by hand.
            selectLines();
            try { done = document.execCommand('copy'); } catch { done = false; }
        }
        copied = done ? 'ok' : 'failed';
        if (done) reset = setTimeout(() => { copied = null; }, 2000);
    }
</script>

<div class={['head', { px: game.stageLive }]}>
    <h3>{t('end.toggle.log')}{of}</h3>
    <button type="button" class={{ ok: copied === 'ok' }} onclick={copy}>{copied === 'ok' ? t('end.log.copied') : t('end.log.copy')}</button>
</div>
{#if copied === 'failed'}<p role="status">{t('end.log.copyFailed')}</p>{/if}
<ol id="day-log-lines" aria-label={t('end.log.aria')}>
    {#each lines as line (line.id)}<li><time>{line.time}</time> <span class={line.ink}>{line.text}</span></li>{/each}
</ol>

<style>
    .head { flex: none; display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; }
    button { padding: 0.375rem 0.875rem 0.4375rem; background: #2f3b63; color: #f3ead2; border-radius: 4px; font-weight: 700; font-size: 0.8125rem; line-height: 1.2; }
    button:is(:hover, :focus-visible) { background: #3d4d80; }
    .ok, .ok:is(:hover, :focus-visible) { background: #2c7a45; }
    .px button { border-radius: 0; font: 700 1rem/1.2 var(--px-font); box-shadow: 0 0 0 3px #14141f; }
    button:focus-visible { outline: 3px solid #b45309; outline-offset: 3px; }
    p { margin-bottom: 0.5rem; color: #a5211a; font-size: 0.875rem; }
    ol { display: grid; gap: 0.3125rem; font-size: 0.875rem; line-height: 1.45; }
    li { display: grid; grid-template-columns: 3.5rem minmax(0, 1fr); overflow-wrap: anywhere; }
    time { color: #6b5f4a; font-variant-numeric: tabular-nums; }
    .plain { color: #2b2430; }
    .red { color: #a5211a; }
    .amber { color: #84500a; }
    .green { color: #23693a; }
    .blue { color: #1f4e8c; }
    .violet { color: #6b2fa0; }
</style>
