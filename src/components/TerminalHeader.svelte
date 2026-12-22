<!--
  The line above the terminal: GlobalCorp FM on the left while the station is
  there, and on the right the version number or a news ticker when one is
  running.

  The crossfade is a CSS transition on opacity and blur. The {#key} block
  recreates the element whenever the text changes, which starts the run afresh -
  a news item that reused the element would start mid-scroll.

  How a headline runs is worked out in engine/ticker.js from what stands on
  screen; at the end of its run it takes itself down (engine.endNews()).
-->
<script>
    import { fromAction } from 'svelte/attachments';
    import { state } from '../engine/engine_state.svelte.js';
    import { engine } from '../engine.js';
    import { t, tf } from '../i18n/i18n.svelte.js';
    import { renderRecipe } from '../engine/recipe.js';
    import { tickerRun } from '../engine/ticker.js';
    import RadioLine from './RadioLine.svelte';

    // The day records WHICH headline is running; the words come back out of the
    // tree, so the ticker follows a language switch.
    const news = $derived(renderRecipe(state.activeNews));

    // GlobalCorp FM (7.2.1, engine_radio.js "THE BUTTON"). The engine says
    // which of five states the station is in; this only draws it. Whole class
    // names per state - never composed, or Tailwind cannot see them.
    // i18n-uses: fm.later, fm.play, fm.cancel, fm.stop
    const station = $derived(state.fmStation);
    const LOOK = {
        idle:  { dot: 'bg-slate-600',               name: 'text-slate-400',  tip: 'fm.later' },
        ready: { dot: 'bg-amber-400 animate-pulse', name: 'text-amber-400',  tip: 'fm.play' },
        asked: { dot: 'bg-amber-400',               name: 'text-amber-400',  tip: 'fm.cancel' },
        onair: { dot: 'bg-red-500 animate-pulse',   name: 'text-amber-400',  tip: 'fm.stop' },
    };
    const look = $derived(LOOK[station] ?? null);
    // A headline needs the line more than the station does on a phone, where
    // the sign would leave the ticker a third of it: it steps aside there
    // while one runs. From sm up there is room for both, and the ON AIR stop
    // stays in reach.
    const show = $derived(news ? 'hidden sm:inline-flex' : 'inline-flex');
    // What the station says, in place of the headline and the version. On a
    // phone the sign shrinks to its lamp and two letters beside it: it is the
    // stop, and stays.
    const words = $derived(state.fmOnAir && state.fmCaptions);
    const tag = $derived(station === 'ready' ? t('fm.ready')
                       : station === 'asked' ? t('fm.asked')
                       : station === 'onair' ? t('fm.onAir') : '');

    // Its key (F unless rebound), ReadButton's way: in the tooltip, where a
    // mouse player finds out it exists, and in aria-keyshortcuts for a screen
    // reader. Empty when the default was already taken. Not on the dimmed
    // sign, where the key does nothing either.
    const key = $derived((state.keyBinds.radio ?? '').replace(/^Arrow/, '').toUpperCase());
    const tip = $derived(!look ? ''
                       : key && station !== 'idle' ? tf('term.narrate.withKey', { action: t(look.tip), key })
                       : t(look.tip));

    // What a screen reader is told without asking: that a spot is waiting,
    // and that a press was taken. Not ON AIR - the spot says that itself, and
    // a voice reading the sign would talk over its first words. The region
    // below stands at all times and is empty otherwise: one created with its
    // text in it is not reliably read.
    // i18n-uses: fm.say.ready, fm.say.readyKey, fm.say.asked
    const say = $derived(station === 'ready' ? (key ? tf('fm.say.readyKey', { key }) : t('fm.say.ready'))
                       : station === 'asked' ? t('fm.say.asked') : '');

    // The button lets go of the focus after every press, the keyboard's too.
    // Space belongs to the terminal's continue button and presses this one
    // only while it holds the ring (src/engine.js, the confirm key); kept,
    // the next Space - meant for the result - would end the spot it had just
    // started. Tab finds it again at once: it is the page's first stop.
    function press(e) {
        engine.askRadio();
        e.currentTarget.blur();
    }

    /**
     * Runs the headline along its strip, and holds it while a pointer rests on
     * it. Strip and text are measured, not assumed, and measured again when
     * either changes its size - another window, the other look, the font that
     * has only now arrived - with the run carrying on from where it was.
     */
    function runs(node) {
        const strip = node.parentElement;
        let run = null, ms = 0, held = false;
        const start = () => {
            if (!strip.clientWidth) return;
            const done = run ? run.currentTime / ms : 0;
            const at = strip.getBoundingClientRect();
            const r = tickerRun({
                left: at.left,
                strip: at.width,
                width: node.getBoundingClientRect().width,
                chars: node.innerText.length,      // without the label where it is hidden
                dpr: window.devicePixelRatio || 1,
                still: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
            });
            run?.cancel();
            ms = r.ms;
            run = node.animate(
                [{ transform: `translateX(${r.from}px)` }, { transform: `translateX(${r.to}px)` }],
                { duration: ms, easing: `steps(${r.steps}, end)`, fill: 'both' });
            run.currentTime = Math.max(done * ms, r.lead);
            run.onfinish = () => engine.endNews();
            if (held) run.pause();
        };
        const hold = () => { held = true; run?.pause(); };
        const letGo = () => { held = false; run?.play(); };
        const watch = new ResizeObserver(start);
        watch.observe(strip);
        watch.observe(node);
        strip.addEventListener('pointerenter', hold);
        strip.addEventListener('pointerleave', letGo);
        return {
            destroy() {
                watch.disconnect();
                run?.cancel();
            }
        };
    }
</script>

<div class="flex items-center gap-3 w-full min-w-0">
    <span class="sr-only" role="status">{say}</span>
    <!-- In the pixel look the station is a radio among the tools
         (stage/StageRadio.svelte), and the version stands in the menu. -->
    {#if look && !state.stageLive}
        <!-- A real button in every state; idle it does nothing and says why.
             The padding is the hit area, the negative margin gives the line
             its height back: 14 px of text is a thin strip for a thumb, and
             with py-2 the button is 30 px tall without moving anything. The
             line around it lets the pointer through (index.html), the button
             takes it back. -->
        <button type="button" data-fm-station
                class="news-fade pointer-events-auto shrink-0 {show} items-center gap-1.5 rounded px-1 -mx-1 py-2 -my-2 hover:text-amber-300 focus-visible:outline focus-visible:outline-1 focus-visible:outline-amber-400"
                aria-disabled={station === 'idle'}
                title={tip} aria-label="{t('fm.station')}: {t(look.tip)}"
                aria-keyshortcuts={key || undefined}
                onclick={press}>
            <span class="w-1.5 h-1.5 rounded-full {look.dot}" aria-hidden="true"></span>
            {#if words}<span class="font-bold sm:hidden {look.name}">{t('fm.short')}</span>{/if}
            <span class="font-bold {words ? 'hidden sm:inline' : ''} {look.name}">{t('fm.station')}</span>
            {#if tag}<span class="text-slate-300 {words ? 'hidden sm:inline' : ''}">{tag}</span>{/if}
        </button>
    {/if}

    <!-- The pixel look's two one-time saves, once they are spent: signs at the
         head of the line the headline runs in. Under their bars, where they
         hung first, they lay on the headline. The classic look says it beside
         the bar itself (StatsHeader.svelte). -->
    {#if state.stageLive && state.rageWarningReceived}
        <span class="px-sign px-mark"><img src="assets/img/ui/ui_angry.webp" alt="" class="px-mark-icon">{t('dayReport.valveUsed')}</span>
    {/if}
    {#if state.stageLive && state.chefWarningReceived}
        <span class="px-sign px-mark"><img src="assets/img/ui/ui_eye.webp" alt="" class="px-mark-icon">{t('team.reprimanded')}</span>
    {/if}

    <div class="flex-1 min-w-0 text-right">
        {#if words}
            <RadioLine />
        {:else if news}
            {#key news}
                <!-- The label stands, the headline runs out from behind it. Below
                     sm the label would take half the line, so it runs along at
                     the head of the text there.
                     Identical in both languages on purpose: a machine speaking,
                     see GLOSSAR 2a. It sits in the dictionary all the same, so
                     the sameness is a recorded decision and not a missed string. -->
                <div class="news-strip news-fade flex items-center w-full min-w-0 h-5 text-[0.8125rem] text-left">
                    <span class="news-label hidden sm:inline shrink-0 mr-3 text-amber-500 font-bold text-[0.625rem]">{t('ticker.broadcast')}</span>
                    <div class="news-window flex-1 min-w-0 overflow-hidden sm:pointer-events-auto">
                        <div class="news-run w-max whitespace-nowrap text-slate-200" {@attach fromAction(runs)}>
                            <span class="news-lead sm:hidden mr-2 text-amber-500 font-bold">{t('ticker.broadcast')}</span>{news}
                        </div>
                    </div>
                </div>
            {/key}
        {:else if !state.stageLive}
            <!-- One line, cut short rather than broken: on a phone the
                 station's longest state leaves it a hundred pixels. -->
            <span class="news-fade block truncate">TicketSystem {engine.VERSION}</span>
        {/if}
    </div>
</div>

<style>
    /* Fades in whenever the element is created, which is on every switch
       between version line and ticker. */
    .news-fade {
        animation: news-appear 500ms ease-out;
    }

    @keyframes news-appear {
        from { opacity: 0; filter: blur(4px); }
        to   { opacity: 1; filter: blur(0); }
    }

    /* The headline comes and goes at the edges instead of being cut off. */
    .news-window {
        mask-image: linear-gradient(to right, transparent, black 1.5rem, black calc(100% - 1.5rem), transparent);
    }
</style>
