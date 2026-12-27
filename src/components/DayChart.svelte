<!--
  The curve of the workday: laziness, aggro, boss radar and the ticket pile.

  Hand-drawn SVG instead of a chart library, from state.statHistory, which the
  engine appends to on every effect. As large as the page it is on
  (EndScreen.svelte), and measured rather than scaled: a scaled drawing took
  its figures down to five pixels on a phone.

  FOUR LANES over one clock since 8.1. Four lines in one frame were told apart
  by colour and by dashes, and on a busy day by neither: three values that move
  between 30 and 60 cross each other forty times. A lane of its own has nothing
  to cross, and its name stands beside it.

  What a shared frame did better is comparing, and that is what the time line
  is for: point at an hour, with the mouse, a finger or the arrow keys, and it
  runs through all four. The column on the right then holds the four figures of
  that moment, with what it changed, and under the lanes stands the log's line
  for it - every point on the curve is a decision, and the log says which. At
  rest the column is the end of the day.

  Two things from before still hold. The TICKETS are on their own scale, ten
  where the others run to a hundred, and they step rather than slope, because a
  ticket is a whole ticket. And the safety-valve jumps need no marker: a value
  falling from 100 to 50 is easier to see than any symbol next to it.
-->
<script>
    // Renamed so the $state rune stays usable in this file - see CLAUDE.md.
    import { state as game, formatClock } from '../engine/engine_state.svelte.js';
    import { t } from '../i18n/i18n.svelte.js';
    import { dayPoints, logLineOf, pointNear } from './day-curve.js';

    let { of = '' } = $props();

    let W = $state(400), H = $state(320);
    const PAD = { l: 30, r: 8 };
    // In a lane: room above for the figure at the peak, and below for the foot.
    const LANE = { t: 17, b: 7 };
    // The ticket counter ends the day at ten, so ten is the top of its scale.
    const TICKET_MAX = 10;

    const points = $derived(dayPoints(game.statHistory, game));
    const last = $derived(points.length - 1);

    // The day runs from 8:00 to at least 16:30 - unless someone stayed
    // longer, in which case the axis grows with it.
    const tMin = 8 * 60;
    // ?? 0 on every read - the statHistory reader contract (CLAUDE.md): a
    // missing key draws a flat line. Read raw, one point without m made tMax
    // NaN, which poisoned x() for every point, and one missing stat put NaN
    // into the polyline - SVG then dropped the whole curve silently, the
    // exact opposite of what the contract promises.
    const tMax = $derived(Math.max(16 * 60 + 30, ...points.map(p => p.m ?? 0)));

    /**
     * Was this day recorded with its tickets?
     *
     * `tk` arrived in 6.4 (engine_core.migrateStatPoints says why it is not
     * filled in for older saves). An older day had tickets, nobody wrote them
     * down - so the lane stays out rather than drawing a flat zero along the
     * bottom, which would read as "not one ticket all day".
     */
    const hasTickets = $derived(points.some(p => p.tk !== undefined));

    // The colours are those of the bars on the card (DayReport.svelte).
    // `bad` is whether more of it is worse, for the ink of a change.
    // i18n-uses: stat.lazy, stat.aggro, stat.radar.short, stat.tickets
    const STATS = [
        { key: 'l', label: 'stat.lazy',        img: 'assets/img/ui/ui_lazy.webp',   color: '#2f9d55', max: 100 },
        { key: 'a', label: 'stat.aggro',       img: 'assets/img/ui/ui_angry.webp',  color: '#e07b1f', max: 100, bad: true },
        { key: 'b', label: 'stat.radar.short', img: 'assets/img/ui/ui_eye.webp',    color: '#c0392f', max: 100, bad: true },
        { key: 'tk', label: 'stat.tickets',    img: 'assets/img/ui/ui_ticket.webp', color: '#8a4fc9', max: TICKET_MAX, bad: true, steps: true }
    ];
    const lanes = $derived(hasTickets ? STATS : STATS.filter(s => s.key !== 'tk'));
    const laneH = $derived(H / lanes.length);

    const x = (m) => PAD.l + ((m - tMin) / (tMax - tMin)) * (W - PAD.l - PAD.r);
    const y = (i, share) => i * laneH + LANE.t + (1 - Math.min(1, Math.max(0, share))) * (laneH - LANE.t - LANE.b);
    const at = (i, p, s) => y(i, (p[s.key] ?? 0) / s.max);

    /** A lane's line. Tickets hold their height until the next point and jump. */
    function line(i, s) {
        const out = [];
        points.forEach((p, n) => {
            const px = x(p.m ?? 0).toFixed(1);
            if (s.steps && n) out.push(`${px},${at(i, points[n - 1], s).toFixed(1)}`);
            out.push(`${px},${at(i, p, s).toFixed(1)}`);
        });
        return out.join(' ');
    }

    const figure = (p, s) => s.key === 'tk' ? `${p.tk ?? 0}/${TICKET_MAX}` : `${Math.round(p[s.key] ?? 0)}%`;
    const peakOf = (s) => points.reduce((best, p) => (p[s.key] ?? 0) > (best[s.key] ?? 0) ? p : best, points[0]);

    // Full hours as the time axis, so the day is recognisable.
    const hours = $derived(
        Array.from({ length: Math.floor(tMax / 60) - 7 }, (_, i) => (8 + i) * 60)
            .filter(t => t <= tMax)
    );
    const pad = (n) => String(n).padStart(2, '0');
    // After a gala the day runs into the night, and on a phone every second
    // hour is as many as there is room for.
    const every = $derived(Math.ceil(17 / Math.max(1, x(tMin + 60) - x(tMin))));

    // --- The time line. It stops at the points, never between them: what the
    // four stood at halfway from one decision to the next was never written down.
    let picked = $state(null);
    const cursor = $derived(picked === null ? null : Math.min(picked, last));
    const here = $derived(points[cursor ?? last]);
    const clock = $derived(formatClock(here?.m ?? tMin));

    /** What this moment changed. The first point has nothing before it. */
    function change(s) {
        if (!cursor) return 0;
        return Math.round((here[s.key] ?? 0) - (points[cursor - 1][s.key] ?? 0));
    }

    // A save from before 8.1 has lines without a point, and a gap in the log
    // is said rather than filled with the line next to it.
    const said = $derived(cursor === null ? null : logLineOf(game.logEntries, cursor) ?? t(!cursor ? 'chart.begin' : cursor === game.statHistory.length ? 'chart.end' : 'chart.silent'));
    const spoken = $derived(here ? `${clock}: ${lanes.map(s => `${t(s.label)} ${figure(here, s)}`).join(', ')}. ${said ?? ''}` : '');

    function point(e) {
        const m = tMin + ((e.clientX - e.currentTarget.getBoundingClientRect().left - PAD.l) / (W - PAD.l - PAD.r)) * (tMax - tMin);
        picked = pointNear(points, m);
    }
    function step(e) {
        const from = cursor ?? last;
        const to = { ArrowLeft: from - 1, ArrowRight: from + 1, Home: 0, End: last }[e.key];
        if (to === undefined) return;
        e.preventDefault();
        picked = Math.min(last, Math.max(0, to));
    }
