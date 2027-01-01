<!--
  The end of a day, of a week, of a night in between, and of the gala (8.1):
  Müller's time card with the verdict stamped on it, and beside it the page he
  wrote that evening. Everything there is to know about the day stands on the
  card; diary, curve and log are leafed through on the page.

  Nothing arrives as a finished sentence: titles are recipes, the rest is
  numbers and ids, so the whole window follows a language switch. The notices
  on the same overlay are EndModal.svelte's own.
-->
<script>
    // Renamed so the $state rune stays usable in this file - see STRUCTURE.md.
    import { state as game, formatClock } from '../engine/engine_state.svelte.js';
    import { engine } from '../engine.js';
    import { newsAt } from '../engine/diary_notes.js';
    import { settled } from '../engine/theme_folder.js';
    import { dayName } from '../engine/engine_week.js';
    import { renderRecipe } from '../engine/recipe.js';
    import { t, tf, language } from '../i18n/i18n.svelte.js';
    import DayChart from './DayChart.svelte';
    import DayLog from './DayLog.svelte';
    import DayReport from './DayReport.svelte';
    import DiaryEntry from './diary/DiaryEntry.svelte';
    import EndFriends from './EndFriends.svelte';
    import NightCarry from './NightCarry.svelte';
    import PartyReport from './PartyReport.svelte';
    import WeekBalance from './WeekBalance.svelte';
    import ClosingSheet from './theme/ClosingSheet.svelte';

    const modal = $derived(game.modal);
    const say = (value) => (typeof value === 'string' ? value : renderRecipe(value) ?? '');

    // A finished week day, Monday to Thursday: not an ending, the run carries
    // on tomorrow.
    const isNight = $derived(!!modal.isNight);
    const isFinal = $derived(!!modal.isEnd);
    const title = $derived(say(modal.title));
    const lead = $derived(say(modal.lead));
    const nextDay = $derived(say(modal.nextDay));

    // The ink of the stamp follows the outcome, never the wording. The gala is
    // a win too, so it is asked about first; a night is a day got through and
    // carries no isWin.
    const ink = $derived(modal.cause === 'party' ? 'gala'
                       : modal.isWin || modal.isNight ? 'win'
                       : modal.cause === 'rage' ? 'rage' : 'loss');

    // The level and the day. A week's travel with the end, because by now it
    // has emptied itself out of the state; a night's week is still running.
    // i18n-uses: dayReport.diff.easy, dayReport.diff.normal, dayReport.diff.hard
    // i18n-uses: week.diff.easy, week.diff.normal, week.diff.hard
    const mode = $derived(t(`week.diff.${(isNight ? engine.WEEK_DIFFS[game.week.level]?.key : modal.weekMode) ?? 'normal'}`));
    const level = $derived(game.difficultyMult < 1 ? 'easy' : game.difficultyMult > 1 ? 'hard' : 'normal');
    const day = $derived(isNight ? tf('end.card.dayOf', { n: game.week.dayIndex })
                       : modal.isWeek ? tf('week.summary.title', { mode })
                       : t(`dayReport.diff.${level}`));

    // What this day means for the career: the counters live in the archive and
    // outlast a restart. A week run counts weeks, not days.
    const stats = $derived(game.archive?.stats ?? {});
    const tally = $derived(isNight ? tf('week.badge', { mode })
        : modal.isWeek ? tf('end.tally.week', { no: stats.weeksStarted || 1, survived: stats.weeksSurvived ?? 0 })
        : tf('end.tally.day', { no: stats.daysStarted || 1, survived: engine.careerStats().survived }));

    // What he has been since the last development talk (engine_talk.js).
    const role = $derived(renderRecipe(engine.talkTitle()));

    // The five rows of a week: from the balance sheet at its end, from the
    // running ledger on the nights before, which lacks the day just over.
    const week = $derived(modal.balance ?? (isNight && modal.night ? { rows: [
        ...(game.week.weekLog ?? []).map(d => ({ day: d.dayIndex - 1, win: true, tickets: d.endTickets ?? 0, l: d.endL ?? 0, a: d.endA ?? 0, b: d.endB ?? 0 })),
        { day: game.week.dayIndex - 1, win: true, now: true, tickets: modal.night.ticketsBefore, l: modal.night.fl, a: modal.night.alBefore, b: modal.night.crBefore }
    ] } : null));

    // What the run was worth on the leaderboard (desktop only: scoreSubmit
    // stays null without Steam). The answer arrives after the window does. The
    // mode has to match, or a day's answer stands under a week.
    const sent = $derived(isFinal && game.scoreSubmit?.mode === (modal.isWeek ? 'week' : 'day') ? game.scoreSubmit : null);
    const points = $derived(Number(sent?.score ?? 0).toLocaleString(language()));

    // The film of the day or the week once more (engine_film.js).
    const hasFilm = $derived(isFinal && game.stageLive && engine.filmReady(modal));

    // The house goes dark behind the card, room by room (engine_stage.js
    // stageEveningOn): the card can be put away to look at it.
    const evening = $derived(game.stageLive && game.stageEvening);
    let looking = $state(false);
    const away = $derived(evening && looking);

    // Whether somebody has written in the book: then the way back leads there.
    const pages = $derived(game.archive.diary?.length ?? 0);
    const news = $derived(newsAt(game.archive.diary));

    // What a theme week came to (8.3). Whoever has read it on Friday, when it was
    // settled, finds the diary on top.
    const letter = $derived(!!modal.theme && game.weeksThere), read = $derived(letter && settled(modal.theme, game.answers));

    // The page beside the card. In a week it has to say which day it is about.
    // i18n-uses: end.toggle.party, end.toggle.theme, end.toggle.diary, end.toggle.chart, end.toggle.log
    const tabs = $derived([
        { key: 'party', there: !!modal.party },
        { key: 'theme', there: letter && !read },
        { key: 'diary', there: !!modal.diary },
        { key: 'theme', there: letter && read },
        { key: 'chart', there: (game.statHistory?.length ?? 0) > 2 },
        { key: 'log',   there: (game.logEntries?.length ?? 0) > 0 }
    ].filter(x => x.there));
    // Opens on the first there is: the evening at the gala, or the diary.
    let picked = $state(null);
    const tab = $derived((tabs.find(x => x.key === picked) ?? tabs[0])?.key);
    const of = $derived(modal.isWeek ? ` · ${dayName((isNight ? game.week.dayIndex : modal.weekDay ?? 1) - 1)}` : '');
