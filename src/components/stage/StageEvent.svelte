<!--
  An event in the pixel look: a card along the foot of the window, the scene
  it tells of above it. Portrait, text, options - the order it is read in.

  Everything the card shows is worked out in EventView.svelte, which draws the
  classic card from the same values; this one only lays them out. The options
  carry data-option like theirs do, so the number keys find them.
-->
<script>
    import { state } from '../../engine/engine_state.svelte.js';
    import { engine } from '../../engine.js';
    import { t, tf } from '../../i18n/i18n.svelte.js';
    import ItemValues from '../ItemValues.svelte';
    import ReadButton from '../ReadButton.svelte';
    import FirstNote from '../FirstNote.svelte';
    import StagePortrait from './StagePortrait.svelte';
    import { GALA_HUB } from '../../engine/engine_stage.js';

    let { ev, style, paragraphs, portrait, name, motif, initials, options, showExcuse, canRead } = $props();

    // The longest scenes step down a size before the card takes the window:
    // half of all texts are under 200 characters, one in a hundred over 370.
    const long = $derived((ev.text ?? '').length > 380);
    // The gala's hall may be looked around in while the next station waits,
    // as the floor may between two scenes; the card steps aside meanwhile,
    // and its options with it, so no number key chooses a station unseen.
    // Runes only: stageMayWatch() also asks the page whether a window is
    // open, which a $derived cannot see change - it stayed hidden for good
    // once a closing window had been asked about. The press asks it.
    // (the event the card shows carries no id; the game keeps it beside)
    const hub = $derived(state.currentEventId === GALA_HUB && state.stageLive && state.isPartyMode);
</script>

{#if !state.stageWatching}
<!-- Along the card's upper edge, outside it: the card cuts off what stands over. -->
{#if showExcuse}<div class="px-note-line"><FirstNote which="excuse" /></div>{/if}
<div class="px-box px-card fade-in">
    {#if ev.type === 'boss'}
        <!-- The emergency's clock burns along the card's top edge. The width
             comes from state, see EventView. -->
        <div class="px-fuse"><div class={['px-fuse-left', { 'px-fuse-low': state.bossBarPercent < 30 }]} style="width: {state.bossBarPercent}%"></div></div>
    {/if}

    <StagePortrait person={portrait} {name} {initials} {motif}
                   img="assets/img/actions/{style.img}.webp" icon={style.icon} />

    <div class="px-prose">
        <div class="px-head">
            <span class="px-kind {style.color}">{t(style.name)}</span>
            {#if ev.followUp}<span class="px-tag">{t('event.followUp')}</span>{/if}
            {#if showExcuse || canRead || hub}
                <span class="px-aside">
                    {#if hub}
                        <button type="button" id="px-gala-watch" onclick={() => engine.stageWatch({ who: 'mueller' })}>{t('stage.watch')}</button>
                    {/if}
                    {#if showExcuse}
                        <button type="button" onclick={() => engine.openExcuseModal()}>{tf('event.useExcuse', { left: state.excusesLeft })}</button>
                    {/if}
                    {#if canRead}<ReadButton />{/if}
                </span>
            {/if}
        </div>
        <h2 class="px-title">{ev.title}</h2>
        <p class={['px-text', { 'px-text-long': long }]}>{#each paragraphs as line, i}{#if i > 0}<br>{/if}{line}{/each}</p>
        {#if ev.cause}<p class="px-cause">{ev.cause}</p>{/if}
    </div>

    <div class={['px-options', { 'px-options-many': options.length > 4 }]}>
        {#each options as o (o.index)}
            <button data-option class="px-option" disabled={!!o.locked}
                    onclick={o.press}>
                {#if o.locked}
                    <img src="assets/img/ui/ui_locked.webp" alt={t('common.locked')} class="px-option-icon"
                         onerror={(e) => e.currentTarget.outerHTML = '🔒'}>
                {:else if o.key}
                    <kbd class="px-key">{o.key}</kbd>
                {/if}
                {#if o.opt.checkPool && !o.locked}
                    <img src="assets/img/party/{o.opt.checkPool}.webp" alt="" class="px-option-icon"
                         onerror={(e) => e.currentTarget.remove()}>
                {/if}
                {#if o.picture}<span class="px-option-item item-ground"><img src={o.picture} alt=""></span>{/if}
                <span class="px-option-text">{o.opt.t}
                    {#if o.locked}<span class="px-option-why">{o.locked}</span>{/if}
                    {#if o.note}<span class={['px-option-note', { 'px-option-help': o.face }]}><ItemValues item={o.gives} small />{o.note}</span>{/if}
                </span>
                {#if o.face}<img src={o.face} alt="" class="px-option-face">{/if}
                {#if o.consumes}<span class="px-option-cost">−{o.consumes}</span>{/if}
                {#if o.continues}<span class="px-option-more" aria-hidden="true">...</span>{/if}
            </button>
        {/each}
    </div>
</div>
{/if}
