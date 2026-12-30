<!--
  The noticeboard: the cork, and what hangs on it.

  The board is the drawing the colleagues hang on (team/board.js) since 8.1:
  the same frame and the same cork, painted once in squares and once smooth,
  without the threads.

  Which notes hang and how much of each is up is worked out by wallOf()
  (engine/board.js) from the day and the answers while the window stands open;
  the state keeps only what he did there. components/board/Paper.svelte draws a
  note, Writer.svelte the empty sheet of his own.
-->
<script>
    import { state as game } from '../engine/engine_state.svelte.js';
    import { t, tree } from '../i18n/i18n.svelte.js';
    import { radioDayKey } from '../engine/engine_radio.js';
    import { wallOf } from '../engine/board.js';
    import { drawBoard, unitOf } from './team/board.js';
    import Paper from './board/Paper.svelte';
    import Writer from './board/Writer.svelte';
    import { heightOf } from './board/tones.js';

    // Read back through tree(), so the wall follows a language switch, and only
    // while it is open: the pool loads with the first visit.
    const wall = $derived.by(() => {
        const pool = game.boardVisit ? tree().board ?? [] : [];
        return pool.length ? wallOf(pool, game, radioDayKey(game)).map(up => ({ up, note: pool.find(n => n.id === up.id) })) : [];
    });

    // Shared out by hand, each to the shortest column: the browser's own
    // columns fill one from top to bottom, and what is new would hang three
    // times below each other at the left. heightOf() counts a sheet the same
    // before and after he has done something with it, so nothing moves.
    const columns = $derived.by(() => {
        const many = size.w >= 1024 ? 3 : size.w >= 720 ? 2 : 1;
        const cols = Array.from({ length: many }, () => ({ high: 0, notes: [] }));
        for (const one of wall) {
            const col = cols.reduce((a, b) => (b.high < a.high ? b : a));
            col.notes.push(one); col.high += heightOf(one.note, one.up);
        }
        return cols.map(c => c.notes);
    });

    let frame = $state(null), canvas = $state(null), size = $state({ w: 0, h: 0 });
    $effect(() => {
        if (!frame) return;
        const watch = new ResizeObserver(() => { size = { w: frame.clientWidth, h: frame.clientHeight }; });
        watch.observe(frame);
        return () => watch.disconnect();
    });
    // As in TeamView: whole squares only, and nothing to draw while it is shut.
    const u = $derived(size.w ? unitOf(size.w, size.h) : 0);
    const cell = $derived(Math.max(2, Math.round(u)));
    const w = $derived(game.stageLive ? Math.floor(size.w / cell) * cell : size.w), h = $derived(game.stageLive ? Math.floor(size.h / cell) * cell : size.h);
    const rim = $derived(game.stageLive ? 7 * cell : 6 * u);
    $effect(() => { if (canvas && u) drawBoard(canvas, { w, h, cell, smooth: !game.stageLive, dpr: Math.min(2, devicePixelRatio || 1), threads: [], ring: false }); });
</script>

<div class={['wall', game.stageLive ? 'wall-px' : 'wall-classic']} bind:this={frame} style="--u: {u}px">
    <canvas bind:this={canvas} aria-hidden="true" style="width: {w}px; height: {h}px"></canvas>
    <h2 class="plate">{t('board.title')}</h2>
    <button type="button" class="shut" data-action="closeBoard" aria-label={t('common.close')} title={t('common.close')}>✕</button>
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <div class="cork" tabindex="0" role="region" aria-label={t('board.title')} style="inset: {rim}px {size.w - w + rim}px {size.h - h + rim}px {rim}px">
        <div class="columns">
            {#each columns as notes, i (i)}
                <div class="column">
                    {#each notes as { note, up } (up.id)}
                        {#if note}<Paper {note} {up} fresh={game.boardVisit?.fresh ?? []} />{:else}<Writer />{/if}
                    {/each}
                </div>
            {/each}
        </div>
    </div>
    <p class="plate motto">{t('board.subtitle')}</p>
</div>

<style>
    .wall { --ink: #14141f; --shade: rgb(146 88 40 / 0.5); position: relative; width: min(88rem, 100%); height: min(50rem, 100dvh - 3rem); min-height: 0; }
    canvas { display: block; }
    .wall-px canvas { image-rendering: pixelated; }
    .cork { position: absolute; overflow: hidden auto; overscroll-behavior: contain; padding: calc(var(--u) * 7) clamp(0.75rem, calc(var(--u) * 5), 2.25rem) calc(var(--u) * 6); scrollbar-width: thin; scrollbar-color: #2a788a transparent; }
    .cork:focus-visible { outline: 3px solid #2f3b63; outline-offset: -3px; }
    .columns { display: flex; align-items: flex-start; gap: clamp(0.75rem, 2vw, 1.75rem); }
    .column { flex: 1 1 0; min-width: 0; }

    /* the brass on the frame, as on the colleagues' board */
    .plate { position: absolute; left: 50%; top: calc(var(--u) * 0.75); translate: -50% 0; z-index: 1; padding: calc(var(--u) * 0.9) calc(var(--u) * 2.6) calc(var(--u) * 1.1); white-space: nowrap; font-weight: 700; line-height: 1; font-size: max(0.6875rem, calc(var(--u) * 3.5)); background: #d8b45c; color: #3a2412; }
    .motto { top: auto; bottom: calc(var(--u) * 0.75); width: max-content; max-width: calc(100% - 1rem); white-space: normal; text-align: center; font-weight: 400; font-size: max(0.625rem, calc(var(--u) * 2.6)); }
    .wall-px .plate { font-family: var(--px-font); box-shadow: 0 0 0 3px var(--ink), inset 0 3px 0 0 #f0d78c, inset 0 -3px 0 0 #a27d35; }
    .wall-classic .plate { border-radius: 3px; letter-spacing: 0.04em; background: linear-gradient(#ecd18a, #b88f3f); box-shadow: 0 2px 5px rgb(0 0 0 / 0.5), inset 0 1px 0 rgb(255 255 255 / 0.5); }
    .wall-classic .motto { letter-spacing: 0; }

    .shut { position: absolute; right: calc(var(--u) * 1.5); top: calc(var(--u) * 1.5); z-index: 2; width: 2.375rem; height: 2.375rem; display: flex; align-items: center; justify-content: center; background: #2f3b63; color: #f3ead2; font-size: 1.125rem; line-height: 1; }
    .shut:is(:hover, :focus-visible) { background: #3d4d80; }
    .shut:focus-visible { outline: 3px solid #fde68a; outline-offset: 2px; }
    .wall-px .shut { box-shadow: 0 0 0 3px var(--ink), inset 0 4px 0 0 #54659b, inset 0 -4px 0 0 #1f2947; }
    .wall-classic .shut { border-radius: 4px; box-shadow: 0 2px 6px rgb(0 0 0 / 0.5); }

    @media (max-width: 767px) {
        .wall { height: 100dvh; }
    }
</style>
