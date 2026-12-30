<!--
  The values an outcome moved, as pills: under a result in the terminal and
  under an answered mail (7.1). One component so the two cannot disagree about
  what a pill is - the mail had none until it learned the terminal's.

  Renders the pills alone; the row around them belongs to the caller, which
  may put something of its own at the end (the read-aloud button).

  `moves` is what the answer did to the colleagues (8.1): one pill each, with
  the face, and with it what came of that - somebody owes him one, or will
  remember it. `voided`: Frau Elster has cancelled the aggro and the radar.
  `door` is the window this answer has found for good (engine/doors.js).
-->
<script>
    import { state } from '../engine/engine_state.svelte.js';
    import { t, tree } from '../i18n/i18n.svelte.js';

    let { m = 0, tickets = 0, l = 0, a = 0, b = 0, moves = [], voided = false, door = null } = $props();

    // A pill is a change, so a value that did not move has none. The three
    // bars used to show "Aggro +0" beside the two that did move, and the eye
    // had to sort the news from the noise; the floating numbers never showed
    // a zero either. Time and tickets were already shown only when they
    // moved. Tickets are the pill this card was missing for long: the pile is
    // the most common way to lose, every half hour the clock steps over adds
    // one, and nothing on screen tied the two together. A call that clears
    // one shows -1 here for the same reason. Hidden for anyone playing with
    // the ticket counter switched off, which is what that setting asks for.
    const pills = $derived([
        { label: t('result.minutes'),  value: m ?? 0, tone: 'text-blue-400' },
        { label: t('stat.tickets'),    value: state.blindTickets ? 0 : (tickets ?? 0), tone: 'text-purple-400' },
        { label: t('stat.lazy'),       value: l ?? 0, tone: 'text-green-400' },
        { label: t('stat.aggro'),      value: a ?? 0, tone: 'text-orange-400', gone: voided && a > 0 },
        { label: t('stat.boss.short'), value: b ?? 0, tone: 'text-red-500',    gone: voided && b > 0 }
    ].filter(pill => pill.value !== 0));

    const sign = (n) => (n > 0 ? '+' : '') + n;

    // i18n-uses: favour.came.owes, favour.came.sore, favour.came.lost, favour.came.settled
    const CAME = { owes: 'bg-amber-400 text-slate-950', sore: 'bg-red-900 text-red-50', lost: 'bg-red-900 text-red-50', settled: 'bg-emerald-900 text-emerald-50' };
    const faces = $derived((moves ?? []).map(move => ({ ...move, img: tree().chars?.find(c => c.name === move.name)?.img ?? null })));
    const crowd = $derived(faces.length > 2);
    // i18n-uses: nav.intranet, nav.board
    const DOOR = { intranet: 'assets/img/ui/ui_globe.webp', board: 'assets/img/ui/ui_board.webp' };
</script>

{#each pills as pill (pill.label)}
    <!-- A size up since the zeros went: fewer pills, and each one is
         news. -->
    <span class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm text-sm font-bold bg-slate-950/70 border border-slate-700 {pill.gone ? 'line-through decoration-2 decoration-red-400' : ''}">
        <span class={pill.tone}>{pill.label}</span>
        <span class="text-white font-mono ml-0.5">{sign(pill.value)}</span>
    </span>
{/each}
{#if voided}<span class={state.stageLive ? 'px-stamp' : 'inline-block -rotate-6 border-[3px] border-red-500 text-red-400 font-black tracking-widest uppercase px-2 py-0.5 rounded-sm text-sm'}>{t('favour.voided')}</span>{/if}
{#each faces as face, i (i)}
    <!-- Without the numbers (the blind setting) the direction stays. -->
    <span class="move-pill inline-flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-sm text-sm font-bold bg-slate-950/70 border {face.d < 0 ? 'border-red-700' : 'border-emerald-700'}">
        {#if face.img}<img src={face.img} alt="" class="w-7 h-7 shrink-0 rounded-sm object-cover bg-slate-700">{/if}
        <!-- six of them on a phone would push the continue button out of sight -->
        <span class="text-slate-100 {crowd ? 'max-sm:sr-only' : ''}">{face.name}</span>
        {#if face.d}<span class="font-mono {face.d < 0 ? 'text-red-400' : 'text-emerald-400'}">{state.blindStats ? (face.d < 0 ? '▼' : '▲') : sign(face.d)}</span>{/if}
        {#if face.came}<span class="move-came px-1.5 py-0.5 rounded-sm text-xs {CAME[face.came]}">{t(`favour.came.${face.came}`)}</span>{/if}
    </span>
{/each}
{#if DOOR[door]}
    <span class="move-pill inline-flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-sm text-sm font-bold bg-slate-950/70 border border-sky-600">
        <img src={DOOR[door]} alt="" class="w-7 h-7 shrink-0 select-none">
        <span class="text-slate-100">{t(`nav.${door}`)}</span>
        <span class="move-came px-1.5 py-0.5 rounded-sm text-xs bg-sky-900 text-sky-50">{t('door.found')}</span>
    </span>
{/if}
