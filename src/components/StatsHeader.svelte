<!--
  Status header: clock, open tickets and the three stat bars.

  First component of the migration and the template for everything that
  follows. It reads from the shared $state and writes nothing back, so it can
  run alongside the vanilla engine without either side stepping on the other.

  The five boxes render straight into #stats-header, which keeps the grid
  classes it always had. Adding a wrapper here would insert an extra flex item
  between body and the grid and change the layout.
-->
<script>
    import { state, TICKET_WARNING, formatClock } from '../engine/engine_state.svelte.js';

    import { t } from '../i18n/i18n.svelte.js';
    import StageHud from './stage/StageHud.svelte';
    import FavourFaces from './FavourFaces.svelte';
    const clock = $derived(formatClock(state.time));

    // Blind mode hides the numbers but not the bars — that is the point of it:
    // you still see roughly where you stand, just not exactly.
    const flText = $derived(state.blindStats ? '?%' : `${state.fl}%`);
    const alText = $derived(state.blindStats ? '?%' : `${state.al}%`);
    const crText = $derived(state.blindStats ? '?%' : `${state.cr}%`);
    const ticketText = $derived(state.blindTickets ? '?' : state.tickets);

    // addStat() clamps every stat to 0..100 where it is written, so this is a
    // second line of defence rather than the only one - any path that sets a
    // stat without going through it would otherwise hand CSS a negative width,
    // which is invalid, gets dropped, and leaves the bar at width:auto: full.
    // The old engine set style.width through the CSSOM, where an invalid value
    // is ignored and the previous one survives, so it only showed with Svelte.
    const bar = (value) => Math.min(100, Math.max(0, value));

    // The two one-time saves, once they are spent. Until 6.4 nothing said so
    // while the day ran: the modal announced it once, the day report named it
    // afterwards, and the written warning had a stamp in the team view - behind
    // a button. In a week they are spent once for all five days, so a 100% on
    // Thursday ends the run because of Monday, with nothing on screen to say
    // that the net was already gone.
    // A STATE, not a thing. The first attempt read "Ventil" / "Valve", which
    // a player meets as "you have a valve" - the opposite of what it means.
    // The participle belongs to the row it sits on: the aggro row has one
    // one-time save, so "spent" can only be about that, and the radar row's
    // "warned" says what was received. The full wording stays in the title.
    // "Written warning" itself does not fit: 84px beside the name and the
    // percentage in a box of 190.
    const valveSpent = $derived(!!state.rageWarningReceived);
    const warned     = $derived(!!state.chefWarningReceived);
    const MARK = 'shrink-0 text-[0.625rem] font-bold tracking-widest px-1 py-px rounded-sm leading-normal';

    // Pulsing is tied to the visual effects setting, same as before.
    const aggroPulse = $derived(state.visualFX && state.al >= 80 ? 'pulse-orange' : '');
    const radarPulse = $derived(state.visualFX && state.cr >= 80 ? 'pulse-red' : '');

    /** Weekday shorthand for the week mode, matching the calendar icons. */
    // i18n-uses: week.short.mon, week.short.tue, week.short.wed
    // i18n-uses: week.short.thu, week.short.fri
    const WEEK_SHORT = ['week.short.mon', 'week.short.tue', 'week.short.wed',
                        'week.short.thu', 'week.short.fri'];
    const day = $derived(state.week.active ? { name: t(WEEK_SHORT[state.week.dayIndex - 1]), index: state.week.dayIndex } : null);
</script>

