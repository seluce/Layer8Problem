<!--
  One time card of the career: the days, or the weeks. Both hang side by side
  in the archive (ArchiveView.svelte) and answer the same questions, so the
  numbers that belong together stand in the same place on each.
-->
<script>
    import { state } from '../../engine/engine_state.svelte.js';
    import { t, tf } from '../../i18n/i18n.svelte.js';
    import { GRADES } from '../../engine/archive_news.js';
    import Stars from './Stars.svelte';

    // i18n-uses: stats.mode.day, stats.mode.week
    let { mode } = $props();
    const day = $derived(mode === 'day');
    const stats = $derived(state.archive.stats ?? {});
    const of = (key) => stats[key] ?? 0;

    // i18n-uses: stats.survived, stats.rageQuits, stats.fired
    const ends = $derived([
        { label: 'stats.survived',  color: '#2f9d55', n: of(day ? 'daysSurvived' : 'weeksSurvived') },
        { label: 'stats.rageQuits', color: '#e07b1f', n: of(day ? 'daysRageQuit' : 'weeksRageQuit') },
        { label: 'stats.fired',     color: '#c0392f', n: of(day ? 'daysFired' : 'weeksFired') }
    ]);

    // The day levels are named after weekdays, the week levels after the state
    // one turns up in.
    // i18n-uses: week.day.fri, week.day.wed, week.day.mon
    // i18n-uses: week.diff.easy, week.diff.normal, week.diff.hard
    const NAMES = { easy: 'week.day.fri', normal: 'week.day.wed', hard: 'week.day.mon' };
    const levels = $derived(Object.keys(GRADES).map(key => ({
        key, name: day ? NAMES[key] : `week.diff.${key}`,
        started: of(`${day ? 'started' : 'weeksStarted'}_${key}`), survived: of(`${day ? 'survived' : 'weeksSurvived'}_${key}`)
    })));
    // Not daysStarted for the days: that one numbers every day Müller ever
    // lived, those of the weeks included. The three levels add up to the days.
    const started = $derived(day ? levels.reduce((sum, l) => sum + l.started, 0) : of('weeksStarted'));

    // i18n-uses: archive.streak.day, archive.streak.days, archive.streak.week, archive.streak.weeks
    const streak = $derived(of(day ? 'streak' : 'weekStreak')), record = $derived(of(day ? 'streakBest' : 'weekStreakBest'));
    const unit = $derived(`archive.streak.${mode}${streak === 1 ? '' : 's'}`);

    // How far the best week got, as long as none was survived.
    // i18n-uses: week.day.tue, week.day.thu, archive.weekBest.full
    const WEEK_BEST = [null, 'week.day.mon', 'week.day.tue', 'week.day.wed', 'week.day.thu', 'archive.weekBest.full'];
    const best = $derived(!day && !of('weeksSurvived') ? WEEK_BEST[Math.min(5, of('weekBestDay'))] : null);

    // i18n-uses: archive.noRun.day, archive.noRun.week
    const vent = $derived(of(day ? 'ventSaves' : 'weekVentSaves')), warned = $derived(of(day ? 'warningsChef' : 'weekWarningsChef'));
    const foot = $derived(!started ? t(`archive.noRun.${mode}`) : [
        best ? tf('archive.bestRun', { day: t(best) }) : '',
        vent ? tf('archive.vent', { n: vent }) : '',
        warned ? tf('archive.warned', { n: warned }) : ''
    ].filter(Boolean).join(' · '));
</script>

