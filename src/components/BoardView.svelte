<!--
  The noticeboard: the cork, and the notes on it.

  The board is the drawing the colleagues hang on (team/board.js) since 8.1:
  the same frame and the same cork, painted once in squares and once smooth,
  without the threads. Until then the frame stood in index.html as a flat beige
  box, and next to the new cork board of the team it looked like a mistake.

  Until v4.0.0 the notes were markup in index.html, which meant the same six
  pieces of paper forever. Which ones are pinned up is decided on the day's
  first open by engine_ui.openBoard() and kept in state.boardNotes. A later
  visit pins up what became due since, but never reshuffles the wall, or it
  stops feeling like a place.

  The text fields carry <strong>, <em> and <br>, so they go through {@html}.
  They come from data/data_board.js and are never player input.

  Grey ink on the paper is slate-600 or darker. The papers run from white to
  pink and grey, and the lighter greys passed on one and failed on the next:
  the tear-off slips measured 2.5, a footer line on grey 4.35.
-->
<script>
    import { state as game } from '../engine/engine_state.svelte.js';
    import { t, tree } from '../i18n/i18n.svelte.js';
    import { drawBoard, unitOf } from './team/board.js';

    // The day records WHICH notes are pinned up, by id; the notes themselves
    // are prose and stay in the tree. Read back through tree(), so the wall
    // follows a language switch. An id whose note has since been edited away
    // simply drops off the wall.
    const notes = $derived(
        (game.boardNotes ?? [])
            .map(id => (tree().board ?? []).find(n => n.id === id))
            .filter(Boolean)
    );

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

    // The tilt is set through the standalone `rotate` property, not through
    // `transform`: an inline transform would override Tailwind's hover:scale
    // and the lift would never happen.
    const PAPER = 'paper relative transition-transform duration-200 hover:scale-[1.03] hover:z-10';
</script>

