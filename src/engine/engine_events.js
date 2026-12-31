import { DB, ensure } from '../data.js';
import { t } from '../i18n/i18n.svelte.js';
import { platform } from '../platform.js';
import { PLAYER_CHAR, charDisplayName } from './chars.js';
import { isTheirs, kindOf, notTwoChats, onItsWay } from './chat.js';
import { findEventById, itemNameValue, renderRecipe } from './recipe.js';
import { drawIndex } from './draw_bag.js';
import { GALA_HUB } from './engine_stage.js';
import { idOf, inTheHouse, pressed } from './favours.js';
import { meeting } from './portal.js';
import { DOOR_CHANCE, doorScene } from './doors.js';
import { EXCUSE_TYPES } from './excuses.js';
import { offeredIn, outcomeOf, themed } from './themes.js';

/**
 * One coloured sentence for the morning screen's status line.
 *
 * The colour stays in the code, the sentence goes in the dictionary: nobody
 * translating a line has to edit markup, and the class name stays a whole
 * literal. Tailwind reads the source - a name put together at runtime is
 * invisible to it and the colour then disappears without a word of warning.
 */
// The morning's status line, as a recipe plus the colour it is drawn in.
// Used to return an HTML fragment, which meant the sentence was rendered
// here and frozen in the language it was rendered in; components/
// MorningView.svelte builds the span itself now and resolves on every paint.
const moodLine = (cls, recipe) => ({ cls, ...recipe });

/**
 * The same event, out of the tree that is loaded NOW.
 *
 * Both trees carry the same ids - that is the rule the whole bilingual build
 * rests on (CLAUDE.md) - so an id is enough to find the other language's copy
 * of the scene a player is looking at.
 *
 * A search rather than a type-to-pool table on purpose: the type on screen can
 * be 'rep' (pool `reputation`), 'sidequest' (pool `sidequests`) or the
 * synthesised 'boss', and the two idle screens live under DB.special one level
 * deeper again. A table would have to know all of that and would go quietly
 * wrong the day a pool is renamed; a scan over a few thousand objects costs
 * nothing on an event that happens when a player picks a language.
 *
 * The depth stops at 3 (DB -> special -> week_idle -> entry), which is as deep
 * as an event ever sits. That also keeps it out of `nodes` and `opts`.
 */

