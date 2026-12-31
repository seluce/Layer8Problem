<!--
  The morning mood shown before the workday starts. Its text is narrated like
  a scene (setTerminalMorning hands it over), so it carries the read-aloud
  button too.

  `conditions` is still an HTML fragment: the wording carries inline colour that
  varies per effect. It comes from the engine, never from player input.
-->
<script>
    import { state } from '../engine/engine_state.svelte.js';
    import { engine } from '../engine.js';
    import { t } from '../i18n/i18n.svelte.js';
    import { renderRecipe } from '../engine/recipe.js';
    import ReadButton from './ReadButton.svelte';
    import StageMorning from './stage/StageMorning.svelte';
    import SheetSlip from './theme/SheetSlip.svelte';

    const view = $derived(state.terminal.morning ?? {});

    // Beside the conditions, above the start button - the same corner of the
    // card as on a result.
    const canRead = $derived(engine.canReplayNarration());
    // In a theme week a new sheet of the company's lies in the folder (8.3).
    const theme = $derived(state.week.active ? state.week.theme : null);
    // Dr. Wichtig has asked him in for this afternoon (engine_talk.js).
    const talk = $derived(engine.talkToday());
</script>

{#if state.stageLive}
<StageMorning {view} {canRead} {theme} {talk} />
{:else}
<div class="w-full max-w-2xl text-left fade-in bg-slate-900 border border-slate-400 p-4 md:p-6 rounded-xl shadow-2xl mx-auto my-auto shrink-0 relative">
    <div class="flex items-center gap-3 mb-4 md:mb-6 border-b border-slate-600 pb-3 md:pb-4">
        <img src="assets/img/ui/ui_morning.webp" alt=""
             width="36" height="36" class="w-9 h-9 shrink-0 select-none"
             onerror={(e) => e.currentTarget.outerHTML = '<span class="text-3xl">🌅</span>'}>
        <div class="flex flex-col">
            <span class="text-slate-400 font-black uppercase tracking-widest text-sm">{t('morning.title')}</span>
            <h2 class="text-2xl font-bold text-white">{view.title}</h2>
        </div>
    </div>

    <div class="bg-black/40 p-5 rounded-lg border-l-4 border-slate-400 mb-6">
        <p class="italic text-slate-300 text-lg leading-relaxed font-serif">{view.text}</p>
    </div>

    <div class="mb-8 flex items-center gap-2">
        <div class="flex-1 min-w-0 text-center text-sm bg-slate-950 border border-slate-800 p-3 rounded-sm shadow-inner">
            {t('morning.conditions')}
            {#if view.conditions}<span class={view.conditions.cls}>{renderRecipe(view.conditions) ?? ''}</span>{/if}
        </div>
        {#if canRead}<ReadButton />{/if}
    </div>

    {#if talk}<p class="mb-6 -mt-4 text-center text-sm text-slate-200 bg-slate-950 border border-slate-800 p-3 rounded-sm">{t('talk.invite')}</p>{/if}
    {#if theme}<div class="-mt-4 mb-6"><SheetSlip {theme} day={state.week.dayIndex} /></div>{/if}

    <button data-continue onclick={() => engine.reset()}
            class="w-full text-center p-4 rounded-xl border border-slate-500 bg-slate-800 hover:bg-slate-700 hover:border-white transition-all font-bold uppercase tracking-wider">
        {t('morning.start')}
    </button>
</div>
{/if}
