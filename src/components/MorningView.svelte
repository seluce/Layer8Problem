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

    const view = $derived(state.terminal.morning ?? {});

    // Beside the conditions, above the start button - the same corner of the
    // card as on a result.
    const canRead = $derived(engine.canReplayNarration());

    // With the pixel stage on, the card stands along the terminal's foot and
    // the floor waking up shows above it (EventView.svelte has the reason).
    // On a wide screen the text goes left and the conditions and the start
    // button right, as the options do on an event card.
    const onStage = $derived(state.stageLive);
    const CARD       = 'w-full max-w-2xl text-left fade-in bg-slate-900 border border-slate-400 p-4 md:p-6 rounded-xl shadow-2xl mx-auto my-auto shrink-0 relative';
    const CARD_STAGE = 'w-full max-w-2xl lg:max-w-none text-left fade-in bg-slate-900 border border-slate-400 p-4 lg:p-3 rounded-xl shadow-2xl mx-auto my-auto lg:mb-0 shrink-0 relative';
    const HEAD       = 'flex items-center gap-3 mb-4 md:mb-6 border-b border-slate-600 pb-3 md:pb-4';
    const HEAD_STAGE = 'flex items-center gap-3 mb-4 lg:mb-2 border-b border-slate-600 pb-3 lg:pb-2';
    const TITLE       = 'text-2xl font-bold text-white';
    const TITLE_STAGE = 'text-2xl lg:text-lg font-bold text-white';
    const BODY_STAGE  = 'lg:grid lg:grid-cols-2 lg:gap-4 lg:items-start';
    const BOX       = 'bg-black/40 p-5 rounded-lg border-l-4 border-slate-400 mb-6';
    const BOX_STAGE = 'bg-black/40 p-5 lg:p-3 rounded-lg border-l-4 border-slate-400 mb-6 lg:mb-0';
    const TEXT       = 'italic text-slate-300 text-lg leading-relaxed font-serif';
    const TEXT_STAGE = 'italic text-slate-300 text-lg lg:text-base leading-relaxed font-serif';
    const TERMS       = 'mb-8 flex items-center gap-2';
    const TERMS_STAGE = 'mb-8 lg:mb-3 flex items-center gap-2';
</script>

<div class={onStage ? CARD_STAGE : CARD}>
    <div class={onStage ? HEAD_STAGE : HEAD}>
        <img src="assets/img/ui/ui_morning.webp" alt=""
             width="36" height="36" class="w-9 h-9 shrink-0 select-none"
             onerror={(e) => e.currentTarget.outerHTML = '<span class="text-3xl">🌅</span>'}>
        <div class="flex flex-col">
            <span class="text-slate-400 font-black uppercase tracking-widest text-sm">{t('morning.title')}</span>
            <h2 class={onStage ? TITLE_STAGE : TITLE}>{view.title}</h2>
        </div>
    </div>

    <div class={onStage ? BODY_STAGE : ''}>
    <div class={onStage ? BOX_STAGE : BOX}>
        <p class={onStage ? TEXT_STAGE : TEXT}>{view.text}</p>
    </div>

    <div>
    <div class={onStage ? TERMS_STAGE : TERMS}>
        <div class="flex-1 min-w-0 text-center text-sm bg-slate-950 border border-slate-800 p-3 rounded-sm shadow-inner">
            {t('morning.conditions')}
            {#if view.conditions}<span class={view.conditions.cls}>{renderRecipe(view.conditions) ?? ''}</span>{/if}
        </div>
        {#if canRead}<ReadButton />{/if}
    </div>

    <button data-continue onclick={() => engine.reset()}
            class="w-full text-center p-4 rounded-xl border border-slate-500 bg-slate-800 hover:bg-slate-700 hover:border-white transition-all font-bold uppercase tracking-wider">
        {t('morning.start')}
    </button>
    </div>
    </div>
</div>