</script>

{#snippet leaf()}<button type="button" class={['link', { news }]} onclick={() => engine.openDiary(news || modal.diary?.page?.no)}>{t(news ? 'diary.news' : 'diary.browse')}</button>{/snippet}

<!-- Keeps the id: engine.js finds the button of the confirm key through it. -->
<div id="modal-content" class={['end', game.stageLive ? 'end-px' : 'end-classic', { alone: !tabs.length, away }]}>
    <section class="card">
        <div class="paper">
            <header>
                <div class="whose"><p class="kick">{tally}</p><h2>{day}</h2>{#if role}<p class="role">{tf('talk.card', { title: role })}</p>{/if}</div>
                <dl><dt>{t('end.card.in')}</dt><dd>{formatClock(8 * 60)}</dd><dt>{t('end.card.out')}</dt><dd>{formatClock(game.time)}</dd></dl>
            </header>
            <div class={['body', { roomy: !week }]}>
                <h1 class={['stamp', ink]} style="--len: {Math.max(8, title.length)}">{title}</h1>
                {#if lead}<p class="lead">{lead}</p>{/if}

                {#if week}<WeekBalance {week} cause={modal.cause} />{:else}<DayReport cause={modal.cause} />{/if}
                {#if isNight && modal.night}<NightCarry night={modal.night} day={nextDay} />{/if}
                {#if isFinal}<EndFriends friends={modal.friends} />{/if}

                {#if sent}
                    <div class="rank">
                        <span class={{ best: sent.scoreChanged }} aria-live="polite">
                            {sent.pending ? t(sent.mode === 'day' ? 'leaderboard.submit.pendingDay' : 'leaderboard.submit.pending')
                              : sent.failed ? tf(sent.mode === 'day' ? 'leaderboard.submit.failedDay' : 'leaderboard.submit.failed', { points })
                              : sent.scoreChanged ? tf('leaderboard.submit.best', { points, rank: Number(sent.rank).toLocaleString(language()) })
                              : tf('leaderboard.submit.kept', { points })}
                        </span>
                        {#if !sent.pending && !sent.failed}<button type="button" class="link" onclick={() => engine.openLeaderboard()}>{t('leaderboard.open')}</button>{/if}
                    </div>
                {/if}
            </div>
            <!-- The day as a picture, to pass on, and its film. Only where the
                 day is over for good: a week night is half a story. -->
            {#if isFinal}
                <footer>
                    <button type="button" class="go" onclick={(e) => engine.shareDayCard(e.currentTarget)}><span id="text-share-card">{t('end.share.btn')}</span></button>
                    {#if hasFilm}<button type="button" class="go" onclick={() => engine.watchFilm()}>{t('film.watch')}</button>{/if}
                </footer>
            {/if}
        </div>
    </section>

    {#if tabs.length}
        <section class="leaves">
            <div class="flags">
                {#each tabs as x (x.key)}
                    <button type="button" class={['flag', x.key, { on: tab === x.key }]} aria-pressed={tab === x.key} onclick={() => { engine.playAudio('ui'); picked = x.key; }}>{t(`end.toggle.${x.key}`)}</button>
                {/each}
            </div>
            <div class={['page', { ruled: tab === 'diary' }]}>
                {#if tab === 'party'}<PartyReport report={modal.party} />
                {:else if tab === 'theme'}<ClosingSheet theme={modal.theme} day={modal.weekDay} cases />
                {:else if tab === 'diary'}<DiaryEntry diary={modal.diary} more={pages > 1 ? leaf : null} />
                {:else if tab === 'chart'}<DayChart {of} />
                {:else}<DayLog {of} />{/if}
            </div>
        </section>
    {/if}

    <!-- data-modal-continue is the anchor of the confirm key (engine.js) and of
         the focus: ring and key have to agree. Nothing else in here has it. -->
    <div class="next">
        {#if evening}<button type="button" class="go" onclick={() => { engine.playAudio('ui'); looking = !looking; }}>{t(away ? 'end.btn.card' : 'end.btn.house')}</button>{/if}
        <button type="button" data-modal-continue onclick={() => isNight ? engine.continueWeekNight() : location.reload()}>
            {isNight ? tf('end.btn.next', { day: nextDay }) : t('end.btn.restart')}
        </button>
    </div>
</div>

<style>
    .end { --ink: #14141f; --line: #d5c8a5; display: grid; grid-template: minmax(0, 1fr) auto / minmax(0, 41.25rem) minmax(0, 1fr); grid-template-areas: 'card leaves' 'card next'; gap: 1.125rem 1.75rem; width: min(88rem, 100%); height: min(50rem, 100dvh - 3rem); }
    .end-classic { --line: #c9bb95; }
    .alone { grid-template: minmax(0, 1fr) auto / minmax(0, 41.25rem); grid-template-areas: 'card' 'next'; width: min(41.25rem, 100%); }

    /* the time card: a corner is cut off, so its frame is a shadow */
    .card { grid-area: card; min-width: 0; min-height: 0; filter: drop-shadow(0 16px 20px rgb(0 0 0 / 0.5)); }
    .end-px .card { filter: drop-shadow(4px 0 0 var(--ink)) drop-shadow(-4px 0 0 var(--ink)) drop-shadow(0 4px 0 var(--ink)) drop-shadow(0 -4px 0 var(--ink)); }
    .paper { height: 100%; display: flex; flex-direction: column; padding: 1.5rem 0 1.25rem; background: #efe6cf; color: #2b2430; font-size: 0.9375rem; line-height: 1.4; clip-path: polygon(2.125rem 0, 100% 0, 100% 100%, 0 100%, 0 2.125rem); }
    .end-classic .paper { background: linear-gradient(#f5eeda, #ebe1c6); }
    .end-px :is(h1, h2, .kick, dl, .flag, .go, .link, .next button) { font-family: var(--px-font); }
    header { flex: none; display: flex; justify-content: space-between; align-items: flex-end; gap: 1rem; margin: 0 2.125rem; padding: 0 0 0.75rem 1.125rem; border-bottom: 4px solid var(--line); }
    .end-classic header { border-bottom-width: 1px; }
    .whose { min-width: 0; }
    .kick { color: #5f5560; font-size: 0.875rem; line-height: 1.25; }
    .role { color: #3c3441; font-size: 0.875rem; font-weight: 700; line-height: 1.3; }
    h2 { margin-top: 0.25rem; color: #2b2430; font-weight: 700; font-size: 1.25rem; line-height: 1.1; }
    .end-px h2 { font-size: 1.5rem; }
    dl { flex: none; display: grid; grid-template-columns: auto auto; gap: 0 0.5rem; align-items: baseline; color: #5f5560; font-size: 0.8125rem; line-height: 1.05; text-align: right; }
    .end-px dl { font-size: 0.9375rem; }
    dd { color: #2b2430; font-weight: 700; font-size: 1.25rem; font-variant-numeric: tabular-nums; }
    .end-px dd { font-size: 1.625rem; }

    .body { flex: 1 1 auto; min-height: 0; overflow: hidden auto; scrollbar-width: thin; scrollbar-color: #b9a97c transparent; container-type: inline-size; display: flex; flex-direction: column; gap: 1rem; padding: 1.125rem 2.125rem 0.5rem; }
    .roomy { gap: 1.375rem; padding-top: 1.875rem; }
    .stamp { flex: none; align-self: center; padding: 0.15em 0.4em 0.2em; border: 0.1em solid; font-weight: 800; font-size: min(var(--big), 108cqw / var(--len)); line-height: 1; white-space: nowrap; text-transform: uppercase; rotate: -3deg; opacity: 0.9; --big: 2.5rem; }
    .end-classic .stamp { border-radius: 0.15em; }
    .end-px .stamp { --big: 3.125rem; font-weight: 700; }
    .roomy .stamp { --big: 3.25rem; margin: 0.5rem 0 0.25rem; }
    .end-px .roomy .stamp { --big: 4.125rem; }
    .win { color: #23793f; }
    .loss { color: #b3261e; }
    .rage { color: #b4500a; }
    .gala { color: #a3266e; }
    .lead { flex: none; text-align: center; text-wrap: balance; color: #4d4450; font-style: italic; }
    .roomy .lead { font-size: 1.0625rem; }

    .rank { flex: none; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.375rem 1rem; color: #5f5560; font-size: 0.875rem; }
    .rank span { min-width: 0; }
    .best { color: #7d5206; font-weight: 700; }
    .link { padding: 0.25rem 0.5rem; color: #2f3b63; font-weight: 700; text-decoration: underline; text-underline-offset: 3px; }
    .link.news { background: #fff27a; }
    .link:is(:hover, :focus-visible) { background: var(--line); }
    footer { flex: none; display: flex; flex-wrap: wrap; gap: 0.875rem; padding: 0.75rem 2.125rem 0; }
    .go { padding: 0.5625rem 1.125rem 0.625rem; background: #2f3b63; color: #f3ead2; font-weight: 700; font-size: 0.9375rem; line-height: 1.2; }
    .go:is(:hover, :focus-visible) { background: #3d4d80; }
    .end-px .go { box-shadow: 0 0 0 3px var(--ink), inset 0 4px 0 0 #54659b, inset 0 -4px 0 0 #1f2947; }
    .end-classic .go { border-radius: 4px; }

    /* the page beside it, with its markers standing out at the top */
    .leaves { grid-area: leaves; container-type: inline-size; min-width: 0; min-height: 0; display: flex; flex-direction: column; }
    .flags { flex: none; display: flex; align-items: flex-end; gap: 0.5625rem; height: 2.75rem; padding: 0 1.5rem; }
    .flag { min-width: 0; height: 2.25rem; padding: 0 1rem; color: #2b2430; font-weight: 700; font-size: 0.8125rem; line-height: 1.1; filter: brightness(0.82); }
    .flag.on { height: 2.75rem; filter: none; }
    .flag:hover { filter: none; }
    .end-px .flag { font-size: 1.0625rem; box-shadow: 0 0 0 3px var(--ink); }
    .end-classic .flag { border-radius: 4px 4px 0 0; }
    /* Five of them after a gala in a theme week: closer in a narrow column, never cut off. */
    @container (max-width: 34rem) { .end .flags { gap: 0.3125rem; padding: 0 0.5rem; } .end .flag { padding: 0 0.4375rem; } .end-px .flag { font-size: 0.9375rem; } }
    .flag.party { background: #f9a8d4; }
    .flag.diary { background: #5eead4; }
    .flag.theme { background: #93c5fd; }
    .flag.chart { background: #fbbf24; }
    .flag.log { background: #c4b5fd; }
    .page { position: relative; z-index: 1; flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; overflow: hidden auto; scrollbar-width: thin; scrollbar-color: #b9a97c transparent; padding: 1.25rem 1.875rem 1rem; background: #fbf7ee; color: #2b2430; }
    .end-px .page { box-shadow: 0 0 0 4px var(--ink); }
    .end-classic .page { border-radius: 3px; box-shadow: 0 18px 40px rgb(0 0 0 / 0.55); }
    .ruled { padding-left: 3.75rem; background: linear-gradient(to right, transparent 2.75rem, #eda6a0 2.75rem calc(2.75rem + 2px), transparent calc(2.75rem + 2px)) #fbf7ee; }
    .end .page :global(h3) { flex: none; margin-bottom: 0.5rem; color: #1e3a8a; font: 400 1.75rem/1.15 Kalam, cursive; }

    .next { grid-area: next; display: flex; justify-content: flex-end; align-items: center; gap: 1.25rem; }
    .next [data-modal-continue] { padding: 0.75rem 1.875rem 0.875rem; background: #a8741a; color: #fff6dd; font-weight: 700; font-size: 1.0625rem; line-height: 1.2; }
    .next [data-modal-continue]:is(:hover, :focus-visible) { background: #bd8420; }
    .end-px .next [data-modal-continue] { font-size: 1.4375rem; margin: 0 4px 4px; box-shadow: 0 0 0 4px var(--ink), inset 0 5px 0 0 #dba646, inset 0 -5px 0 0 #74490b; }
    .end-classic .next [data-modal-continue] { border-radius: 4px; box-shadow: 0 8px 20px rgb(0 0 0 / 0.45); }
    /* put away: down out of the picture, and the two buttons into its corner */
    :is(.card, .leaves) { transition: translate 320ms cubic-bezier(0.3, 0, 0.4, 1), visibility 320ms; }
    .away :is(.card, .leaves) { translate: 0 105vh; visibility: hidden; }
    .away .next { position: fixed; right: 1.75rem; bottom: 1.5rem; }
    @media (prefers-reduced-motion: reduce) { :is(.card, .leaves) { transition: none; } }
    :is(.go, .link):focus-visible { outline: 3px solid #b45309; outline-offset: 2px; }
    .flag:focus-visible { outline: 3px solid #fff; outline-offset: -5px; }
    .next [data-modal-continue]:focus-visible { outline: 3px solid #ffd166; outline-offset: 5px; }

    /* a low window: closer lines before anybody has to scroll */
    @media (min-width: 1144px) and (max-height: 820px) {
        .end { gap: 0.75rem 1.25rem; }
        .paper { padding: 0.875rem 0 0.75rem; font-size: 0.875rem; line-height: 1.3; }
        header { padding-bottom: 0.4375rem; }
        .body { gap: 0.625rem; padding-top: 1rem; }
        .roomy { gap: 1rem; padding-top: 1.125rem; }
        .stamp, .end-px .stamp { --big: 2.25rem; }
        .roomy .stamp, .end-px .roomy .stamp { --big: 3.25rem; }
        footer { padding-top: 0.5rem; }
        .flags { gap: 0.375rem; padding: 0 0.75rem; }
        .flag { padding: 0 0.6875rem; }
        .next [data-modal-continue], .end-px .next [data-modal-continue] { padding: 0.5rem 1.5rem 0.625rem; font-size: 1.125rem; }
    }

    /* An achievement earned at closing time lay over the page being read. Where
       the two stand side by side it hangs on the card, above its buttons. */
    @media (min-width: 1144px) {
        :global(body):has(.end:not(.away)) :global(#achievement-container) { --card: max(1.5rem, 50vw - 44rem); top: auto; right: auto; bottom: calc(max(1.5rem, 50dvh - 25rem) + var(--foot, 1rem)); left: calc(var(--card) + 20.625rem - 170px); }
        :global(body):has(.paper > footer) :global(#achievement-container) { --foot: 4.5rem; }
        :global(body):has(.end.alone) :global(#achievement-container) { --card: calc(50vw - 20.625rem); }
    }

    /* On a phone, and wherever the two do not fit side by side (the card's 41.25rem
       and 26 for the page with its markers), the page lies under the card, the window scrolls, and the way
       on stays at its foot. */
    @media (max-width: 1143px) {
        .end, .alone { display: flex; flex-direction: column; gap: 1rem; width: min(41.25rem, 100%); height: calc(100dvh - 1.5rem); overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: none; }
        .card, .leaves { flex: none; }
        .paper { height: auto; padding: 1.125rem 0 1rem; clip-path: polygon(1.25rem 0, 100% 0, 100% 100%, 0 100%, 0 1.25rem); }
        header { margin: 0 1rem; padding-left: 0.75rem; gap: 0.625rem; }
        .kick { font-size: 0.75rem; }
        h2 { font-size: 1.0625rem; }
        dl { font-size: 0.75rem; }
        dd { font-size: 1.0625rem; }
        .body { padding: 1rem 1rem 0.5rem; }
        footer { padding: 0.75rem 1rem 0; }
        .flags { padding: 0 0.625rem; gap: 0.375rem; }
        .flag { padding: 0 0.625rem; }
        .page { flex: none; min-height: 20rem; padding: 1rem; overflow: visible; }
        .ruled { padding-left: 2.25rem; background: linear-gradient(to right, transparent 1.5rem, #eda6a0 1.5rem calc(1.5rem + 1px), transparent calc(1.5rem + 1px)) #fbf7ee; }
        .next { position: sticky; bottom: 0; z-index: 2; margin-top: auto; }
        .next [data-modal-continue] { flex: 1; }
        .next .go { align-self: stretch; margin: 0 0 4px 3px; }
    }
</style>