{#snippet pin(note, left)}<i class={['pin', { left }]} style="--pin: {note.pin}" aria-hidden="true"></i>{/snippet}

<div class={['wall', game.stageLive ? 'wall-px' : 'wall-classic']} bind:this={frame} style="--u: {u}px">
    <canvas bind:this={canvas} aria-hidden="true" style="width: {w}px; height: {h}px"></canvas>
    <h2 class="plate">{t('board.title')}</h2>
    <button type="button" class="shut" data-action="closeBoard" aria-label={t('common.close')} title={t('common.close')}>✕</button>
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <div class="cork" tabindex="0" role="region" aria-label={t('board.title')} style="inset: {rim}px {size.w - w + rim}px {size.h - h + rim}px {rim}px">
        <div class="columns-1 md:columns-2 lg:columns-3 gap-6 lg:gap-8">
            {#each notes as note (note.id)}
                <!-- the pin sticks out above its paper, and a column cuts off
                     whatever stands over its upper edge: the room is in here -->
                <div class="slip">
                    {#if note.kind === 'tape'}
                        <!-- A reply stuck on with tape rather than pinned -->
                        <div class="{PAPER} p-4 ml-4" style="background:{note.paper}; rotate:{note.tilt}">
                            <i class="strip" aria-hidden="true"></i>
                            <p class="text-xs font-mono text-blue-900">{@html note.body}</p>
                        </div>

                    {:else if note.kind === 'quote'}
                        <div class="{PAPER} p-6 max-w-sm mx-auto font-mono text-sm text-slate-800" style="background:{note.paper}; rotate:{note.tilt}">
                            {@render pin(note, true)}
                            <h3 class="font-bold underline mb-2">{note.title}</h3>
                            <p class="leading-relaxed text-xs">{@html note.body}</p>
                            <span class="block mt-4 text-[0.625rem] text-slate-600 font-bold uppercase">{note.sign}</span>
                            <!-- Coffee ring, because of course there is one -->
                            {#if !game.stageLive}<div class="absolute -bottom-4 -right-4 w-16 h-16 rounded-full border-4 border-[#8d6e4b] opacity-25 pointer-events-none"></div>{/if}
                        </div>

                    {:else if note.kind === 'official'}
                        <div class="{PAPER} p-6" style="background:{note.paper}; rotate:{note.tilt}">
                            {@render pin(note)}
                            <div class="border-b-2 border-blue-900 mb-3 pb-1">
                                <span class="text-xl">{note.icon}</span>
                                <span class="font-bold text-blue-900 text-xs uppercase tracking-widest">{note.dept}</span>
                            </div>
                            <h4 class="font-bold text-sm mb-2 text-slate-800">{note.title}</h4>
                            <p class="text-xs text-slate-600 leading-relaxed mb-3">{@html note.body}</p>
                            {#if note.items?.length}
                                <ul class="list-disc pl-4 text-[0.625rem] text-slate-600 space-y-1 mb-3">
                                    {#each note.items as item, i (i)}<li>{item}</li>{/each}
                                </ul>
                            {/if}
                            {#if note.foot}
                                <div class="bg-slate-100 text-slate-600 text-[0.625rem] p-2 text-center italic">{note.foot}</div>
                            {/if}
                        </div>

                    {:else if note.kind === 'tearoff'}
                        <div class="{PAPER} p-4" style="background:{note.paper}; rotate:{note.tilt}">
                            {@render pin(note, true)}
                            <h3 class="font-black text-2xl text-slate-800 mb-1">{note.title}</h3>
                            <p class="font-bold text-xs text-red-600 mb-2 uppercase border-b border-red-200 pb-1">{note.sub}</p>
                            <p class="text-xs text-slate-700 mb-2 leading-relaxed">{@html note.body}</p>
                            {#if note.note}
                                <p class="text-[0.625rem] text-slate-600 italic mt-2">{note.note}</p>
                            {/if}
                            <!-- The tear-off tabs nobody ever takes -->
                            <!-- As tall as the longest of them, cut down to the edge of the paper.
                                 pt and pb, not py: that one turns with the writing -->
                            <div class="flex mt-4 -mb-4 border-t border-dashed border-slate-400">
                                {#each note.tabs as tab, i (i)}
                                    <div class="w-1/5 min-w-0 {i < note.tabs.length - 1 ? 'border-r border-dashed border-slate-400' : ''} pt-2 pb-2 text-[0.625rem] text-slate-600 whitespace-nowrap [writing-mode:vertical-rl] flex items-center justify-center cursor-pointer hover:text-red-500 hover:font-bold transition-colors">{tab}</div>
                                {/each}
                            </div>
                        </div>

                    {:else if note.kind === 'press'}
                        <div class="{PAPER} p-4" style="background:{note.paper}; rotate:{note.tilt}">
                            {@render pin(note)}
                            <h4 class="font-serif font-bold text-lg border-b border-slate-800 mb-2 pb-1 text-slate-900">{note.title}</h4>
                            <h5 class="font-serif font-bold text-sm leading-tight mb-2 text-slate-900">{note.sub}</h5>
                            <p class="font-serif text-xs text-justify leading-snug text-slate-800">{@html note.body}</p>
                            {#if note.stamp}
                                <div class="mt-3 text-[0.625rem] font-bold text-red-700 -rotate-3 border-2 border-red-700 inline-block px-2 py-0.5 rounded-xs transform origin-left">{note.stamp}</div>
                            {/if}
                        </div>

                    {:else if note.kind === 'alert'}
                        <div class="{PAPER} p-5 border-l-8" style="background:{note.paper}; rotate:{note.tilt}; border-left-color:{note.edge}">
                            {@render pin(note, true)}
                            <h4 class="font-bold text-red-600 uppercase text-xs mb-2">{note.title}</h4>
                            <p class="text-xs font-bold text-slate-800 mb-2">{note.sub}</p>
                            <p class="text-xs text-slate-600 leading-relaxed mb-2">{@html note.body}</p>
                            {#if note.sign}
                                <p class="mt-3 text-[0.625rem] font-bold text-slate-600 text-right">{note.sign}</p>
                            {/if}
                        </div>

                    {:else}
                        <!-- note: the workhorse - pin, heading, text, signature. The
                             signature names its ink: without a colour it inherited the
                             game's light text and stood near-white on the yellow paper,
                             from the first version on. -->
                        <div class="{PAPER} p-5" style="background:{note.paper}; rotate:{note.tilt}">
                            {@render pin(note)}
                            <p class="font-hand underline mb-1.5 uppercase text-[1.125rem] leading-tight" style="color:{note.titleTone ?? '#1e293b'}">{note.title}</p>
                            <p class="font-hand text-[1.0625rem] leading-snug text-slate-800">{@html note.body}</p>
                            {#if note.sign}
                                <p class="font-hand mt-2 text-[0.9375rem] leading-tight text-right text-slate-700">{note.sign}</p>
                            {/if}
                        </div>
                    {/if}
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
    .slip { break-inside: avoid; padding: 0.875rem 0.375rem 1.375rem; }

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

    .wall-px .paper { box-shadow: 0 0 0 4px var(--ink), 6px 8px 0 4px var(--shade); }
    .wall-classic .paper { border-radius: 2px; box-shadow: 0 1px 2px rgb(110 52 16 / 0.5), 4px 8px 16px rgb(124 60 20 / 0.45); }
    .pin { position: absolute; left: 50%; top: -0.5rem; width: 1rem; height: 1rem; translate: -50% 0; z-index: 1; background: var(--pin); }
    .pin.left { left: 1.75rem; }
    .wall-px .pin { box-shadow: 0 0 0 3px var(--ink), inset -4px -4px 0 0 color-mix(in srgb, var(--pin) 60%, #000), inset 3px 3px 0 0 color-mix(in srgb, var(--pin) 50%, #fff); }
    .wall-classic .pin { border-radius: 50%; background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--pin) 30%, #fff), var(--pin) 45%, color-mix(in srgb, var(--pin) 55%, #000)); box-shadow: 1px 3px 4px rgb(30 16 6 / 0.55); }
    .strip { position: absolute; top: -0.5rem; left: 2.5rem; width: 3.5rem; height: 1rem; rotate: 1deg; background: rgb(176 200 226 / 0.9); }
    .wall-classic .strip { box-shadow: 0 1px 2px rgb(30 16 6 / 0.25); }
    .wall-px :is(h3, h4, .head) { font-family: var(--px-font); letter-spacing: 0; line-height: 1.15; }

    @media (max-width: 767px) {
        .wall { height: 100dvh; }
    }
</style>