{#if state.stageLive}
<StageHud {clock} {day} {ticketText} {flText} {alText} {crText} />
{:else}

<!--
  Two readings side by side in week mode: the clock and the weekday. A grid
  rather than nested flex columns, because the two rows keep the big numbers
  on one baseline while "1/5" hangs below the day - stacking them would push
  the clock off-centre against the ticket counter beside it. The box keeps its
  blue identity throughout: no second accent colour for the same panel.
-->
<div id="clock-container"
     class="neon-box panel-raised border-blue col-span-2 lg:col-span-1 p-2 grid items-start justify-items-center content-center gap-x-3 {state.week.active ? 'grid-cols-[1fr_auto_1fr]' : 'grid-cols-1'}">

    <span class="text-[0.625rem] text-blue-400 font-bold uppercase leading-none">{t('header.clock')}</span>
    {#if state.week.active}
        <span class="self-stretch w-px bg-blue-500/25"></span>
        <span class="text-[0.625rem] text-blue-400 font-bold uppercase leading-none">{t('header.day')}</span>
    {/if}

    <div id="clock" class="text-3xl lg:text-4xl font-black text-white leading-none mt-1.5">{clock}</div>
    {#if state.week.active}
        <div class="self-stretch w-px bg-blue-500/25"></div>
        <div class="flex flex-col items-center mt-1.5">
            <span class="text-3xl lg:text-4xl font-black text-white leading-none">{t(WEEK_SHORT[state.week.dayIndex - 1])}</span>
            <span class="text-[0.625rem] text-blue-400 font-bold leading-none mt-1.5">{state.week.dayIndex}/5</span>
        </div>
    {/if}
</div>

<div id="ticket-container" class="neon-box panel-raised border-purple p-2 flex flex-col justify-center items-center col-span-2 lg:col-span-1 relative">
    <span class="text-[0.625rem] text-purple-400 font-bold uppercase mb-1">{t('header.openTickets')}</span>
    <!--
      The old updateUI() rewrote className here and dropped the responsive
      text-3xl lg:text-4xl in favour of a fixed text-4xl on its first run, so
      the counter was larger on small screens than the clock beside it. Keeping
      the responsive pair and appending only the pulse class fixes that.
    -->
    <div id="ticket-count"
         class="text-3xl lg:text-4xl font-black text-white ticket-counter {state.tickets >= TICKET_WARNING ? 'ticket-pulse' : ''}">
        {ticketText}
    </div>
    <div class="text-[0.625rem] text-slate-400">{t('header.maxTickets')}</div>
    <!-- Who owes him something hangs at what it is about (8.1). On a phone
         all of them stand in one row under the boxes (main.js). -->
    <div class="hidden lg:flex flex-col items-end gap-1 absolute right-1.5 top-1/2 -translate-y-1/2 max-w-[45%]"><FavourFaces spot="tickets" /></div>
</div>

<div id="stat-row-fl" class="neon-box panel-raised border-green p-2 flex flex-col justify-center col-span-2 lg:col-span-1">
    <!-- uppercase by CSS, so the name itself lives once in the dictionary -
         it is one of the four cross-cutting stat words, see GLOSSAR 3a. -->
    <div class="flex justify-between text-xs font-bold mb-1 text-emerald-400 uppercase">
        <span>{t('stat.lazy')}</span><span id="val-fl">{flText}</span>
    </div>
    <div class="h-2 bg-slate-800 rounded-full">
        <div id="bar-fl" class="h-full bg-emerald-500 transition-all duration-800 ease-out" style="width: {bar(state.fl)}%"></div>
    </div>
</div>

<div id="stat-row-al" class="neon-box panel-raised border-orange p-2 flex flex-col justify-center col-span-2 lg:col-span-1 {aggroPulse}">
    <div class="flex justify-between items-center text-xs font-bold mb-1 text-orange-400 uppercase">
        <span class="flex items-center gap-1.5 min-w-0">
            <span class="truncate">{t('stat.aggro')}</span>
            {#if valveSpent}
                <span class="{MARK} border border-orange-500/70 bg-orange-950/40 text-orange-400/90"
                      title={t('dayReport.valveUsed')}>{t('header.valveSpent')}</span>
            {/if}
        </span>
        <span id="val-al">{alText}</span>
    </div>
    <div class="h-2 bg-slate-800 rounded-full">
        <div id="bar-al" class="h-full bg-orange-500 transition-all duration-800 ease-out" style="width: {bar(state.al)}%"></div>
    </div>
    <div class="hidden lg:flex gap-1.5 mt-1.5 empty:hidden"><FavourFaces spot="aggro" /></div>
</div>

<div id="stat-row-cr" class="neon-box panel-raised border-red p-2 flex flex-col justify-center col-span-2 lg:col-span-1 {radarPulse}">
    <div class="flex justify-between items-center text-xs font-bold mb-1 text-red-500 uppercase">
        <span class="flex items-center gap-1.5 min-w-0">
            <!-- The short name while the mark is up: at the largest text size
                 "Chef-Radar" and "Abmahnung" do not both fit, and a label cut
                 to "CHEF-R…" reads like a bug. The bar's colour carries the
                 rest. -->
            <span class="truncate">{t(warned ? 'stat.radar.short' : 'stat.radar')}</span>
            {#if warned}
                <span class="{MARK} border border-red-500/70 bg-red-950/40 text-red-400"
                      title={t('team.reprimanded')}>{t('header.warned')}</span>
            {/if}
        </span>
        <span id="val-cr">{crText}</span>
    </div>
    <div class="h-2 bg-slate-800 rounded-full">
        <div id="bar-cr" class="h-full bg-red-600 transition-all duration-800 ease-out" style="width: {bar(state.cr)}%"></div>
    </div>
    <div class="hidden lg:flex gap-1.5 mt-1.5 empty:hidden"><FavourFaces spot="radar" /></div>
</div>
{/if}
