<!--
  What can be pressed on the floor between two scenes: the coffee machine, the
  lift, the stairs, Müller's phone, and once found the noticeboard and his
  screen, with the radio beside it.

  Each is one real button lying over the thing itself, with a sign hung above
  it - so Tab reaches it, a screen reader names it, and the whole thing reacts
  to the mouse and not only the word. Where they lie comes from the stage
  (state.stageHome, in CSS pixels), which says so only while the camera rests
  on the floor; in between there is nothing to press and nothing here.

  The four actions keep the ids of the action bar, whose place they take.
-->
<script>
    import { state as game, TICKET_WARNING } from '../../engine/engine_state.svelte.js';
    import { engine } from '../../engine.js';
    import { t } from '../../i18n/i18n.svelte.js';

    let { keyLabel } = $props();

    const open = $derived(!!game.stageHome && !game.buttonsDisabled && !game.activeEvent
                          && game.terminal.mode === 'idle' && !game.stageWatching);

    // i18n-uses: action.coffee, action.sidequest, action.server, action.calls
    // i18n-uses: nav.board, nav.intranet, fm.ready, fm.asked, fm.onAir
    const FM_TAG = { ready: 'fm.ready', asked: 'fm.asked', onair: 'fm.onAir' };
    const things = $derived.by(() => {
        const key = (bind) => game.showHotkeys ? keyLabel(bind) : '';
        const doors = game.isPartyMode ? [] : game.archive.doors ?? [];
        return [
            { id: 'btn-coffee',    at: 'coffee',    label: 'action.coffee',    key: key('actCoffee'), press: () => engine.trigger('coffee') },
            { id: 'btn-sidequest', at: 'sidequest', label: 'action.sidequest', key: key('actQuest'),  press: () => engine.trigger('sidequest') },
            { id: 'btn-server',    at: 'server',    label: 'action.server',    key: key('actServer'), press: () => engine.trigger('server') },
            { id: 'btn-calls',     at: 'calls',     label: 'action.calls',     key: key('actCall'),   press: () => engine.trigger('calls'),
              urgent: game.tickets >= TICKET_WARNING },
            // Two more windows, behind the things they belong to; their signs
            // show once the mouse or the focus is there.
            doors.includes('board')    && { id: 'px-board',    at: 'board',    label: 'nav.board',    quiet: true, press: () => engine.openBoard() },
            doors.includes('intranet') && { id: 'px-intranet', at: 'intranet', label: 'nav.intranet', quiet: true, press: () => engine.openIntranet() },
            FM_TAG[game.fmStation] && { id: 'px-radio', at: 'radio', label: FM_TAG[game.fmStation], key: key('radio'), below: true, fm: true, press: () => engine.askRadio() },
        ].filter(Boolean);
    });

    // A sign is centred on its thing unless that would push it out of the
    // window: the coffee machine stands close to the left edge.
    let width = $state(0);
    let sizes = $state({});
    const EDGE = 12;
    const shift = (place, w = 0) => {
        const mid = place.x + place.w / 2;
        return Math.max(EDGE + w / 2 - mid, Math.min(0, width - EDGE - w / 2 - mid));
    };
</script>

<svelte:window bind:innerWidth={width} />

{#if open}
    {#each things as thing (thing.id)}
        {@const place = game.stageHome[thing.at]}
        <button type="button" id={thing.id} class="px-thing"
                class:px-thing-quiet={thing.quiet} class:px-thing-below={thing.below} class:px-thing-urgent={thing.urgent}
                data-fm-station={thing.fm ? '' : undefined}
                style="left: {place.x}px; top: {place.y}px; width: {place.w}px; height: {place.h}px"
                onclick={(e) => { thing.press(); if (thing.fm) e.currentTarget.blur(); }}>
            <span class="px-sign px-thing-sign" bind:offsetWidth={sizes[thing.id]}
                  style="margin-left: {shift(place, sizes[thing.id])}px">
                {t(thing.label)}
                {#if thing.key}<kbd class="px-key">{thing.key}</kbd>{/if}
            </span>
        </button>
    {/each}

    <button type="button" id="px-watch" class="px-box px-corner" onclick={() => engine.stageWatch({ who: 'mueller' })}>
        <img src="assets/img/ui/ui_eye.webp" alt="" class="px-hud-icon">
        {t('stage.watch')}
    </button>
{/if}