export const events = {

    // How often an unlocked follow-up beats a fresh event in the day mode.
    // The week leans further as it runs out of days; see followUpChance().
    FOLLOWUP_CHANCE: 0.30,
    // How long an emergency's clock may wait for the narrator at most - see
    // triggerBossFight(). The longest scene runs 17.5 s at 1x, 23 s at 0.75x.
    VOICE_HOLD_MAX_MS: 45000,

    // How long an open mail waits before it resolves itself. ONE number: the
    // countdown bar in EmailView.svelte reads it for its animation duration -
    // until 6.1.1 the 20 seconds were written twice (engine timeout and CSS
    // keyframe length), the exact two-places-one-schedule drift the toast
    // header comment records as having already happened once.
    EMAIL_DURATION_MS: 20000,

    // --- EMAIL SYSTEM (clean light / logic fixes) ---
    checkRandomEmail: function() {
        // 1. Basic checks (open? on the move? tutorial?)
        if(this.state.isEmailOpen || this.state.emailPending) return; 
        if (this.lesson?.isActive) return;
        if (this.state.isPartyMode) return;

        // --- IN-GAME-TIME COOLDOWN ---
        // Block if a mail already arrived within the last 25 in-game minutes
        if (this.state.lastEmailTime && (this.state.time - this.state.lastEmailTime < 25)) return;
        // ---------------------------------

        // --- ID BASED CHECK (WHITELIST & BLACKLIST) ---
        const id = this.state.currentEventId || "";
        const isAllowed = id.includes('srv_') || 
                          id.includes('cof_') || 
                          id.includes('sq_')  || 
                          id.includes('call_');

        if (!isAllowed) return; 
        if (id.includes('boss')) return;
        if (id.includes('lunch')) return;

        // 3. SPAM GUARD (last event)
        if (this.state.lastEmailEventId === this.state.currentEventId) return;

        // 4. Probability (was 20%, now a 15% base)
        let baseChance = 0.15 * this.effMult(); 
        // Was +5% per ticket, now +4% per ticket.
        let chance = baseChance + (this.state.tickets * 0.04); 
        
        // Cap: no matter how many tickets, the per-click chance never exceeds 35%
        chance = Math.min(0.35, chance);
        
        if(Math.random() < chance) {
            this.state.lastEmailEventId = this.state.currentEventId;
            
            // --- Remember the time for the cooldown ---
            this.state.lastEmailTime = this.state.time;
            
            this.state.emailPending = true; 
            
            // Kill any delay timer still running
            if (this.state.emailDelayTimer) clearTimeout(this.state.emailDelayTimer);
            
            // Keep the handle so it can be cancelled
            this.state.emailDelayTimer = setTimeout(() => { 
                this.triggerEmail(); 
            }, 2000);
        }
    },

    /**
     * Explains, once per career, a thing that arrives uninvited.
     *
     * The two of them are the mail and the emergency, and both come with a
     * clock - 20 seconds and 8 to 20. So the explanation stands IN FRONT of
     * the thing rather than beside it: the player reads, says they have read
     * it, and only then does the clock start. An explanation that eats the
     * time it is explaining would be the joke the game is already making.
     *
     * Taught where it happens rather than listed on the start screen. That was
     * the first attempt and it made the page scroll - and a rule read before
     * the first day is a rule nobody remembers by the time it matters.
     *
     * @returns {boolean} true if the hint took over; the caller then returns
     *          and is called again from the hint's own continuation.
     */
    firstTimeHint: function(key, titleKey, textKey, then) {
        if (localStorage.getItem(key) === 'true') return false;
        // A box already on screen owns modal-overlay, and showModal REPLACES
        // its contents rather than standing on them - checkEndConditions is
        // built around that and returns after each one. The mail arrives on a
        // two-second timer, so it can land on the rage valve's explanation or
        // the written warning, and then the player never reads why aggro
        // dropped or that the one-time save of the day is spent.
        // The flag stays unset and the hint comes with the next one; the mail
        // meanwhile opens its own window over the box, as it did before 6.4.
        if (this.state.modal?.open) return false;
        try { localStorage.setItem(key, 'true'); } catch { /* no storage, no second chance */ }
        this.showModal(t(titleKey), t(textKey), false, 'halgerd', then);
        // narrateWindow, not narrate: showModal has just opened a window over
        // the terminal, and narrate() refuses to speak behind one. This text
        // belongs to that window. See engine_voice.narrateWindow().
        this.narrateWindow(t(textKey));
        return true;
    },

    // Opens the mail overlay
    // async: the mail pool loads on demand, see data.js
    triggerEmail: async function(forcedId = null) {
        await ensure('emails');

        // Re-checked after the await, like trigger() does. Cancelling a timer
        // cannot reach a call already suspended in here, and the mail pool is
        // cold for the first half minute of a day: the continuation could
        // resume after clocking off, into the gala, or into a restart, and
        // then unconditionally opened an overlay and armed a fresh 20-second
        // timer on a day whose timers had already been cleared.
        if (this.state.pendingEnd || this.state.isPartyMode) {
            this.state.emailPending = false;
            return;
        }

        // Never fire during a boss fight
        if (this.state.bossTimer || this.state.currentEventType === 'boss') {
            this.state.emailPending = false;
            return;
        }

        // A window the player opened stands over the terminal: the mail waits
        // until it closes, the way an emergency's clock does (audit after
        // 7.1). Dropped on top, it ran out on its timer while the player sat
        // in the excuse or the menu, and what it led to landed UNDER that
        // window - the written warning hidden and pressed away by Space, the
        // end of the day beneath an excuse whose button then saved the
        // finished day. It keeps its place (emailPending) and asks again on
        // a timer every day restart clears. A notice is not such a window:
        // a mail still drops onto that.
        // Looking around the building (engine_stage.stageWatch) is the same
        // kind of away, though no window stands there.
        if (this.windowOverTerminal() || this.state.stageWatching) {
            this.state.emailDelayTimer = setTimeout(() => this.triggerEmail(forcedId), this.MAIL_WAIT_MS);
            return;
        }
        // -------------------------------
		
        this.state.emailPending = false;
        if(!DB.emails) return;

        // The story gate, which no mail asked before blockStory: a mail from
        // a colleague who has been dismissed does not come, and neither does
        // the reply he sends to an answer given before (a linked one). Chosen
        // before the chime, so a mail that does not come is not announced.
        let email;
        if (forcedId) {
            email = DB.emails.find(e => e.id === forcedId);
            if (email && !this.storyGateOpen(email)) email = null;
        } else {
            let availableEmails = DB.emails.filter(e => 
                !this.state.usedEmails.has(e.id) && !e.linked && this.storyGateOpen(e)
            );
            if(availableEmails.length === 0) {
                this.state.usedEmails.clear(); 
                availableEmails = DB.emails.filter(e => !e.linked && this.storyGateOpen(e));
            }
            email = availableEmails[Math.floor(Math.random() * availableEmails.length)];
        }

        if (!email) return;
        this.playAudio('email');

        // The first mail of a career gets a word of warning first, and opens
        // from its continuation - with the flag already set, that second pass
        // walks straight through to the window below.
        // i18n-uses: hint.mail.title, hint.mail.text
        if (this.firstTimeHint(this.KEYS.seenFirstMail, 'hint.mail.title', 'hint.mail.text',
                               () => this.triggerEmail(email.id))) {
            return;
        }

        // 1. FREEZE & STATUS
        this.state.usedEmails.add(email.id);
        // A mail is seen the moment its window opens, like an event in the
        // terminal. Until 6.4 nothing recorded it, and the knowledge entries
        // that only mails unlock - Sabine, Wuttke, eleven notes - stayed dark
        // for good, while lint-data accepted the mail ids as their sources.
        this.recordSeen('event', email.id);
        this.state.isEmailOpen = true;

        // 2. UI REFERENCES
        // Everything the window shows comes from here; components/
        // EmailView.svelte does the rendering, including the countdown bar.
        this.state.email = email;
        this.stageMail?.('arrive');
        this.loadAhead?.((email.opts ?? []).map(o => o.r), 'mails');
        // A fresh letter, unanswered. A window closed from outside (an
        // emergency, the end of the day) can leave the last outcome behind.
        this.state.emailOutcome = null;

        // The overlay itself belongs to index.html, so its visibility is still
        // toggled here. EmailView.svelte only renders the contents.
        const modal = document.getElementById('email-modal');
        if (modal) {
            this.showOverlay(modal);
        }

        const DURATION = this.EMAIL_DURATION_MS;
        if(this.state.emailTimer) clearTimeout(this.state.emailTimer);
        this.state.emailTimer = setTimeout(() => {
            this.resolveEmail(null, true); 
        }, DURATION);
    },

    /**
     * How often an unlocked follow-up beats a fresh event, by weekday.
     *
     * A single day has one number; a week leans towards the threads it has
     * opened as it runs out of days. Measured over 20-week careers: a little
     * over half the follow-ups a player unlocked were never drawn before the
     * week ended, which is the one kind of content a player KNOWS is missing -
     * they opened the thread themselves. The day mode keeps the flat 30%,
     * where there is no Friday to lean towards.
     */
    FOLLOWUP_BY_DAY: [0.30, 0.30, 0.35, 0.45, 0.55],
    followUpChance: function() {
        if (!this.state.week.active) return this.FOLLOWUP_CHANCE;
        return this.FOLLOWUP_BY_DAY[this.state.week.dayIndex - 1] ?? this.FOLLOWUP_CHANCE;
    },

    /**
     * Leans a draw towards events this career has never shown.
     *
     * `usedIDs` only remembers the running week, so week two met a quarter of
     * its events again and week five three fifths of them. The archive knows
     * better and nothing was asking it. A LEAN, not a rule: four draws in ten
     * still come from the whole pool, so a known scene can turn up again and
     * the pools do not feel exhausted - and once everything is seen, nothing
     * changes at all.
     *
     * Not applied to the encounter pool: that one is reserved for the quest
     * items, and a second preference on top of its own filter is a lever on
     * the gala's pacing (see CLAUDE.md).
     */
    UNSEEN_CHANCE: 0.60,
    preferUnseen: function(list) {
        if (list.length < 2 || Math.random() >= this.UNSEEN_CHANCE) return list;
        const seen = new Set(this.state.archive.seenEvents ?? []);
        const fresh = list.filter(ev => !seen.has(ev.id));
        if (fresh.length) return fresh;
        // Second stage: once the drawn list holds nothing new, lean towards
        // the scenes that still have a door this career never opened. The
        // first stage alone spent its draws on scenes already read to the
        // end - measured over 25-day careers, 18.6% of all draws. With this
        // it is 13.2%, and the share of draws landing on a known scene with
        // something left rises from 33.9% to 39.0%, at the same coverage.
        //
        // NOT a replacement for the first stage. Preferring open doors
        // outright was tried and is worse: a player who keeps picking the
        // safe answer never finishes a scene, so it would be preferred for
        // good - 441 events seen against 547, the same scene drawn ten times
        // over. The order is what makes it work.
        //
        // Invisible for roughly the first two weeks of a career, where the
        // first stage still finds something every time; from there it costs
        // about 2% on minutes, anger and radar, measured against a noise
        // band of 0.1%.
        const open = list.filter(ev => this.openDoorsLeft(ev));
        return open.length ? open : list;
    },

    /**
     * Picks one event from a pool, giving unlocked follow-ups priority.
     *
     * The follow-up chance is the whole pacing of a day: too high and every
     * thread resolves within minutes, too low and half the written follow-ups
     * are never seen. It lived in three places, so changing it meant changing
     * it three times.
     */
    pickFromPool: function(pool) {
        if (!pool?.length) return null;
        const due = this.dueFollowUp(pool) ?? this.fledScene?.(pool) ?? this.finderScene(pool);
        if (due) return due;
        const followUps = pool.filter(ev => ev.reqStory);
        const base = pool.filter(ev => !ev.reqStory);
        const draw = (list) => { const l = this.preferUnseen(list); return l[Math.floor(Math.random() * l.length)]; };

        if (followUps.length && Math.random() < this.followUpChance()) return draw(followUps);
        if (base.length) return draw(base);
        return followUps.length ? draw(followUps) : null;   // only follow-ups left
    },

    /**
     * The scene that finds a window this career has not opened yet, on a roll
     * (doors.js). Not one he has just run from: that has its own way back. The
     * simulators play a career that has found both, so they need no copy.
     */
    finderScene: function(pool) {
        const scene = doorScene(pool, this.state.archive.doors);
        return scene && !this.state.fled?.[scene.id] && Math.random() < DOOR_CHANCE ? scene : null;
    },

    /** While the boss plays golf nobody meets him (favours.inTheHouse). */
    inTheHouse: function(pool) {
        return this.state.isPartyMode ? pool : inTheHouse(this.state.favours, this.state.time, pool);
    },

    /**
     * A day only counts as started once the player has decided something, not
     * when the page opens. Used to sit in two places, word for word.
     */
    markDayStarted: function() {
        if (this.state.dayActive) return;
        this.state.dayActive = true;
        this.incrementStat('daysStarted');
        this.incrementStat('started_' + this.difficultyKey());
    },

    /**
     * Puts an item into the backpack, with every special case: permanent
     * items and trophies exist once, consumables fit ten times over, and a
     * full backpack means leaving things behind.
     *
     * Until v4.0.0 this sat in the file twice, almost word for word (mail and
     * terminal), which had already led to one copy not knowing a rule.
     *
     * `kind` picks the log caption and is an identifier, not a caption itself:
     * the mail says RECEIVED where the terminal says ITEM, and a caption
     * handed in from outside would be a display string travelling through the
     * engine - which is how the German edition used to be the only one that
     * worked.
     */
    /** @returns {boolean} whether the item actually landed in the backpack */
    /** Ten things fit. Trophies do not count, and a tool that stays always finds room. */
    hasRoomFor: function(itemId) {
        const item = DB.items[itemId];
        return !!(item?.keep || item?.quest) || this.state.inventory.filter(i => DB.items[i.id] && !DB.items[i.id].quest).length < 10;
    },

    grantItem: function(itemId, kind = 'found') {
        if (!itemId) return false;
        const dbItem = DB.items[itemId];
        const isPermanent = dbItem && (dbItem.keep || dbItem.quest);
        const alreadyHas = this.state.inventory.some(i => i.id === itemId);

        if (isPermanent && alreadyHas) return false;   // still discarded

        if (!this.hasRoomFor(itemId)) {
            this.log({ k: 'log.backpackFull', v: { item: itemNameValue(itemId) } }, "text-slate-400 italic");
            return false;
        }

        this.state.inventory.push({ id: itemId, used: false });
        this.addToArchive('items', itemId);
        this.log({ k: kind === 'received' ? 'log.item.received' : 'log.item.found',
                   v: { item: itemNameValue(itemId) } }, "text-yellow-400");
        if (dbItem?.img && typeof this.animateItemToBackpack === 'function') {
            this.animateItemToBackpack(dbItem.img);
        }
        return true;
    },

    /**
     * Applies reputation changes and keeps them within -100 to 100. Used to
     * exist in three places; one of them had forgotten the save call.
     */
    /**
     * Story flags remember WHEN they were set: a running week writes its
     * dayIndex (1-5, all truthy), the single day writes true. Every existing
     * truthiness check keeps working unchanged; reqStoryAge needs the number.
     * Old saves hold true - age-gated events simply never fire for them,
     * which is the correct degradation (no migration needed).
     */
    setStoryFlag: function(name) {
        if (!name) return;
        this.state.storyFlags[name] = this.state.week?.active ? this.state.week.dayIndex : true;
        this.state.flagAt = { ...this.state.flagAt, [name]: this.state.time };
        this.recordSeen('flag', name);
    },

    /**
     * A follow-up marked `due` is owed to the player (8.2).
     *
     * An ordinary follow-up jumps the queue on a roll (followUpChance), and
     * measured over the day mode it arrives the same day in 44% of the cases
     * when its thread was opened before noon, in 25% after, and less often
     * still when it plays in another pool. That is the right pacing for the
     * stock, where a thread is a bonus. A story whose every answer is told
     * on in a scene of its own is half a story without that scene, so such a
     * scene says `due: true`: once its flag is DUE_GAP minutes old - or from
     * an earlier day of the week - it is drawn for certain on the next visit
     * to its pool. The gap keeps the two apart: a scene about what came of
     * it must not open on the very next click.
     *
     * Several at once: the oldest. Every other gate was asked before the
     * pool was handed over (storyGateOpen, inTheHouse), so this decides only
     * the order. The simulators carry a hand copy (simulate-day, simulate-week).
     */
    DUE_GAP: 40,
    dueFollowUp: function(pool) {
        const { storyFlags, flagAt = {}, time } = this.state;
        const age = (ev) => flagAt[ev.reqStory] == null ? Infinity : time - flagAt[ev.reqStory];
        const due = (pool ?? []).filter(ev => ev.due && ev.reqStory && storyFlags[ev.reqStory] && age(ev) >= this.DUE_GAP);
        if (!due.length) return null;
        return due.reduce((a, b) => age(b) > age(a) ? b : a);
    },

    /**
     * Every time condition of an event in one place (design: Dreiteiler).
     * reqStoryAge counts NIGHTS since the flag was set (1 = tomorrow at the
     * earliest), reqWeekDayMin is an absolute 'from this weekday on' (1-5).
     * Both are unsatisfiable outside a running week, so dated chain parts
     * are week-exclusive without any mode flag - and same-day follow-ups
     * with an age are excluded by definition.
     *
     * blockStory is the other way round: once that flag is set, the event
     * never comes again. Bernd's scenes, mails and chat carry the flag of
     * his dismissal, which until then could be followed by his complaint
     * about the music. Only the pools whose draws ask this function for
     * EVERY event may carry it (lint-data section 9); the mail draw asks
     * since it does.
     *
     * hours: [from, until] in minutes of the day, for the few scenes that are
     * about an hour the text names: Gabi warns of the meeting at two before
     * it, and it is not taken down at half past nine.
     */
    storyGateOpen: function(ev) {
        // The chats of a theme week are handed out by the day (engine_themes.js).
        if (ev.theme) return false;
        if (ev.hours && !(this.state.time >= ev.hours[0] && this.state.time < ev.hours[1])) return false;
        if (ev.blockStory && this.state.storyFlags[ev.blockStory]) return false;
        if (ev.reqStory && !this.state.storyFlags[ev.reqStory]) return false;
        if (ev.reqStoryAge != null) {
            const set = this.state.storyFlags[ev.reqStory];
            if (!this.state.week?.active || typeof set !== 'number') return false;
            if (this.state.week.dayIndex - set < ev.reqStoryAge) return false;
        }
        if (ev.reqWeekDayMin != null) {
            if (!this.state.week?.active || this.state.week.dayIndex < ev.reqWeekDayMin) return false;
        }
        return true;
    },

    /**
     * May this encounter intercept the player right now?
     *
     * BOTH gates, where both are written - the story flag AND the reputation
     * threshold. Until 6.4 this lived inline in trigger() as a chain of early
     * returns, and the flag returned first: of the 84 continuations in the
     * pool, 83 carry a threshold that was therefore never read, and every one
     * of them was handed out the moment its thread was opened.
     *
     * The ladder IS the encounter pool. The opener wants 60, its option pays
     * 15, and the continuation wants 80 - so the thread opens today and the
     * next step stays shut until the colleague likes you more. Meeting the
     * same encounter again carries you from 75 to 90, and then it is there.
     * One encounter was never meant to pay for its own follow-up, which is
     * what the tiers (20/40, 60/80 and their negatives) are for.
     *
     * A named method rather than a filter body, because that is what hid it:
     * nothing could ask the rule a question, so nothing noticed when it
     * stopped asking half of it.
     */
    encounterEligible: function(ev) {
        if (ev.reqStory && !this.storyGateOpen(ev)) return false;

        if (ev.reqRep) {
            for (const [char, threshold] of Object.entries(ev.reqRep)) {
                const currentRep = this.state.reputation[char] || 0;
                // Positive threshold means at least X, negative means at most X
                if (threshold > 0 && currentRep < threshold) return false;
                if (threshold < 0 && currentRep > threshold) return false;
            }
        }

        // An encounter with neither gate has nothing to qualify on. The pool
        // has none, and this keeps it that way.
        return !!(ev.reqStory || ev.reqRep);
    },

    /**
     * Passive items: they do their work when an event OPENS, before the
     * player has chosen anything - currently gated by the character on
     * screen (data_items.js, `passive`). Deliberately not a flat bonus per
     * event: a permanent effect that always applies is invisible, while one
     * tied to a person is a moment, and the tenth backpack slot it occupies
     * is the actual decision.
     *
     * Called from the three places an event becomes visible: renderTerminal,
     * the phone branch and the boss fight. NOT from renderEventHTML, which
     * renderTerminal itself calls - that would fire twice.
     */
    /**
     * Records what the player has seen, permanently, for the compendium.
     * Kept as raw evidence (event ids, story flags) rather than as unlocked
     * notes: entries written later then light up for players who already
     * played the scene, instead of staying dark forever.
     *
     * Bounded by the number of events in the game, so the archive stays a
     * few kilobytes.
     */
    recordSeen: function(kind, value) {
        if (!value) return;
        const list = kind === 'flag' ? this.state.archive.seenFlags : this.state.archive.seenEvents;
        if (!list || list.includes(value)) return;
        list.push(value);
    },

    /**
     * The key a scene's doors are recorded under. A node inside a chain has
     * no id of its own, so it is addressed through the event carrying it.
     */
    optionKey: function(eventId, node) {
        return node ? `${eventId}:${node}` : eventId;
    },

    // Above this bit sits the option count, below it the taken options.
    OPTION_COUNT_SHIFT: 16,

    /** Writes down which door was taken. See archive.seenOptions. */
    recordOption: function(eventId, node, index, count) {
        if (!eventId || index < 0 || index >= count) return;
        if (count > this.OPTION_COUNT_SHIFT) return;   // would overflow the mask
        const archive = this.state.archive;
        const map = archive.seenOptions ?? (archive.seenOptions = {});
        const key = this.optionKey(eventId, node);
        const prev = map[key] ?? 0;
        // A different count means the scene was rewritten since: the old
        // bits point at doors that have moved, so they go rather than lie.
        const mask = (prev >>> this.OPTION_COUNT_SHIFT) === count
            ? prev & ((1 << this.OPTION_COUNT_SHIFT) - 1)
            : 0;
        map[key] = (mask | (1 << index)) | (count << this.OPTION_COUNT_SHIFT);
    },

    /**
     * Has this scene a door the career has never opened?
     *
     * True for a scene never shown at all, which makes this a superset of
     * the "never seen" test above it. A chain counts as open while ANY of
     * its nodes has an untaken option - which node the player will reach is
     * not knowable at draw time. A scene without options has no door and is
     * spent the moment it has been read once.
     */
    openDoorsLeft: function(ev) {
        const map = this.state.archive.seenOptions ?? {};
        const shift = this.OPTION_COUNT_SHIFT;
        const open = (key, opts) => {
            const n = opts?.length ?? 0;
            if (!n || n > shift) return false;
            const v = map[key] ?? 0;
            if ((v >>> shift) !== n) return true;     // never written, or rewritten
            return (v & ((1 << shift) - 1)) !== (1 << n) - 1;
        };
        if (ev.nodes && ev.startNode) {
            for (const [name, node] of Object.entries(ev.nodes)) {
                if (open(this.optionKey(ev.id, name), node?.opts)) return true;
            }
            return false;
        }
        return open(this.optionKey(ev.id, null), ev.opts);
    },

    applyPassiveItems: function(charName) {
        if (!charName || this.itemsShut?.()) return;
        for (const entry of this.state.inventory) {
            const p = DB.items[entry.id]?.passive;
            if (!p || p.onChar !== charName) continue;

            if (p.b) {
                this.state.cr = Math.max(0, Math.min(100, this.state.cr + p.b));
                this.showFloatingText('val-cr', p.b);
            }
            if (p.a) {
                this.state.al = Math.max(0, Math.min(100, this.state.al + p.a));
                this.showFloatingText('val-al', p.a);
            }
            if (p.l) {
                this.state.fl = Math.max(0, Math.min(100, this.state.fl + p.l));
                this.showFloatingText('val-fl', p.l);
            }
            // A number floating up on its own looks like a bug. The log line
            // says who caused it, and it is not optional for that reason.
            this.log({ ref: { p: 'items', i: entry.id, path: ['passive', 'log'] } }, p.color ?? 'text-slate-300');
        }
        this.updateUI();
    },

    /**
     * Adds to a stat and keeps it in 0..100 immediately.
     *
     * The clamp used to live in updateUI() alone. With runes the bars read
     * state.fl directly and redraw the moment it changes, so a value of 105
     * was on screen for one frame before updateUI() pulled it back - visible
     * as a bar that overshoots and then settles. Clamping where the value is
     * written removes that intermediate state, and protects any path that
     * changes a stat without calling updateUI() straight after.
     */
    addStat: function(key, delta) {
        if (!delta) return;
        this.state[key] = Math.max(0, Math.min(100, this.state[key] + delta));
    },

    /**
     * What an answer's aggro and radar come to: both rise with the difficulty,
     * the radar with laziness as well, and what goes down goes down as written.
     * One rule for the terminal, the inbox and the phone, read before the
     * answer's own laziness is booked. Each used to carry a copy, and each copy
     * went its own way: the inbox until 6.1.1, the phone until 8.1, where a
     * chat cost the same on every level.
     *
     * statMult() carries the Wednesday hardening for the day mode: the data
     * values are calibrated a little too softly for normal (day simulation: 87%
     * win rate for an attentive casual player), so 1.0 becomes 1.1 in here ONLY
     * - state.difficultyMult stays 1.0, because everywhere else that value is
     * an identity check. In week mode statMult() returns the honest ramped
     * value instead (engine_week.js has the whole story).
     */
    impactOf: function({ a, b }, type = this.state.currentEventType) {
        const diff = this.statMult(), lazy = 1 + this.state.fl / 200, { isPartyMode, favours, portal, time, week } = this.state;
        // and what a colleague is doing for him or to him just now (8.1), what
        // the week is about (8.3), or the room he has booked himself (8.2)
        const costs = pressed(isPartyMode ? null : favours, time, {
            a: a > 0 ? Math.ceil(a * diff) : a || 0,
            b: b > 0 ? Math.ceil(b * diff * lazy) : b || 0,
        });
        return isPartyMode ? costs : meeting(portal, time, themed(week.active ? week.theme : null, type, time, costs));
    },

    /**
     * Moves what the colleagues think of him, and hands back what it moved for
     * the card: [{ name, id, d, came }]. `src` names the answer behind it
     * ({ i, path } to its caption); only with one can somebody owe him a
     * favour for it or open an account (engine_favours.bookSympathy).
     */
    applyReputation: function(rep, src = null) {
        if (!rep) return [];
        const moves = [];
        for (const [charName, val] of Object.entries(rep)) {
            const current = this.state.reputation[charName] ?? 0;
            const now = this.state.reputation[charName] = Math.max(-100, Math.min(100, current + val));
            const came = this.bookSympathy?.(charName, val, src) ?? null;
            if (now !== current || came) moves.push({ name: charName, id: idOf(charName), d: now - current, came });
        }
        this.state.archive.repAt = Date.now();
        this.state.archive.repRun = this.state.runId;
        this.saveSystem();
        return moves;
    },

    resolveEmail: function(opt, timeout = false) {
        // NEW SPAM GUARD ---
        // An answered mail stays open until closeEmail(), so an open window
        // is not yet an unanswered one: a second click on the outcome would
        // otherwise answer it twice.
        if (!this.state.isEmailOpen || this.state.emailOutcome) return;
        // -------------------------
        this.stageMail?.(timeout ? 'expire' : 'answer');

        this.markDayStarted();
        // ---------------------------------------------

        this.playAudio('ui');
        if(this.state.emailTimer) clearTimeout(this.state.emailTimer);
        this.state.emailTimer = null;

        // The window stays (7.1). Until then it closed here, before the
        // effects, and what the answer led to went to the log alone - folded
        // away on a phone, so a player saw the bars move and never read why.
        // It now shows the outcome the way the terminal shows a result, and
        // closeEmail() does the rest when the player moves on. Still open, the
        // window keeps the narrator paused and the keyboard off the terminal.

        // What the outcome shows: the values that moved, as applied.
        const outcome = { index: -1, expired: !opt, next: null, m: 0, tickets: 0, l: 0, a: 0, b: 0, moves: [] };

        // Game logic. `message` is a RECIPE, not a sentence - see
        // engine/recipe.js. The mail on screen and the index of the option
        // inside it are the identity of what was answered, and both are here.
        const mailId = this.state.email?.id ?? null;
        const optIndex = opt ? (this.state.email?.opts ?? []).indexOf(opt) : -1;
        const optRef = (mailId && optIndex > -1)
            ? (field) => ({ ref: { i: mailId, path: ['opts', optIndex, field] } })
            : () => null;

        if (mailId && optIndex > -1) this.state.mailAnswers = { ...this.state.mailAnswers, [mailId]: [optIndex, this.state.time] };

        let message = null;
        let color = "";

        if(timeout) {
            // Through the same door as an answer: nothing during the boss's
            // golf hour, more while he sits beside the desk (favours.pressed).
            const penalty = pressed(this.state.favours, this.state.time, { a: 0, b: Math.ceil(10 * this.effMult()) }).b;
            if (penalty) this.addStat('cr', penalty);
            // The expired letter is on the curve like the answered one - this
            // branch was missed when mails joined the chart, and the laziest
            // radar source stayed invisible on it.
            this.recordStatPoint();
            this.state.emailsIgnored++;
            outcome.b = penalty;
            message = penalty ? { k: 'log.email.ignoredRadar', v: { value: penalty } } : { k: 'log.email.ignored' };
            color = "text-red-500 font-bold";
        } else if(opt) {
            // Cache the final values for the animation
            const addedL = opt.l || 0, { a: addedA, b: addedB } = this.impactOf(opt, 'mail');

            // Computed BEFORE the sentence, because the sentence quotes it.
            // When the application moved onto the terminal formula in 6.1.1
            // this line stayed on effMult: the log said "Radar +10%" while the
            // bar moved 11 - and the floating text over the bar, which reads
            // the applied value, said 11 too. Two numbers for one event.
            if (opt.ignoreEmail) {
                // Two whole sentences instead of a fragment glued onto one:
                // the penalty does not sit at the end of the sentence in every
                // language, and half a sentence cannot be reordered.
                message = addedB > 0 ? { k: 'log.email.ignoredRadar', v: { value: addedB } }
                                     : { k: 'log.email.ignored' };
                color = "text-red-500 font-bold";
            } else {
                message = { k: 'log.email.sent', v: { text: optRef('t') ?? opt.t } };
                color = "text-blue-400";
            }

            this.addStat('fl', addedL);
            this.addStat('al', addedA);
            this.addStat('cr', addedB);
            Object.assign(outcome, { index: optIndex, next: opt.nextEmail ?? null, l: addedL, a: addedA, b: addedB });

            // --- Floating text for mails ---
            if (addedL !== 0) this.showFloatingText('val-fl', addedL);
            if (addedA !== 0) this.showFloatingText('val-al', addedA);
            if (addedB !== 0) this.showFloatingText('val-cr', addedB);
            // --------------------------------------

            // Same for the curve: mails are the single biggest source of boss
            // radar in the game, and none of it was drawn. A day whose spike
            // came entirely from ignored letters showed a chart without a
            // spike, and the diary read that flat line as a calm day.
            this.recordStatPoint();

            // The ignore flag in the data files feeds the ghosting stat
            if(opt.ignoreEmail) this.state.emailsIgnored++;

            this.reportImpact(addedA, addedB);

            this.grantItem(opt.loot, 'received');

            // 2. TIME LOGIC (opt.m) - through the shared clock: mail time
            // used to pass without booking the half-hour boundary tickets
            // every other path books. Counted around the call for the
            // outcome's ticket pill, the way resolveTerminal counts them.
            const ticketsBefore = this.state.tickets;
            if (opt.m) this.advanceClock(opt.m);
            outcome.m = opt.m || 0;
            outcome.tickets = this.state.tickets - ticketsBefore;

            // 3. REPUTATION LOGIC (opt.rep)
            outcome.moves = this.applyReputation(opt.rep, optRef('t')?.ref);

            // 4. TEXT LOGIC (opt.r)
            if (opt.r) {
                const rRef = optRef('r');
                if (opt.ignoreEmail) {
                    setTimeout(() => this.log(rRef ?? { msg: String(opt.r) },
                                              "text-slate-400 italic", true), 500);
                } else {
                    setTimeout(() => this.log({ k: 'log.email.reply', v: { text: rRef ?? opt.r } },
                                              "text-slate-400 italic", true), 500);
                }
            }

        }

        this.state.emailOutcome = outcome;

        // The outcome is read like a result in the terminal (7.1) - the
        // narrator's prose, where the letter above it is a character's and
        // stays for reading. The exact string the window shows, so the
        // checksum finds its recording. Over the paused scene, not instead
        // of it: closeEmail() gives that line back.
        if (opt?.r && !/^CMD:/.test(opt.r)) this.narrateOverPause(opt.r, 'mails');

        // A letter that ran out has nothing to read beyond the penalty, and
        // the player was not there to answer it - it closes by itself. The
        // mail's own timer field, so every path that kills the countdown
        // (an emergency, the end of the day, a restart) kills this too.
        if (outcome.expired) {
            this.state.emailTimer = setTimeout(() => this.closeEmail(true), this.EMAIL_EXPIRED_MS);
        }

        // What the answer led to speaks for the mail, where it led to anything.
        if (message) this.log(message, color, !opt?.r);
        // updateUI runs checkEndConditions. An ending the answer caused waits
        // for closeEmail(): finished here, it closed the window over the
        // outcome before anybody had read it.
        this.updateUI();
    },

    /** How long an expired letter stays on screen with its penalty. */
    EMAIL_EXPIRED_MS: 2500,

    /** How often a mail waiting for a window (triggerEmail) asks again. */
    MAIL_WAIT_MS: 500,

    /**
     * Closes an answered mail: its continue button, the confirm key, Escape,
     * or the expired letter's own timer (`byTimer`, which makes no sound).
     *
     * Everything that used to follow the answer at once waits for this: the
     * follow-up mail, the cooldown before the next one, and an ending the
     * answer caused. hideOverlay first and the flag after it, like every
     * closing path - the narrator's resume is booked by the window, not read
     * off the flag (CLAUDE.md).
     */
    closeEmail: function(byTimer = false) {
        const outcome = this.state.emailOutcome;
        if (!this.state.isEmailOpen || !outcome) return;
        this.stageMail?.('close');

        if (!byTimer) this.playAudio('ui');
        if (this.state.emailTimer) clearTimeout(this.state.emailTimer);
        this.state.emailTimer = null;

        // Its voice ends with it, and the scene it paused goes back in place
        // for the resume that hideOverlay() is about to trigger.
        this.giveBackLine();
        this.hideOverlay('email-modal');
        this.state.isEmailOpen = false;
        this.state.emailOutcome = null;
        this.state.emailPending = true; // blocks checkRandomEmail

        if (outcome.next) {
            // --- CHAIN-TIMER ---
            if (this.state.emailChainTimer) clearTimeout(this.state.emailChainTimer);
            this.state.emailChainTimer = setTimeout(() => {
                this.triggerEmail(outcome.next);
            }, 2500);
        } else {
            // --- SYSTEM FREIGEBEN ---
            // No follow-up queued: the mail system opens again after five seconds
            if (this.state.emailCooldownTimer) clearTimeout(this.state.emailCooldownTimer);
            this.state.emailCooldownTimer = setTimeout(() => {
                this.state.emailPending = false;
            }, 5000);
        }

        // What the answer's own updateUI() held back: a notice, or the end of
        // the day (see checkEndConditions). The window is gone by now, so a
        // warning opens in front and reads its line to someone looking at it.
        this.checkEndConditions();
        if (this.state.pendingEnd) this.finishGame();
    },
    
    // async: the event pools load on demand, see data.js
    trigger: async function(type) {
		this.playAudio('action');
		// Blocked during the party
		if (this.state.isPartyMode) return;
        // Blocked while an event is already open
        if(this.state.activeEvent) return;
        
        // --- TUTORIAL HOOK ---
        if (this.lesson?.isActive) {
            // Pull the exact event for the current tutorial step
            let tutEvent = DB.tutorial.find(e => e.type === type && e.step === this.lesson.step);
            if (tutEvent) {
				this.lesson.hidePointer();
                this.renderTerminal(tutEvent, type);
            } else {
                this.log({ k: 'log.halgerd.notInPhase' }, "text-red-500");
            }
            return; // Cancel the normal trigger!
        }
        
        // The morning screen still stands and the four actions work already.
        // What its button does first happens first: an account that is due, and
        // the idle floor - a chat rings beside whatever stands in the terminal,
        // and "Start work" under it ran two scenes at once.
        if (this.state.terminal?.mode === 'morning') {
            if (this.billDue?.()) { this.openBill(); return; }
            this.setTerminalIdle();
        }

        this.markDayStarted();
        this.noteSeen?.('watch');
        
        // Make sure everything this function touches is in memory. Resolves
        // instantly once loaded, so calling it every time costs nothing.
        //
        // activeEvent is only set later, inside renderTerminal — during the very
        // first load that leaves a window in which a second click would slip
        // past the guard above and trigger two events. isLoadingPool closes it.
        const poolName = (type === 'sidequest') ? 'sidequests' : type;
        if (!DB[poolName] || !DB.bossfights || !DB.reputation) {
            if (this.state.isLoadingPool) return;
            this.state.isLoadingPool = true;
            this.disableButtons(true);
            try {
                await ensure(poolName, 'bossfights', 'reputation');
            } catch (err) {
                this.log({ k: 'log.halgerd.loadFailed' }, "text-red-500");
                return;
            } finally {
                this.state.isLoadingPool = false;
                this.disableButtons(false);
            }

            // Re-checked after the await: a restart during a cold-pool load
            // clears the day (freshDay), and the continuation would then open
            // an un-asked-for event into the fresh boot - the boot keeps
            // activeEvent true for exactly this kind of gate.
            if (this.state.activeEvent || this.state.pendingEnd || this.state.isPartyMode) return;
        }

        // ---------------------------------------------------------
        // 1. BOSS CHECK (the "disaster")
        // ---------------------------------------------------------
        // 5% chance, on every button including calls and sidequests.
        // If the boss shows up, nothing else matters.
        // The gate belongs on BOTH boss draws and has to say the same thing
        // in each: this one decides WHETHER a disaster pre-empts the click,
        // triggerBossFight() picks WHICH. If the two filters disagreed, this
        // one could swallow the action and the other return on an empty pool.
        //
        // Until 6.2.1 neither asked - a boss fight could not carry a
        // precondition, though eight of them SET one (path_boss_*, taken up
        // by the srv_nach_* evenings a day later). Now the road runs both
        // ways; no boss fight uses it yet.
        let bossPool = DB.bossfights.filter(ev => !this.state.usedIDs.has(ev.id)
                                                  && this.storyGateOpen(ev));
        
        if (this.state.time > 540 && bossPool.length > 0 && Math.random() < 0.05) {
             this.triggerBossFight();
             return; // pre-empts the intended action
        }

        // ---------------------------------------------------------
        // 2. INTERVENTION CHECK (Ruf-System)
        // ---------------------------------------------------------
        // 10% chance, also on every button: a colleague intercepts you.
        if (DB.reputation) {
            
            // A. Collect every event the player is eligible for.
            let possibleInterventions = this.inTheHouse(DB.reputation.filter(ev =>
                !this.state.usedIDs.has(ev.id) && this.encounterEligible(ev)));

            // B. Roll: 10% chance an encounter happens at all
            if (possibleInterventions.length > 0 && Math.random() < 0.10) {
                
                // 1. Split into story continuations and base events
                let storyEvents = possibleInterventions.filter(e => e.reqStory);
                let baseEvents = possibleInterventions.filter(e => !e.reqStory);
                
                let intervention = this.fledScene?.(possibleInterventions) ?? null;

                // Same rule as the action pools: whoever he ran from, then
                // continuations, then ordinary encounters.
                if (intervention) { /* waiting for him */ }
                else if (storyEvents.length > 0 && Math.random() < this.followUpChance()) {
                    intervention = storyEvents[Math.floor(Math.random() * storyEvents.length)];
                } 
                else if (baseEvents.length > 0) {
                    intervention = baseEvents[Math.floor(Math.random() * baseEvents.length)];
                }
                // Fallback: only story events exist but the 30% roll failed
                else {
                    intervention = possibleInterventions[Math.floor(Math.random() * possibleInterventions.length)];
                }
                
                if (intervention) {
                    this.log({ k: 'log.encounter',
                   v: { title: { ref: { i: intervention.id, path: ['title'] } } } }, "text-yellow-400");
                    
                    // Rendered as type 'rep' for the golden styling
                    this.renderTerminal(intervention, 'rep'); 
                    return; // pre-empts the intended action
                }
            }
        }

        // ---------------------------------------------------------
        // 3. THE ACTUAL ACTION (nothing intercepted it)
        // ---------------------------------------------------------
        
        // Week mode: every action pool has a daily contingent so that no
        // pool can be clicked empty before Friday (design 6.2). An exhausted
        // contingent behaves like an exhausted pool: idle line, time passes.
        if (this.state.week.active && this.weekContingentLeft(type) <= 0) {
            this.renderTerminal(this.weekIdleEvent(type), type);
            return;
        }

        // Special case: phone and sidequest logic
        if (type === 'sidequest') { 
            this.handleSideQuest(); 
            return; 
        }

        // Default: a random event from the chosen pool (coffee, server, calls)
        let pool = DB[type].filter(ev => {
            if (this.state.usedIDs.has(ev.id)) return false;
            if (!this.storyGateOpen(ev)) return false;
            // webOnly events point at the store page - pointless once bought
            if (ev.webOnly && platform.isDesktop) return false;
            return true;
        });

        // Fallback for an exhausted pool
        if (pool.length === 0) { 
            this.renderTerminal(DB.special.empty_pool, type); 
            return; 
        }
        
        // --- FOLGE-EVENT PRIORISIERUNG (30% Chance) ---
        const ev = this.pickFromPool(type === 'calls' ? pool : this.inTheHouse(pool));
        this.spendContingent(type);   // books today's week budget (no-op in day mode)
        
        // Start the event
        this.renderTerminal(ev, type);
    },

    triggerBossFight: function() {
		
        // --- FIX: NO EMAILS DURING BOSSFIGHTS ---
        if (this.state.emailTimer) clearTimeout(this.state.emailTimer);
        if (this.state.emailDelayTimer) clearTimeout(this.state.emailDelayTimer);
        if (this.state.emailChainTimer) clearTimeout(this.state.emailChainTimer);
        if (this.state.emailCooldownTimer) clearTimeout(this.state.emailCooldownTimer);
        
        this.state.emailTimer = null;
        this.state.emailDelayTimer = null;
        this.state.emailPending = false;
        
        // Force the modal shut if it was mid-open
        if (this.state.isEmailOpen) this.stageMail?.('close');
        const emailModal = document.getElementById('email-modal');
        if (emailModal) {
            this.hideOverlay(emailModal);
            this.state.isEmailOpen = false;
            this.state.emailOutcome = null;
        }
        // ------------------------------------------
		
        // Same filter as the pre-emption check above, deliberately - see the
        // comment there. An empty pool is already a handled state.
        let pool = DB.bossfights.filter(ev => !this.state.usedIDs.has(ev.id)
                                              && this.storyGateOpen(ev));
        
        if(pool.length === 0) return;

        // Same as the mail: the first emergency of a career is explained
        // before its countdown starts, and begins from the continuation.
        // i18n-uses: hint.boss.title, hint.boss.text
        if (this.firstTimeHint(this.KEYS.seenFirstBoss, 'hint.boss.title', 'hint.boss.text',
                               () => this.triggerBossFight())) {
            return;
        }

        let boss = pool[Math.floor(Math.random() * pool.length)];

        this.state.activeEvent = true;
        this.state.usedIDs.add(boss.id);
        this.disableButtons(true);

        // The same bookkeeping renderTerminal does - the boss fight is the one
        // event that renders without it, and both lines are load-bearing:
        //
        //  - currentEventId is where every result RECIPE points. Since 6.0 the
        //    result screen resolves { ref: { i: currentEventId, ... } } on
        //    every paint, and with the id still on the PREVIOUS event the
        //    timeout looked up fail.r on an event that has no fail - stat
        //    chips applied, text box empty. A chosen option pointed at the
        //    previous event's same-numbered option the same way. Before 6.0
        //    the literal text travelled along, which is why this only broke
        //    when the recipes arrived.
        //  - recordSeen is what the knowledge book unlocks on; three of its
        //    notes trigger on boss ids and could never light up.
        this.state.currentEventId = boss.id;
        this.state.currentEventType = 'boss';
        this.stageOpen?.(boss, 'boss');
        this.recordSeen('event', boss.id);

		// ---> Boss music <---
        this.playMusic('boss');
        this.updatePresence('boss');

        // Reset before rendering: the bar is shared state and would otherwise
        // start at whatever the previous fight left behind.
        this.state.bossBarPercent = 100;
        this.applyPassiveItems(boss.char);
        this.renderEventHTML(boss, 'boss');

        // Milliseconds. The 50 ms tick is the LOGIC's resolution, not the
        // picture's: on its own it moves the bar in visible 0.33% jumps, a
        // frame in three. EventView.svelte lays a 75 ms width transition over
        // it, and the browser interpolates the steps away.
        let totalTimeMs = boss.timer * 1000;
        let currentTimeMs = totalTimeMs;
        const updateInterval = 50;
        let heldForVoice = 0;

        this.state.bossTimer = setInterval(() => {
            // The clock runs while the fight is ON SCREEN. Open the settings,
            // the backpack or the team view and the card is covered - until
            // 6.4 it kept counting down behind them, and Escape during a fight
            // opens the settings, so the one key that looks like a way out was
            // the fastest way to lose. The emergency stays an emergency: the
            // same question the keyboard asks before reaching through a
            // window, so the list cannot drift apart.
            if (this.windowOverTerminal()) return;

            // And it waits while the narrator reads the scene out. In 21 of 38
            // emergencies the recording at 1x is longer than the clock - a
            // median of 12 seconds of speech against 8 to 20 - so a listener
            // lost before the last sentence, and even at 2x the worst of them
            // took most of the time. Answering early still works, stopping the
            // voice starts the clock, and a reading asked for again with V or
            // the button does not stop it a second time (narrationHoldsClock).
            // The cap is a guard against a recording that never finishes
            // loading, at twice the longest one at the slowest speed.
            if (heldForVoice < this.VOICE_HOLD_MAX_MS && this.narrationHoldsClock()) {
                heldForVoice += updateInterval;
                return;
            }

            currentTimeMs -= updateInterval;

            // The bar reads this from state; EventView.svelte also switches to
            // the pulsing red below 30% on its own.
            this.state.bossBarPercent = Math.max(0, currentTimeMs / totalTimeMs * 100);
            
            if(currentTimeMs <= 0) {
                clearInterval(this.state.bossTimer);
                this.resolveBossFail(boss.fail);
            }
        }, updateInterval);
    },

    resolveBossFail: function(failData) {
        this.stagePick?.({ fail: true });
        this.resolveTerminal(failData, 'boss',
            this.state.currentEventId ? { ref: { i: this.state.currentEventId, path: ['fail', 'r'] } } : null);
    },
    
    handleSideQuest: function() {
        if(!DB.sidequests) return; 

        let pool = DB.sidequests.filter(ev => {
            if (this.state.usedIDs.has(ev.id)) return false;
            if (!this.storyGateOpen(ev)) return false;
            // webOnly events point at the store page - pointless once bought
            if (ev.webOnly && platform.isDesktop) return false;
            return true;
        });

        // What the week is about comes on the day's first errand.
        const due = this.themeChat?.();
        if (!due && pool.length === 0) {
            // In a week even "nothing going on" costs time (design 6.3) -
            // a free click would turn the dry pool into a stalling exploit.
            if (this.state.week.active) {
                this.renderTerminal(this.weekIdleEvent('sidequest'), 'sidequest');
                return;
            }
            this.log({ k: 'log.nothingUp' });
            return;
        }

        const ev = due ?? this.pickFromPool(notTwoChats(this.inTheHouse(pool), this.state.chatLast));
        this.state.chatLast = ev.kind === 'phone';
        this.spendContingent('sidequest');   // books today's week budget (no-op in day mode)

        if (ev.kind === 'phone') {
            this.state.activeEvent = true;
            this.state.currentPhoneEvent = ev;
            this.state.usedIDs.add(ev.id);
            this.disableButtons(true);
            this.recordSeen('event', ev.id);
            // The same bookkeeping renderTerminal does - this branch was the
            // second event path without it (the boss fight was the first,
            // fixed in 6.1): with the id still on the PREVIOUS event, the
            // mail system whitelisted or blocked mails against the wrong
            // event (a chat could never be followed by one), and rich
            // presence kept showing the previous activity for the whole
            // conversation.
            this.state.currentEventId = ev.id;
            this.state.currentEventType = 'sidequest';   // the pool it came from
            this.updatePresence('sidequest');
            this.applyPassiveItems(ev.char);
            // The pixel stage shows Müller with the phone, and who is writing.
            this.stageOpen?.(ev, 'sidequest');

            // Show the notification
            this.state.phone.notification = true;
            this.log({ k: 'log.phone', v: { text: { ref: { i: ev.id, path: ['title'] } } } });
            
            // --- show the phone and scroll to it ---
            this.updatePhoneVisibility();
            setTimeout(() => {
                const phone = document.getElementById('smartphone');
                // Only on the stacked layout, and through engine_ui's one
                // answer to what that is - `innerWidth < 1024` disagreed with
                // the stylesheet at exactly 1024.
                if (phone && this.phoneLayout()) {
                    phone.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 100);
            
        } else {
            this.renderTerminal(ev, 'sidequest');
        }
    },
    
    // --- TERMINAL & CALL SYSTEM ---

    renderTerminal: function(ev, type) {
		// --- Record the event for the mail system ---
        this.state.currentEventId = ev.id;     // "did we already mail for this event?"
        this.state.currentEventType = type;    // "is this a boss fight?"
        this.state.currentEventLoc = ev.loc ?? null;   // "where at the gala?" - the music asks
        this.updatePresence(type);
        // -----------------------------------------------------
				
        this.state.activeEvent = true;
        // A new scene is one of the two moments the music may decide at
        // (the other is the end of a piece): lunch cuts in, a mood may
        // take over. engine_audio.playMusic() reads the type set above.
        this.playMusic();
        if(ev.id) this.state.usedIDs.add(ev.id);
        this.disableButtons(true);
        this.recordSeen('event', ev.id);
        this.fledSeen?.(ev.id);
        this.applyPassiveItems(ev.char);
        // The pixel stage cuts to the scene's place (engine_stage.js).
        this.stageOpen?.(ev, type);



        // Chain event (nodes) or simple event (opts)?
        if (ev.nodes && ev.startNode) {
            this.state.currentChainEvent = ev;
            this.state.currentChainType = type;
            this.renderChainNode(ev.startNode);
        } else {
            this.renderEventHTML(ev, type);
        }
    },

    // 1. NEW SYSTEM (story chains)
    renderChainNode: function(nodeId) {
        const ev = this.state.currentChainEvent;
        const type = this.state.currentChainType;
        const node = ev.nodes[nodeId];
        if (!node) { console.error("Node not found:", nodeId); return; }

        // Which node is on screen. currentChainEvent alone does not say, and
        // relocaliseScene() has to repaint exactly this one after a language
        // switch. Runtime only: saveDay() bails while an event is open, so it
        // never reaches a save file and needs no migration.
        this.state.currentChainNode = nodeId;

        // Node char convention (EVENTS.md, 4): a node's own char beats the
        // event char, char: null forces none. This is what lets one meeting
        // chain switch speakers mid-dialogue - and in the stock the meetings
        // are the only pool that uses it.
        const charName = charDisplayName(('char' in node) ? node.char : ev.char);

        // Build the shared HTML
        this.setTerminalEvent(type, ev.title || t('event.title.call'), node.text, node.opts, true, charName, ev.nodes, !!ev.reqStory,
                              nodeId === ev.startNode ? renderRecipe(this.fledLine?.(ev.id, type)) : null);
        this.loadAhead?.((node.opts ?? []).map(o => ev.results?.[o.next]?.txt ?? ev.nodes?.[o.next]?.text));
    },

    // 2. OLD SYSTEM (simple events)
    // Hands the event to the terminal component, which renders it.
    renderEventHTML: function(ev, type) {
        this.setTerminalEvent(type, ev.title, ev.text, ev.opts, false, charDisplayName(ev.char), null, !!ev.reqStory, renderRecipe(this.fledLine?.(ev.id, type)));
        // the emergency's own outcome too: its clock may choose it
        this.loadAhead?.([...(ev.opts ?? []).map(o => o.r), ev.fail?.r]);
    },

    /**
     * Repaints the terminal out of the tree that is loaded now.
     *
     * Registered against onLanguageChange() in engine.js and called after the
     * new tree is in. Everything else on screen follows the language on its
     * own: the dictionary sits behind a rune, the shell in index.html is
     * refilled by applyStaticStrings(), and the idle screen already stores
     * keys rather than words. What cannot follow is the scene, because its
     * title, its text and its option captions were copied out of the old tree
     * into state.terminal at the moment it opened.
     *
     * Deliberately NOT renderTerminal(): that one starts an event - it books
     * the id as used, records it as seen and applies passive items. This is a
     * repaint, and the two must not be the same function. Both branches below
     * end in the same pure setTerminalEvent() the first render used.
     *
     * What it no longer has to touch, because those surfaces now follow on
     * their own: the result screen (its TEXT - the voice over it is a separate
     * matter, see the result branch below), the morning's status line, the log
     * and the bubbles of a phone chat. All four used to be frozen here on the argument
     * that a record should keep the language it was written in - and the
     * argument did not survive contact with the running game. The log is the
     * account of everything the player has done, half of it in the other
     * language reads as a fault, and the same goes for a chat you are still in.
     *
     * They record IDENTITIES now rather than sentences (engine/recipe.js), so
     * LogFeed, PhoneView, ResultView and MorningView resolve them on every
     * paint and this function has no work left there.
     *
     * What it still does is the SCENE, and only the scene: an event's title,
     * text and captions were copied out of the tree into state.terminal at the
     * moment it opened, and a view model is not something a recipe can stand
     * in for.
     */
    relocaliseScene: function() {
        this.relocalisePhone();
        this.relocaliseMail();

        // A running news ticker restarts in the new language ({#key news}
        // recreates the element, so the scroll begins on the right again) -
        // renderHeader() restarts the removal timer to match, with the new
        // text's duration. Without this the old clock kept running and the
        // ticker vanished mid-scroll.
        this.renderHeader();

        const term = this.state.terminal;

        // The morning mood: title and text come straight from DB.moods and are
        // re-drawable from the id; the status line under them does not, so it
        // stays as it stands.
        if (term.mode === 'morning' && this.state.lastMoodId) {
            const mood = (DB.moods ?? []).find(m => m.id === this.state.lastMoodId);
            if (mood) this.setTerminalMorning(mood.title, mood.text, term.morning?.conditions ?? '');
            return;
        }

        /*
         * The result screen: the text follows on its own, the VOICE cannot.
         *
         * A result is drawn from a recipe, so renderRecipe() re-reads it out
         * of the new tree on the next repaint and the sentence on screen
         * changes language without anything here. The recording does not -
         * engine.js has just hushed the German line, and nothing would start
         * the English one, so a switch on a result screen used to mean
         * silence until the next click.
         *
         * Narrated from the recipe rather than from a stored sentence, which
         * is what makes it exact: what renderRecipe() answers IS what the
         * player is reading, and the hash of that is the recording. A recipe
         * that no longer resolves gives null and stays silent, same as the
         * screen's own fallback.
         *
         * A REFERENCE and nothing else, which is narrower than it first looks
         * and was measured rather than reasoned:
         *
         *   { ref }  the normal option result. It points into the tree, so it
         *            re-resolves and both the text and the recording follow.
         *   { k }    a dictionary line. Interface rather than written prose,
         *            never recorded - the same exclusion the first paint makes
         *            (resolveTerminal hands over `recipe?.k ? null : res`).
         *   { msg }  a sentence composed at runtime, for a result that could
         *            not be located. It is FROZEN: the screen keeps the
         *            language it was written in. Narrating it would ask for
         *            the old language's checksum under the new language's
         *            folder - a 404 every time.
         */
        if (term.mode === 'result') {
            // A favour's card says two things, and so does a result Frau
            // Elster has cancelled (engine_favours): both are read again.
            const { text, more = [], favour, excuse, talk } = term.result ?? {};
            if (text?.ref) this.narrate(more.length ? [text, ...more].map(renderRecipe) : renderRecipe(text), favour ? 'favours' : excuse ? 'excuses' : talk ? 'talk' : 'events');
            return;
        }

        if (term.mode !== 'event') return;

        if (this.repaintDeskScene?.()) return;

        const ev = findEventById(DB, this.state.currentEventId);
        if (!ev) return;

        if (term.event?.isChain && this.state.currentChainNode) {
            this.state.currentChainEvent = ev;
            this.renderChainNode(this.state.currentChainNode);
        } else if (this.state.currentEventType === 'party' && this.partyStageText(ev)) {
            // The hub renders a spread copy with the stage text substituted -
            // repainting the raw event rewound the evening's arc to the
            // arrival prose. Same formula as the first paint, one method.
            this.renderEventHTML({ ...ev, text: this.partyStageText(ev) }, 'party');
        } else {
            this.renderEventHTML(ev, this.state.currentEventType);
        }
    },

    /**
     * The open mail, which held a raw reference into the old tree.
     *
     * `state.email = email` puts the pool object itself into the state, and
     * EmailView reads sender, subject, body and every reply caption straight
     * off it - so a switch left the whole letter standing while the frame
     * around it changed. Unlike the phone, nothing here is "what was already
     * said": a mail is one screen the player is still reading and about to
     * answer, so all of it follows.
     *
     * The id is the join, as everywhere else. A mail that is not in the new
     * tree keeps the old text rather than emptying the window - the parity
     * linter makes that case theoretical, but an empty letter would be worse
     * than a stale one.
     */
    relocaliseMail: function() {
        if (!this.state.isEmailOpen) return;
        const id = this.state.email?.id;
        if (!id) return;
        const fresh = (DB.emails ?? []).find(m => m.id === id);
        if (!fresh) return;
        this.state.email = fresh;
        this.loadAhead?.((fresh.opts ?? []).map(o => o.r), 'mails');
        // An answered one is read again in the new language, like a result
        // screen: the outcome is an index into the letter, so the sentence
        // on screen IS the new tree's, and its checksum is the new recording.
        // The switch has just hushed the old line (engine.js).
        const out = this.state.emailOutcome;
        const r = out && out.index > -1 ? fresh.opts?.[out.index]?.r : null;
        if (r && !/^CMD:/.test(r)) this.narrateOverPause(r, 'mails');
    },

    /**
     * The open phone chat, as far as it can follow.
     *
     * The bubbles stay - they are what was said, in the language it was said
     * in. The REPLIES do not: they are the choice the player is about to make,
     * and German buttons under an English chat is the one place where leaving
     * things alone would actually get in the way.
     *
     * Nothing happens while a reply is in flight (options empty during the
     * typing delay), which is also the only window in which the next node is
     * not yet the one written down.
     */
    relocalisePhone: function() {
        const phone = this.state.phone;
        if (!phone?.open) return;

        const ev = findEventById(DB, this.state.currentPhoneEvent?.id);
        if (!ev) return;

        // ALWAYS re-point the event at the new tree while the chat is open -
        // not only when reply buttons are showing. During the typing window
        // the options are empty and the old guard bailed here, so the pending
        // type-timer then walked the PRE-switch object and served the next
        // node's buttons from the old language.
        this.state.currentPhoneEvent = ev;
        phone.appName = ev.appName ?? phone.appName;

        const node = phone.node ? ev.nodes?.[phone.node] : null;
        if (node && phone.options?.length) {
            phone.options = this._phoneOffers(phone.node);
        }
    },

    // 3. SHARED HTML TEMPLATE
    // Routes a chosen option to whatever handles it.
    chooseOption: function(opt, index = -1) {
        const ev = this.state.terminal.event ?? {};
        // The cupboard and an open account are scenes of the desk, not of the
        // pools: nobody counts their doors (engine_favours.showDeskScene).
        const desk = ev.type === 'bill' || ev.type === 'favour';
        const located = index > -1 && !!this.state.currentEventId && !desk;
        // What was said, for whoever remembers it tomorrow (resolveTerminal).
        this._said = located ? { i: this.state.currentEventId,
            path: [...(ev.isChain ? ['nodes', this.state.currentChainNode] : []), 'opts', index, 't'] } : null;
        // Which door was taken, for the draw's second stage. terminal.event
        // carries the options actually on screen, a chain node's as much as
        // a plain event's, so one line covers both.
        // The pixel stage puts that option's faces on (engine_stage.js).
        if (located) this.stagePick?.({ index });
        if (located) {
            this.recordOption(this.state.currentEventId,
                              ev.isChain ? this.state.currentChainNode : null,
                              index, (ev.opts ?? []).length);
        }
        // An action's arguments can end up on screen - the gala's ending is
        // named in them - so the action is told WHERE they stand, not just what
        // they said. Same shape as the option reference below it.
        if (opt.action) return this.runAction(opt.action,
            located ? { i: this.state.currentEventId, path: ['opts', index, 'action', 'args'] } : null);
        if (ev.isChain) return this.handleChainChoice(opt.next);
        return this.resolveTerminal(opt, ev.type,
            located ? { ref: { i: this.state.currentEventId, path: ['opts', index, 'r'] } } : null);
    },

    // Calls an engine method named by the data.
    // Deliberately a lookup and not eval(): the data describes WHICH method to
    // call, it does not carry executable code.
    //
    // `argsRef` is the path to the action's own arguments in the data tree. It
    // travels as one extra argument after the declared ones, which is why only
    // finishParty() takes it: the other action in the stock,
    // goToPartyStation(), puts nothing on screen that could need re-reading.
    runAction: function(action, argsRef = null) {
        if (typeof action !== 'object' || !action.fn) {
            console.error("Invalid action, expected { fn, args }:", action);
            return;
        }
        const fn = this[action.fn];
        if (typeof fn !== 'function') {
            console.error(`Unknown action: ${action.fn}`);
            return;
        }
        return fn.apply(this, [...(action.args || []), argsRef]);
    },


    handleChainChoice: function(nextId) {
		this.playAudio('ui');
        const ev = this.state.currentChainEvent;

        // Case 1: another node
        if (ev.nodes && ev.nodes[nextId]) {
            this.stageNode?.(nextId);
            this.renderChainNode(nextId);
            return;
        }

        // Case 2: a result, ending the chain
        if (ev.results && ev.results[nextId]) {
            const res = ev.results[nextId];
            // a chain ends in a named result; the stage's faces go by it
            this.stagePick?.({ result: nextId });
            // A result names its text `txt`; the effects carry the same letters
            // as an option. It used to accept min/fl/al/cr as second names as
            // well - an alias kept for events that have long since gone, and
            // used by not one place in the data. Dropped with the rename.
            this.resolveTerminal({
                r:    res.txt,
                m:    res.m || 0,
                l:    res.l || 0,
                a:    res.a || 0,
                b:    res.b || 0,
                loot: res.loot || null,
                rem:  res.rem  || null,
                next: res.next || null,
                rep:  res.rep  || null
            }, this.state.currentChainType,
               ev.id ? { ref: { i: ev.id, path: ['results', nextId, 'txt'] } } : null);
            this.state.currentChainEvent = null;
            return;
        }

        console.error("Chain error: target not found", nextId);
        this.resolveTerminal({ r: t('event.chainBroken') }, "calls", { k: 'event.chainBroken' });
    },

    /**
     * THE clock. Advances time, books the half-hour boundary tickets that
     * pass with it (capped at 16:30 - see the design note inside
     * resolveTerminal for why tickets count by boundary), and checks the
     * 13:37 moment.
     *
     * One function for every path that moves time, and that is the point:
     * the phone results had a copy that moved time WITHOUT tickets (and a
     * flat 15 minutes at that), the mails another one - three clocks that
     * each told a slightly different time, while the simulator modelled all
     * of them like the terminal. countTickets is false only for the weekly
     * meeting, the one stretch whose runtime deliberately does not count.
     */
    advanceClock: function(minutes, countTickets = true) {
        const before = this.state.time;
        if (countTickets) {
            const SHIFT_END_TIME = 16 * 60 + 30;   // tickets stop at closing time
            const oldChunk = Math.floor(before / 30);
            const capped = Math.min(before + minutes, SHIFT_END_TIME);
            this.state.tickets += Math.max(0, Math.floor(capped / 30) - oldChunk);
        }
        this.state.time += minutes;
        this.favourArrives?.();
        this.checkLeetMoment(before);
    },

    /**
     * Applies a chosen option and advances the day.
     *
     * Used to take eleven positional parameters, hand-serialised into an inline
     * onclick. A missing comma shifted every value after it, and the reputation
     * object had to be JSON-parsed back out of an HTML attribute. It now takes
     * the option object as authored in the data files.
     *
     * @param {object} opt  { r, m, l, a, b, loot, rem, next, rep }
     * @param {string} type event pool the option came from
     */
    resolveTerminal: function(opt, type, resRecipe = null) {
        opt = opt || {};
        let res = opt.r;
        // How the result line finds its way back into the log in whatever
        // language is running. Each caller knows its own identity and hands it
        // over; see engine/recipe.js. Without one the line is a literal, which
        // is the honest answer for text that was composed here.
        let recipe = resRecipe;
        const loot = opt.loot || null;
        const rem  = opt.rem  || null;
        const next = opt.next || null;
        const repData = opt.rep || null;
        // Without an option behind it an emergency's clock ran out.
        // An excuse is no answer to the scene, so nobody keeps it in their file.
        const said = opt.excuse ? null : this._said ?? (this.state.currentEventId ? { i: this.state.currentEventId, path: null } : null);
        this._said = null;
        // The yellow note hung at a scene he could have left, and he did not.
        if (EXCUSE_TYPES.includes(type) && this.state.excusesLeft > 0) this.noteSeen?.('excuse');

        // Numeric fallbacks: data files omit values that are zero.
        const m = typeof opt.m === 'number' ? opt.m : 0;
        const l = typeof opt.l === 'number' ? opt.l : 0;
        const a = typeof opt.a === 'number' ? opt.a : 0;
        const b = typeof opt.b === 'number' ? opt.b : 0;

        this.playAudio('ui');
	
        // --- BUGFIX: STOP THE TIMER ---
        if (this.state.bossTimer) {
            clearInterval(this.state.bossTimer);
            this.state.bossTimer = null;
        }
        
	
        // --- INTRANET TRIGGER  ---
        // The first time, the career keeps the window (doors.js): the card of
        // the result says so, and the log below, after the result line.
        let doorFound = null;
        if (res === "CMD:OPEN_INTRANET") {
            res = t('event.cmd.intranet');
            recipe = { k: 'event.cmd.intranet' };
            if (this.openFromScene('intranet')) doorFound = 'intranet';
        }

        // --- BOARD TRIGGER ---
        if (res === "CMD:OPEN_BOARD") {
            res = t('event.cmd.board');
            recipe = { k: 'event.cmd.board' };
            if (this.openFromScene('board')) doorFound = 'board';
        }

        // --- VENDING MACHINE TRIGGER (6.3) ---
        // lint-data reads the commands out of this file, so a data file can
        // name only one that is handled here - CMD:OPEN_VENDNIG would otherwise
        // land in the log as text, at 0 errors and 0 warnings.
        if (res === "CMD:OPEN_VENDING") {
            res = t('event.cmd.vending');
            recipe = { k: 'event.cmd.vending' };
            this.openVending();
        }
        // --------------------------------

        if(type === 'coffee') this.state.coffeeConsumed++;
		
		// Drinking with Bernd, or the rum cake
        if (next === 'path_bernd_drunk' || next === 'path_cake_drunk') {
            this.state.drunkEndTime = this.state.time + m + 60; 
            this.log({ k: 'log.drunk' }, "text-purple-400 italic");
        }

        // What the decision does to the ticket pile, for the result card. Read
        // off the counter rather than recomputed, so the card cannot drift
        // from the two places that change it: a real call clears one, and the
        // clock adds one per half hour it steps over. Both happen below.
        const ticketsBefore = this.state.tickets;

        // Time & tickets
        //
        // Tickets are counted by BOUNDARY, not by duration: every half hour the
        // clock steps over adds one. Which is why an option's cost decides how
        // many arrive - 15:10 to 16:10 crosses 15:30 and 16:00, so two.
        //
        // The weekly meeting is exempt, and that is the one exception in the
        // whole model. Its runtime simply does not count:
        //
        //   - it is COMPULSORY. Friday does not end until it is over, so this
        //     is the one stretch a player cannot decide against;
        //   - it is UNANSWERABLE. Calls are the only thing that removes a
        //     ticket, and the action bar is gone while the meeting runs;
        //   - it is UNSEEABLE. The twelve chains run 35 to 60 minutes and the
        //     start lands anywhere past 15:00, so the same meeting costs one
        //     ticket or two depending on two things nobody can read off the
        //     screen. Measured over 1,883 Fridays: one ticket in 63% of runs,
        //     two in 37%, and in up to 7% of them the second one was fatal -
        //     after the week had in effect been survived.
        //
        // The lunch break is deliberately NOT exempt although it can run
        // longer (up to 90 minutes): it is chosen, it sits mid-day, and the
        // afternoon that follows is long enough to work the ticket off again.
        //
        // Skipped rather than time-shifted. A paused ticket clock would mean a
        // second, invisible sense of time running beside the visible one, and
        // with at most 45 minutes left after a meeting the two would come to
        // the same thing anyway.
        // Answering a call clears a ticket - a REAL call. The idle fallbacks
        // (fallback_week_* for a spent contingent, fallback_empty for a dry
        // pool) render with the pool's type and used to walk through this
        // branch too: with the calls contingent spent, every click on "the
        // hotline is silent" still removed a ticket for 20 minutes - a
        // farmable sink the design comment on the contingent explicitly rules
        // out, and one the week simulator never modelled. Ids, not display
        // text: the fallback_ prefix is the idle family's naming convention
        // in data_special.js.
        if (type === 'calls' && !this.state.currentEventId?.startsWith('fallback_')) {
            this.state.tickets = Math.max(0, this.state.tickets - 1);
        }

        // What the answer comes to is read off the clock it was given at: a
        // colleague's hour begins and ends by it (engine/favours.js pressed).
        const { a: finalA, b: finalB } = this.impactOf({ a, b });

        // The development talk is the other thing nobody can decide against.
        this.advanceClock(m, type !== 'meeting' && type !== 'talk');

        // Lunch check, with a window rather than an open-ended threshold.
        // A single option can cost up to four hours (the boss fights), so one
        // choice can carry the clock from 11:50 straight past the afternoon -
        // and the old condition would then have announced the lunch break at
        // half past three. Past the window the break is simply missed, which
        // is both more believable and the thing an office actually does.
        const LUNCH_FROM = 12 * 60;
        const LUNCH_UNTIL = 14 * 60;
        let triggerLunch = false;
        if (!this.state.isPartyMode && !this.state.lunchDone && this.state.time >= LUNCH_FROM) {
            this.state.lunchDone = true;              // either way it is over for today
            if (this.state.time < LUNCH_UNTIL) {
                triggerLunch = true;
            } else {
                this.log({ k: 'log.lunchMissed' }, "text-slate-400");
            }
        }

        // Meeting check (week Friday finale, design 8.1): the first
        // transition past 15:00 turns the next continue button into the walk
        // to the meeting room. Lunch keeps right of way; 16:30 stays the
        // hard end either way, the 90-minute buffer is deliberate.
        let triggerMeeting = false;
        if (!triggerLunch && !this.state.isPartyMode && this.state.week.active
            && this.state.week.dayIndex === 5 && !this.state.meetingDone
            && this.state.time >= 15 * 60) {
            triggerMeeting = true;
        }
        // The development talk the same way, past two o'clock (engine_talk.js).
        const triggerTalk = !triggerLunch && !triggerMeeting && !this.state.isPartyMode && !!this.talkCalls?.();

        // --- DIFFICULTY AND LAZINESS LOGIC ---
        const was = { al: this.state.al, cr: this.state.cr };
        this.addStat('fl', l);
        this.addStat('al', finalA);
        this.addStat('cr', finalB);
        // What Frau Elster could take back: what really came on top.
        const undo = { a: Math.max(0, this.state.al - was.al), b: Math.max(0, this.state.cr - was.cr) };

        // --- Floating Text ---
        if (l !== 0) this.showFloatingText('val-fl', l);
        if (finalA !== 0) this.showFloatingText('val-al', finalA);
        if (finalB !== 0) this.showFloatingText('val-cr', finalB);

        this.reportImpact(finalA, finalB);

        // Record a point for the day curve on the end screen.
        this.recordStatPoint();
        
        // --- REPUTATION LOGIC  ---
        // repData arrives as the object straight from the data file. It used to
        // travel through an HTML attribute and be JSON-parsed back out here.
        const moves = repData && typeof repData === 'object' ? this.applyReputation(repData, said) : [];

        // Set the story flag (day-stamped in week mode, see setStoryFlag)
        if (next && next !== "") {
            this.setStoryFlag(next);
        }
        
        // --- COUNT PARTY PROGRESS ---
        if (this.state.isPartyMode && type === 'party' && next === GALA_HUB) {
            this.state.partyProgress++;
        }
        
        // --- ITEMS REMOVED (rem) ---
        if (rem && rem !== "") {
            // Index of the first matching item
            let index = this.state.inventory.findIndex(i => i.id === rem);
            if (index > -1) {
                // Remove exactly one item at that index
                this.state.inventory.splice(index, 1);
                this.log({ k: 'log.itemLost', v: { item: itemNameValue(rem) } }, "text-orange-400");
            }
        }
        // --------------------------------

        // --- ITEM LOGIC: LOOT ---
        this.grantItem(loot);
        
        this.log(recipe ?? { msg: String(res ?? '') }, '', true);
        // i18n-uses: log.door.intranet, log.door.board
        if (doorFound) this.log({ k: `log.door.${doorFound}` }, "text-sky-400");
        const saves = `${this.state.rageWarningReceived}${this.state.chefWarningReceived}`;
        this.updateUI();
        // The last straw cannot be cancelled: a valve has gone off for it, or
        // the day is over.
        const voidable = undo.a + undo.b > 0 && !this.state.pendingEnd
            && saves === `${this.state.rageWarningReceived}${this.state.chefWarningReceived}`;

        // Render the UI
        // The key travels, not the word - see setTerminalResult. Which also
        // means lint-i18n can no longer see these five as used, so they are
        // declared here by hand.
        // i18n-uses: terminal.btn.lunch, terminal.btn.meeting, terminal.btn.talk, terminal.btn.continue
        // i18n-uses: terminal.btn.clockOff, terminal.btn.gameOver
        let btnAction = triggerLunch ? "triggerLunch" : triggerMeeting ? "triggerMeeting" : triggerTalk ? "triggerTalk" : "reset";
        let btnKey = triggerLunch ? 'terminal.btn.lunch' : triggerMeeting ? 'terminal.btn.meeting' : triggerTalk ? 'terminal.btn.talk' : 'terminal.btn.continue';
        let btnColor = "bg-blue-600 hover:bg-blue-500";

        if (this.state.pendingEnd) {
            // --- Monday to Thursday in a week: the day is over, the run is
            // not. Without this branch the button falls through to the fail
            // case below and shouts GAME OVER before the night screen. ---
            if (this.state.pendingEnd.isNight) {
                btnAction = "finishGame";
                btnKey = 'terminal.btn.clockOff';
                btnColor = "bg-green-600 hover:bg-green-500";
            }
            // --- The disguised party trap ---
            else if (this.state.pendingEnd.isParty) {
                btnAction = "startParty";
                btnKey = 'terminal.btn.clockOff';       // the same key as the normal win, so the
                                                        // disguise cannot come apart in translation
                btnColor = "bg-pink-600 hover:bg-pink-500"; // A nasty pink as a small hint
            } else {
                // --- normal ending ---
                btnAction = "finishGame";
                if (this.state.pendingEnd.isWin) {
                    btnKey = 'terminal.btn.clockOff';
                    btnColor = "bg-green-600 hover:bg-green-500";
                } else {
                    btnKey = 'terminal.btn.gameOver';
                    btnColor = "bg-red-600 hover:bg-red-500";
                }
            }
        }

        if (opt.excuse) this.stageExcuse?.(opt.excuse); else this.stageAnswer?.(opt);

        this.setTerminalResult(recipe ?? { msg: String(res ?? '') },
                               m, l, finalA, finalB, btnAction, btnKey, btnColor,
                               this.state.tickets - ticketsBefore,
                               recipe?.k ? null : res,
                               { moves, undo: voidable ? undo : null, excuse: opt.excuse ?? null, door: doorFound, talk: opt.talk ?? null });
    },

    // async: lunch is its own pool and loads on demand like the others.
    // prefetchAll() fetches it in the background long before noon; the await
    // here covers the case of someone being faster than the connection.
    triggerLunch: async function() {
        // Like reset(): a notice that stood in front of the ending has queued
        // it after this button was armed.
        if (this.state.pendingEnd) { this.finishGame(); return; }
        // The same claim trigger() makes, and for the same reason: the result
        // button is never disabled, so on a cold pool two clicks ran two
        // continuations - two renderTerminal calls, the passive item bonus
        // applied twice and two ids burned. lunchDone cannot guard it, it was
        // already set when the button was armed.
        if (!DB.lunch) {
            if (this.state.isLoadingPool) return;
            this.state.isLoadingPool = true;
            try { await ensure('lunch'); }
            finally { this.state.isLoadingPool = false; }
            if (this.state.pendingEnd || this.state.isPartyMode) return;
        }
        let pool = DB.lunch ?? [];
        // A dish with a day of its own (`weekDay`, 1 to 5) is served on that
        // day alone. The day mode names no weekday, so it may have it always.
        if (this.state.week.active) pool = pool.filter(ev => !ev.weekDay || ev.weekDay === this.state.week.dayIndex);

        // Story gate and follow-up priority, exactly as in the action pools
        // (see the intervention check above): a continuation must not turn up
        // without its prerequisite, and it jumps the queue with the same
        // FOLLOWUP_CHANCE. Lunch used to draw from the raw pool, which was
        // harmless only while no lunch event carried a reqStory.
        const followUps = pool.filter(ev => ev.reqStory && this.storyGateOpen(ev)
                                                && !this.state.usedIDs.has(ev.id));
        const basePool = pool.filter(ev => !ev.reqStory);
        // A scene the player is owed comes before the roll (dueFollowUp).
        const due = this.dueFollowUp(this.inTheHouse(followUps));

        if (due) {
            pool = [due];
        } else if (followUps.length > 0 && Math.random() < this.followUpChance()) {
            pool = followUps;
        } else if (basePool.length > 0) {
            pool = basePool;
        } else {
            // Fallback: nothing but continuations left and the roll failed
            pool = followUps;
        }
        // Week mode: no repeated lunch within one week (design 6.3). The day
        // mode keeps drawing from the full pool - within a single day a
        // repeat is impossible anyway, so behaviour stays identical.
        if (this.state.week.active) {
            const fresh = pool.filter(ev => !this.state.usedIDs.has(ev.id));
            if (fresh.length) pool = fresh;   // all used up: a repeat beats no break
        }
        if (!pool.length) {
            // Should never happen; better to skip the break than to hang.
            console.warn('Lunch pool unavailable, skipping the break.');
            this.reset();
            return;
        }
        pool = this.inTheHouse(pool);
        const randomLunch = pool[Math.floor(Math.random() * pool.length)];
        if (this.state.week.active) this.state.usedIDs.add(randomLunch.id);
        this.renderTerminal(randomLunch, 'lunch');
    },

    /**
     * The morning screen.
     *
     * `forceEffect` is for testing only: it narrows the draw to one category
     * so an effect can be triggered on purpose instead of rolled for. From the
     * developer console:
     *     engine.triggerMorningMood('tickets')
     * The regular call stays parameterless and therefore random.
     */
    /**
     * Records the current standing for the day curve.
     *
     * Called after every effect so that jumps (meltdown, written warning) show
     * up in the curve as what they are. A day can hardly produce more than 200
     * points; the cap is pure caution.
     */
    /**
     * 13:37 Uhr.
     *
     * The clock moves in jumps and therefore almost never lands on the minute
     * exactly, so this checks whether it passed the mark in the last step.
     * Once a day, purely decorative: no values, no consequences, just a line
     * in the log for those who look.
     *
     * The lines themselves live in data_special.js, drawn like the valve texts.
     * They are scene prose, so they belong with the data in both languages -
     * the interface dictionary is for captions.
     */
    checkLeetMoment: function(timeBefore) {
        const LEET = 13 * 60 + 37;
        if (this.state.leetSeen) return;
        if (timeBefore >= LEET || this.state.time < LEET) return;

        // Core data missing (tools, tests): no line rather than a crash, and
        // the moment is not marked as seen, so a later crossing still counts.
        const lines = DB.special?.leet;
        if (!lines?.length) return;

        this.state.leetSeen = true;
        // The INDEX is written down, not the line it drew: both trees carry the
        // same list length (lint-parity enforces it), so the same index is the
        // same joke in the other language.
        const pick = Math.floor(Math.random() * lines.length);
        this.log({ ref: { p: 'special', path: ['leet', pick] } }, "text-cyan-400 italic");
    },

    /** Draws a morning's mood out of its bags. */
    drawMood: function(forceEffect = null) {
        // The CATEGORY by the real distribution, the
        //    TEXT out of that category's own bag (see draw_bag.js).
        //
        //    Drawing an index into the whole list and taking its category
        //    keeps the odds exactly where they were - a category's chance IS
        //    its share of the 118 entries. One bag over all 118 would get the
        //    odds right only across a full cycle of some twenty-four weeks,
        //    and would guarantee a late stretch with no quiet morning left in
        //    it at all, because the 60 quiet entries would be used up. 63 of
        //    the 118 never appeared in twenty weeks before this.
        let effect = forceEffect;                 // test path, see the comment above
        if (effect && !DB.moods.some(m => m.effect === effect)) {
            const known = [...new Set(DB.moods.map(m => m.effect))].join(', ');
            console.warn(`Unknown morning category "${effect}". Available: ${known}`);
            effect = null;
        }
        if (!effect) effect = DB.moods[Math.floor(Math.random() * DB.moods.length)].effect;

        const group = DB.moods.filter(m => m.effect === effect);
        let mood = group[drawIndex('mood_' + effect, group.length)];
        // An immediate repeat can now only happen at a bag's boundary; one
        // further draw settles it.
        if (group.length > 1 && mood.id === this.state.lastMoodId) {
            mood = group[drawIndex('mood_' + effect, group.length)];
        }
        return mood;
    },

    /** The id of the mood the coming morning will have, drawn early: the pixel
     *  stage has Müller on his way in while the boot lines still run, and what
     *  he comes with goes with the text (stage/src/sim/coming.js). The morning
     *  screen takes this one then. The tutorial's day has no morning. */
    comingMood: function() {
        if (this.lesson?.isActive || !DB.moods?.length) return null;
        this.state.nextMoodId ??= this.drawMood().id;
        return this.state.nextMoodId;
    },

    /**
     * A point on the day's curve.
     *
     * `tk` is the open tickets, and it joined the other four in 6.4: the pile
     * is the most common way to lose a day and the end screen's chart did not
     * draw it, so the one screen a player holds still and reads left out the
     * thing that most often ended the run.
     *
     * A save format, so the rules of CLAUDE.md apply: a reader takes every key
     * with `?? 0`, migrateStatPoints carries the old shape across, and
     * week-flow.test.mjs holds both. Old points carry no `tk` at all, and the
     * chart draws no ticket line for them rather than a flat zero - they had
     * tickets, nobody wrote them down.
     */
    recordStatPoint: function() {
        const h = this.state.statHistory;
        if (!h || h.length > 200) return;
        h.push({
            m: this.state.time,
            l: Math.round(this.state.fl),
            a: Math.round(this.state.al),
            b: Math.round(this.state.cr),
            tk: this.state.tickets
        });
    },

    /** The curve's first point: what the day begins with, before its mood. */
    startCurve: function() {
        this.state.statHistory = [];
        this.recordStatPoint();
    },

    triggerMorningMood: function(forceEffect = null) {
        // Fallback for a category missing from the data files
        if (!DB.moods || DB.moods.length === 0) {
            this.reset();
            return;
        }
        
        // --- Resume music after the boot sequence ---
        this.playMusic('office');
        // GlobalCorp FM's day begins with the morning screen (7.2).
        this.radioNewDay?.();
        
        // Release the buttons after the brief setup
        this.disableButtons(false);
        this.state.activeEvent = false;

        // 1. The morning's mood: the one the pixel stage already brought him
        //    in with (comingMood), or drawn here.
        const drawn = forceEffect ? null : DB.moods.find(m => m.id === this.state.nextMoodId);
        const mood = drawn ?? this.drawMood(forceEffect);
        this.state.lastMoodId = this.state.nextMoodId = mood.id; // remembered for next time
        // The pixel stage starts its day here, at 7:30, with this morning's
        // mood for its weather (engine_stage.js) - unless it began with the
        // boot lines. Only then is the mood used up.
        this.stageNewDay?.();
        this.state.nextMoodId = null;
        
        // 2. Apply the mechanics safely
        let statHtml = null;
        
        // The morning scales with the weekday: Friday forgives, Monday does
        // not. 15 points become 12 / 15 / 19.
        const moodVal = Math.round(15 * this.effMult());

        if (mood.effect === "aggro") {
            this.addStat('al', moodVal);
            statHtml = moodLine('text-orange-400 font-bold', { k: 'morning.effect.aggro', v: { value: moodVal } });
        }
        else if (mood.effect === "radar") {
            this.addStat('cr', moodVal);
            statHtml = moodLine('text-red-500 font-bold', { k: 'morning.effect.radar', v: { value: moodVal } });
        }
        else if (mood.effect === "lazy") {
            this.addStat('fl', moodVal);
            this.state.time += 30; // Time lost to oversleeping
            this.state.tickets += 1; // penalty for the thirty minutes lost
            statHtml = moodLine('text-emerald-400 font-bold', { k: 'morning.effect.lazy', v: { value: moodVal } });
        }
        // --- A morning with history: tickets that piled up overnight ---
        else if (mood.effect === "tickets") {
            const extra = this.difficultyTier(); // 1/2/3 extra tickets by chosen level, week-aware
            this.state.tickets += extra;
            statHtml = moodLine('text-red-400 font-bold', { k: 'morning.effect.tickets', v: { count: extra } });
        }
        // --- Excuses: the stock of white lies is no longer a constant ---
        else if (mood.effect === "excuse_minus") {
            if (this.state.excusesLeft > 0) {
                this.state.excusesLeft--;
                statHtml = moodLine('text-red-400 font-bold', { k: 'morning.effect.excuseMinus' });
            } else {
                // Nothing left to cancel - the day starts badly all the same
                this.addStat('cr', moodVal);
                statHtml = moodLine('text-red-500 font-bold', { k: 'morning.effect.radar', v: { value: moodVal } });
            }
        }
        else if (mood.effect === "excuse_plus") {
            // The week mode caps the stock (design 4.4). Without this check
            // the morning mood would have walked straight past that cap and
            // the stock could grow without limit across the five days.
            const cap = this.state.week.active
                ? this.WEEK_DIFFS[this.state.week.level].excuseCap
                : Infinity;
            if (this.state.excusesLeft < cap) {
                this.state.excusesLeft++;
                statHtml = moodLine('text-cyan-400 font-bold', { k: 'morning.effect.excusePlus' });
            } else {
                statHtml = moodLine('text-slate-400 font-bold', { k: 'morning.effect.excuseFull' });
            }
        }

        else if (mood.effect === "normal") {
            statHtml = moodLine('text-slate-400 font-bold', { k: 'morning.effect.normal' });
        }
        else if (mood.effect === "snack") {
            // Snacks only - through grantItem, which owns the capacity rule.
            // The raw push here walked past the hard cap of ten: in week mode
            // the backpack carries over, and a full one gained an eleventh
            // item with no word about it. If the pack is full the morning
            // falls back to its plain line and grantItem's log entry says why.
            const possibleItems = ["energy", "donut", "sandwich", "chocolate"];
            const rItem = possibleItems[Math.floor(Math.random() * possibleItems.length)];
            if (this.grantItem(rItem)) {
                statHtml = moodLine('text-yellow-400 font-bold', { k: 'morning.effect.snack', v: { item: itemNameValue(rItem) } });
            } else {
                statHtml = moodLine('text-slate-400 font-bold', { k: 'morning.effect.normal' });
            }
        }

        // Refresh immediately so bars and clock are correct
        this.updateUI();

        // 3. Rendered by components/MorningView.svelte
        // The morning sets starting values (anger, radar, oversleeping);
        // without its own point the curve would wrongly begin at zero.
        this.recordStatPoint();
        this.log({ ref: { i: mood.id, path: ['text'] } }, 'text-slate-400 italic', true);

        // Week mode: carried baggage plus a bad morning can end the run
        // before the first click. Failing here, immediately and legibly,
        // beats dying confusingly after a harmless first action. The valves
        // may still open in checkEndConditions - then the day carries on.
        if (this.state.week.active) {
            this.checkEndConditions();
            if (this.state.pendingEnd) { this.finishGame(); return; }
        }

        this.setTerminalMorning(mood.title, mood.text, statHtml);
    },

    // --- PARTY SYSTEM ---
    goToPartyStation: async function(loc) {
        await ensure('party');
        this.playAudio('action');
        let pool = DB.party.filter(ev => ev.loc === loc && !this.state.usedIDs.has(ev.id));
        
        if (pool.length === 0) {
            this.log({ k: 'party.noStation' }, "text-slate-400");
            return;
        }
        
        let ev = pool[Math.floor(Math.random() * pool.length)];
        this.renderTerminal(ev, 'party');
    },

    /**
     * The gala's end screen - the second way a week can end.
     *
     * Everything on it used to be assembled here as HTML: the ending's name, the
     * two figures, the achievements of the evening, and the week balance
     * underneath. A string cannot follow a language switch, so since 6.1 this
     * builds a SNAPSHOT and components/PartyReport.svelte draws it. Only the
     * ending's name is prose, and it lives in the data tree - so it travels as a
     * reference to the tree instead of as the word it happened to say.
     *
     * @param {string} title    the ending's name, as the data spelled it
     * @param {string} text     the ending's prose, for the diary
     * @param {object} [argsRef] path to those two in the tree, from runAction()
     */
    finishParty: function(title, text, argsRef = null) {
        // 1. Only mark it as played at the very last moment.
        //
        // BOTH keys on purpose: currentPartyKey is part of the day snapshot,
        // so a party begun under 6.1 and resumed here carries a legacy key -
        // writing only that one left the 6.2 flag unset until the next boot's
        // migration, and the evening could be offered again within the session.
        if (this.state.currentPartyKey) {
            localStorage.setItem(this.state.currentPartyKey, 'true');
        }
        try { localStorage.setItem(this.KEYS.partyPlayed, 'true'); } catch { /* full or private: the evening ends all the same */ }
        this.state.isPartyMode = false;
        
        // --- UNLOCK THE GALA ACHIEVEMENT ---
        this.unlockAchievement('ach_party');

        // ...and the evening goes into the career book. Before the flag above
        // is read anywhere, and before isPartyMode is forgotten: this is the
        // one moment that knows which finale the player got.
        this.recordGala();

        // 2. The party report, as figures and ids
        // The level travels as an id and the day mode's three captions come from
        // the same keys the day report uses: both name the day that has just
        // ended, so they must not drift.
        const mult = this.state.difficultyMult;
        const report = {
            subtitle: argsRef ? { ref: { ...argsRef, path: [...argsRef.path, 0] } } : title,
            l: Math.round(this.state.fl),
            a: Math.round(this.state.al),
            mode: this.state.week.active
                ? { week: true, level: this.WEEK_DIFFS[this.state.week.level].key }
                : { week: false, diff: mult < 1.0 ? 'easy' : mult > 1.0 ? 'hard' : 'normal' },
            // Ids: the component reads their titles out of the running tree.
            //
            // De-duplicated, and that is not cosmetic. achievedIds gets a push
            // per unlock, so an achievement upgraded to a better grade on the
            // same evening stands in it twice - the old string version listed
            // the same trophy twice and nobody noticed. A keyed list cannot
            // even be drawn from that, which is how it was found: the report
            // threw each_key_duplicate and took the whole end screen with it.
            achievements: [...new Set(this.state.achievedIds)],
        };

        // 3. Generate the diary (including the party ending)
        //
        // The ending's prose goes into the page as the {party} mark, and it is
        // prose from the data tree - so it travels the same way the subtitle
        // above does, as a reference rather than as the words that came in.
        this.recordDayResult('survived');
        const partyValue = argsRef ? { ref: { ...argsRef, path: [...argsRef.path, 1] } } : text;
        let diary = this.generateDiaryEntry("PARTY", partyValue);
        diary = this.keepPage?.(diary) ?? diary;

        // 4. A gala on the Friday of a week closes the WEEK as well: counters,
        // balance sheet below the party report, save slot. Level and day are
        // read BEFORE endWeek(), which empties the week - finishWeek() takes the
        // same two along, and the gala must not be the poorer of the two paths.
        let balance = null, isWeek = false, weekMode = null, weekDay = null, theme = null;
        const friends = this.keepFavours?.() ?? null;
        if (this.state.week.active) {
            isWeek = true;
            weekMode = this.WEEK_DIFFS[this.state.week.level].key;
            weekDay = this.state.week.dayIndex;
            theme = this.state.week.theme;
            this.recordWeekResult('survived', 5);
            balance = this.buildWeekBalance({ isWin: true });
            this.submitWeekScore(true, 'gala');
            this.endWeek();
        } else {
            // The day the evening followed. It went to no board at 16:30 -
            // the party took that turn - so it goes now, as a gala. And it is
            // over: finishGame() has left its save alone for the evening.
            this.submitDayScore(true, 'gala');
            this.clearDay();
        }
        this.syncRun(true);          // the empty slot travels at once

        const end = {
            title: { k: 'party.end.title' },
            lead: isWeek ? { k: 'party.end.leadWeek' } : { k: 'party.end.leadDay' },
            cause: "party",
            diary,
            party: report,
            balance,
            isWin: true,
            // endWeek() ran above, so the state no longer knows which mode
            // this ending came from - the header would otherwise have read
            // "Arbeitstag Nr." above a week that was survived.
            isWeek,
            weekMode,
            weekDay,
            theme,
            friends
        };
        // The week's film (8.1), whose cast stands in the hall. The band of the
        // evening makes room for it. A day before a gala has none: its film
        // ends in the office at half past four.
        if (isWeek && this.filmWanted?.(end)) { this.stopMusic(); this.playFilm(() => this.showEnd(end), end); }
        else this.showEnd(end);
    },

    // --- PHONE SYSTEM ---
    openPhone: function() {
        this.playAudio('phone');

        const ev = this.state.currentPhoneEvent;
        this._phoneLand = null;
        this.state.phone = {
            open: true,
            notification: false,
            appName: ev.appName,
            // Who is writing, at the head of the chat: a recipe, so it follows
            // a language switch like the bubbles do.
            title: ev.title ? { ref: { i: ev.id, path: ['title'] } } : { k: 'phone.unknownSender' },
            messages: [],
            options: [],
            node: null,         // set by renderPhoneNode, read by relocaliseScene
            coming: false,      // a message is on its way
            outcome: null       // the id of the result on the screen
        };

        this.renderPhoneNode(ev.startNode);
    },

    // --- PHONE CONVERSATION ---
    //
    // The chat lives in state.phone.messages; PhoneView.svelte draws it. Each
    // message has an id so the typing bubble can be taken out again.
    addPhoneMessage: function(msg) {
        const id = this._phoneMsgId = (this._phoneMsgId || 0) + 1;
        this.state.phone.messages.push({ id, ...msg });
        return id;
    },

    removePhoneMessage: function(id) {
        const i = this.state.phone.messages.findIndex(m => m.id === id);
        if (i > -1) this.state.phone.messages.splice(i, 1);
    },

    // Something is on its way: after `ms` it is there, and `go` puts it on
    // the screen. `_phoneLand` is the same step for whoever does not want to
    // wait (hurryPhone).
    _phoneWait: function(ms, typing, go) {
        const phone = this.state.phone, chat = this.state.currentPhoneEvent?.id;
        const bubble = ms > 0 && typing ? this.addPhoneMessage({ side: 'typing' }) : null;
        const land = () => {
            clearTimeout(this.state.phoneTypeTimer);
            this._phoneLand = null;
            // the chat is over, or another one has begun
            if (this.state.phone !== phone || this.state.currentPhoneEvent?.id !== chat) return;
            phone.coming = false;
            if (bubble) this.removePhoneMessage(bubble);
            go();
        };
        clearTimeout(this.state.phoneTypeTimer);
        if (!(ms > 0)) return land();
        phone.coming = true;
        this._phoneLand = land;
        this.state.phoneTypeTimer = setTimeout(land, ms);
    },

    /** Everything that is still coming, at once. */
    hurryPhone: function() {
        for (let n = 0; this._phoneLand && n < 60; n++) this._phoneLand();
    },

    // The messages of a node, one after the other (engine/chat.js), and then
    // its replies. components/PhoneView.svelte draws both.
    //
    // Takes the node's ID rather than the node, the same way renderChainNode
    // does, so that the id can be written down: relocaliseScene() needs it to
    // put the replies back in the new language after a language switch.
    renderPhoneNode: function(nodeId) {
        if (!this.state.currentPhoneEvent.nodes[nodeId]) { console.error("Phone node not found:", nodeId); return; }
        this.state.phone.node = nodeId;
        // out of the tree as it stands when they are due: the language may
        // have changed while the last message was on its way
        this._phoneLines(['nodes', nodeId], 0, () => { this.state.phone.options = this._phoneOffers(nodeId); });
    },

    // The replies of a node, each with its place there: Friday's chat of a
    // theme week asks only after the four who were there.
    _phoneOffers: function(nodeId) {
        const ev = this.state.currentPhoneEvent, { theme } = this.state.week;
        return (ev.nodes[nodeId].opts ?? []).map((opt, at) => ({ ...opt, at }))
            .filter(opt => !ev.theme || offeredIn(theme, ev, opt));
    },

    // The messages of a node or of a result from the one at `from` on, and
    // then whatever comes after the last.
    _phoneLines: function([where, id], from, then) {
        const ev = this.state.currentPhoneEvent;
        const msgs = ev[where][id].msgs, line = msgs[from], kind = kindOf(line);
        // Every word of a bubble is a RECIPE - see engine/recipe.js - and
        // `who` with it: "Mama" is "Mum" in the other tree. The face comes
        // with a name the house knows, and those are the same in both.
        const at = (key) => ({ ref: { i: ev.id, path: [where, id, 'msgs', from, key] } });
        const face = isTheirs(line) ? DB.chars?.find(c => c.name === (line.who ?? charDisplayName(ev.char))) : null;
        this.addPhoneMessage({
            side: isTheirs(line) ? 'in' : kind === 'me' ? 'out' : kind,
            kind,
            text: at(kind === 'pic' ? 'text' : kind),
            ...(kind === 'pic' && { pic: line.pic }),
            ...(line.bars && { bars: line.bars.map(([, votes], i) => ({ choice: { ref: { i: ev.id, path: [where, id, 'msgs', from, 'bars', i, 0] } }, votes })) }),
            ...(line.who && { sender: at('who') }),
            ...(line.re && { re: at('re') }),
            img: face?.img ?? null
        });

        const next = msgs[from + 1];
        if (!next) return then();
        this._phoneWait(this.state.fastChat ? 0 : onItsWay(next, line), isTheirs(next), () => this._phoneLines([where, id], from + 1, then));
    },

    handlePhoneChoice: function(text, nextId, remId, index = -1) {
		this.playAudio('phone');
        // Re-entrance guard: no options on screen means a reply is already in
        // flight. Used to be a check on the buttons' innerHTML.
        if (this.state.phone.options.length === 0) return;
        if (remId && this.itemsShut?.()) return;      // Egon is taking stock
        const fromNode = this.state.phone.node;
        this.state.phone.options = [];
        nextId = outcomeOf(this.state.week.theme, this.state.currentPhoneEvent, nextId);

        // What Miller sent is the caption of the option he pressed, so the node
        // and its index are the identity. `text` stays as the fallback for the
        // keyboard path, which has no index to give.
        const evNow = this.state.currentPhoneEvent;
        this.addPhoneMessage({
            side: 'out',
            text: (evNow?.id && fromNode && index > -1)
                ? { ref: { i: evNow.id, path: ['nodes', fromNode, 'opts', index, 't'] } }
                : { msg: String(text ?? '') }
        });

        if (remId) {
            let itemIndex = this.state.inventory.findIndex(i => i.id === remId);
            if (itemIndex > -1) {
                this.state.inventory.splice(itemIndex, 1);
                this.log({ k: 'log.itemLost', v: { item: itemNameValue(remId) } }, "text-orange-400");
                this.updateUI(); // reflect the inventory change right away
            }
        }
        // -----------------------------------------------
        

        let ev = this.state.currentPhoneEvent;
        let validNext = (ev.results && ev.results[nextId]) || (ev.nodes && ev.nodes[nextId]);
        
        if (!validNext) {
            console.error("Missing Node:", nextId);
            this.addPhoneMessage({ side: 'error', text: { k: 'phone.disconnected' } });
            setTimeout(() => {
                this.closePhone();
                this.state.activeEvent = false;
                this.disableButtons(false);
                this.stageFollow?.('idle');
            }, 2000);
            return;
        }

        // FALL A: STORY ENDE (Result)
        if (ev.results && ev.results[nextId]) {
            let res = ev.results[nextId];
            this.stagePick?.({ result: nextId });
            this.stageAnswer?.(res);

            // The authored removal, finally applied - and BEFORE the loot, so
            // the freed slot is there for it. res.rem was never read anywhere:
            // sq_prince_return removes the black card and grants the prince's
            // letter, yet the card stayed in the backpack forever.
            if (res.rem) {
                const remIndex = this.state.inventory.findIndex(i => i.id === res.rem);
                if (remIndex > -1) {
                    this.state.inventory.splice(remIndex, 1);
                    this.log({ k: 'log.itemLost', v: { item: itemNameValue(res.rem) } }, "text-orange-400");
                }
            }

            // Loot through the one shared path. This block was a third,
            // drifted copy of the grantItem rules: its outer guard skipped
            // the grant whenever ANY copy was in the backpack, while
            // grantItem blocks duplicates only for permanent items and lets
            // consumables stack to the cap - a consumable chat reward was
            // silently dropped if the player already held one.
            this.grantItem(res.loot, 'received');
            
        // Stats Update
        const finalL = res.l || 0, { a: finalA, b: finalB } = this.impactOf(res);

        this.addStat('fl', finalL);
        this.addStat('al', finalA);
        this.addStat('cr', finalB);

        // --- Floating text for the phone ---
        if (finalL !== 0) this.showFloatingText('val-fl', finalL);
        if (finalA !== 0) this.showFloatingText('val-al', finalA);
        if (finalB !== 0) this.showFloatingText('val-cr', finalB);
        // ------------------------------------

        this.reportImpact(finalA, finalB);

        // Record a point for the day curve on the end screen.
        this.recordStatPoint();
        
        // --- REPUTATION HANDLING FOR THE PHONE ---
        const moves = this.applyReputation(res.rep, evNow?.id && fromNode && index > -1
            ? { i: evNow.id, path: ['nodes', fromNode, 'opts', index, 't'] } : null);
        
        // --- SET THE STORY FLAG ---
        if (res.next && res.next !== "") {
            this.setStoryFlag(res.next);
        }
        // -----------------------------------
        
            // The outcome stays until the player goes on (8.2), as an answered
            // mail does since 7.1. It shut itself after four and a half
            // seconds, whatever its length, and nobody had read it.
            // What the others say to it comes first (`msgs`).
            const end = () => {
                this.addPhoneMessage({ side: 'end', moves,
                                       text: { ref: { i: ev.id, path: ['results', nextId, 'txt'] } } });
                this.state.phone.outcome = nextId;
            };
            const first = res.msgs?.[0], later = (ms) => (this.state.fastChat ? 0 : ms);
            if (first) this._phoneWait(later(isTheirs(first) ? 1500 : 700), isTheirs(first),
                                       () => this._phoneLines(['results', nextId], 0, () => this._phoneWait(later(900), false, end)));
            else this._phoneWait(later(900), false, end);
        }
        // CASE B: the conversation continues
        else if (ev.nodes[nextId]) {
            this.stageNode?.(nextId);
            // Quick chats: no delay. Otherwise 1.5 to 2.5 seconds, with the
            // dots only where somebody else writes next.
            this._phoneWait(this.state.fastChat ? 0 : 1500 + Math.random() * 1000, isTheirs(ev.nodes[nextId].msgs[0]),
                            () => this.renderPhoneNode(nextId));
        }
    },

    /** Going on after the outcome of a chat: its minutes pass, and the day
     *  goes on. */
    leaveChat: function() {
        const ev = this.state.currentPhoneEvent, id = this.state.phone.outcome, res = ev?.results?.[id];
        if (!res) return;
        // What the lock screen shows of it: the last thing anybody wrote.
        const { messages, title } = this.state.phone;
        const last = messages.findLast(m => m.side === 'in' && m.text && (m.kind ?? 'text') === 'text');
        if (last) this.state.lastChat = { who: last.sender ?? title, said: last.text, at: this.state.time };
        this.closePhone();
        const settled = ev.theme && this.state.week.dayIndex === 5;
        this.log({ k: 'log.phone',
                   v: { text: { ref: { i: ev.id, path: ['results', id, 'txt'] } } } }, '', true);
        // The authored cost, through the shared clock (boundary tickets
        // included). Every phone result used to charge a flat 15 minutes
        // whatever the data said - m:2 and m:20 cost the same, and no ticket
        // ever arrived during a chat. 15 stays the fallback for a result
        // without m.
        this.advanceClock(typeof res.m === 'number' ? res.m : 15);
        this.updateUI();

        if (settled) this.themeSettled?.();
        if (this.state.pendingEnd) { this.finishGame(); return; }
        this.state.activeEvent = false;
        this.disableButtons(false);
        // The terminal was idle behind the chat all along, so nothing else
        // tells the stage that this is over.
        this.stageFollow?.('idle');
        this.checkRandomEmail();
        // What became of the week lies in the folder.
        if (settled) this.openFolder?.();
    },

    closePhone: function() {
        this.state.phone.open = false;
        this.state.phone.notification = false;
        this.state.phone.outcome = null;
        this._phoneLand = null;
        
        // --- Clear the event and re-check visibility ---
        this.state.currentPhoneEvent = null; 
        this.updatePhoneVisibility();
    },

};
