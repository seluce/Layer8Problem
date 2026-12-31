import { KEYS, PROGRESS_KEYS, LEGACY_PARTY_KEYS, RETIRED_KEYS } from './keys.js';
import { SvelteSet } from 'svelte/reactivity';
import { t, tf, tree } from '../i18n/i18n.svelte.js';

import { DB, ensure, prefetchAll } from '../data.js';
import { buildDiary } from './engine_diary.js';
import { platform, applyPlatformVisibility } from '../platform.js';
import { holdings, viewedOf } from './archive_news.js';
import { mergeFavours } from './favours.js';
import { mergePortal } from './portal.js';
import { mergeBoard } from './board.js';
import { mergeTurn, takeTurn } from './turn.js';
import { furtherTalks } from './talk.js';
import { mergeDeals } from './sales.js';
import { furtherThemes } from './themes.js';
import { freshDay, freshArchive, DAY_TIMERS, TUTORIAL_FIELDS, snapshotDay, formatClock } from './engine_state.svelte.js';
import { PRESENCE_TYPES, PRESENCE_TOKEN } from './presence.js';
import { MOTIFS, motifOf } from './motifs.js';
import { GALA_HUB } from './engine_stage.js';
import { mergeBooks } from './diary_book.js';

/**
 * The gala runs on its own clock. Twelve stations at half an hour each carry
 * the evening from 17:00 to 23:00 - the header clock is the progress bar.
 */
const PARTY_START    = 17 * 60;
const PARTY_END      = 23 * 60;
const PARTY_STATIONS = 12;
const PARTY_STEP     = (PARTY_END - PARTY_START) / PARTY_STATIONS;   // 30 minutes

/**
 * The eight the invitation asks for: every colleague in the house once, and
 * the company's own buried history. data_chars.js records which badge belongs
 * to whom (`ach`) - that is what the team view draws; ach_lore belongs to
 * nobody and stays the open question.
 */
export const PARTY_BADGES = ['ach_mentor', 'ach_ally', 'ach_keymaster', 'ach_rockstar',
                             'ach_closer', 'ach_cat_whisperer', 'ach_lore', 'ach_wolf'];

/** How many lines the company chronicle keeps. Shared with mergeArchives(). */
const CHRONICLE_MAX = 12;

