/* =========================================================================
   Layer8Problem - console tooling for the week mode
   =========================================================================

   Paste into the browser console (F12 -> Console), ideally while a week is
   already running or straight from the title screen. Everything then lives
   under `dev.`; `dev.help()` lists the commands.

   All of it works on the real state through the normal engine paths, so what
   gets tested is what a player triggers - no special route that behaves
   differently when it matters.

   Note: the scenarios write into the running save. Call `dev.backup()` first
   if a real run is worth keeping.
   ========================================================================= */

(() => {
    const e = window.engine;
    if (!e) { console.error('engine not found - is the game running?'); return; }

    const s = e.state;
    const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

    // Labels for the three week levels. Deliberately local and not taken
    // from the dictionary: this helper prints for the developer, whatever
    // language the game itself runs in. WEEK_DIFFS carries a `key` since
    // 6.0 - the `name` field it used to carry was a German display string
    // and is gone.
    const LEVELS = { easy: 'rested', normal: 'fed up', hard: 'in need of leave' };

    /** Builds believable past days so the week's balance sheet has content. */
    const logUpTo = (day, { hard = false } = {}) => {
        s.week.weekLog = [];
        for (let i = 1; i < day; i++) {
            s.week.weekLog.push({
                dayIndex: i,
                endTickets: hard ? 3 + i : Math.max(0, 5 - i),
                endA: hard ? 40 + i * 8 : 25 + i * 4,
                endB: hard ? 30 + i * 6 : 20 + i * 3,
                endL: 20 + i * 7,
                peakA: hard ? 70 + i * 4 : 45 + i * 5,
                peakB: hard ? 55 + i * 5 : 35 + i * 4,
                coffee: 2 + (i % 3),
                mailsIgnored: i % 2,
            });
        }
    };

    /** A few data points, otherwise the day chart on the end screen stays empty. */
    const curve = () => {
        s.statHistory = [];
        const steps = 10;
        for (let i = 0; i <= steps; i++) {
            const m = 8 * 60 + Math.round(((s.time - 8 * 60) / steps) * i);
            s.statHistory.push({
                m,
                l: Math.round(s.fl * (i / steps)),
                a: Math.round(s.al * (0.35 + 0.65 * (i / steps))),
                b: Math.round(s.cr * (0.3 + 0.7 * (i / steps))),
            });
        }
    };

    const refresh = () => { e.renderHeader(); e.updateUI(); };

    const dev = {

        // ---------------------------------------------------------------
        // the groundwork
        // ---------------------------------------------------------------

        /**
         * Puts the week on a given day and condition.
         * dev.day(3, 'normal', { tickets: 5, al: 60 })
         */
        day(number = 1, level = 'normal', values = {}) {
            if (!s.week.active) e.startWeek(level);
            s.week.level = level;
            s.week.dayIndex = Math.min(5, Math.max(1, number));
            s.week.contingents = {};
            logUpTo(s.week.dayIndex, { hard: values.hard });

            s.time = values.time ?? 10 * 60;
            s.tickets = values.tickets ?? 3;
            s.al = values.al ?? 35;
            s.cr = values.cr ?? 25;
            s.fl = values.fl ?? 30;
            s.excusesLeft = values.excuses ?? 2;
            s.morningMoodShown = true;
            s.ticketWarning = s.tickets >= 7;
            s.buttonsDisabled = false;
            curve();
            refresh();
            e.setTerminalIdle();
            console.log(`▶ ${DAY_NAMES[s.week.dayIndex - 1]}, ${LEVELS[e.WEEK_DIFFS[level].key]}, ` +
                        `${Math.floor(s.time / 60)}:${String(s.time % 60).padStart(2, '0')}, ` +
                        `${s.tickets} tickets`);
            return dev;
        },

        /**
         * A theme week on any of its days. The days before it are answered at
         * random, so the folder has something in it and the house shows what
         * those answers left standing.
         * dev.theme('audit')       Monday, the auditors have just come
         * dev.theme('visit', 5)    Friday: who was it?
         * dev.theme('cuts', 3, 4)  the second time round, with its other cases
         */
        theme(id = 'visit', number = 1, nth = 0) {
            if (!['visit', 'audit', 'move', 'cuts'].includes(id)) { console.warn('visit, audit, move or cuts'); return dev; }
            if (!s.week.active) e.startWeek(s.week.level ?? 'normal');
            for (const k of Object.keys(s.answers)) if (/^sq_(visit|audit|move|cuts)_/.test(k)) { delete s.answers[k]; s.usedIDs.delete(k); }
            s.week.theme = { id, nth, from: nth >= 4 ? 4 : 0, career: s.archive.turn.seed, seed: Math.floor(Math.random() * 1e6), opened: false, told: 0 };
            e.themeLoads();
            for (let d = 1; d < number; d++) {
                s.week.dayIndex = d;
                const ev = e.themeChat(), names = Object.keys(ev?.results ?? {});
                if (ev) s.answers[ev.id] = [d, names[Math.floor(Math.random() * names.length)], 490];
            }
            dev.day(number, s.week.level ?? 'normal', { time: 8 * 60 + 5 });
            e.stageNewDay?.();
            e.setTerminalIdle();
            console.log('The first errand of the day is the case. The folder is in the header.');
            return dev;
        },

        /**
         * The development talk, right now. A career too young for one gets a
         * fortnight of pages with scenes the portal has written about.
         * dev.talk()        whichever is next
         * dev.talk(6)       as if five had been held already
         */
        async talk(nth = 0) {
            if (nth) s.archive.talks = { ...(s.archive.talks ?? {}), n: nth - 1, at: 0, goal: s.archive.talks?.goal ?? 'coffee' };
            // A diary with ten evenings the portal has written about.
            if ((s.archive.diary ?? []).filter(page => page.s?.length && page.at > (s.archive.talks?.at ?? 0)).length < 8) {
                const scenes = [['purge', 'boss_db_purge'], ['fire', 'boss_fire'], ['heat', 'boss_heat'], ['solitaire', 'boss_demo_fail'], ['decaf', 'cof_deka_1'],
                    ['xmas', 'cof_advent_july'], ['koi', 'boss_flood'], ['doors', 'boss_skynet_lock'], ['stream', 'boss_stream'], ['battery', 'boss_ups_battery'], ['loop', 'boss_broadcast_storm']];
                let at = Math.max(s.archive.talks?.at ?? 0, s.archive.diary?.at(-1)?.at ?? 0), no = s.archive.diary?.at(-1)?.no ?? 0;
                s.archive.diary = [...(s.archive.diary ?? []), ...scenes.map(([article, scene], i) => ({
                    d: i % 5, e: 'WIN', h: [scene, i % 2], t: {}, p: i % 3 ? [[scene, i % 2, 'noon']] : [], at: ++at, no: ++no, run: 1000 + i, wk: 0,
                    s: [[article, scene, i % 2]], f: [i % 4, 2, 3, 3, i % 2, 4, i % 3, 1]
                }))];
            }
            s.week.active = false;
            s.isPartyMode = false;
            s.pendingEnd = null;
            s.time = 14 * 60 + 5;
            refresh();
            await e.triggerTalk();
            return dev;
        },

        // ---------------------------------------------------------------
        // Scenario 1: end of day Mon-Thu -> night screen
        // ---------------------------------------------------------------

        /**
         * Just before the end of any weekday. The next action click triggers
         * the night screen, so what you see is the real route rather than
         * only the result.
         * dev.clockOff(2)          Tuesday evening
         * dev.clockOff(2, true)    ...and fire it right away
         */
        clockOff(dayNo = 2, atOnce = false) {
            dev.day(dayNo, s.week.level ?? 'normal',
                    { time: 16 * 60 + 20, tickets: 6, al: 62, cr: 48, fl: 55 });
            console.log('16:20. One action, then the night comes.');
            if (atOnce) dev.night();
            return dev;
        },

        /** Forces the night screen without waiting for an action. */
        night() {
            if (s.week.dayIndex >= 5) { console.warn('Friday has no night - use dev.friday()'); return dev; }
            s.time = 16 * 60 + 30;
            s.pendingEnd = null;
            e.queueNightEnd();
            e.finishGame();
            return dev;
        },

        // ---------------------------------------------------------------
        // Scenario 2: Friday afternoon -> meeting, then the end screen
        // ---------------------------------------------------------------

        /**
         * Friday, 14:50, four days already behind you. After the next action
         * the button reads "ZUM WOCHENMEETING"; from there it is not far to
         * 16:30.
         * dev.friday()            a solid week
         * dev.friday('tight')     carrying baggage: 8 tickets, high values
         */
        friday(kind = 'solid') {
            const tight = kind === 'tight';
            dev.day(5, s.week.level ?? 'normal', {
                time: 14 * 60 + 50,
                tickets: tight ? 8 : 4,
                al: tight ? 78 : 45,
                cr: tight ? 71 : 38,
                fl: tight ? 68 : 40,
                excuses: tight ? 0 : 2,
                hard: tight,
            });
            s.meetingDone = false;
            console.log('Friday 14:50. One action -> the button leads into the weekly meeting.');
            if (tight) console.log('The tight variant: 8 tickets, no excuses left. At 10 it is over.');
            return dev;
        },

        /** Jumps straight into the weekly meeting. */
        meeting() {
            if (!s.week.active) { console.warn('No week running - dev.friday() first'); return dev; }
            s.week.dayIndex = 5;
            s.time = 15 * 60 + 10;
            s.meetingDone = false;
            e.triggerMeeting();
            return dev;
        },

        // ---------------------------------------------------------------
        // Scenario 3: the endings
        // ---------------------------------------------------------------

        /** Friday 16:30 - the week is survived, the balance sheet appears. */
        won() {
            dev.day(5, s.week.level ?? 'normal',
                    { time: 16 * 60 + 29, tickets: 3, al: 52, cr: 44, fl: 61 });
            s.meetingDone = true;
            s.time = 16 * 60 + 30;
            s.pendingEnd = null;
            e.checkEndConditions();
            e.finishGame();
            return dev;
        },

        /**
         * Failing mid-week. Shows the weekday in the lead-in and the balance
         * sheet with the ✗ on the day it ended.
         * dev.out('rage', 3)     anger overflows on Wednesday
         * dev.out('tickets', 4)  ticket pile-up on Thursday
         * dev.out('chef', 2)     radar full on Tuesday
         */
        out(kind = 'rage', dayNo = 3) {
            dev.day(dayNo, s.week.level ?? 'normal', { time: 13 * 60 + 40, hard: true });
            // Mark valve and warning as spent, otherwise they catch the first
            // overflow - exactly as they would in a real week.
            s.rageWarningReceived = true;
            s.chefWarningReceived = true;
            if (kind === 'rage') s.al = 100;
            else if (kind === 'chef') s.cr = 100;
            else s.tickets = 10;
            curve();
            s.pendingEnd = null;
            e.checkEndConditions();
            e.finishGame();
            return dev;
        },

        /**
         * Death in the morning: enough baggage that the morning mood ends the
         * day before it starts. For completeness - in a real game this needs a
         * thoroughly botched previous day.
         */
        morningDeath(dayNo = 4) {
            dev.day(dayNo, 'hard', { time: 8 * 60, tickets: 9 });
            s.morningMoodShown = false;
            s.rageWarningReceived = true;
            s.chefWarningReceived = true;
            e.triggerMorningMood('tickets');
            return dev;
        },

        // ---------------------------------------------------------------
        // The gala on Friday evening
        // ---------------------------------------------------------------

        /**
         * Unlocks the gala requirements (the eight badges, evening not seen
         * yet) and sets up Friday afternoon. The meeting then opens on its gala node and the
         * party follows at 16:30.
         */
        gala() {
            const needed = ['ach_mentor', 'ach_ally', 'ach_keymaster', 'ach_rockstar',
                            'ach_closer', 'ach_cat_whisperer', 'ach_lore', 'ach_wolf'];
            const a = s.archive;
            a.achievements = [...new Set([...(a.achievements ?? []), ...needed])];
            a.achievementDiffs = a.achievementDiffs ?? {};
            // Clear BEFORE saveSystem: it pushes the cloud payload, and the
            // old order uploaded party='true' one line before removing it -
            // the next boot then re-locked the scenario from the cloud.
            localStorage.removeItem(e.KEYS.partyPlayed);
            e.saveSystem();

            dev.friday('solid');
            console.log('Gala unlocked. Now dev.meeting() - the announcement ' +
                        'comes in the meeting, the party at 16:30.');
            return dev;
        },

        // ---------------------------------------------------------------
        // Side routes
        // ---------------------------------------------------------------

        /** Empties one daily allowance to see the idle texts. */
        idle(pool = 'coffee') {
            if (!s.week.active) { console.warn('Week mode only'); return dev; }
            s.week.contingents = s.week.contingents ?? {};
            s.week.contingents[e.contingentKey(pool)] = 0;
            console.log(`quota "${pool}" used up - the next click shows the idle text.`);
            return dev;
        },

        /** Shows how many moves are left in each pool today. */
        quotas() {
            if (!s.week.active) { console.warn('Week mode only'); return dev; }
            console.table(['coffee', 'server', 'calls', 'sidequests']
                .map(p => ({ pool: p, left: e.weekContingentLeft(p) })));
            return dev;
        },

        /** Previews the coming night without triggering it. */
        preview() {
            if (!s.week.active) { console.warn('Week mode only'); return dev; }
            const cfg = e.WEEK_DIFFS[s.week.level];
            const kept = Math.ceil(s.tickets * 0.25);
            const nightNo = s.week.dayIndex;
            const wear = 0.10 * (nightNo - 1);
            const rAl = Math.max(0.10, cfg.rAl - wear);
            const rCr = Math.max(0.10, cfg.rCr - wear);
            console.table({
                tickets: { before: s.tickets, after: kept },
                aggro: { before: Math.round(s.al), after: Math.round(Math.max(0, s.al - Math.min(s.al * rAl, 45))) },
                'boss radar': { before: Math.round(s.cr), after: Math.round(Math.max(0, s.cr - Math.min(s.cr * rCr, 45))) },
                laziness: { before: Math.round(s.fl), after: Math.round(s.fl) },
                excuses: { before: s.excusesLeft, after: Math.min(s.excusesLeft + 1, cfg.excuseCap) },
            });
            return dev;
        },

        // ---------------------------------------------------------------
        // Saving and restoring the save game
        // ---------------------------------------------------------------

        /** Shows the counters that feed the archive and Steam. */
        counters() {
            const st = s.archive.stats ?? {};
            console.table({
                'days started': (st.started_easy ?? 0) + (st.started_normal ?? 0) + (st.started_hard ?? 0),
                'days survived': st.daysSurvived ?? 0,
                'weeks started': st.weeksStarted ?? 0,
                'weeks survived': st.weeksSurvived ?? 0,
                'career days (chronicle)': st.daysStarted ?? 0,
            });
            return dev;
        },

        /**
         * Zeroes every run counter. Testing inevitably produces statistical
         * litter (each dev.day() starts a week); this clears it before a clean
         * measurement. Achievements and found items stay untouched.
         */
        clearCounters() {
            const st = s.archive.stats ?? (s.archive.stats = {});
            for (const key of Object.keys(st)) {
                // 'week' covers every week key at once: weeksStarted and
                // friends, weekBestDay, weekVentSaves/weekWarningsChef and
                // the week streaks - the latter used to slip through, because
                // 'weeks' does not match the capital S in weekStreak.
                if (/^(days|week|started_|survived_|streak|ventSaves|warningsChef)/.test(key)) {
                    delete st[key];
                }
            }
            Object.assign(st, { daysStarted: 0, daysSurvived: 0, daysRageQuit: 0, daysFired: 0 });
            e.saveSystem();
            console.log('Run counters cleared. Achievements and items stay.');
            return dev;
        },

        backup() {
            dev._backup = JSON.stringify({
                week: localStorage.getItem(e.KEYS.weekState),
                day: localStorage.getItem(e.KEYS.dayState),
                archive: localStorage.getItem(e.KEYS.archive),
            });
            console.log('Backed up. Back with dev.restore(), then reload.');
            return dev;
        },

        restore() {
            if (!dev._backup) { console.warn('Nothing backed up.'); return dev; }
            const d = JSON.parse(dev._backup);
            const set = (k, v) => v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v);
            set(e.KEYS.weekState, d.week);
            set(e.KEYS.dayState, d.day);
            set(e.KEYS.archive, d.archive);
            console.log('Restored. Now reload the page.');
            return dev;
        },

        /** Abandon the week and return to day mode. */
        dropWeek() {
            e.clearWeek();
            e.endWeek();
            console.log('Week save deleted. Reload the page.');
            return dev;
        },

        // ---------------------------------------------------------------
        // knowledge (the compendium)
        // ---------------------------------------------------------------

        /**
         * Shows every entry with the notes earned so far. Without arguments
         * it is a table; with an id it prints that entry in full, including
         * which trigger is still missing for each locked note.
         * dev.knowledge()  /  dev.knowledge('blaschke')
         */
        knowledge(id) {
            const entries = e.knowledgeEntries?.() ?? [];
            if (!entries.length) { console.warn('Compendium not loaded - open the knowledge once.'); return dev; }

            if (!id) {
                console.table(Object.fromEntries(entries.map(x =>
                    [x.id, { name: x.name, entry: x.open ? 'open' : 'shut', notes: `${x.notes.length}/${x.total}` }])));
                return dev;
            }
            const entry = entries.find(x => x.id === id);
            if (!entry) { console.warn(`No entry "${id}".`); return dev; }

            const seen = new Set(s.archive.seenEvents ?? []);
            const flags = new Set(s.archive.seenFlags ?? []);
            console.log(`${entry.name} - ${entry.role}  [${entry.open ? 'open' : 'shut'}]`);
            console.log(entry.summary);
            for (const n of entry.notes ?? []) {
                const have = n.flag ? flags.has(n.flag) : seen.has(n.seen);
                console.log(`  ${have ? '✓' : '·'} ${n.text}`);
                if (!have) console.log(`      missing: ${n.flag ? 'flag ' + n.flag : 'event ' + n.seen}`);
            }
            return dev;
        },

        /**
         * Fakes the evidence instead of the result, so the same derivation
         * runs that a real playthrough would trigger.
         * dev.fillKnowledge()            everything
         * dev.fillKnowledge('sonntag')   one entry
         * dev.fillKnowledge('sonntag', 2)  head plus the first two notes
         */
        fillKnowledge(id, count) {
            // knowledgeEntries() carries the raw entry along, so the console
            // does not need access to DB (the engine only exposes functions).
            const list = e.knowledgeEntries?.() ?? [];
            if (!list.length) { console.warn('Compendium not loaded - open the knowledge once.'); return dev; }

            const ev = new Set(s.archive.seenEvents ?? []);
            const fl = new Set(s.archive.seenFlags ?? []);
            for (const entry of list) {
                if (id && entry.id !== id) continue;
                (entry.seen ?? []).slice(0, 1).forEach(x => ev.add(x));
                const notes = count == null ? (entry.notes ?? []) : (entry.notes ?? []).slice(0, count);
                for (const n of notes) { if (n.flag) fl.add(n.flag); else ev.add(n.seen); }
            }
            s.archive.seenEvents = [...ev];
            s.archive.seenFlags = [...fl];
            e.saveSystem();
            console.log(`Knowledge filled${id ? ' for ' + id : ''}. Reopen the modal.`);
            return dev;
        },

        /** Wipes the evidence - back to an empty compendium. */
        clearKnowledge() {
            s.archive.seenEvents = [];
            s.archive.seenFlags = [];
            e.saveSystem();
            console.log('Knowledge cleared.');
            return dev;
        },

        help() {
            console.log(`
Layer8Problem - test commands for the working week
────────────────────────────────────────────────────────────
SETUP
  dev.day(3, 'normal', {tickets: 5, al: 60})   any weekday
  dev.quotas()                                 draws per pool today
  dev.preview()                                what the night leaves behind
  dev.theme('audit', 3)                        a theme week: visit, audit, move, cuts
  dev.talk()                                   the development talk with Dr. Wichtig

SCENARIOS
  dev.clockOff(2)         Tuesday 16:20 - one action, then the night
  dev.clockOff(2, true)   the same, but triggered at once
  dev.night()             the night screen straight away
  dev.friday()            Friday 14:50, a solid week
  dev.friday('tight')     Friday with 8 tickets and no excuses
  dev.meeting()           straight into the weekly meeting
  dev.won()               Friday 16:30 - the week survived
  dev.out('rage', 3)      aggro overflows on Wednesday
  dev.out('tickets', 4)   ticket jam on Thursday
  dev.out('chef', 2)      boss radar full on Tuesday
  dev.morningDeath(4)     death in the morning mood
  dev.gala()              unlock the gala, then dev.meeting()
  dev.idle('server')      empty a quota, see the idle text

KNOWLEDGE (compendium)
  dev.knowledge()                    an overview of every entry
  dev.knowledge('blaschke')          one entry in detail
  dev.fillKnowledge()                unlock everything
  dev.fillKnowledge('sonntag')       this entry only
  dev.fillKnowledge('sonntag', 2)    the entry plus two notes
  dev.clearKnowledge()               back to empty

SAVES
  dev.counters()                     show the archive counters
  dev.clearCounters()                counters to zero (test litter)
  dev.backup() / dev.restore()       before / after
  dev.dropWeek()                     discard the week
────────────────────────────────────────────────────────────`);
            return dev;
        },
    };

    window.dev = dev;
    console.log('%cTest tool ready.%c  dev.help() lists every command.',
                'color:#a855f7;font-weight:bold', 'color:inherit');
})();
