<!--
  A paper glued into the diary (8.2): the telephone note, the printout of the
  server room, the napkin, a letter he never sent, and what a day leaves in his
  hand when it ends early or at the gala.

  What stands on it comes from renderDiary() (engine/diary_page.js renderSheet());
  a telephone note and a napkin carry the entry itself, `text`.

  Printed matter is set in the type of the look, whatever he wrote on it in his
  hand. How it lies there is drawn from the page's own seed.
-->
<script>
    import { state as game } from '../../engine/engine_state.svelte.js';
    import { t } from '../../i18n/i18n.svelte.js';
    let { sheet, text = '', seed = 1 } = $props();

    const tilt = $derived(((seed % 13) - 6) / 6);
    // two strips across the corners, or one in the middle
    const strips = $derived(sheet.kind === 'log' ? ['left', 'right'] : sheet.kind === 'letter' ? ['left'] : sheet.kind === 'napkin' ? [] : ['middle']);
</script>

<div class={['sheet', sheet.kind, sheet.end, { px: game.stageLive }]} style:--tilt="{tilt.toFixed(2)}deg">
    {#each strips as at (at)}<span class={['tape', at]} aria-hidden="true"></span>{/each}

    {#if sheet.kind === 'tel'}
        <p class="print head">{t('diary.tel.title')}</p>
        <p class="fields">
            <span><i class="print">{t('diary.tel.from')}</i> <b>{sheet.who}</b></span>
            <span class="time"><i class="print">{t('diary.tel.time')}</i> <b>{sheet.time}</b></span>
        </p>
        <p class="hand">{text}</p>
        <p class="ticks print">
            <span><i class="box"></i>{t('diary.tel.back')}</span>
            <span><i class="box"></i>{t('diary.tel.urgent')}</span>
            <span><i class="box"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 3 Q9 9 18 19 M17 1 Q10 9 3 18" /></svg></i><b>{sheet.tick}</b></span>
        </p>
    {:else if sheet.kind === 'log'}
        <p class="print head">{t('diary.log.title')}</p>
        {#each sheet.lines as line, i (i)}<p class="print row"><time>{line.time}</time><span>{line.text}</span></p>{/each}
    {:else if sheet.kind === 'napkin'}
        <p class="hand">{text}</p>
    {:else if sheet.kind === 'letter'}
        <p class="print head"><b>GLOBALCORP</b><small>{t('diary.letter.slogan')}</small></p>
        <p class="hand">{sheet.to}<br>{sheet.text}</p>
        <p class="hand bye">{sheet.bye}</p>
        <p class="hand unsent">{t('diary.letter.unsent')}</p>
    {:else}
        <p class="print head">{sheet.title}</p>
        {#each sheet.rows as row, i (i)}<p class="print row">{row}</p>{/each}
        <p class="hand foot">{sheet.foot}</p>
    {/if}
</div>

<style>
    .sheet { --pen: #1e3a8a; position: relative; flex: none; margin: var(--gap, 1.125rem) 0.375rem calc(var(--gap, 1.125rem) + 0.125rem) -0.75rem; rotate: var(--tilt); box-shadow: 0 1px 2px rgb(20 20 31 / 0.3), 3px 5px 10px rgb(60 40 20 / 0.2); color: #2b2430; overflow-wrap: break-word; }
    .px { box-shadow: 0 0 0 2px rgb(20 20 31 / 0.16), 5px 6px 0 rgb(60 40 20 / 0.16); }
    p { margin: 0; min-width: 0; }
    .print { font: 400 0.8125rem/1.5 ui-monospace, 'Cascadia Mono', Menlo, Consolas, monospace; }
    .px .print { font: 400 1rem/1.4 var(--px-font); }
    .head { font-weight: 700; letter-spacing: 0.06em; }
    .px .head { font-weight: 700; letter-spacing: 0; }
    .hand { font: 400 calc(var(--write, 1.125rem) * 0.96)/1.5 Kalam, cursive; color: var(--pen); }

    .tape { position: absolute; z-index: 1; width: 5.75rem; height: 1.5rem; background: rgb(154 160 168 / 0.88); }
    .px .tape { box-shadow: inset 0 3px #b9bec5, inset 0 -3px #7d838c; }
    .middle { left: calc(50% - 2.875rem); top: -0.8125rem; rotate: 1.5deg; }
    .left { left: -1.75rem; top: -0.5rem; rotate: -34deg; }
    .right { right: -1.875rem; top: -0.625rem; rotate: 33deg; }

    /* the telephone note: a printed slip off a pad */
    .tel { padding: 0.75rem 1.125rem 0.75rem; background: #fbe3d6; color: #7c3a2a; }
    .tel .head { padding-bottom: 0.25rem; border-bottom: 2px solid #c0604a; }
    .px.tel .head { border-bottom-width: 3px; font-size: 1.1875rem; }
    .fields { display: flex; flex-wrap: wrap; gap: 0 1rem; margin: 0.375rem 0 0.25rem; }
    .fields span { flex: 1 1 12rem; min-width: 0; border-bottom: 2px dotted #c0604a; }
    .fields .time { flex: 0 0 auto; padding-right: 0.5rem; }
    .fields i { font-style: normal; }
    .fields b { padding-left: 0.25rem; font: 400 1.125rem/1.4 Kalam, cursive; color: var(--pen); }
    .ticks { display: flex; flex-wrap: wrap; gap: 0.125rem 1.125rem; margin-top: 0.375rem; }
    .ticks b { font: 400 1.0625rem/1.3 Kalam, cursive; color: var(--pen); }
    .box { position: relative; display: inline-block; width: 0.8125rem; height: 0.8125rem; margin-right: 0.4375rem; translate: 0 0.0625rem; box-shadow: inset 0 0 0 2px #c0604a; }
    .box svg { position: absolute; left: -0.125rem; top: -0.3125rem; width: 1.1875rem; height: 1.1875rem; fill: none; stroke: var(--pen); stroke-width: 2.6; stroke-linecap: round; }

    /* the printout: green-bar paper with its holes, one line of print a bar */
    .log { --bar: 1.5rem; margin-right: 0; padding: 0 2.375rem; background: repeating-linear-gradient(to bottom, #fdfdf8 0 var(--bar), #dfeedd var(--bar) calc(2 * var(--bar))); }
    .log::before, .log::after { content: ''; position: absolute; top: 0; bottom: 0; width: 1.5rem; background: radial-gradient(circle, #c3b791 0.25rem, transparent 0.3125rem) 0 0 / 1.5rem var(--bar) #fdfdf8; }
    .log::before { left: 0; border-right: 1px dashed #b9b39c; }
    .log::after { right: 0; border-left: 1px dashed #b9b39c; }
    .log .print, .px.log .print { line-height: var(--bar); }
    .log .row { display: grid; grid-template-columns: 3.25rem minmax(0, 1fr); }
    .px.log .row { grid-template-columns: 3.625rem minmax(0, 1fr); }
    .log time { font-variant-numeric: tabular-nums; }

    /* the napkin */
    .napkin { padding: 1.125rem 1.5rem 1rem; background: radial-gradient(circle, #e6eaee 1.5px, transparent 2px) 0 0 / 0.625rem 0.625rem #fff; }
    .napkin::after { content: ''; position: absolute; inset: 0.4375rem; border: 1.5px dashed #9db8d8; pointer-events: none; }
    .px.napkin::after { border-width: 2px; }

    /* the firm's notepaper */
    .letter { padding: 0.875rem 1.5rem 0.75rem; background: #fff; }
    .letter .head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 0 1rem; margin-bottom: 0.4375rem; padding-bottom: 0.25rem; border-bottom: 2px solid #2f3b63; color: #2f3b63; }
    .px.letter .head { border-bottom-width: 3px; }
    .letter small { font-weight: 400; letter-spacing: 0; font-size: 0.75rem; color: #5b6070; }
    .px.letter small { font-size: 0.875rem; }
    .bye { margin-top: 0.125rem; padding-right: 8.5rem; }
    .unsent { position: absolute; right: 1.125rem; bottom: 0.75rem; padding: 0 0.5rem; border: 2px solid; border-radius: 45% 55% 50% 50%; color: #b3261e; rotate: -5deg; }

    /* the slips: a form, a printer's, a squared leaf torn off, a token */
    .slip { width: fit-content; max-width: 100%; min-width: 60%; padding: 0.75rem 1.25rem 0.625rem; background: #eef0ea; }
    .slip .head { border-bottom: 1px solid #8a8f86; margin-bottom: 0.25rem; }
    .slip .foot, .token .foot { margin-top: 0.25rem; }
    .FIRED .row::before { content: ''; display: inline-block; width: 0.625rem; height: 0.625rem; margin-right: 0.5rem; background: #7b8276; box-shadow: 0 0 0 1px #7b8276; }
    .TICKETS { background: #fff; clip-path: polygon(0 0, 100% 0, 100% 100%, 95% calc(100% - 0.375rem), 90% 100%, 85% calc(100% - 0.375rem), 80% 100%, 75% calc(100% - 0.375rem), 70% 100%, 65% calc(100% - 0.375rem), 60% 100%, 55% calc(100% - 0.375rem), 50% 100%, 45% calc(100% - 0.375rem), 40% 100%, 35% calc(100% - 0.375rem), 30% 100%, 25% calc(100% - 0.375rem), 20% 100%, 15% calc(100% - 0.375rem), 10% 100%, 5% calc(100% - 0.375rem), 0 100%); padding-bottom: 1rem; }
    .RAGE { background: linear-gradient(to right, rgb(80 110 160 / 0.16) 1px, transparent 1px) 0 0 / 1rem 1rem, linear-gradient(to bottom, rgb(80 110 160 / 0.16) 1px, transparent 1px) 0 0 / 1rem 1rem, #fffdf4; clip-path: polygon(0 3%, 7% 0, 21% 4%, 38% 0, 54% 3%, 71% 0, 86% 4%, 100% 1%, 100% 100%, 0 100%); rotate: calc(var(--tilt) * 1.6); }
    .TICKETS .tape, .RAGE .tape { display: none; }
    .token { width: fit-content; max-width: 100%; min-width: 55%; padding: 0.75rem 2rem 0.625rem; background: radial-gradient(circle at 0 50%, #fbf7ee 0.5625rem, transparent 0.625rem), radial-gradient(circle at 100% 50%, #fbf7ee 0.5625rem, transparent 0.625rem), #ecc6dd; color: #5d2146; }
    .token .head { text-transform: uppercase; }
</style>
