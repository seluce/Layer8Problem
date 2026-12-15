<!--
  The status bar in the pixel look: day and clock, the open tickets, the three
  bars. StatsHeader.svelte works out the values and draws the classic boxes.

  The ids are the classic ones - only one of the two is ever on the page, and
  the floating numbers (engine_ui.showFloatingText) look for val-fl, val-al
  and val-cr.
-->
<script>
    import { state, TICKET_WARNING } from '../../engine/engine_state.svelte.js';
    import { t } from '../../i18n/i18n.svelte.js';

    let { clock, day, ticketText, flText, alText, crText, valveSpent, warned } = $props();

    // Twelve segments. A value above zero lights at least one, and only a
    // full hundred lights the last: 99 is not over yet.
    const SEGMENTS = 12;
    const lit = (value) => value >= 100 ? SEGMENTS : value <= 0 ? 0 : Math.min(SEGMENTS - 1, Math.max(1, Math.round(value / 100 * SEGMENTS)));

    // i18n-uses: stat.lazy, stat.aggro, stat.radar
    // i18n-uses: header.valveSpent, header.warned, dayReport.valveUsed, team.reprimanded
    const bars = $derived([
        { id: 'fl', img: 'ui_lazy',  name: 'stat.lazy',  value: state.fl, text: flText, tone: 'px-bar-fl' },
        { id: 'al', img: 'ui_angry', name: 'stat.aggro', value: state.al, text: alText, tone: 'px-bar-al',
          alarm: state.visualFX && state.al >= 80, mark: valveSpent ? 'header.valveSpent' : null, why: 'dayReport.valveUsed' },
        { id: 'cr', img: 'ui_eye',   name: 'stat.radar', value: state.cr, text: crText, tone: 'px-bar-cr',
          alarm: state.visualFX && state.cr >= 80, mark: warned ? 'header.warned' : null, why: 'team.reprimanded' }
    ]);
</script>

<div id="clock-container" class="px-box px-hud-box">
    {#if day}<span class="px-day" title={t('header.day')}>{day.name}<small>{day.index}/5</small></span>{/if}
    <span id="clock" class="px-clock" title={t('header.clock')}>{clock}</span>
</div>

<div id="ticket-container" class="px-box px-hud-box" title={t('header.openTickets')}>
    <img src="assets/img/ui/ui_ticket.webp" alt={t('header.openTickets')} class="px-hud-icon">
    <span class="px-tickets" class:px-alarm={state.tickets >= TICKET_WARNING}><span id="ticket-count">{ticketText}</span>/10</span>
</div>

<!-- With the numbers hidden (the blind setting) the bars are what is left to
     read: a small window, which shows one of the two, then keeps those. -->
<div class="px-box px-hud-box px-bars" class:px-blind={state.blindStats}>
    {#each bars as bar (bar.id)}
        <div id="stat-row-{bar.id}" class="px-stat" class:px-alarm={bar.alarm} title={t(bar.name)}>
            <img src="assets/img/ui/{bar.img}.webp" alt={t(bar.name)} class="px-hud-icon">
            <span class="px-bar {bar.tone}" aria-hidden="true">
                {#each { length: SEGMENTS } as _, i}<i class:on={i < lit(bar.value)}></i>{/each}
            </span>
            <span id="val-{bar.id}" class="px-value">{bar.text}</span>
            <!-- The one-time save, once it is spent, hangs under its bar as a
                 sign: see StatsHeader for why it is said at all. -->
            {#if bar.mark}<span class="px-sign px-mark" title={t(bar.why)}>{t(bar.mark)}</span>{/if}
        </div>
    {/each}
</div>