</script>

<h3>{t('end.toggle.chart')}{of}</h3>
{#if points.length > 1}
    <div class={['lanes', { px: game.stageLive }]} style="--n: {lanes.length}">
        <!-- A finger drags the line sideways and still scrolls the page up and
             down (touch-action). The mouse lets go of it on the way out. -->
        <div class="plot" role="slider" tabindex="0" aria-label={t(hasTickets ? 'chart.aria' : 'chart.aria.noTickets')}
             aria-valuemin="0" aria-valuemax={last} aria-valuenow={cursor ?? last} aria-valuetext={spoken}
             bind:clientWidth={W} bind:clientHeight={H}
             onpointerdown={point} onpointermove={point} onpointerleave={(e) => { if (e.pointerType === 'mouse') picked = null; }} onkeydown={step}>
            <svg width={W} height={H} aria-hidden="true">
                <!-- the full hours, through all the lanes -->
                {#each hours as m (m)}<line x1={x(m)} y1="0" x2={x(m)} y2={H} stroke="#e3d8bd" />{/each}

                {#each lanes as s, i (s.key)}
                    {const curve = $derived(line(i, s))}
                    {const top = $derived(peakOf(s))}
                    <line x1={PAD.l} y1={y(i, 1)} x2={W - PAD.r} y2={y(i, 1)} stroke="#d5c8a5" />
                    <line x1={PAD.l} y1={y(i, 0.5)} x2={W - PAD.r} y2={y(i, 0.5)} stroke="#cbbd99" stroke-dasharray="3 4" />
                    <text class="scale" x={PAD.l - 6} y={y(i, 1) + 4}>{s.max}</text>
                    <text class="scale" x={PAD.l - 6} y={y(i, 0) + 2}>0</text>
                    <polygon points="{x(points[0].m ?? 0).toFixed(1)},{y(i, 0)} {curve} {x(points[last].m ?? 0).toFixed(1)},{y(i, 0)}" fill={s.color} />
                    <polyline points={curve} stroke={s.color} />
                    <line x1={PAD.l} y1={y(i, 0)} x2={W - PAD.r} y2={y(i, 0)} stroke="#b9a97c" stroke-width="1.5" />
                    {#if cursor === null && (top[s.key] ?? 0) > 0}
                        <!-- the highest it stood, where nothing else is asked for -->
                        {const side = $derived(x(top.m ?? 0) > W - 60 ? -1 : 1)}
                        <circle cx={x(top.m ?? 0)} cy={at(i, top, s)} r="4" fill={s.color} />
                        <text class="peak" x={x(top.m ?? 0) + side * 8} y={at(i, top, s) + 1} text-anchor={side < 0 ? 'end' : 'start'}>{figure(top, s)}</text>
                    {/if}
                {/each}

                {#if cursor !== null}
                    <line x1={x(here.m ?? 0)} y1="0" x2={x(here.m ?? 0)} y2={H} stroke="#2b2430" stroke-width="2" />
                    {#each lanes as s, i (s.key)}<circle cx={x(here.m ?? 0)} cy={at(i, here, s)} r="5.5" fill={s.color} stroke="#fbf7ee" stroke-width="2" />{/each}
                {/if}
            </svg>
        </div>

        <div class="hours" aria-hidden="true">
            {#each hours.filter((_, i) => i % every === 0) as m (m)}<span style="left: {x(m)}px">{pad(m / 60)}</span>{/each}
            {#if cursor !== null}<b style="left: {Math.min(W - 26, Math.max(26, x(here.m ?? 0)))}px">{clock}</b>{/if}
        </div>

        <!-- What the four stood at then, one under the other -->
        <div class={['then', { on: cursor !== null }]}>{clock}</div>
        {#each lanes as s, i (s.key)}
            {const by = $derived(change(s))}
            <div class="who" style="grid-row: {i + 2}"><img src={s.img} alt=""><span>{t(s.label)}</span></div>
            <div class="now" style="grid-row: {i + 2}">
                <b>{figure(here, s)}</b>
                {#if by}<i class={{ worse: s.bad && by > 0, better: s.bad && by < 0 }}>{by > 0 ? '+' : '−'}{Math.abs(by)}</i>{/if}
            </div>
        {/each}
    </div>
    <p class={['said', { hint: cursor === null }]}>{said ?? t('chart.hint')}</p>
{:else}
    <p>{t('chart.tooFew')}</p>
{/if}

<style>
    .lanes { flex: 1 1 auto; min-height: 0; max-height: 34rem; display: grid; grid-template: 1.75rem repeat(var(--n), minmax(0, 1fr)) 1.5rem / 5.75rem minmax(0, 1fr) 4rem; column-gap: 0.625rem; font-size: 0.875rem; }
    .plot { position: relative; grid-area: 2 / 2 / calc(var(--n) + 2) / 3; min-width: 0; touch-action: pan-y; cursor: crosshair; }
    .plot:focus-visible { outline: 3px solid #b45309; outline-offset: 2px; }
    .plot svg { position: absolute; inset: 0; }
    text { font-size: 0.75rem; }
    .scale { fill: #5f5560; font-size: 0.6875rem; text-anchor: end; }
    /* its own ground, so a line behind it does not run through the figure */
    .peak { fill: #2b2430; font-weight: 700; paint-order: stroke; stroke: #fbf7ee; stroke-width: 4px; }
    polyline { fill: none; stroke-width: 2.5; stroke-linejoin: round; }
    polygon { opacity: 0.26; }

    .hours { position: relative; grid-area: calc(var(--n) + 2) / 2; color: #5f5560; font-size: 0.75rem; line-height: 1.5rem; }
    .hours :is(span, b) { position: absolute; top: 0; translate: -50% 0; }
    .hours b { padding: 0 0.375rem; background: #2b2430; color: #fbf7ee; font-size: 0.8125rem; font-variant-numeric: tabular-nums; }
    .then { grid-area: 1 / 3; align-self: end; padding-bottom: 0.125rem; color: #5f5560; font-size: 0.8125rem; font-weight: 700; text-align: right; font-variant-numeric: tabular-nums; }
    .then.on { justify-self: end; margin-right: -0.375rem; padding: 0.0625rem 0.375rem; background: #2b2430; color: #fbf7ee; }
    .who { grid-column: 1; display: flex; align-items: center; gap: 0.5rem; min-width: 0; }
    .who img { flex: none; width: 1.375rem; height: 1.375rem; object-fit: contain; }
    .now { grid-column: 3; display: flex; flex-direction: column; justify-content: center; text-align: right; line-height: 1.1; }
    .now b { font-size: 1.125rem; font-variant-numeric: tabular-nums; }
    .px .now b { font-family: var(--px-font); font-size: 1.25rem; }
    .now i { color: #5f5560; font-size: 0.8125rem; font-style: normal; font-weight: 700; }
    .now .worse { color: #a03328; }
    .now .better { color: #23793f; }

    /* always as high as the longest line may get, or the lanes would jump */
    .said { flex: none; height: 5.25em; margin-top: 0.5rem; overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 4; color: #2b2430; font-size: 0.8125rem; line-height: 1.3; }
    .hint { color: #5f5560; }
    /* the clock's row stands beside the heading, not below it */
    @media (min-width: 1025px) { .lanes { margin-top: -1.625rem; } }
    @media (min-width: 1025px) and (max-height: 820px) { .said { height: 3.95em; -webkit-line-clamp: 3; } }
    @media (max-width: 1024px) {
        .lanes { flex: none; max-height: none; grid-template: 1.75rem repeat(var(--n), 4.5rem) 1.5rem / 1.375rem minmax(0, 1fr) 2.875rem; column-gap: 0.375rem; }
        .who span { position: absolute; clip-path: inset(50%); }
        .now b, .px .now b { font-size: 0.9375rem; }
        .said { height: 7.9em; -webkit-line-clamp: 6; }
    }
</style>
