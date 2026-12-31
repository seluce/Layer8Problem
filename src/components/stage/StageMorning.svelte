<!--
  The morning in the pixel look: the floor waking up, and what the night left
  of Müller on a card below it. MorningView.svelte draws the classic one.
-->
<script>
    import { state } from '../../engine/engine_state.svelte.js';
    import { engine } from '../../engine.js';
    import { t } from '../../i18n/i18n.svelte.js';
    import { renderRecipe } from '../../engine/recipe.js';
    import ReadButton from '../ReadButton.svelte';
    import WeekSheet from '../theme/WeekSheet.svelte';
    import StagePortrait from './StagePortrait.svelte';

    let { view, canRead, theme, talk } = $props();

    const key = $derived(state.showHotkeys ? (state.keyBinds.confirm ?? '').replace(/^Arrow/, '').toUpperCase() : '');
</script>

<div class={['px-box px-card fade-in', theme ? 'px-card-sheet' : 'px-card-result']}>
    <StagePortrait img="assets/img/ui/ui_morning.webp" icon="🌅" />

    <div class="px-prose">
        <div class="px-head">
            <span class="px-kind">{t('morning.title')}</span>
            {#if canRead}<span class="px-aside"><ReadButton /></span>{/if}
        </div>
        <h2 class="px-title">{view.title}</h2>
        <p class="px-text">{view.text}</p>
        <p class="px-terms">
            {t('morning.conditions')}
            {#if view.conditions}<span class={view.conditions.cls}>{renderRecipe(view.conditions) ?? ''}</span>{/if}
        </p>
        {#if talk}<p class="px-terms">{t('talk.invite')}</p>{/if}
    </div>

    {#if theme}<div class="px-sheet"><WeekSheet {theme} day={state.week.dayIndex} /></div>{/if}
    <button data-continue class="px-go" onclick={() => engine.reset()}>
        <span>{t('morning.start')}</span>
        {#if key}<kbd class="px-key">{key}</kbd>{/if}
    </button>
</div>
