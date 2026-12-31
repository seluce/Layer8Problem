<!--
  What can be pressed on the floor between two scenes: the coffee machine, the
  lift, the stairs, Müller's phone, the noticeboard and his screen, with the
  radio beside it.

  Each is one real button lying over the thing itself - so Tab reaches it, a
  screen reader names it, and the whole thing reacts to the mouse. Above it
  hangs its key and nothing else: the four full signs of the first version
  lay over half the floor (second play test). The name unfolds under the mouse
  or the focus, stands by itself until the day's first action, and for the
  telephone once the tickets get dangerous. Without the key badges a small
  arrow marks the thing. Where they lie comes from the stage
  (state.stageHome, in CSS pixels), which says so only while the camera rests
  on the floor; in between there is nothing to press and nothing here.

  In the tutorial they stand as well, all but the one it is about locked and
  dimmed, and that one says its name: the same two fields of the state the
  classic bar is drawn from (ActionBar.svelte).

  The four actions keep the ids of the action bar, whose place they take.
-->
<script>
    import { state as game, TICKET_WARNING } from '../../engine/engine_state.svelte.js';
    import { engine } from '../../engine.js';
    import { t } from '../../i18n/i18n.svelte.js';
    import { portalNews } from '../../engine/portal.js';
    import { boardNews } from '../../engine/board.js';
    import { waitingChat } from '../../engine/themes.js';
    import FirstNote from '../FirstNote.svelte';

    let { keyLabel } = $props();

    const lesson = $derived(game.tutorialStep !== null);
    const open = $derived(!!game.stageHome && (!game.buttonsDisabled || lesson) && !game.activeEvent
                          && game.terminal.mode === 'idle' && !game.stageWatching);

    // i18n-uses: action.coffee, action.sidequest, action.server, action.calls
    // i18n-uses: nav.board, nav.intranet, board.news, intranet.news, folder.waits, fm.ready, fm.asked, fm.onAir
    const FM_TAG = { ready: 'fm.ready', asked: 'fm.asked', onair: 'fm.onAir' };
    const things = $derived.by(() => {
        const key = (bind) => game.showHotkeys ? keyLabel(bind) : '';
        const doors = game.isPartyMode || lesson ? [] : game.archive.doors ?? [];
        return [
            { id: 'btn-coffee',    at: 'coffee',    label: 'action.coffee',    key: key('actCoffee'), press: () => engine.trigger('coffee') },
            { id: 'btn-sidequest', at: 'sidequest', label: 'action.sidequest', key: key('actQuest'),  press: () => engine.trigger('sidequest'),
              // the day's first errand is what a theme week is about (8.3)
              news: waitingChat(game) && 'folder.waits' },
            { id: 'btn-server',    at: 'server',    label: 'action.server',    key: key('actServer'), press: () => engine.trigger('server') },
            { id: 'btn-calls',     at: 'calls',     label: 'action.calls',     key: key('actCall'),   press: () => engine.trigger('calls'),
              urgent: game.tickets >= TICKET_WARNING, open: game.tickets >= TICKET_WARNING },
            // Two more windows, behind the things they belong to, once a scene
            // has found them (engine/doors.js). Their signs show under the
            // mouse or the focus, and the light on the thing is yellow while
            // something new stands in it.
            doors.includes('board') && { id: 'px-board',    at: 'board',    label: 'nav.board',    quiet: true, news: boardNews(game) && 'board.news', press: () => engine.openBoard() },
            doors.includes('intranet') && { id: 'px-intranet', at: 'intranet', label: 'nav.intranet', quiet: true, news: portalNews(game) && 'intranet.news', press: () => engine.openIntranet() },
            FM_TAG[game.fmStation] && { id: 'px-radio', at: 'radio', label: FM_TAG[game.fmStation], key: key('radio'), below: true, fm: true, open: game.fmStation !== 'ready', press: () => engine.askRadio() },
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
        {const place = $derived(game.stageHome[thing.at])}
        <button type="button" id={thing.id} class={['px-thing', { 'px-thing-quiet': thing.quiet, 'px-thing-news': thing.news, 'px-thing-below': thing.below, 'px-thing-urgent': thing.urgent,
                    'px-thing-lesson': lesson && thing.id === game.tutorialUnlocked, 'px-thing-off': lesson && thing.id !== game.tutorialUnlocked }]}
                disabled={lesson && thing.id !== game.tutorialUnlocked}
                data-fm-station={thing.fm ? '' : undefined} aria-label={thing.news ? `${t(thing.label)}, ${t(thing.news)}` : t(thing.label)}
                style="left: {place.x}px; top: {place.y}px; width: {place.w}px; height: {place.h}px"
                onclick={(e) => { thing.press(); if (thing.fm) e.currentTarget.blur(); }}>
            <span class={['px-sign px-thing-sign', { 'px-folded': !thing.quiet && !thing.open && !(lesson ? thing.id === game.tutorialUnlocked : game.stageNames) }]} bind:offsetWidth={sizes[thing.id]}
                  style="margin-left: {shift(place, sizes[thing.id])}px">
                <span class="px-thing-name">{t(thing.label)}</span>
                {#if thing.key}<kbd class="px-key">{thing.key}</kbd>{:else if !thing.quiet}<i class="px-arrow" aria-hidden="true"></i>{/if}
            </span>
        </button>
    {/each}

    {#if !lesson}
        <button type="button" id="px-watch" class="px-box px-corner" onclick={() => engine.stageWatch({ who: 'mueller' })}>
            <img src="assets/img/ui/ui_eye.webp" alt="" class="px-hud-icon">
            {t('stage.watch')}
        </button>
        <div class="px-note-corner"><FirstNote which="watch" /></div>
    {/if}
{/if}