export const core = {

    // Single source of truth for every localStorage key the game touches.
    // The actual strings live in keys.js — the single source of truth,
    // shared with engine_state, engine_ui and engine_audio. Keeping every
    // key in one place prevents typo-keys that silently read/write
    // nothing, which is exactly how the tutorial flag got out of sync.
    KEYS,

    /**
     * Holds an imported archive against the shape freshArchive() defines.
     *
     * Until 6.4 the only check was "arc.items is an array". A hand-edited code
     * could therefore put a string where the achievements belong or a number
     * where the counters do, and the game stored it - on the desktop straight
     * into Steam Cloud, where it outlives the browser that produced it.
     *
     * Checked against the TEMPLATE rather than a hand-written list, so a new
     * archive field is covered the day it is added - the drift PROGRESS_KEYS
     * exists against, one file over.
     *
     * Returns the fields worth keeping: anything of the wrong shape, and any
     * name the archive does not have, is dropped and left at its default.
     * Throws when there is nothing worth importing at all.
     */
    cleanArchive: function(raw) {
        if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
            throw new Error("Archive is not an object.");
        }
        if (!Array.isArray(raw.items)) throw new Error("Archive without an item list.");

        const shapeOf = (v) => Array.isArray(v) ? 'array' : v === null ? 'null' : typeof v;
        const clean = {};
        for (const [key, want] of Object.entries(freshArchive())) {
            if (!Object.hasOwn(raw, key)) continue;
            const value = raw[key];
            // The gala is an object or null; every other field keeps the shape
            // its default has.
            const ok = key === 'gala'
                ? (value === null || shapeOf(value) === 'object')
                : shapeOf(value) === shapeOf(want);
            if (ok) clean[key] = value;
            else console.warn(`Import: archive field "${key}" has the wrong shape and stays at its default.`);
        }
        return clean;
    },

    // --- HELPER FOR SAFE SAVE/LOAD MERGING ---
    deepMerge: function(target, source) {
        for (const key in source) {
            // A save file is DATA, and these three names are not. JSON.parse
            // keeps "__proto__" as an ordinary own property, so without this
            // line a crafted import wrote onto Object.prototype through this
            // very loop and changed every object in the page - in a desktop
            // build that is a page with Node access.
            if (key === '__proto__' || key === 'constructor' || key === 'prototype') continue;
            // Arrays are replaced wholesale - safest for the inventory and similar lists
            if (Array.isArray(source[key])) {
                target[key] = [...source[key]];
            } 
            // Objects are deep-copied recursively
            else if (source[key] !== null && typeof source[key] === 'object') {
                if (!target[key]) target[key] = {};
                this.deepMerge(target[key], source[key]);
            } 
            // Primitive values (numbers, strings, booleans) are simply assigned
            else {
                target[key] = source[key];
            }
        }
        return target;
    },

    /**
     * Union of two archives - cumulative career data, so nothing regresses:
     * id lists unite, counters take the maximum, achievement grades keep the
     * better rank. Reputation is the one part that legitimately moves both
     * ways, so the machine it moved on last decides (repAt, 8.1). A payload
     * from before that has no moment to argue with and only fills names this
     * machine does not know.
     */
    mergeArchives: function(local, cloud) {
        const out = JSON.parse(JSON.stringify(local ?? {}));
        const c = cloud ?? {};

        // Before the lists unite: a side from before 8.1 has looked at all of
        // its own, and at nothing the other side brings.
        out.viewed = { ...viewedOf(out) };
        const viewed = viewedOf(c);

        for (const key of ['items', 'achievements', 'seenEvents', 'seenFlags', 'doors', 'pokedFloors', 'observed', 'believed', 'favoursUsed', 'wateredDays', 'duckDays', 'files']) {
            const list = Array.isArray(out[key]) ? out[key] : (out[key] = []);
            const seen = new Set(list.map(x => JSON.stringify(x)));
            for (const x of (Array.isArray(c[key]) ? c[key] : [])) {
                const id = JSON.stringify(x);
                if (!seen.has(id)) { list.push(x); seen.add(id); }
            }
        }

        // Counters only grow, so max() unites them - except the two that
        // legitimately FALL: streak and weekStreak reset to 0 on a failure,
        // and max() made that break vanish between two machines (the failed
        // day uploaded 0, the other side answered with its remembered 12,
        // and the unbroken streak travelled back). For these the cloud value
        // wins outright - the cloud is the latest upload of whichever
        // machine played last, which is what the pre-union overwrite got
        // right for exactly this pair.
        const FOLLOWS_LATEST = new Set(['streak', 'weekStreak']);
        for (const key of ['stats', 'knowledgeRead', 'told', 'viewed']) {
            const map = out[key] ?? (out[key] = {});
            for (const [k, v] of Object.entries((key === 'viewed' ? viewed : c[key]) ?? {})) {
                if (key === 'stats' && FOLLOWS_LATEST.has(k)) map[k] = v;
                else if (typeof v === 'number') map[k] = Math.max(map[k] ?? 0, v);
                else if (!(k in map)) map[k] = v;
            }
        }

        // Doors taken unite per scene, which is an OR of the two masks and
        // not a max(): one machine may have taken option 0, the other option
        // 2, and max() would answer 4 and lose the first. Masks written
        // against different option counts cannot be compared at all - the
        // scene was rewritten between them - so the local one stands.
        {
            const shift = 16;
            const map = out.seenOptions ?? (out.seenOptions = {});
            for (const [k, v] of Object.entries(c.seenOptions ?? {})) {
                if (typeof v !== 'number') continue;
                const mine = map[k];
                if (typeof mine !== 'number') { map[k] = v; continue; }
                if ((mine >>> shift) !== (v >>> shift)) continue;   // different scene
                map[k] = mine | v;
            }
        }

        // The chronicle is NOT an id list, which is where it used to sit.
        //
        // An entry is { day, id, vars } with a RANDOMLY drawn id, so two
        // machines writing a line for the same career day produce two objects
        // that differ - the id union kept both and the book showed the same day
        // twice. And the twelve-line cap trims one per ADD, so a merged book of
        // twenty stayed at twenty for good.
        //
        // One line per day, the local one wins (as reputation does), then the
        // cap is applied to the result.
        const byDay = new Map();
        for (const entry of (Array.isArray(c.chronicle) ? c.chronicle : [])) {
            if (entry && typeof entry.day === 'number') byDay.set(entry.day, entry);
        }
        for (const entry of (Array.isArray(out.chronicle) ? out.chronicle : [])) {
            if (entry && typeof entry.day === 'number') byDay.set(entry.day, entry);
        }
        out.chronicle = [...byDay.values()]
            .sort((a, b) => a.day - b.day)
            .slice(-CHRONICLE_MAX);

        const RANK = { easy: 1, normal: 2, hard: 3 };
        out.achievementDiffs = out.achievementDiffs ?? {};
        for (const [id, diff] of Object.entries(c.achievementDiffs ?? {})) {
            const cur = out.achievementDiffs[id];
            if (!cur || (RANK[diff] ?? 1) > (RANK[cur] ?? 1)) out.achievementDiffs[id] = diff;
        }

        out.reputation = out.reputation ?? {};
        const newer = (c.repAt ?? 0) > (out.repAt ?? 0);
        for (const [k, v] of Object.entries(c.reputation ?? {})) {
            if (newer || !(k in out.reputation)) out.reputation[k] = v;
        }
        if (newer) { out.repAt = c.repAt; out.repRun = c.repRun ?? 0; }

        // What is open between him and the colleagues moves both ways as well.
        if ((c.desk?.at ?? 0) > (out.desk?.at ?? 0)) out.desk = JSON.parse(JSON.stringify(c.desk));
        out.themes = furtherThemes(out.themes, c.themes);
        out.talks = furtherTalks(out.talks, c.talks);
        // Whoever has heard more of the house goes on from there.
        // The answers to the deals are counted in its days, so they go along.
        if ((c.turn?.day ?? 0) > (out.turn?.day ?? 0)) { out.turn = mergeTurn(c.turn); out.deals = mergeDeals(c.deals); }

        // The gala needs a rule of its own, and the reason is the catch-all
        // below: it only fills keys that are MISSING, and `gala` is present
        // and null until the evening happens. Without this, a machine that
        // never got there would out-vote the one that did.
        out.gala = out.gala ?? c.gala ?? null;
        out.diary = mergeBooks(out.diary, c.diary);
        // Present and false on the machine that has not asked yet, likewise.
        out.lookMet = !!(out.lookMet || c.lookMet);

        // Whatever a future version adds: local wins, the cloud fills gaps.
        for (const [k, v] of Object.entries(c)) {
            if (!(k in out)) out[k] = JSON.parse(JSON.stringify(v));
        }
        return out;
    },

    // async because the desktop build has to await its cloud save before the
    // local archive is read. On the web platform.load() resolves immediately.
    init: async function() {
        applyPlatformVisibility();
        await this.loadCloudSave();
        this.loadSystem();
        if (this.state.compactMode) document.body.classList.add('compact-mode');
        if (this.state.textSize && this.state.textSize !== 'normal') document.documentElement.classList.add('text-size-' + this.state.textSize);
        if (!this.state.scanlines) document.body.classList.add('no-scanlines');
        this.stageBoot?.();

        // The tutorial only runs in day mode: it scripts a fixed sequence
        // and assumes a starting state the week does not have (it claims one
        // open ticket, which is true for Mittwoch but not for Erholt or
        // Urlaubsreif). Someone who has never played it and picks the week
        // straight away gets a note rather than a barrier - five days without
        // the basics is a harsh entry, but it stays the player's call.
        if (localStorage.getItem(this.KEYS.tutorialDone) === 'true') {
            document.getElementById('week-tutorial-hint')?.remove();
        }

        this.showOverlay('intro-modal');

        this.updatePresence('system');

        // The intro modal is up and the player reads it for several seconds —
        // more than enough to warm the remaining pools before the first click.
        prefetchAll();
        this.warmImages();
        // Music, narrator, radio and film keep to the browser tab.
        this.followTab?.();
        this.followOtherTabs();
        // GlobalCorp FM's tick (7.2). It asks the state every two seconds and
        // stays silent until a working day is on screen.
        this.startRadio?.();

        this.renderHeader();
        this.updateUI();
        this.log({ k: 'log.systemLoaded', v: { version: this.VERSION } });
    },

    /**
     * Fetches and decodes every portrait, item and trophy picture ahead of time.
     *
     * The archive, the team screen and the event card all draw the emoji icon
     * underneath the picture, so an image that has not arrived yet shows as its
     * placeholder and then swaps - visible as a flicker when a modal opens.
     * Decoding here rather than at paint time is what removes it: decode()
     * finishes the work off the rendering path, so the first frame that shows
     * the modal already has the bitmap.
     *
     * Where it happens differs by shell. On the desktop build the files sit on
     * the same disk as the game and cost nothing, so this runs right away while
     * the intro modal is being read. In the browser the same files come over the
     * network, where they would compete with the deferred data pools - the ones
     * the player needs first - so there it waits for an idle moment.
     */
    warmImages: function() {
        if (typeof Image === 'undefined') return;

        const urls = [
            ...(DB.chars ?? []).map(c => c.img),
            ...Object.values(DB.items ?? {}).map(i => i.img),
            ...(DB.achievements ?? []).map(a => a.img),
            ...new Set(Object.keys(MOTIFS).map(motifOf))
        ].filter(Boolean);

        const warm = () => {
            for (const src of urls) {
                const img = new Image();
                img.src = src;
                // A failure is not worth reporting: every <img> in the markup
                // falls back to its icon on its own.
                img.decode?.().catch(() => {});
            }
        };

        if (platform.isDesktop) warm();
        else if (typeof requestIdleCallback === 'function') requestIdleCallback(warm, { timeout: 5000 });
        else setTimeout(warm, 2000);
    },

    // --- PERSISTENCE ---

    // Pulls a cloud save (desktop only) into localStorage before loadSystem()
    // reads it, so both shells go through exactly the same load path afterwards.
    loadCloudSave: async function() {
        const cloud = await platform.load();
        if (!cloud) return;

        // A reset recorded on another machine is applied FIRST, before the
        // union below can lovingly restore what the player asked to have
        // deleted. See adoptCloudReset().
        this.adoptCloudReset(cloud.resetAt);

        if (cloud.archive) {
            // Merged into the LOCAL archive, and by union rather than
            // overwrite. The old code merged the cloud into the boot DEFAULTS
            // (loadSystem has not run yet, state.archive is empty here) and
            // wrote the result over localStorage - one fresh day on a second
            // machine then uploaded a near-empty archive, and the next launch
            // on the main machine regressed fifty days of achievements, items
            // and chronicle to it. The archive is cumulative career data, so
            // the union never regresses either side; adoptCloudRun's recency
            // logic does not apply because there is no archive timestamp to
            // compare.
            let localArchive = null;
            try { localArchive = JSON.parse(localStorage.getItem(this.KEYS.archive)); }
            catch { /* corrupted local archive: treat as absent */ }
            const base = this.deepMerge(JSON.parse(JSON.stringify(this.state.archive)),
                                        localArchive ?? {});
            const merged = this.mergeArchives(base, cloud.archive);
            localStorage.setItem(this.KEYS.archive, JSON.stringify(merged));
        }

        // Only ever raise the tutorial flag, never lower it. cloud.tutorial is
        // the STRING "false" for players who skipped it, and a non-empty string
        // is truthy — a plain truthiness check would replay the tutorial on
        // every single launch.
        if (cloud.tutorial === 'true') localStorage.setItem(this.KEYS.tutorialDone, 'true');

        // Same guard as the tutorial flag, for the same reason: the payload
        // carries the STRING "false" for a gala never played, and a plain
        // truthiness check let a second machine's "false" overwrite a local
        // "true" - the once-per-tier gala was offered again.
        // The 6.1 fields still count: a machine on the old version keeps
        // sending them, and either way the evening was seen.
        if (cloud.party === 'true' || cloud.party_easy === 'true' ||
            cloud.party_normal === 'true' || cloud.party_hard === 'true') {
            localStorage.setItem(this.KEYS.partyPlayed, 'true');
        }

        // Per slot, and NOT falling back to the old shared stamp: a 6.1 payload
        // cannot say which of its two slots it actually knew about, and acting
        // on that guess is what deleted runs. An old payload therefore never
        // removes anything - the worst it can do is leave a finished run
        // offered once more, which costs a click instead of a week.
        this.adoptCloudRun(this.KEYS.dayState,  cloud.day,  cloud.daySyncedAt);
        this.adoptCloudRun(this.KEYS.weekState, cloud.week, cloud.weekSyncedAt);
    },

    /**
     * Decides between the run on this machine and the one from the cloud.
     *
     * Runs cannot be merged the way the archive can - it is one or the other,
     * so the newer one wins. Both payloads carry savedAt, which makes that a
     * plain comparison.
     *
     * The case without a cloud run needs the second timestamp: an empty slot
     * means either "never played anywhere" or "finished on the other machine".
     * Only if the payload was written AFTER our local save does the second
     * reading apply, and the local leftover goes.
     */
    /**
     * What this machine knows about one run slot, as a timestamp.
     *
     * A live run speaks for itself through its own savedAt. An empty slot
     * speaks through the moment it was emptied here - and says nothing at all
     * (0) if this machine never had a run in it.
     */
    slotStamp: function(stateKey, clearedKey) {
        try {
            const raw = localStorage.getItem(stateKey);
            if (raw) return JSON.parse(raw)?.savedAt ?? 0;
            return Number(localStorage.getItem(clearedKey)) || 0;
        } catch { return 0; }
    },

    /**
     * Removes every trace of the career on THIS machine.
     *
     * PROGRESS_KEYS is the one list of what a reset removes; clearDay and
     * clearWeek run afterwards so the two cleared-at stamps are re-written -
     * a machine that has just wiped its runs HAS finished them off, and its
     * next payload may say so.
     */
    wipeProgress: function() {
        for (const key of PROGRESS_KEYS) {
            try { localStorage.removeItem(key); } catch { /* never mind */ }
        }
        this.clearDay();
        this.clearWeek();
    },

    /**
     * Applies a hard reset recorded on another machine - exactly once.
     *
     * The archive union is built so that nothing is ever lost, and the hard
     * reset is the one action where losing everything is the point. An EMPTY
     * payload cannot express that: the union reads emptiness as "nothing to
     * add", and the next launch of any other machine restored the career -
     * which made the delete button a lie on Steam.
     *
     * So the reset travels as a TIMESTAMP instead, in every payload. Each
     * machine remembers the newest one it has applied; only a strictly newer
     * stamp wipes, so the same reset is applied once and never again.
     *
     * Two machines resetting independently: the newest reset wins, and takes
     * anything played between the two with it. Whoever presses "delete
     * permanently" means the career, not a version of it.
     */
    adoptCloudReset: function(resetAt) {
        if (!resetAt) return false;
        let seen = 0;
        try { seen = Number(localStorage.getItem(this.KEYS.resetSeenAt)) || 0; }
        catch { /* unreadable: treat as never */ }
        if (resetAt <= seen) return false;

        this.wipeProgress();
        try { localStorage.setItem(this.KEYS.resetSeenAt, String(resetAt)); }
        catch { /* storage full: the wipe still happened, worst case it repeats */ }
        return true;
    },

    adoptCloudRun: function(key, raw, runSyncedAt) {
        const savedAt = (text) => {
            try { return JSON.parse(text)?.savedAt ?? 0; } catch { return 0; }
        };

        let local = null, cleared = 0;
        try {
            local = localStorage.getItem(key);
            cleared = Number(localStorage.getItem(key === this.KEYS.weekState
                ? this.KEYS.weekClearedAt : this.KEYS.dayClearedAt)) || 0;
        } catch { return; }

        if (!raw) {
            if (local && runSyncedAt && runSyncedAt > savedAt(local)) {
                try { localStorage.removeItem(key); } catch { /* never mind */ }
            }
            return;
        }

        // A run this machine has played out since is over, whatever the file
        // still says: up to 8.0 a finished day was offered again after the
        // restart and could be booked a second time.
        if (cleared && savedAt(raw) <= cleared) return;

        if (!local || savedAt(raw) > savedAt(local)) {
            try { localStorage.setItem(key, raw); } catch { /* storage full */ }
        }
    },

    // Everything worth carrying across devices. Settings stay local on purpose:
    // volume and keybinds belong to the machine, not to the player's progress.
    //
    // The run in progress travels as well - a week is five days of play, and
    // losing it by opening the game on the other machine would be the worst
    // possible surprise. runSyncedAt is the timestamp of this payload: it lets
    // the other machine tell an abandoned run apart from one that was finished
    // here afterwards (see loadCloudSave).
    buildCloudPayload: function() {
        const played = localStorage.getItem(this.KEYS.partyPlayed) || "false";
        const daySyncedAt  = this.slotStamp(this.KEYS.dayState,  this.KEYS.dayClearedAt);
        const weekSyncedAt = this.slotStamp(this.KEYS.weekState, this.KEYS.weekClearedAt);
        return {
            archive:      this.state.archive,
            tutorial:     localStorage.getItem(this.KEYS.tutorialDone) || "false",
            // One flag now; the three 6.1 fields are written from it so a
            // machine still on the old version does not offer the evening again.
            party:        played,
            party_easy:   played, party_normal: played, party_hard: played,
            day:          localStorage.getItem(this.KEYS.dayState),
            week:         localStorage.getItem(this.KEYS.weekState),
            // ONE stamp used to cover BOTH slots, and that cost runs.
            // `runSyncedAt: Date.now()` says "this is the state of play, now" -
            // true for the slot this machine actually used, and a lie about
            // the other one. Play a single day here and the payload also
            // claimed "no week, as of now"; the other machine read that as
            // newer than its half-finished week and deleted five days of play.
            //
            // Each slot now carries its own: the run's own savedAt while there
            // is one, otherwise the moment this machine finished that run off
            // (0 = never had one, so it may not argue against anybody).
            daySyncedAt, weekSyncedAt,
            // The tombstone: when a career was last deleted, as far as this
            // machine knows (0 = never). In EVERY payload, not only the one
            // pushed at the moment of the reset - the other machine may not
            // launch for days, and by then the newest payload is an ordinary
            // one written during post-reset play.
            resetAt:      Number(localStorage.getItem(this.KEYS.resetSeenAt)) || 0,
            // For machines still on 6.1, which read ONE shared stamp and use
            // it only to DELETE a local run when the payload's slot is empty.
            // Sending the upload moment here kept the flagship bug of this
            // release alive across versions: a 6.1.1 machine playing one
            // quick day said "no week, as of now", and a 6.1.0 reader deleted
            // five days of play on the strength of it. The MINIMUM of the two
            // slot stamps is the most a shared field can honestly claim - a
            // 6.1.0 reader then clears only runs older than both slots, and a
            // slot this machine never touched (stamp 0) protects everything.
            runSyncedAt:  Math.min(daySyncedAt, weekSyncedAt)
        };
    },

    /**
     * Writes the cloud payload, at most once every half minute.
     *
     * saveDay() runs after every single action; without the throttle the
     * desktop build would write a file that often. The throttle is skipped at
     * the points that matter - a night, the end of a run - so the moment a
     * player is most likely to switch machines is always in the cloud.
     */
    syncRun: function(force = false) {
        const now = Date.now();
        if (!force && now - (this._lastRunSync || 0) < 30000) return;
        this._lastRunSync = now;
        platform.save(this.buildCloudPayload());
    },

    /**
     * Maps the current activity onto the status line friends can see.
     * No-op outside the desktop build.
     *
     * Sends a TOKEN, not a sentence. Up to 6.0 this passed the finished
     * `t('presence.coffee')` string, which Steam then printed verbatim through
     * `#DisplayStatus` = `%statustext%` - so the friends list showed the
     * language the PLAYER had picked, to everyone looking. Steam resolves a
     * token per viewer instead: the German friend of an English player reads
     * German, and the other way round.
     *
     * The words themselves stay in src/i18n - they are ours, they belong where
     * lint-i18n and lint-parity can see them. tools/make-steam-presence.mjs
     * turns them into the two .vdf files for the Steamworks backend, which is
     * why the keys below are declared by hand: nothing calls t() on them here
     * any more.
     *
     * i18n-uses: presence.coffee, presence.sidequest, presence.server
     * i18n-uses: presence.calls, presence.boss, presence.rep
     * i18n-uses: presence.lunch, presence.meeting, presence.party
     * i18n-uses: presence.system
     * i18n-uses: presence.fallback
     */
    updatePresence: function(type) {
        const known = PRESENCE_TYPES.includes(type) ? type : 'fallback';
        platform.presence(PRESENCE_TOKEN + known);
    },

    loadSystem: function() {
        this.migratePartyFlag();
        this.dropRetiredKeys();
        const data = localStorage.getItem(this.KEYS.archive);
        
        DB.chars.forEach(char => {
            this.state.reputation[char.name] = 0;
        });

        if(data) {
            try {
                const loadedArchive = JSON.parse(data);
                // Deep merge so an older save cannot wipe fields added since
                this.state.archive = this.deepMerge(this.state.archive, loadedArchive);
                
                if(!this.state.archive.items) this.state.archive.items = [];
                if(!this.state.archive.achievements) this.state.archive.achievements = [];
                if(!this.state.archive.reputation) this.state.archive.reputation = {};
                if(!this.state.archive.stats) this.state.archive.stats = { daysStarted: 0, daysSurvived: 0, daysRageQuit: 0, daysFired: 0 };
                
                // --- NEW: GARBAGE COLLECTION (clearing out stale data) ---
                if (typeof DB !== 'undefined' && DB.items) {
                    this.state.archive.items = this.state.archive.items.filter(id => DB.items[id]);
                }
                if (typeof DB !== 'undefined' && DB.achievements) {
                    this.state.archive.achievements = this.state.archive.achievements.filter(id => 
                        DB.achievements.find(ach => ach.id === id)
                    );
                }
                if (typeof DB !== 'undefined' && DB.chars) {
                    for (let charName in this.state.archive.reputation) {
                        if (!DB.chars.find(c => c.name === charName)) {
                            delete this.state.archive.reputation[charName];
                        }
                    }
                }
                // ---------------------------------------------------------

                for (let [name, val] of Object.entries(this.state.archive.reputation)) {
                    this.state.reputation[name] = val;
                }

                this.state.archive.viewed = { ...viewedOf({ ...this.state.archive, viewed: loadedArchive.viewed }) };
                this.backfillDoors();

            } catch(e) { console.error("Savegame Error", e); }
        }
    },

    /**
     * Saves the workday in progress.
     *
     * Saved only while idle - that is, with no event open. Restoring a
     * half-answered conversation would be involved and error-prone; this way
     * the worst case is losing the one event that was on screen, not the
     * whole morning.
     *
     * freshDay() decides which fields belong to a day - the same source that
     * creates it. A newly added day field therefore cannot be forgotten here.
     * Sets become arrays for JSON.
     */
    saveDay: function() {
        // A running week saves as one unit - the day slot never holds a half-week.
        if (this.state.week.active) { this.saveWeek(); return; }
        if (this.state.activeEvent || this.state.pendingEnd || this.state.isPartyMode) return;
        // Nor is the page before a run begins: what stands in the state there
        // is an untouched day, and "Main menu" out of the start screen's own
        // options wrote it over the one that was parked.
        if (this.isStartupOverlayOpen?.()) return;
        // The lesson is not a workday. setTerminalIdle saves after every
        // completed step, so without this guard a tab closed mid-tutorial
        // came back as "SESSION INTERRUPTED" and resumed a mangled pseudo-day
        // - tickets forced to 1, no morning, the tutorial never marked done.
        if (this.lesson?.isActive) return;

        try {
            const day = snapshotDay(this.state);
            // Not part of freshDay, but still part of the day:
            day.difficultyMult = this.state.difficultyMult;
            day.reputation = { ...this.state.reputation };
            day.runId = this.state.runId;
            day.savedAt = Date.now();

            localStorage.setItem(this.KEYS.dayState, JSON.stringify(day));
            this.storeArchive();
            this.syncRun();
        } catch (e) {
            // Storage full or private mode: the day carries on, it simply is
            // not saved.
            console.warn('Day could not be saved:', e);
        }
    },

    /** Is there an interrupted day? Returns it or null. */
    loadDay: function() {
        try {
            const raw = localStorage.getItem(this.KEYS.dayState);
            if (!raw) return null;
            const day = JSON.parse(raw);
            // It has to BE a day. JSON.parse is happy with '[]', '5' and '"x"',
            // and none of them has a time, so the old check (`time >= 990`) let
            // them through: the resume dialog then read NaN:NaN off the clock,
            // and applyRestoredDay walked Object.entries('x') and wrote state['0'].
            // A payload can reach the slot from the cloud without ever passing
            // saveDay, so the loader is the last gate.
            if (!day || typeof day !== 'object' || Array.isArray(day)) return null;
            if (typeof day.time !== 'number' || !Number.isFinite(day.time)) return null;
            // A day that was already over is not offered.
            if (day.time >= 16 * 60 + 30) return null;
            return day;
        } catch {
            return null;
        }
    },

    /**
     * Carries the two recorded shapes of a save across the 6.0 rename.
     *
     * Up to 5.0 a curve point read `{ t, f, a, c }` and a week row carried
     * `endFl/endAl/endCr` and `peakC`; both now use the option letters
     * (`m` minute, `l` laziness, `a` aggro, `b` boss). 5.0 is published, so
     * those saves are out there, and every reader of these two shapes falls
     * back with `?? 0` - an unmigrated save would not fail, it would draw a
     * flat line at zero and pick different diary lines, silently.
     *
     * Both shapes are small and unambiguous - an old point carries `t` and no
     * `m` - so this is a rename, not a guess. Neither runs more than once: the
     * migrated object no longer matches its own condition.
     */
    /**
     * Old curve points, made readable.
     *
     * Up to 5.0 a point read { t, f, a, c } - `t` for the minute, the same
     * letter an option spends on its button text. Now { m, l, a, b }.
     *
     * `tk` (open tickets) joined in 6.4 and is deliberately NOT filled in
     * here: a point from an older save had tickets, nobody wrote them down,
     * and inventing a zero would draw a flat line along the bottom that says
     * "no tickets all day". The chart asks whether any point carries one and
     * leaves the line out otherwise. Absence is the honest answer.
     */
    migrateStatPoints: function(history) {
        if (!Array.isArray(history)) return history;
        return history.map(p =>
            (p && typeof p === 'object' && p.m === undefined && p.t !== undefined)
                ? { m: p.t, l: p.f ?? 0, a: p.a ?? 0, b: p.c ?? 0 }
                : p);
    },

    migrateWeekLog: function(log) {
        if (!Array.isArray(log)) return log;
        return log.map(d => {
            if (!d || typeof d !== 'object') return d;
            if (d.endFl === undefined && d.endAl === undefined &&
                d.endCr === undefined && d.peakC === undefined) return d;
            const { endFl, endAl, endCr, peakC, ...rest } = d;
            if (endFl !== undefined) rest.endL = endFl;
            if (endAl !== undefined) rest.endA = endAl;
            if (endCr !== undefined) rest.endB = endCr;
            if (peakC !== undefined) rest.peakB = peakC;
            return rest;
        });
    },

    /**
     * Writes a stored day snapshot back onto the state. Shared by the day
     * resume, the week resume and the week's soft reset, so the three can
     * never disagree about what restoring a day means.
     */
    applyRestoredDay: function(day) {
        // SvelteSet, not Set: a restored day must not come back less reactive
        // than a fresh one, or the party hub stops greying out its stations
        // after a resume and only after a resume. See engine_state.svelte.js.
        const SETS = ['usedIDs', 'usedEmails'];
        for (const [key, value] of Object.entries(day)) {
            // savedAt is bookkeeping, the tutorial fields describe a lesson
            // that is not running any more - a save from a dev build may still
            // carry them. The reputation has a rule of its own, and so has the
            // run it belongs to: restoreReputation().
            if (['savedAt', 'reputation', 'runId'].includes(key) || TUTORIAL_FIELDS.includes(key)) continue;
            this.state[key] = SETS.includes(key) ? new SvelteSet(value ?? []) : value;
        }
        this.state.statHistory = this.migrateStatPoints(this.state.statHistory);
        // A save from before 8.1 has no ledger, and the one of the run on
        // screen may not stay in its place.
        this.state.favours = mergeFavours(day.favours);
        this.state.portal = mergePortal(day.portal);
        this.state.board = mergeBoard(day.board);
        this.state.turn = mergeTurn(day.turn);

        // The log counter lives on the engine object, not in the day state:
        // after a reload it would start at zero again and hand out ids the
        // restored entries already carry. Svelte answers that with duplicate
        // keys in the LogFeed.
        this._logId = Math.max(0, ...(this.state.logEntries ?? []).map(e => e?.id ?? 0));

        this.refreshBootLogEntry();

        // Rebuild display and flow
        for (const key of DAY_TIMERS) this.state[key] = null;
        this.state.activeEvent = false;
        this.state.pendingEnd = null;
        this.state.phone = { open: false, notification: false, appName: '', messages: [], options: [], node: null };
        // No window comes back with a save, so neither does an open mail. An
        // answered one stays on screen until it is closed (7.1), and a save
        // taken meanwhile would otherwise restore the flag without the window:
        // checkRandomEmail asks isEmailOpen first, and no mail would come again.
        if (this.state.isEmailOpen) this.stageMail?.('close');
        this.state.isEmailOpen = false;
        this.state.emailOutcome = null;
        // A mail that was on its way waits on a timer, and no timer comes back
        // either: with the flag still up no other one was ever sent.
        this.state.emailPending = false;
        // GlobalCorp FM keeps nothing in the save, so a restored day is a new
        // day for the station: its first spot at a moment nobody can count
        // on, not eight seconds after the resume.
        this.radioNewDay?.();
    },

    /**
     * What everybody thinks of Müller, when a run comes back.
     *
     * A run's save carries the reputation as it stood at the last idle moment.
     * Restoring it takes back what the scene that was open when the page
     * closed had already booked: that scene is played again. But a run can lie
     * parked for weeks while others are played, and reputation belongs to the
     * career. Up to 8.0 the snapshot came back all the same and threw away
     * everything earned or lost since, for good. So it stands aside as soon as
     * ANOTHER run has moved the reputation after it was taken, and "today" in
     * the team view goes on counting from where that run left it.
     */
    restoreReputation: function(saved, savedAt, run) {
        const { archive, reputation, repAtStart } = this.state;
        this.state.runId = run || Date.now();        // a save from before 8.1 names none
        if (!saved) return;
        if (!((archive.repAt ?? 0) > (savedAt ?? 0) && archive.repRun !== run)) {
            Object.assign(reputation, saved);
            return;
        }
        for (const [name, was] of Object.entries(saved)) {
            if (name in (repAtStart ?? {})) repAtStart[name] += (reputation[name] ?? 0) - was;
        }
    },

    /**
     * Restamps the boot line of a restored log with the version that is
     * actually running.
     *
     * init() writes "System <version> loaded" as the FIRST log entry of a session,
     * before any day exists, and setDifficulty() does not clear the log - so
     * that line travels into the day save. Restore it verbatim and the log
     * announces the version the save was written under while the terminal
     * header two centimetres above shows the running one. Someone who saved
     * under 5.0 and resumed after an update read "System v5.0.0" under
     * "TicketSystem v6.0.0".
     *
     * The line is restamped rather than kept because it is not a record of
     * anything that happened in the office: it is the machine announcing
     * itself, the same statement the header makes, and it has to be true of the
     * engine running now.
     *
     * The RECIPE is rewritten, not a sentence written over it. Since 6.0 the
     * entry stores `{ k, v }` and the display resolves it (engine/recipe.js), so
     * assigning `msg` would have had no effect at all - the recipe wins - while
     * leaving a stale sentence in the save. Stamping the value instead fixes
     * the version AND keeps the line able to follow a language switch. An entry
     * from 5.x has only text; it is turned into a recipe here, which is the one
     * place a 5.x line can be given its identity back.
     *
     * Found by identity, not by text: id 1 is the first log() of a session, and
     * init()'s line is the first log() there is. A day that ran long enough to
     * push it past LOG_MAX_ENTRIES simply has nothing to restamp, and a later
     * day of a week never carries id 1 because the counter keeps running. No
     * saved field is read, so saves written before this fix are covered too -
     * which matters, because those are the only ones that can show it.
     */
    refreshBootLogEntry: function() {
        const boot = (this.state.logEntries ?? []).find(e => e?.id === 1);
        if (!boot) return;
        boot.k = 'log.systemLoaded';
        boot.v = { version: this.VERSION };
        boot.ref = undefined;
        delete boot.msg;
    },

    /** Restores a saved run and picks up again in a paused state. */
    resumeDay: function() {
        // The resume dialog serves both modes; a stored week routes here too.
        if (this._resumeKind === 'week') {
            this._resumeKind = null;
            this.resumeWeek();
            return;
        }
        const day = this.loadDay();
        if (!day) { this.reset(); return; }

        this.applyRestoredDay(day);
        this.restoreReputation(day.reputation, day.savedAt, day.runId);

        this.hideOverlay('resume-modal');

        this.renderHeader();
        this.updateUI();
        this.disableButtons(false);
        this.setTerminalIdle();
        this.log({ k: 'log.sessionRestored' }, "text-blue-400");
        this.playMusic('office');
        this.updatePresence('system');
    },

    /** From the resume dialog: discard the interim state, start fresh. */
    discardDay: function() {
        if (this._resumeKind === 'week') {
            this._resumeKind = null;
            this.clearWeek();
            this.hideOverlay('resume-modal');
            this.playAudio('ui');
            this.startWeekSelect();   // back into the WEEK flow: the picker
            return;
        }
        this.clearDay();
        this.hideOverlay('resume-modal');
        this.playAudio('ui');
        this.start();
    },

    /** Discards the saved day (end of day, or a deliberate restart). */
    clearDay: function() {
        try {
            localStorage.removeItem(this.KEYS.dayState);
            // Stamped so the cloud can tell "played it out here" apart from
            // "never had one". Without it an empty slot argued from the moment
            // of the UPLOAD, and that deleted runs on the other machine.
            localStorage.setItem(this.KEYS.dayClearedAt, String(Date.now()));
        } catch { /* never mind */ }
    },

    /**
     * Builds what the knowledge view renders: every entry whose head has been
     * unlocked, with the notes earned so far. Derived from the raw evidence in
     * the archive on every call - the compendium itself is never persisted, so
     * entries added in a later version light up for old save files.
     */
    knowledgeEntries: function() {
        const seen  = new Set(this.state.archive.seenEvents ?? []);
        const flags = new Set(this.state.archive.seenFlags ?? []);
        const known = (n) => (n.flag ? flags.has(n.flag) : seen.has(n.seen));

        const read = this.state.archive.knowledgeRead ?? {};

        // tree() rather than DB, and that is not cosmetic: this runs inside a
        // $derived in components/KnowledgeView.svelte, and DB is a plain object
        // the language switch refills. Read directly, the derived has nothing
        // to notice - the tabs around it would change language while the notes
        // and roles stayed behind. The trap CLAUDE.md documents for `DB`.
        return (tree().compendium ?? []).map(e => {
            const open  = (e.seen ?? []).some(id => seen.has(id));
            const notes = (e.notes ?? []).filter(known).map(n => n.text);
            // Counting notes rather than storing a boolean is what makes a
            // later note re-flag an entry that was read months ago.
            const unread = open && notes.length > (read[e.id] ?? 0);
            return { ...e, open, notes, unread, total: (e.notes ?? []).length };
        });
    },

    /**
     * Records how much of an entry has been read. Called by the knowledge view
     * when an entry is displayed.
     *
     * Writes through to storage, because the marker is progress: quitting after
     * reading must not bring every entry back as unread. The early return keeps
     * that from turning into a save on every render.
     */
    markKnowledgeRead: function(id, count) {
        if (!this.state.archive.knowledgeRead) this.state.archive.knowledgeRead = {};
        if (this.state.archive.knowledgeRead[id] === count) return;
        this.state.archive.knowledgeRead[id] = count;
        this.saveSystem();
    },

    /** The archive has shown these: they lose their mark, at the grade they have. */
    markArchiveViewed: function(ids) {
        if (!ids.length) return;
        const grades = holdings(this.state.archive), viewed = this.state.archive.viewed ??= {};
        for (const id of ids) if (grades[id]) viewed[id] = grades[id];
        this.saveSystem();
    },

    /**
     * The archive onto this machine, and nothing else: no cloud, no keys.
     *
     * Together with every saved day, because most of what a scene leaves in the
     * career - that it was seen, which answer was taken, which favour was
     * called in - was only written down at the next find or badge. Whoever
     * closed the tab before that kept the day and lost the traces of it.
     */
    storeArchive: function() {
        this.state.archive.reputation = { ...this.state.reputation };
        localStorage.setItem(this.KEYS.archive, JSON.stringify(this.state.archive));
    },

    /**
     * Another tab has written the career: this one takes it in. It would
     * otherwise put its own, older one back over it at the next save.
     */
    followOtherTabs: function() {
        window.addEventListener('storage', (e) => {
            if (e.key !== this.KEYS.archive || !e.newValue) return;
            try {
                const theirs = this.cleanArchive(JSON.parse(e.newValue));
                const newer = (theirs.repAt ?? 0) > (this.state.archive.repAt ?? 0);
                this.state.archive = this.mergeArchives(this.state.archive, theirs);
                if (newer) Object.assign(this.state.reputation, theirs.reputation);
            } catch (err) { console.warn('The other tab\'s archive could not be read:', err); }
        });
    },

    saveSystem: function() {
        // Copy the current reputation into the archive before writing
        this.state.archive.reputation = { ...this.state.reputation };

        // Guarded like saveDay and saveWeek: this runs in the MIDDLE of
        // resolving an action (applyReputation, incrementStat, loot), and in
        // private mode or on a full quota an unguarded setItem threw there -
        // the option's outcome was half-applied and the result screen never
        // came. The game keeps playing without persistence, which is what
        // the two siblings already did.
        try {
            localStorage.setItem(this.KEYS.archive, JSON.stringify(this.state.archive));
            localStorage.setItem(this.KEYS.keyBinds, JSON.stringify(this.state.keyBinds));
        } catch (e) {
            console.warn('System state could not be saved:', e);
        }

        // Mirror progress to cloud storage (desktop only, no-op on the web).
        platform.save(this.buildCloudPayload());
        
    },
    
    /**
     * Writes Müller's line into the chronicle and keeps it.
     *
     * Refused when today's entry already exists - the point is a book that
     * fills up across many workdays, not a page that can be spammed in one
     * sitting. Lives in the archive, so it survives restarts and travels to
     * the cloud with everything else.
     */
    /**
     * The career figures, both modes together.
     *
     * The archive keeps two separate ledgers on purpose - a week is not five
     * days, and mixing them made the numbers meaningless. The chronicle and
     * the intranet are the opposite case: they describe Mueller's life, not a
     * mode, and a player who lives in the week mode should not read a blank
     * personnel file.
     *
     * Week days are recorded under survived_week_*; a failed week counts once,
     * because that is what it was. The streak converts weeks into days (five
     * per week) so that "Arbeitstage ohne Zwischenfall" keeps its unit.
     */
    careerStats: function() {
        const st = this.state.archive.stats ?? {};
        const weekDays = (st.survived_week_easy ?? 0)
                         + (st.survived_week_normal ?? 0)
                         + (st.survived_week_hard ?? 0);
        return {
            survived:   (st.daysSurvived ?? 0) + weekDays,
            rage:       (st.daysRageQuit ?? 0) + (st.weeksRageQuit ?? 0),
            fired:      (st.daysFired ?? 0) + (st.weeksFired ?? 0),
            streak:     Math.max(st.streak ?? 0, (st.weekStreak ?? 0) * 5),
            streakBest: Math.max(st.streakBest ?? 0, (st.weekStreakBest ?? 0) * 5),
            // Valve and warning live in per-mode keys (the archive footnote
            // switches with the panel); the personnel file keeps the career
            // total, like every other number in here.
            warningsChef: (st.warningsChef ?? 0) + (st.weekWarningsChef ?? 0),
            ventSaves:    (st.ventSaves ?? 0)    + (st.weekVentSaves ?? 0),
            daysStarted:  st.daysStarted ?? 0,
        };
    },

    /**
     * The party hub's stage prose for the current progress, or null when the
     * event carries no textByProgress. ONE formula for both places that
     * render the hub - the first paint and the language-switch repaint; the
     * repaint used to take the raw event and rewound the evening's arc to
     * the arrival text.
     */
    partyStageText: function(ev) {
        const versions = ev?.textByProgress;
        if (!versions?.length) return null;
        const stage = Math.min(
            versions.length - 1,
            Math.floor(this.state.partyProgress / (PARTY_STATIONS / versions.length))
        );
        return versions[stage];
    },

    /**
     * Which career day an entry written NOW belongs to. daysStarted counts on
     * the first ACTION (markDayStarted), so on a fresh morning it still holds
     * yesterday's number - the gate then matched yesterday's entry and refused
     * to write until the player had acted. Before the first action the entry
     * belongs to the day that is about to start.
     */
    chronicleDayNo: function() {
        return (this.state.archive.stats?.daysStarted ?? 0)
             + (this.state.dayActive ? 0 : 1);
    },

    addChronicleEntry: function() {
        const archive = this.state.archive;
        archive.chronicle ??= [];

        const dayNo = this.chronicleDayNo();
        if (archive.chronicle.some(e => e.day === dayNo)) return false;

        // The id and the numbers, not the sentence: see data_lore.js.
        archive.chronicle.push({ day: dayNo, ...this.composeChronicleLine() });
        // Twelve is plenty: the book should look used, not like a diary.
        if (archive.chronicle.length > CHRONICLE_MAX) archive.chronicle.shift();

        this.saveSystem();
        this.playAudio('ui');
        return true;
    },

    /**
     * Writes the gala into the career book - once, and for good.
     *
     * Its OWN field rather than a thirteenth chronicle entry, for three
     * reasons that all end the same way: the entry would not survive.
     * addChronicleEntry allows one line per career day and the gala falls on a
     * day that usually already has one; the twelve-line cap drops the oldest,
     * so the evening would quietly disappear after twelve more days; and
     * mergeArchives unites chronicle entries BY DAY, so a second machine's
     * daily line and the gala would fight over the same slot.
     *
     * A field of its own has none of those problems, and mergeArchives already
     * carries it across machines through its "local wins, the cloud fills
     * gaps" clause - which is exactly right for something that happens once.
     *
     * The finale is read off currentEventId: reset() renders the finale event
     * by id, so at this point it names the evening the player actually had.
     */
    recordGala: function() {
        const archive = this.state.archive;
        if (archive.gala) return false;              // one evening, one record

        const id = String(this.state.currentEventId ?? '');
        const finale = id.startsWith('party_finale_') ? id.slice('party_finale_'.length) : 'standard';
        archive.gala = { finale, day: this.chronicleDayNo() };
        this.saveSystem();
        return true;
    },

    /**
     * The gala page as the lore view draws it, or null before the evening.
     * Resolved out of the tree on every call, like chronicleEntries().
     */
    galaEntry: function(loreTree = DB.lore) {
        const gala = this.state.archive.gala;
        const text = loreTree?.gala?.[gala?.finale];
        return text ? { day: gala.day, text } : null;
    },

    /** Has today's line already been written? Drives the button state. */
    chronicleWrittenToday: function() {
        const dayNo = this.chronicleDayNo();
        return (this.state.archive.chronicle ?? []).some(e => e.day === dayNo);
    },

    /**
     * A handwritten line added to the company chronicle.
     *
     * The chronicle belongs to GlobalCorp and would never devote a chapter to
     * a systems administrator. But Müller is holding the book, the last entry
     * is old, and there is space at the bottom of the page. What he writes
     * depends on what the day - and the days before it - actually did to him.
     *
     * One entry per workday, kept in the archive so the book fills up over
     * time and survives a restart.
     */
    composeChronicleLine: function() {
        // The book tells a career, not a mode - hence the combined view
        // rather than the plain day counters.
        const st = this.careerStats();
        const rep = this.state.reputation ?? {};
        const flags = this.state.storyFlags ?? {};
        const survived = st.survived;
        const rage = st.rage;
        const fired = st.fired;
        const streak = st.streakBest;

        // Ids only. Which line can be drawn is a question about the save, and
        // that belongs here; what the line SAYS is in data_lore.js.
        const pool = [];

        if ((st.daysStarted ?? 0) <= 1 && !survived) pool.push('first_found', 'first_entry');

        if (rage >= 3)     pool.push('rage_many_a', 'rage_many_b');
        else if (rage > 0) pool.push('rage_once');

        if (fired >= 2) pool.push('fired_repeat');

        if (survived >= 20)     pool.push('survived_many_a', 'survived_many_b');
        else if (survived >= 8) pool.push('survived_mid');

        if (streak >= 5) pool.push('streak_best');

        const boss = rep['Dr. Wichtig'] ?? 0;
        if (boss >= 40)       pool.push('chef_high');
        else if (boss <= -40) pool.push('chef_low');

        if ((rep['Kevin'] ?? 0) >= 50)       pool.push('kevin');
        if ((rep['Egon'] ?? 0) >= 50)        pool.push('egon');
        if ((rep['Frau Elster'] ?? 0) >= 50) pool.push('elster');

        if (flags['path_phoenix_gabi'] || flags['path_phoenix_nutzen']) pool.push('phoenix');
        // path_doku_jetzt is the branch where Miller actually documents -
        // the line says "Ich habe trotzdem weitergemacht", and only this
        // branch earns it. Until 6.2.1 this asked for path_doku_todo and
        // path_doku_start, two flags that never existed in any tree (the
        // event is CALLED srv_doku_todo; its flags are path_doku_jetzt,
        // _september and _kevin), so the line was unreachable from the day
        // it was written. Same class as the MacGyver tool set, and the same
        // guard covers it now: lint-data holds these literals against the
        // data (section 4, engine side).
        if (flags['path_doku_jetzt'])                                   pool.push('doku');

        pool.push('plain_a', 'plain_b');

        return {
            id: pool[Math.floor(Math.random() * pool.length)],
            vars: { rage, fired, survived, streak }
        };
    },

    /**
     * The chronicle as the view needs it: one finished sentence per entry.
     *
     * Entries written before 6.0 carried the rendered German sentence and no
     * id. They are dropped rather than shown: a chronicle that reads half in
     * German and half in English after a language switch is worse than one
     * that starts again. The chronicle is flavour, never progress.
     *
     * Takes the lore tree as a PARAMETER so the caller can hand in
     * tree().lore: a $derived that resolved this through DB alone had no
     * reactive language source and Müller's handwritten entries stayed in the
     * pre-switch language while the chapters around them followed - the exact
     * DB trap CLAUDE.md documents. DB stays the fallback for engine-internal
     * callers.
     */
    chronicleEntries: function(loreTree = DB.lore) {
        const lines = loreTree?.lines ?? {};
        return (this.state.archive.chronicle ?? [])
            .filter(e => e.id && lines[e.id])
            .map(e => ({
                day: e.day,
                text: Object.entries(e.vars ?? {}).reduce(
                    (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
                    lines[e.id]
                )
            }));
    },


    /** Short weekday name derived from the difficulty. */
    difficultyKey: function() {
        // Week runs record under their own keys so they can never distort
        // the day-mode achievement grades or the gala prerequisites.
        if (this.state.week.active) return 'week_' + this.state.week.level;
        if (this.state.difficultyMult < 1.0) return 'easy';
        if (this.state.difficultyMult > 1.0) return 'hard';
        return 'normal';
    },

    /**
     * Records how a workday ended.
     *
     * Replaces the individual incrementStat calls at the end of a day: the
     * outcome is more than one counter. The streak of days survived, the
     * breakdown per weekday and whether either safety valve saved the day all
     * belong to it. Everything lands in the archive and survives a restart.
     */
    recordDayResult: function(outcome) {
        const st = this.state.archive.stats ?? (this.state.archive.stats = {});
        const diff = this.difficultyKey();
        // Every counter takes the same route as in incrementStat: raise it,
        // then report it. The Steam layer knows a fixed list (STAT_NAMES) and
        // silently ignores the rest, so fields like survived_hard or ventSaves
        // reach the archive but not Steam. That is intended.
        const bump = (key) => {
            st[key] = (st[key] || 0) + 1;
            platform.stat(key, st[key]);
        };

        // The plain day counters stay day mode only, otherwise the archive's
        // "Arbeitstag" figures would silently include week days and no longer
        // match the per-weekday bars underneath them. Week days are recorded
        // through their own namespace (survived_week_*, see difficultyKey) and
        // the week itself through recordWeekResult().
        const dayMode = !this.state.week.active;

        if (outcome === 'survived') {
            if (dayMode) bump('daysSurvived');
            bump('survived_' + diff);
            if (this.friendless?.()) this.unlockAchievement('ach_hated');
            // The streak belongs to the day mode, like the counters above it.
            // A week has its own streak in recordWeekResult() - counted in
            // weeks, not in days, because that is the run the player finishes.
            if (dayMode) {
                st.streak = (st.streak || 0) + 1;
                if (st.streak > (st.streakBest || 0)) st.streakBest = st.streak;
            }
        } else {
            if (dayMode) {
                bump(outcome === 'rage' ? 'daysRageQuit' : 'daysFired');
                st.streak = 0;   // A streak ends where the day ends.
            }
        }

        // In week mode the two safety flags survive the nights (valve and
        // warning are weekly), so counting them per day would inflate the
        // stats - recordWeekResult() counts them once at the week's end,
        // into the week's own keys.
        if (!this.state.week.active) {
            if (this.state.rageWarningReceived) bump('ventSaves');
            if (this.state.chefWarningReceived) bump('warningsChef');
        }

        this.saveSystem();
    },

    incrementStat: function(key) {
        if (!this.state.archive.stats) {
            this.state.archive.stats = { daysStarted: 0, daysSurvived: 0, daysRageQuit: 0, daysFired: 0 };
        }
        this.state.archive.stats[key] = (this.state.archive.stats[key] || 0) + 1;
        this.saveSystem();
        platform.stat(key, this.state.archive.stats[key]);
    },

    addToArchive: function(type, id) {
        if(!this.state.archive[type].includes(id)) {
            this.state.archive[type].push(id);
            this.saveSystem(); 
        }
    },
    
    // Starts the game, honouring a saved default difficulty
    start: function() {
		this.playMusic('office');
        this.hideOverlay('intro-modal');

        // Knows the game from before the pixel look? Asked once, before all else.
        if (this.offerLook?.(() => this.start())) return;

        // Is there an interrupted DAY? Asking about it comes before the
        // difficulty picker, otherwise the first click would discard it.
        // A stored week is not offered here - it belongs to the other button.
        if (this.offerResume('day')) return;

        // Did the player pin a default difficulty? Read from state, which was
        // seeded from localStorage at boot - one place to ask, same as every
        // other setting.
        const defaultDiff = this.state.defaultDiff;
        
        if (defaultDiff !== 'ask') {
            // Skip the dialog and go straight in
            this.setDifficulty(defaultDiff);
        } else {
            // Otherwise show the picker
            const diffModal = document.getElementById('difficulty-modal');
            if(diffModal) {
                this.showOverlay(diffModal);
            } else {
                this.setDifficulty('normal'); // Fallback
            }
        }
    },

    /**
     * Offers to continue an interrupted run of the CHOSEN mode. Each mode
     * entry asks only about its own slot: clicking "Arbeitstag" with a
     * stored week (or the other way round) never shows the foreign save -
     * the other slot stays untouched and waits for its own button.
     * Returns true when the resume dialog is on screen.
     */
    offerResume: function(kind) {
        const resumeModal = document.getElementById('resume-modal');
        if (!resumeModal) return false;
        const info = document.getElementById('resume-info');

        if (kind === 'week') {
            const savedWeek = this.loadWeek();
            if (!savedWeek) return false;
            this._resumeKind = 'week';
            // Not `t`: that is the dictionary lookup imported at the top of
            // this file, and a local of the same name shadows it silently.
            const minutes = savedWeek.day?.time ?? 8 * 60;
            const clock = formatClock(minutes);
            const cfg = this.WEEK_DIFFS[savedWeek.week.level];
            // i18n-uses: week.day.mon, week.day.wed, week.day.fri
            const dayName = this.dayName(savedWeek.week.dayIndex - 1);
            if (info) info.textContent =
                tf('resume.week', { mode: t(`week.diff.${cfg.key}`), day: dayName, clock, tickets: savedWeek.day?.tickets ?? 0 });
            this.showOverlay(resumeModal);
            return true;
        }

        const saved = this.loadDay();
        if (!saved) return false;
        this._resumeKind = 'day';
        const clock = formatClock(saved.time);
        // The day mode names itself after a weekday, so the dictionary already
        // has the word - week.day.fri and friends, the same ones the week mode
        // uses. No second set for the same five days.
        const dayKey = saved.difficultyMult < 1.0 ? 'fri'
                     : saved.difficultyMult > 1.0 ? 'mon' : 'wed';
        if (info) info.textContent = tf('resume.day', {
            mode: t(`week.day.${dayKey}`), clock, tickets: saved.tickets ?? 0
        });
        this.showOverlay(resumeModal);
        return true;
    },

    /**
     * A run begins: its id, and its first day of what the house has to tell. A
     * week takes the next one every night, and the run after it goes on behind
     * the last (turn.js), so no two in a row show the same posts and notes.
     */
    newRun: function(week = false) {
        const { state } = this, at = mergeTurn(state.archive.turn);
        state.runId = Date.now();
        [state.turn, state.archive.turn] = takeTurn({ ...at, seed: at.seed || state.runId }, week);
    },

    /**
     * Applies the difficulty, then starts the day (or the tutorial).
     *
     * REPLACES the day rather than adjusting fields on it, the same way
     * softReset() does. Up to 6.0 it only set what the level itself changes,
     * and everything else stayed as it stood - so a day begun after another
     * one inherited its tickets and its stats. On easy and normal not a single
     * value was cleared; even hard carried laziness and the boss radar across,
     * because only tickets and aggro were named.
     *
     * That is why it bit after the TUTORIAL: whatever the lesson left behind
     * travelled into the day that followed it, and a Friday could open with a
     * ticket that Friday never issues.
     *
     * freshDay() derives tickets and excuses from the multiplier already -
     * 2 and 1 above 1.0, none and 3 below, none and 2 at it - which is exactly
     * what the three branches used to spell out by hand. One source, and a new
     * day field can no longer be forgotten here.
     */
    setDifficulty: function(level) {
        this.hideOverlay('difficulty-modal');
        
        // Lock the buttons for the half second of setup
        this.disableButtons(true);

        const mult = level === 'easy' ? 0.8 : level === 'hard' ? 1.25 : 1.0;

        // The session's version line is the one thing that outlives this:
        // init() writes it as the first entry of the SESSION, before any day
        // exists, and refreshBootLogEntry() relies on finding it again with
        // id 1. Clearing it here would leave the restamp with nothing to
        // stamp - so it is carried over by hand. And only it: the whole log
        // used to come along, so a second day started from the picker opened
        // with the first day's lines - which the end screen's log (7.1) would
        // then have shown as part of the new day.
        const { logEntries, lastLogMsg } = this.state;
        Object.assign(this.state, freshDay(mult), {
            logEntries: logEntries.filter(e => e?.id === 1), lastLogMsg
        });
        this.state.difficultyMult = mult;

        // The same seeding every other day-start path does (softReset,
        // softResetWeek, advanceWeekNight) - this one skipped it, so on every
        // picker-started day the team view's deltas computed against an empty
        // baseline (frozen at 0 all day), the diary could never name who
        // moved, and a fully blind day was not recorded as blind.
        this.state.repAtStart = { ...this.state.reputation };
        this.state.blindRun = this.state.blindStats && this.state.blindTickets;
        this.newRun();
        this.favoursForDay?.();
        this.startCurve?.();

        // i18n-uses: mode.easy, mode.normal, mode.hard
        if (level === 'easy')      this.log({ k: 'mode.easy' },   'text-green-400');
        else if (level === 'hard') this.log({ k: 'mode.hard' },   'text-red-500 font-bold');
        else                       this.log({ k: 'mode.normal' }, 'text-blue-400');

        this.updateUI();

        // Start the tutorial, delayed so the UI has finished rendering.
        //
        // Registered in DAY_TIMERS like every other pending step - the day
        // twin of the week picker's timer, which was converted in 6.1 and left
        // this one standing. Untracked, it survived clearDayTimers(): pick a
        // day, press Escape, restart inside half a second, and the orphan
        // fired reset() into the running boot. The morning screen was painted
        // over the boot animation, wiped by the boot's own reset(), and its
        // stat effect stood there unexplained.
        this.state.bootTimer = setTimeout(() => {
            this.state.bootTimer = null;
            // Read the flag straight from storage
            if (this.lesson && localStorage.getItem(this.KEYS.tutorialDone) !== 'true') {
                // Not played yet -> show the modal, the game waits for the click
                this.lesson.start();
            } else {
                // Already done or unavailable -> straight into the day
                this.reset();
            }
        }, 500);
    },
    
    reset: function() {
        // A chat is open and nobody has gone on from it: the button pressed
        // belongs to a screen the chat came over.
        if (this.state.currentPhoneEvent && this.state.activeEvent) return;
		this.playAudio('ui');
		
        // --- 1. PARTY LOOP (only once the gala is running) ---
        if (this.state.isPartyMode) {
            this.state.activeEvent = true;
            this.disableButtons(true);
            
            // Half an hour per station: twelve of them carry 17:00 to 23:00,
            // which is exactly where the finale sets it anyway.
            this.state.time = Math.min(
                PARTY_END,
                PARTY_START + this.state.partyProgress * PARTY_STEP
            );

            // After 12 stations the finale kicks in
            if (this.state.partyProgress >= PARTY_STATIONS) {
                let finaleId = 'party_finale_standard';
                if (this.state.al >= 100) finaleId = 'party_finale_rage';
                else if (this.state.fl >= 100) finaleId = 'party_finale_houdini';
                else if (this.state.al < 40 && this.state.fl < 40) finaleId = 'party_finale_hero';
                else if (this.state.fl >= 50 && this.state.al <= 60) finaleId = 'party_finale_gossip';
                
                // --- The finale happens at 23:00 ---
                this.state.time = PARTY_END;
                this.updateUI();
                
                this.renderTerminal(DB.party.find(e => e.id === finaleId), 'party');
            } else {
                // Which version of the hub shows depends on how far the
                // evening has come: arrival, peak, and the hour in which the
                // room slowly empties.
                const hub = DB.party.find(e => e.id === GALA_HUB);
                const staged = this.partyStageText(hub);
                this.renderTerminal(staged ? { ...hub, text: staged } : hub, 'party');
            }
            return;
        }

        // A queued ending outranks going idle. checkEndConditions can queue one
        // from a pass that did not build the button for it - a warning modal
        // dismissed on the same action that crossed 16:30 - and reset() was
        // the ONE continue action in the engine that never looked. Without
        // this the player got a free action after closing time, and a death
        // inside it was dropped on the floor.
        if (this.state.pendingEnd) { this.finishGame(); return; }

        // The diary, fetched at the START of the day although it is written at
        // the END of it (6.1).
        //
        // It is the one deferred pool with no ensure() at its call site:
        // buildDiary() reads DB.diary straight and falls back to a single line
        // if it is not there, silently. The other fourteen ask for themselves
        // when they are needed, so a warm-up that did not happen costs them a
        // moment and nothing else. This one has no such moment - by the time
        // the page is written the day is over. Asked for here, hours of play
        // ahead of the first reader, and deliberately not awaited: nothing on
        // the morning screen depends on it.
        ensure('diary').catch(() => { /* buildDiary falls back, as it always did */ });

        // --- TUTORIAL HOOK ---
        if (this.lesson?.isActive) {
            this.state.activeEvent = false;
            this.setTerminalIdle('halgerd');
            
            this.lesson.advance();
            return; // keeps mail, news and the morning mood out of the party
        }
        // -----------------------------------------------------------------
		
		// --- interception for the morning routines ---
		if (!this.state.morningMoodShown) {
            this.state.morningMoodShown = true;
            this.triggerMorningMood();
            return;
        }
        // -----------------------------------------
        // Somebody settles an account before the day begins (8.1).
        if (this.billDue?.()) { this.openBill(); return; }

        this.playMusic('office');
        this.updatePresence('system');

        this.state.activeEvent = false;
        this.disableButtons(false);
        this.setTerminalIdle();
        // The first favour of a career is explained where it can be redeemed.
        this.explainFavours?.();

        this.checkRandomEmail();
        this.checkForNews(); // news only fires while idle
    },

    // Instant restart without a page reload
    // Stops every per-day timer and nulls the handle. Nulling matters: an
    // expired handle is still truthy, and triggerEmail() reads it as "a timer
    // is already running" and stops scheduling mail for the rest of the day.
    clearDayTimers: function() {
        for (const key of DAY_TIMERS) {
            clearTimeout(this.state[key]);
            clearInterval(this.state[key]);
            this.state[key] = null;
        }
        // The headline goes with the clock that would have taken it down, or
        // it stands until the next day: an empty strip over the end screen.
        this.state.activeNews = null;
    },

    // Restarts the workday without touching settings, archive or difficulty.
    /**
     * Back to the title screen, so the player can pick the other mode without
     * reloading the page or restarting the app.
     *
     * The run is not thrown away: saveDay() routes to the week slot while a
     * week runs, so the intro's mode buttons offer to continue exactly where
     * this left off. Only an open event or a pending ending refuses to save,
     * which is the same rule the resume dialog has always followed.
     *
     * A reload rather than a hand-written teardown: the day owns timers,
     * overlays, the phone and (in week mode) the calendar. Unwinding all of
     * that by hand is where stale state creeps in - the end screen's restart
     * button takes the same route for the same reason.
     */
    returnToMenu: function() {
        this.saveDay();
        this.clearDayTimers();
        this.stopMusic(0);   // the page reloads immediately, a fade would be cut off anyway
        location.reload();
    },

    softReset: function() {
        // A running week must not be wiped by a day reset - freshDay() would
        // silently destroy the carried backpack and the whole run. The week
        // restarts from its last checkpoint instead.
        if (this.state.week.active) { this.softResetWeek(); return; }

        this.dropFilm?.();
        this.stopMusic();
        this.clearDayTimers();

        // Close every menu
        this.closeSettings();
        this.dismissModal();

        // Replace the whole day rather than resetting fields one by one, so a
        // newly added field can never be forgotten here.
        Object.assign(this.state, freshDay(this.state.difficultyMult));

        // Only someone flying blind from eight is flying blind. Hiding the
        // readouts later means having watched the morning with full sight -
        // that does not count.
        this.state.blindRun = this.state.blindStats && this.state.blindTickets;

        // After the day is replaced: reputation comes from the archive and
        // persists, so this records where it stood at the start of today.
        this.state.repAtStart = { ...this.state.reputation };
        this.newRun();
        this.favoursForDay?.();
        this.startCurve?.();

        // A new day replaces any saved progress.
        this.clearDay();

        // Reset the ticker header immediately
        this.renderHeader();
        
        // Clean up phone, mail and log
        // hideOverlay, not a raw classList: showOverlay registered the mail as
        // a scroll-lock holder, and only hideOverlay releases it. Left in the
        // set, body keeps overflow-hidden - which is exactly what both hotkey
        // branches test, so Q/W/E/R and 1/2/3 stayed dead for the session.
        this.hideOverlay('email-modal');
        // Back to standby; PhoneView.svelte follows the state.
        this.state.phone = { open: false, notification: false, appName: '', messages: [], options: [], node: null };
        
        // The log array is part of freshDay(), so it was already emptied
        // above along with the rest of the day.
        this.log({ k: 'log.systemRestart' }, "text-blue-400");
        
        // Restart through the normal morning path
        this.updateUI();
        
        // --- Boot-Sequenz dazwischenschalten ---
        this.playBootSequence(() => {
            this.reset(); // the new day starts only after the boot sequence
        });
    },

    checkAchievements: function() {
        // Every check that reads the clock reads the WORKING DAY's. The gala
        // runs its own from 17:00 and starts all three stats at 0, so on the
        // first choice of the evening Ninja, Zen Master and Swot - radar
        // under 10 after 14:00, no aggro at 15:00, hardly any laziness by
        // 16:00 - were all true and went to Steam, whatever the day had been.
        // The checks without a clock stay: 80 laziness or 95 aggro at the
        // party is the evening's own doing.
        const workday = !this.state.isPartyMode;

        // --- PLAYSTYLE: EXTREMES ---

        // 1. 'Der Asket' (no coffee) - from 16:00
        // Rewards enduring the aggro without help
        if(workday && this.state.time > 16*60 && this.state.coffeeConsumed === 0 && !this.hasAch('ach_ascetic')) {
            this.unlockAchievement('ach_ascetic');
        }

        // 2. CAFFEINE OVERLOAD (too much coffee)
        // Raised to 8 - roughly one trip to the machine per hour
        if(this.state.coffeeConsumed >= 8 && !this.hasAch('ach_coffee')) {
            this.unlockAchievement('ach_coffee');
        }

        // 3. GHOSTING (ignoring mails)
        // Raised to 5 - genuinely dangerous for the radar value
        if(this.state.emailsIgnored >= 5 && !this.hasAch('ach_ignore')) {
            this.unlockAchievement('ach_ignore');
        }

        // 4. BLACK HOLE (full inventory)
        // Set to 8 - you have to hoard even the junk
        if(this.state.inventory.length >= 5 && !this.hasAch('ach_hoarder')) {
            this.unlockAchievement('ach_hoarder');
        }

        // --- STAT THRESHOLDS ---
        // No upper bound: the 80-99 window could be jumped in one clamped
        // step (79 plus a big l lands on 100), and the laziest possible
        // playstyle - pinned at 100 all afternoon - never earned the badge
        // that describes it.
        if(this.state.fl >= 80 && !this.hasAch('ach_lazy')) {
            this.unlockAchievement('ach_lazy');
        }
        
        if (this.state.al >= 95 && !this.hasAch('ach_rage')) { // raised to 95% - riskier
            this.unlockAchievement('ach_rage');
        }

        // --- ITEM SETS ---
        
        // MACGYVER (needs tape, screwdriver, cable, manual)
        //
        // 'cable' was 'kabel' until 6.0, when the German item ids went
        // English. The rename reached data_items.js and not this line, so the
        // set could never be complete and the achievement was unreachable for
        // four releases. lint-data section 2d5 holds these ids against the
        // stock now.
        const tools = ['tape', 'screw', 'cable', 'manual'];
        const hasAllTools = tools.every(toolId => this.state.inventory.find(i => i.id === toolId));
        if(hasAllTools && !this.hasAch('ach_macgyver')) {
            this.unlockAchievement('ach_macgyver');
        }
        
        // MILLIONAIRE
        if(this.state.inventory.find(i => i.id === 'black_card') && !this.hasAch('ach_rich')) {
            this.unlockAchievement('ach_rich');
        }
        
        // MR ROBOT
        if(this.state.inventory.find(i => i.id === 'admin_pw') && !this.hasAch('ach_hacker')) {
            this.unlockAchievement('ach_hacker');
        }

        if(this.state.inventory.find(i => i.id === 'contract') && !this.hasAch('ach_wolf')) {
            this.unlockAchievement('ach_wolf');
        }

        // --- LATE GAME CHALLENGES (time dependent) ---
        
        // NINJA (secretly lazy) - from 14:00
        if(workday && this.state.time > 14*60 && this.state.cr < 10 && !this.hasAch('ach_ninja')) {
            this.unlockAchievement('ach_ninja');
        }

        // 'Zen Meister' (no anger) - from 15:00
        if(workday && this.state.time >= 15*60 && this.state.al === 0 && !this.hasAch('ach_zen')) {
            this.unlockAchievement('ach_zen');
        }

        // EMPLOYEE OF THE MONTH (anti-lazy) - from 16:00
        if (workday && this.state.time > 16*60 && this.state.fl <= 5 && !this.hasAch('ach_workaholic')) {
            this.unlockAchievement('ach_workaholic');
        }

        // Exactly 9 tickets, one below the limit. One more call would end it.
        // `>= 9`, not `=== 9`: advanceClock can book two or three half-hour
        // boundaries in one option, so from eight tickets a long action lands
        // on ten and the nine is never observed - the pile went through it all
        // the same. checkAchievements runs before checkEndConditions, so the
        // badge is still awarded on the action that ends the day.
        if (workday && this.state.time >= 975 && this.state.tickets >= 9 && !this.hasAch('ach_risk')) {
            this.unlockAchievement('ach_risk');
        }

        // INBOX ZERO - Ab 16:20
        if (workday && this.state.time >= 980 && this.state.tickets === 0 && !this.hasAch('ach_clean')) {
            this.unlockAchievement('ach_clean');
        }

        // 'Tanz auf dem Vulkan' (high-risk survival) - from 16:20
        if (workday && this.state.time >= 980 && this.state.al >= 90 && this.state.cr >= 90 && !this.hasAch('ach_survivor')) {
            this.unlockAchievement('ach_survivor');
        }
        
        // CHARACTER QUESTS
        if(this.state.inventory.find(i => i.id === 'kevin_ram') && !this.hasAch('ach_mentor')) {
            this.unlockAchievement('ach_mentor');
        }

        if(this.state.inventory.find(i => i.id === 'golden_stapler') && !this.hasAch('ach_ally')) {
            this.unlockAchievement('ach_ally');
        }

        if(this.state.inventory.find(i => i.id === 'master_key') && !this.hasAch('ach_keymaster')) {
            this.unlockAchievement('ach_keymaster');
        }

        if(this.state.inventory.find(i => i.id === 'mixtape') && !this.hasAch('ach_rockstar')) {
            this.unlockAchievement('ach_rockstar');
        }

        if(this.state.inventory.find(i => i.id === 'scotch_bottle') && !this.hasAch('ach_closer')) {
            this.unlockAchievement('ach_closer');
        }

        if(this.state.inventory.find(i => i.id === 'cat_pic') && !this.hasAch('ach_cat_whisperer')) {
            this.unlockAchievement('ach_cat_whisperer');
        }

        if(this.state.inventory.find(i => i.id === 'corp_chronicles') && !this.hasAch('ach_lore')) {
            this.unlockAchievement('ach_lore');
        }
    },

    hasAch: function(id) { return this.state.achievements.includes(id); },

    /**
     * The result on screen has set off the valve or the written warning: Frau
     * Elster cannot cancel it any more. Usually both go off before the result
     * stands (resolveTerminal asks); behind the ticket notice they come later.
     */
    sealResult: function() {
        const r = this.state.terminal?.result;
        if (r?.undo) this.state.terminal.result = { ...r, undo: null };
    },

    /**
     * Awards an achievement.
     *
     * Takes the id ALONE (6.0). Until then every call site passed the title and
     * the description as well, which meant 27 German strings lived in the
     * engine while data_achievements.js described the same 27 achievements -
     * and eighteen of them had drifted apart, unnoticed, because nothing
     * compares a toast against an archive entry.
     *
     * The split that survived the clean-up is a real one and is now in the data
     * file: `desc` describes the achievement for the archive and names the
     * condition, `toast` is the moment it is earned and may be shorter or
     * funnier. Where an achievement has no `toast`, the description does both.
     */
    unlockAchievement: function(id) {
        const entry = (DB.achievements ?? []).find(a => a.id === id);
        if (!entry) {
            // A typo in an id used to award a nameless achievement; now it is
            // visible. lint-data.mjs checks the same thing before the build.
            console.warn(`Unknown achievement id: ${id}`);
            return;
        }
        const title = `${entry.icon ?? ''} ${entry.title}`.trim();
        const text  = entry.toast ?? entry.desc;
        // 1. Session check: already earned during THIS run?
        // If so, bail out immediately - stops it spamming inside the loop
        if (this.state.achievements.includes(id)) {
            return;
        }

        // 2. Archive check: earned before? And if so, on which difficulty?
        
        // Current difficulty as a number (1 easy, 2 normal, 3 hard)
        // difficultyTier() maps both modes onto 1/2/3 (day: Freitag/Mittwoch/
        // Montag, week: Erholt/Genervt/Urlaubsreif) - same historical values.
        let currentDiffVal = this.difficultyTier();

        // Pull the stored difficulty
        let savedDiffVal = 0; // 0 = never achieved yet
        
        // Guard against a malformed archive
        if (this.state.archive && this.state.archive.achievements && this.state.archive.achievements.includes(id)) {
            let savedDiffName = "easy";
            // Was a difficulty recorded?
            if (this.state.archive.achievementDiffs) {
                savedDiffName = this.state.archive.achievementDiffs[id] || "easy";
            }
            
            // Map the name onto a comparable number
            if (savedDiffName === "normal") savedDiffVal = 2;
            else if (savedDiffName === "hard") savedDiffVal = 3;
            else savedDiffVal = 1; 
        }

        // Only notify when new (0) or better than before
        let isNewOrBetter = (savedDiffVal === 0) || (currentDiffVal > savedDiffVal);

        // Record it for this session so check 1 catches it on the next frame
        this.state.achievements.push(id);
        // The id, not the words: the end screen resolves it at render time,
        // so a saved day carries no language with it.
        this.state.achievedIds.push(id);

        // Always report it, even when the local archive already knows the
        // achievement — the backend may be out of sync with this machine.
        platform.achievement(id);

        // Feedback (log and toast) only for a new entry or an upgrade
        if (isNewOrBetter) {
            
            // Prepare the log line. A RECIPE, not a sentence - the title comes
            // out of the achievement tree and the tier out of the dictionary,
            // so both are recorded as identities and rendered by whoever draws
            // the line. See engine/recipe.js.
            const titleRef = { ref: { i: id, path: ['title'] } };
            let logLine = { k: 'achievement.log.unlocked', v: { title: titleRef } };
            let logColor = "text-yellow-400 font-bold"; // Standard Gold
            // A RECIPE, exactly like the log line four lines below it - the
            // toast used to hold the finished words, so a language switch
            // inside its four to seven seconds left it standing in the old
            // language while the log entry underneath it changed.
            let toastDesc = { ref: { i: id, path: [entry.toast ? 'toast' : 'desc'] } };

            // Upgrade case, e.g. easy -> hard
            let isUpgrade = false;
            if (savedDiffVal > 0) {
                // The tiers are named after the day mode's weekdays, but a week
                // run earns them too - there the names are Miller's condition.
                // Both sets already label the two difficulty pickers, so they
                // are read from there instead of spelled out a second time:
                // written twice, they drift, and nothing would report it.
                // Upper case is the log line's own doing, not the label's.
                // i18n-uses: diff.easy.name, diff.normal.name, diff.hard.name
                // i18n-uses: week.diff.easy, week.diff.normal, week.diff.hard
                const dayKeys  = ["", "diff.easy.name", "diff.normal.name", "diff.hard.name"];
                const weekKeys = ["", "week.diff.easy", "week.diff.normal", "week.diff.hard"];
                const tierKey = (this.state.week.active ? weekKeys : dayKeys)[currentDiffVal];
                const tier = t(tierKey).toUpperCase();
                isUpgrade = true;
                logLine = { k: 'achievement.log.upgraded',
                            v: { title: titleRef, tier: { k: tierKey, up: true } } };
                logColor = "text-purple-400 font-bold"; // Upgrade Lila
                toastDesc = { k: 'achievement.upgradedTo', v: { tier: { k: tierKey, up: true } } };
            }

            // A. Write the log line
            this.log(logLine, logColor);

            // B. Show the toast
            // Rendered by components/AchievementToasts.svelte.
            this.showToast({ title: titleRef, desc: toastDesc, upgrade: isUpgrade, img: entry.img });
        }

        // 3. Always persist in the background, in case this was an upgrade
        this.saveAchievementToArchive(id, currentDiffVal);
    },

    /**
     * Puts one toast on the stack and takes it off again later. Three things
     * here are about SEVERAL toasts at once, which happens whenever one long
     * action crosses more than one achievement gate - a 90-minute lunch from
     * 14:30 lands on 16:00 and can earn Ninja, Zen and Employee of the Month
     * in a single click:
     *
     *  - toasts that arrive within a burst fly in one after the other, 300 ms
     *    apart, instead of appearing as one block;
     *  - a toast stays a second longer for every other toast already showing,
     *    four seconds alone and never more than seven - three titles and three
     *    descriptions need more than one's reading time;
     *  - the component animates the remaining toasts into place when one
     *    leaves (animate:flip), so the stack slides instead of jumping.
     *
     * The stack itself was always correct: a flex column, no overlap, and four
     * high fits on a phone. Measured 19/08/2026 before this was written.
     */
    TOAST_LIFE_MS: 4000,
    TOAST_LIFE_PER_NEIGHBOUR_MS: 1000,
    TOAST_LIFE_MAX_MS: 7000,
    TOAST_STAGGER_MS: 300,

    showToast: function({ title, desc, upgrade = false, img = null }) {
        const id = this._toastId = (this._toastId || 0) + 1;

        // A burst is everything that arrives within one stagger step of the
        // previous toast's scheduled entry. The first of a burst shows at once.
        const now = Date.now();
        const lastDue = this._toastLastDue ?? 0;
        const delay = now < lastDue + this.TOAST_STAGGER_MS
            ? Math.max(0, lastDue + this.TOAST_STAGGER_MS - now)
            : 0;
        this._toastLastDue = now + delay;

        const show = () => {
            // not over the day's film: it waits for the window behind it
            if (this.state.film) { setTimeout(show, 500); return; }
            const neighbours = this.state.toasts.length;
            this.state.toasts.push({ id, title, desc, upgrade, img });
            const life = Math.min(this.TOAST_LIFE_MAX_MS,
                                  this.TOAST_LIFE_MS + neighbours * this.TOAST_LIFE_PER_NEIGHBOUR_MS);
            setTimeout(() => {
                const k = this.state.toasts.findIndex(t => t.id === id);
                if (k > -1) this.state.toasts.splice(k, 1);
            }, life);   // Svelte plays the exit animation after this
        };
        if (delay > 0) setTimeout(show, delay); else show();
    },

    // Stores an achievement together with the difficulty it was earned on
    saveAchievementToArchive: function(id, currentDiffVal) {
        // Make sure the structures exist
        if (!this.state.archive.achievements) this.state.archive.achievements = [];
        if (!this.state.archive.achievementDiffs) this.state.archive.achievementDiffs = {};

        // Number back to name
        let diffName = "easy";
        if (currentDiffVal === 2) diffName = "normal";
        if (currentDiffVal === 3) diffName = "hard";

        // What is on record?
        let savedDiffName = this.state.archive.achievementDiffs[id] || "none";
        let savedDiffVal = 0;
        if (savedDiffName === "easy") savedDiffVal = 1;
        if (savedDiffName === "normal") savedDiffVal = 2;
        if (savedDiffName === "hard") savedDiffVal = 3;

        // Write when new or better
        if (!this.state.archive.achievements.includes(id) || currentDiffVal > savedDiffVal) {
            
            if (!this.state.archive.achievements.includes(id)) {
                this.state.archive.achievements.push(id);
            }
            
            this.state.archive.achievementDiffs[id] = diffName;
            this.saveSystem(); // LocalStorage Update
        }
    },
    
    // Builds the end-of-day report card.
    //
    // Used to be inlined at the top of checkEndConditions(), which runs from
    // updateUI() after every single action - so this HTML was assembled dozens
    // of times per day and thrown away every time. Now it is only called from
    // the branches that actually show it.

    // Runs from updateUI() after every action, so it stays cheap: no report is
    // built until a branch actually needs one.
    /**
     * Where the two safety valves reset to, per weekday. Used to sit in
     * checkEndConditions twice, word for word.
     */
    valveResetValue: function() {
        const tier = this.difficultyTier();               // week-aware, see engine_week.js
        if (tier === 1) return 30;                        // easy tier: "Freitag" / "Erholt"
        if (tier === 3) return 60;                        // hard tier: "Montag" / "Urlaubsreif"
        return 50;                                        // normal tier: "Mittwoch" / "Genervt"
    },

    /**
     * Queues up an end of day.
     *
     * The four endings only differed in title, line and cause - the sequence
     * was the same all four times. finishGame() picks it up later, and books
     * it: whoever closes the game on this last result comes back to the moment
     * before it, and booked here the day counted twice (up to 8.0).
     *
     * Title and lead arrive as RECIPES, not as sentences (6.1). The end screen
     * is the one screen a player holds still and reads, so it is the last place
     * that may store rendered prose - see src/engine/recipe.js and
     * components/EndModal.svelte, which resolves both on the way to the screen.
     */
    queueEnd: function({ title, lead, cause, outcome, diaryKey, isWin }) {
        this.state.pendingEnd = { title, lead, cause, isWin, outcome, diaryKey };
    },

    /**
     * The aggro valve: once a day you can let off steam, after that it is
     * over. Returns true when the day carries on.
     */
    openRageValve: function() {
        if (this.state.rageWarningReceived) return false;

        this.state.rageWarningReceived = true;
        this.sealResult();
        const resetTo = this.valveResetValue();
        this.state.al = resetTo;
        // Two points: the peak and the reset right after it, so the curve on
        // the end screen drops vertically instead of sloping.
        this.recordStatPoint();

        const texts = DB.special.valveTexts.rage;
        const drawn = Math.floor(Math.random() * texts.length);
        const line = texts[drawn];
        this.log({ ref: { p: 'special', path: ['valveTexts', 'rage', drawn] } }, 'text-orange-400 font-bold', true);
        let warningText = tf('valve.rage', { text: line, value: resetTo });
        if (this.difficultyTier() === 3) warningText += ' ' + t('valve.rage.hard');

        this.showModal(t('valve.rage.title'), warningText, false, 'rage');
        // The drawn line alone, not the window's sentence around it: that one
        // carries the reset value, and a number cannot be recorded. Spoken
        // through the window's door - the result of the same click is held
        // behind this box until it closes (engine_voice.narrate).
        this.narrateWindow(line, 'valves');
        return true;
    },

    /**
     * The written warning: same principle for the boss radar.
     * Returns true when the day carries on.
     */
    issueChefWarning: function() {
        if (this.state.chefWarningReceived) return false;

        this.state.chefWarningReceived = true;
        this.sealResult();
        const resetTo = this.valveResetValue();
        this.state.cr = resetTo;
        this.recordStatPoint();

        const texts = DB.special.valveTexts.chef;
        const drawn = Math.floor(Math.random() * texts.length);
        const line = texts[drawn];
        this.log({ ref: { p: 'special', path: ['valveTexts', 'chef', drawn] } }, 'text-red-500 font-bold', true);
        let warningText = tf('valve.chef', { text: line, value: resetTo });
        if (this.difficultyTier() === 3) warningText += ' ' + t('valve.chef.hard');

        this.showModal(t('valve.chef.title'), warningText, false);
        this.narrateWindow(line, 'valves');   // see openRageValve
        return true;
    },

    /**
     * The gala: one evening, and once per career.
     *
     * Up to 6.1 this asked for the eight badges AT THE TIER being played and
     * fired once per tier - kindly meant, so the evening could be reached
     * three times. Two facts made that a bad bargain. The evening is IDENTICAL
     * on all three tiers (diffStr only ever picked the flag and one log line),
     * so the reward for re-earning eight quest chains on a harder day was the
     * evening you had already seen. And because a badge records its BEST tier,
     * anyone playing mixed difficulties ended up with eight badges spread over
     * three tiers and no complete tier at all: all of the work, no invitation,
     * and nothing on screen to say why.
     *
     * So the eight count wherever they were earned. Better one gala that is
     * actually reached than three that are not.
     */
    partyInvitation: function() {
        const unlocked = this.state.archive.achievements ?? [];
        if (!PARTY_BADGES.every(id => unlocked.includes(id))) return null;
        if (localStorage.getItem(this.KEYS.partyPlayed) === 'true') return null;
        return { isParty: true, partyKey: this.KEYS.partyPlayed };
    },

    /** Removes what an older version stored and nothing reads (RETIRED_KEYS). */
    dropRetiredKeys: function() {
        for (const key of RETIRED_KEYS) {
            try { localStorage.removeItem(key); } catch { /* unreadable storage: nothing to drop */ }
        }
    },

    /**
     * Carries the three 6.1 gala flags onto the single one. Runs at boot after
     * the cloud has had its say - an old payload may have just written a
     * legacy flag, and whoever has seen the evening is not sent to it again.
     */
    migratePartyFlag: function() {
        try {
            if (localStorage.getItem(this.KEYS.partyPlayed) === 'true') return;
            if (LEGACY_PARTY_KEYS.some(k => localStorage.getItem(k) === 'true')) {
                localStorage.setItem(this.KEYS.partyPlayed, 'true');
            }
        } catch { /* unreadable storage: offered once more, no harm done */ }
    },

    /**
     * Checks after every action whether the workday is over.
     *
     * The order is deliberate: a meltdown beats the ticket collapse, the
     * ticket collapse beats clocking off, and the boss comes last - reaching
     * half past four with a full radar means you earned it.
     */
    checkEndConditions: function() {
        if (this.state.isPartyMode) return;
        // An ending is already queued - checking again would duplicate it
        if (this.state.pendingEnd) return;
        // An answered mail stands over everything (7.1), so what the answer
        // led to waits until it is closed - closeEmail() runs this chain
        // again. Shown at once, a written warning opened BEHIND the mail and
        // read its line out over the outcome the player was still reading.
        if (this.state.isEmailOpen && this.state.emailOutcome) return;

        // One box at a time, and nothing gets lost.
        //
        // Two rules shape this chain since 6.1.1. First: an ending queued on
        // ANY pass is shown - reset() checks pendingEnd, so the old failure
        // (the warning ate the pass, closing it queued the end, and the
        // WEITER button then dropped it on the floor) cannot happen. Second:
        // a branch that shows a modal ends the pass - showModal owns a single
        // box, and letting the chain run on painted the chef warning straight
        // over the rage valve's explanation when one action crossed both
        // thresholds. Closing any modal re-runs this chain (closeModal ->
        // updateUI), so the boxes come one after the other and the ending
        // arrives last. Ranking unchanged: rage > tickets > clock > radar.

        // A. AUSRASTER
        if (this.state.al >= 100) {
            if (this.openRageValve()) return;      // rescued - the valve box has the stage
            this.queueEnd({
                title: { k: 'end.rageTitle' },
                lead: this.weekFailLead({ k: 'end.rageQuit' }),
                cause: "rage", outcome: "rage", diaryKey: "RAGE", isWin: false
            });
            return;
        }
        // B. TICKET-LAWINE
        if (this.state.tickets >= 10) {
            this.queueEnd({
                title: { k: 'end.firedTitle' },
                lead: this.weekFailLead({ k: 'end.ticketsLead' }),
                cause: "tickets", outcome: "tickets", diaryKey: "TICKETS", isWin: false
            });
            return;
        }
        // C. Early warning at seven tickets. A notice, not an ending - but it
        // holds the stage like one; the re-check on closing carries on here.
        if (this.state.tickets >= 7 && !this.state.ticketWarning) {
            this.state.ticketWarning = true;
            this.showModal(t('warning.title'), t('warning.ticketJam'), false);
            return;
        }
        // D. CLOCKING OFF - or the gala, when everything for it is in place
        if (this.state.time >= 16 * 60 + 30) {
            // Week mode: Monday to Thursday end in a night, Friday ends the
            // run. The gala never fires mid-week; Friday's gala returns
            // together with the meeting finale (v5.0, package 3).
            if (this.state.week.active) {
                // Friday's meeting outranks the clock. A four-hour option can
                // carry 14:00 past 16:30 in one go, and the week would then
                // end without its finale ever happening. The button offers the
                // meeting instead; the next check ends the week right after.
                if (this.state.week.dayIndex === 5 && !this.state.meetingDone) return;

                if (this.state.week.dayIndex < 5) {
                    this.queueNightEnd();
                } else {
                    // Friday: the gala fires like it always did - but it was
                    // announced in the meeting, so only after it (design 8.1).
                    if (this.state.meetingDone) {
                        const party = this.partyInvitation();
                        if (party) { this.state.pendingEnd = party; return; }
                    }
                    this.queueEnd({
                        title: { k: 'end.weekTitle' },
                        lead: { k: 'end.weekLead' },
                        cause: "time", outcome: "survived", diaryKey: "WIN", isWin: true
                    });
                }
                return;
            }

            const party = this.partyInvitation();
            if (party) { this.state.pendingEnd = party; return; }

            this.queueEnd({
                title: { k: 'end.dayTitle' },
                lead: { k: 'end.dayLead' },
                cause: "time", outcome: "survived", diaryKey: "WIN", isWin: true
            });
            return;
        }
        // E. CHEF-RADAR
        if (this.state.cr >= 100) {
            if (this.issueChefWarning()) return;
            this.queueEnd({
                title: { k: 'end.firedTitle' },
                lead: this.weekFailLead({ k: 'end.firedLead' }),
                cause: "chef", outcome: "chef", diaryKey: "FIRED", isWin: false
            });
        }
    },
    
    /**
     * The day is over: take the music away and let the screen be read.
     *
     * All three endings used to switch BACK to office music here - the point
     * being to leave the boss or gala track behind. But what follows is a
     * reading moment: the day report, the curve, the diary page, or the
     * night's carry-over. Silence after the noise carries that better than
     * any track, and it costs nothing. The music returns by itself on the
     * way out: the night through continueWeekNight, both endings through the
     * reload the end screen's button performs.
     *
     * Without the fade, deliberately, and for the reason toggleMusic gives at
     * length: a fade leaves the track unpaused, playMusic() returns early on
     * a still-audible track, and the fade's callback then pauses it - so a
     * player who clicks on within the fade window would get silence for the
     * rest of the run. A hard cut cannot race anything, and at the end of a
     * working day it is the better beat anyway.
     */
    silenceForTheScreen: function() {
        this.stopMusic(0);
    },

	finishGame: function() {
        // A day can end while a mail is open (the chat's read-timer finishes
        // the day, a boss timeout resolves) - the modal then stood stranded
        // over the end screen with no countdown running, and answering it
        // wrote stats into the finished day. Closed the way the boss fight
        // closes it before rendering.
        if (this.state.isEmailOpen) {
            this.stageMail?.('close');
            if (this.state.emailTimer) { clearTimeout(this.state.emailTimer); this.state.emailTimer = null; }
            const emailModal = document.getElementById('email-modal');
            if (emailModal) this.hideOverlay(emailModal);
            this.state.isEmailOpen = false;
            this.state.emailOutcome = null;
        }

        // The pixel stage plays its evening on its own clock. Not before the
        // gala: the game's goes on there, and off it the stage could never
        // catch up with 17:00 (jumpStage worked at it for up to 14 s).
        if (!this.state.pendingEnd?.isParty) this.stageEndDay?.();

        // The day's windows the same way (6.3): intranet, noticeboard,
        // chronicle, vending machine and the excuse. A mail answered over one
        // of them at 16:25 ended the day from up there, and each window was
        // still open the next morning. See engine_ui.closeDayWindows.
        this.closeDayWindows();
        // And the voice, which would otherwise read the last result of the day
        // over the night screen: the end screens are overlays of their own and
        // none of them is on the over-terminal list.
        this.hushNarration();
        // The radio as well - the end screen is no quiet moment.
        this.cutRadio?.();

        if (this.state.pendingEnd) {
            const end = this.state.pendingEnd;
            
            if (end.isParty) {
                this.startParty();
                return;
            }

            // Monday to Thursday in a week: the day ends in a night, not in
            // an end screen. The run carries on tomorrow.
            if (end.isNight) {
                this.silenceForTheScreen();
                this.clearDayTimers();
                this.state.emailPending = false;
                end.diary = this.keepPage?.(end.diary) ?? end.diary;
                this.showNightScreen(end);
                this.state.pendingEnd = null;
                // The natural place to stop for today, so the day is saved as
                // it ended: up to 8.0 whoever closed the game here was back
                // before its last event. resumeWeek() leads here again.
                this.saveWeek(true);
                this.syncRun(true);
                return;
            }

            // Booked now that the player has read the last result, and the
            // diary after it: the page counts today into the streak.
            if (end.outcome) {
                this.recordDayResult(end.outcome);
                end.diary = this.generateDiaryEntry(end.diaryKey);
                end.diary = this.keepPage?.(end.diary) ?? end.diary;
            }

            // Any real ending while a week runs ends the WEEK - win on
            // Friday, fail on any day, always with the week balance sheet.
            if (this.state.week.active) {
                this.silenceForTheScreen();
                this.clearDayTimers();
                this.state.emailPending = false;
                this.finishWeek(end);
                this.state.pendingEnd = null;
                return;
            }
            
            this.silenceForTheScreen();
            
            // Freeze every background activity once the day is really over
            this.clearDayTimers();
            this.state.emailPending = false;
            
            // Who helped and who did not, for the film; the rest waits for tomorrow.
            this.keepFavours?.(end);

            // To its board first: the figures are the state's at this moment,
            // and the day is over. See engine_scores.
            this.submitDayScore(!!end.isWin, end.cause);

            // The day is over, the saved progress can go - out of the cloud
            // file as well, or the next start finds it there.
            this.clearDay();
            this.syncRun(true);
            this.state.pendingEnd = null; // Reset
            // Everything is booked: the day's film (8.1), then its window.
            if (end.isWin && this.filmWanted?.()) this.playFilm(() => this.showEnd(end));
            else this.showEnd(end);
        }
    },
    
    // async: the party pool is only fetched when the finale actually happens,
    // which most players never reach.
    startParty: async function() {
        // Claim the marker BEFORE the await: with a cold pool the fetch
        // suspends here, and a double-click (or a restart during the load,
        // which nulls pendingEnd through freshDay) let the continuation
        // dereference null - the party half-started on a day that no longer
        // existed and then threw. Claiming first makes the second caller a
        // no-op, and the null check covers the reset case.
        const endData = this.state.pendingEnd;
        if (!endData?.partyKey) return;
        this.state.pendingEnd = null; // clear the marker

        try { await ensure('party'); }
        catch {
            // The claim rolls BACK on a failed fetch. Claimed and not
            // restored, one offline blip ate the marker and the pink
            // FEIERABEND button clicked into nothing for the rest of the
            // run - the claim protects against a double click, the rollback
            // keeps the button alive for a retry.
            this.state.pendingEnd = endData;
            this.log({ k: 'log.halgerd.loadFailed' }, "text-red-500");
            return;
        }
        if (this.state.isPartyMode) return;   // a second continuation lost the race

        // The one end path that did not do what finishGame does. A chain or
        // delay timer can drop a mail over the pink result screen, and the
        // confirm key reaches the button behind it - the gala then began under
        // an open mail whose countdown clearDayTimers() had just killed.
        if (this.state.isEmailOpen) {
            this.stageMail?.('close');
            if (this.state.emailTimer) { clearTimeout(this.state.emailTimer); this.state.emailTimer = null; }
            this.hideOverlay('email-modal');
            this.state.isEmailOpen = false;
            this.state.emailOutcome = null;
        }
        this.playAudio('ui');

        // The day's last figures, before the two lines below wipe them: the
        // run is scored on these when the evening ends. See closingFigures in
        // engine_state.
        const s = this.state;
        s.closingFigures = { time: s.time, tickets: s.tickets, fl: s.fl, al: s.al, cr: s.cr };

        // Switch into party mode. The radio is the office's, not the
        // evening's (engine_radio.js): a spot still on air ends here.
        this.state.isPartyMode = true;
        this.cutRadio?.();
        this.state.partyProgress = 0;

        // The evening starts at 17:00 and reaches 23:00 at the finale. The
        // clock in the header is the progress bar: it is already there, it
        // belongs to the fiction, and it tells the player the evening is
        // going somewhere without anyone having to write "station 7 of 12".
        this.state.time = PARTY_START;
        this.state.currentPartyKey = endData.partyKey; 
        
        // The party starts from a clean slate
        this.state.al = 0;
        this.state.fl = 0;
        this.state.cr = 0;
        
        // Kill everything still running from the workday
        this.clearDayTimers();
        this.state.emailPending = false;
        
        this.log('SYSTEM OVERRIDE: GALA', "text-pink-500 font-bold");
		
		// ---> START THE GALA MUSIC <---
        this.playMusic('gala');
        this.updatePresence('party');
        
        // And the trap closes: render the opening party event. Coming out of
        // a week the gala is the end of five days, not of one - one line is
        // enough to tie the two modes together.
        const opening = DB.party.find(e => e.id === 'party_start');
        if (opening && this.state.week.active) {
            this.renderTerminal({
                ...opening,
                text: t('party.weekIntro') + '\n\n' + opening.text
            }, 'party');
        } else {
            this.renderTerminal(opening, 'party');
        }
    },
    
    // --- SPEICHERSTAND EXPORT / IMPORT SYSTEM ---

    // Adler-32 checksum used to detect corrupted save codes.
    // The `>>> 0` forces an unsigned 32-bit integer, otherwise the hex
    // string would carry a minus sign and never match on import.
    calculateChecksum: function(str) {
        let a = 1, b = 0;
        for (let i = 0; i < str.length; i++) {
            a = (a + str.charCodeAt(i)) % 65521;
            b = (b + a) % 65521;
        }
        return ((b << 16 | a) >>> 0).toString(16);
    },
    
    // EXPORT: builds the transferable save code.
    // Shares buildCloudPayload() with the desktop cloud sync so both paths can
    // never disagree about what counts as progress.
    exportSaveGame: function() {
        // Field names are part of the public save-code format and must stay
        // stable — older codes in circulation still use them.
        const partyFlag = localStorage.getItem(this.KEYS.partyPlayed) || "false";
        const data = {
            arc:          this.state.archive,
            tut:          localStorage.getItem(this.KEYS.tutorialDone) || "false",
            // Three field names for one flag: the save-code format is public
            // and codes in circulation still carry them.
            party_easy:   partyFlag, party_normal: partyFlag, party_hard: partyFlag,
            salt:         Math.floor(Math.random() * 999999) // makes every code unique
        };

        try {
            // 2. JSON Stringify
            const jsonString = JSON.stringify(data);

            // 3. Base64, UTF-8 safe so emoji survive
            const base64 = btoa(encodeURIComponent(jsonString).replace(/%([0-9A-F]{2})/g,
                function toSolidBytes(match, p1) {
                    return String.fromCharCode('0x' + p1);
            }));

            // 4. Checksum
            const checksum = this.calculateChecksum(base64);

            // 5. Return "BASE64-CHECKSUM"
            return `${base64}-${checksum}`;

        } catch (e) {
            console.error("Export Error:", e);
            return null;
        }
    },

    // --- DIARY ---
    // The texts and the conditions that pick them live in data/data_diary.js,
    // the assembly in engine_diary.js. This method stays so the two call sites
    // keep reading the same.
    generateDiaryEntry: function(endReason, partyValue = "") {
        return buildDiary(this.state, endReason, partyValue);
    },

};