<section class={['card', state.stageLive ? 'card-px' : 'card-classic']}>
    <header><h3>{t(`stats.mode.${mode}`)}</h3><p class="count"><b>{started}</b> {t('stats.started')}</p></header>
    <div class="split" aria-hidden="true">{#each ends as e (e.label)}{#if e.n}<i style="flex: {e.n}; background: {e.color}"></i>{/if}{/each}</div>
    <ul class="ends">
        {#each ends as e (e.label)}<li><i style="background: {e.color}"></i><span>{t(e.label)}</span><b>{e.n}</b></li>{/each}
    </ul>
    <h4>{t('archive.survived')}</h4>
    <ul class="levels">
        {#each levels as l (l.key)}
            <li><span class="name">{t(l.name)}</span><Stars n={GRADES[l.key]} />
                <span class="bar" aria-hidden="true"><i style="width: {l.started ? l.survived / l.started * 100 : 0}%"></i></span><b>{l.survived}/{l.started}</b></li>
        {/each}
    </ul>
    <h4>{t('archive.streak')}</h4>
    <div class="streak"><p><b>{streak}</b> {t(unit)}</p>{#if record}<span class="stamp">{tf('archive.record', { n: record })}</span>{/if}</div>
    <p class="foot">{foot}</p>
</section>

<style>
    /* --c is one pixel of the drawing at full size, set by ArchiveView.svelte. */
    .card { min-width: 0; display: flex; flex-direction: column; gap: calc(var(--c) * 21); padding: calc(var(--c) * 24) calc(var(--c) * 26) calc(var(--c) * 20); font-size: max(0.75rem, calc(var(--c) * 16)); line-height: 1.35; background: #efe6cf; color: #2b2430; clip-path: polygon(calc(var(--c) * 26) 0, 100% 0, 100% 100%, 0 100%, 0 calc(var(--c) * 26)); }
    .card-classic { background: linear-gradient(#f6efdc, #e9dfc3); }
    .card-px :is(h3, h4, .count b, .ends b, .streak b, .stamp) { font-family: var(--px-font); }
    :is(h3, h4, b, .stamp) { font-weight: 700; line-height: 1.1; }
    header { display: flex; justify-content: space-between; align-items: flex-end; gap: 0.5rem; padding-bottom: calc(var(--c) * 10); border-bottom: 4px solid #d5c8a5; }
    h3 { padding-left: calc(var(--c) * 14); color: #8f3f2a; font-size: 1.6em; }
    h4 { padding-top: calc(var(--c) * 18); border-top: 4px solid #d5c8a5; font-size: 1.2em; }
    .count { color: #5f5560; text-align: right; line-height: 1; font-size: 0.875em; }
    .count b { display: block; color: #2b2430; font-size: 3.2em; line-height: 0.95; }
    .card-classic header { border-bottom: 1px solid #c9bb95; }
    .card-classic h4 { border-top: 1px solid #c9bb95; }
    .split { flex: none; display: flex; gap: 3px; height: calc(var(--c) * 40); min-height: 1rem; padding: 3px; background: #14141f; }
    .split i { min-width: 3px; }
    .card-classic .split { padding: 0; gap: 2px; height: calc(var(--c) * 26); border-radius: 6px; overflow: hidden; background: #cdbf9c; }
    .ends { display: grid; gap: calc(var(--c) * 14); }
    .ends li { display: grid; grid-template-columns: 1.125em 1fr auto; gap: 0.75em; align-items: center; }
    .ends i { width: 1em; height: 1em; box-shadow: 0 0 0 2px #14141f; }
    .card-classic .ends i { border-radius: 4px; box-shadow: none; }
    .ends b { font-size: 1.5em; line-height: 1.2; }
    .levels { display: grid; gap: calc(var(--c) * 18); }
    .levels li { display: grid; grid-template-columns: minmax(0, 6.6em) auto minmax(1.5em, 1fr) 3.2em; gap: 0.625em; align-items: center; }
    .levels :global(.stars) { color: #b07b12; font-size: 0.8em; }
    .levels b { text-align: right; }
    .bar { height: 1em; background: #cdbf9c; box-shadow: 0 0 0 3px #14141f; }
    .bar i { display: block; height: 100%; background: #2f9d55; }
    .card-classic .bar { height: 0.625em; border-radius: 999px; overflow: hidden; box-shadow: inset 0 1px 3px rgb(60 40 20 / 0.45); }
    .streak { display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; min-height: 2.6em; }
    .streak b { font-size: 1.9em; }
    .stamp { padding: 0.4em 0.7em 0.5em; border: 4px solid #b3261e; color: #b3261e; white-space: nowrap; font-size: 1.15em; line-height: 1; rotate: -7deg; opacity: 0.85; }
    .card-classic .stamp { border-width: 3px; border-radius: 5px; }
    .foot { margin-top: auto; text-wrap: balance; color: #5f5560; font-size: 0.875em; }
</style>
