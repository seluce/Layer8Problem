import { KEYS, LEGACY_PARTY_KEYS } from './keys.js';
import { viewedOf } from './archive_news.js';
import { formatClock, freshArchive, DEFAULT_KEYBINDS, DEFAULT_SFX_VOLUME, DEFAULT_MUSIC_VOLUME,
         DEFAULT_NARRATION_VOLUME, DEFAULT_NARRATION_RATE, DEFAULT_NARRATION_KINDS } from './engine_state.svelte.js';
import { t, tf, language } from '../i18n/i18n.svelte.js';
import { DB, ensure } from '../data.js';
import { platform } from '../platform.js';
import { WEEK_DIFFS, dayName } from './engine_week.js';
import { BOARD_NAMES, LEVELS } from './leaderboard.js';
import { recipeKey, renderRecipe } from './recipe.js';
import { drawIndex } from './draw_bag.js';
import { NEWS_MAX_MS } from './ticker.js';
import { REPORT_FORM } from './report_form.js';

// Maximum number of lines kept in the activity log. A whole day, since the end
// screen shows the day's log (7.1): 50 used to cut off the morning by the
// afternoon. A partial autoplay measured 28 lines in the first two and a half
// hours, so a day runs to about a hundred; 300 leaves room for a busy one, and
// the log is part of the saved day, so not unbounded either.
const LOG_MAX_ENTRIES = 300;

/**
 * Has the player done anything yet?
 *
 * showOverlay() hands the keyboard to the window it opens, which is right for
 * a window somebody asked for and wrong for one that is simply THERE when the
 * page loads: the start screen, and the question about an interrupted workday.
 * Those took the keyboard before a single key had been pressed - and the start
 * screen's first control is the DE/EN switch in the corner, so the game opened
 * with a ring around "DE".
 *
 * Whether that ring is DRAWN is a browser's judgement call. :focus-visible is
 * meant to say "the player is navigating by keyboard", and with no input at
 * all to judge by, Firefox says yes and Chromium says no. So this was visible
 * on one browser and invisible on the other, which is why it is a rule here
 * rather than something to check by eye.
 *
 * The first Tab still lands on the first control - engine.js traps Tab inside
 * the open dialog and focuses it when the keyboard is outside. The ring then
 * means what it is supposed to mean.
 */
let playerHasActed = false;
for (const ev of ['pointerdown', 'keydown', 'touchstart']) {
    // Optional-call: the test bench's document has no listeners.
    document.addEventListener?.(ev, () => { playerHasActed = true; }, { once: true, capture: true });
}

// The hard reset tile on the menu's "Save game" page, in its three states.
// engine_ui writes the class list whole (dressResetButtons, triggerHardReset),
// so the three live here once: until the menu became tiles, the timeout that
// disarms the button wrote a fourth look of its own, a grey bar.
const HARD_RESET = {
    idle:  'group w-full flex items-center gap-4 p-4 rounded-xl border text-left transition-colors bg-red-500/10 border-red-500/40 hover:bg-red-500/20 hover:border-red-400',
    armed: 'group w-full flex items-center gap-4 p-4 rounded-xl border text-left transition-colors bg-red-600/30 border-red-400 animate-pulse',
    going: 'w-full flex items-center justify-center gap-4 p-4 rounded-xl border bg-red-600 border-red-400 text-white font-bold',
};
const HARD_RESET_ICON = 'shrink-0 grayscale opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transition-all';

// The line under the button of the two code dialogs (export, import). It
// stands EMPTY until there is something to say and is emptied again once it
// has faded. Up to 7.1 it carried "Code copied!" from the start, hidden only
// by its opacity, and on a phone a long press under the button selected the
// invisible line - Copy then put "Code copied!" on the clipboard instead of
// the code. role="status" in the markup has a screen reader announce it.
const CODE_LINE = {
    ok:  'text-xs text-center text-green-500 font-bold h-4 transition-opacity',
    err: 'text-xs text-center text-red-500 font-bold h-4 transition-opacity',
};
const codeLineTimers = new WeakMap();

// i18n-uses: export.copied, export.copyFailed, export.empty
// i18n-uses: import.accepted, import.unreadable
function sayCodeLine(el, key, tone, fadeAfter = 0) {
    clearTimeout(codeLineTimers.get(el));
    el.textContent = t(key);
    el.className = CODE_LINE[tone];
    el.style.opacity = '1';
    if (!fadeAfter) return;
    codeLineTimers.set(el, setTimeout(() => {
        el.style.opacity = '0';
        // after the 150 ms fade, so the words do not vanish mid-transition
        codeLineTimers.set(el, setTimeout(() => { el.textContent = ''; }, 200));
    }, fadeAfter));
}

function clearCodeLine(el) {
    clearTimeout(codeLineTimers.get(el));
    el.textContent = '';
    el.style.opacity = '0';
}

/**
 * The two windows a scene finds and the side panel keeps (7.1).
 *
 * Until 7.1 each opened from one scene only, and the measured career met the
 * door late: the noticeboard around day 14 to 27, the intranet around day 22
 * to 60 - for windows built to be visited again, the intranet redrawing its
 * pages on every open. Now the first time a scene opens one, it goes into
 * archive.doors and the side panel offers it from then on. The scenes stay:
 * neither is about finding the window, and each has two more doors of its own.
 *
 * `option` and `count` are for backfillDoors() alone, which reads a find made
 * under 7.0 out of archive.seenOptions. They describe the scene as it stands;
 * week-flow.test holds them against both trees, so a rewrite of either scene
 * fails there instead of quietly losing the backfill.
 */
export const DOORS = {
    intranet: { event: 'sq_boss_snoop',      option: 0, count: 3 },
    board:    { event: 'cof_bulletin_board', option: 2, count: 3 },
};

// The windows that can stand over the terminal while a result is on screen -
// see windowOverTerminal(). The same ones the Escape key closes.
const WINDOWS_OVER_TERMINAL = [
    'item-confirm-modal', 'save-export-modal', 'save-import-modal',
    'report-modal', 'global-stats-modal', 'leaderboard-modal', 'inventory-modal', 'team-modal',
    'archive-modal', 'knowledge-modal', 'diary-modal', 'board-modal', 'excuse-modal', 'settings-modal'
];

/**
 * The windows that INTERRUPT the terminal rather than replace it.
 *
 * A mail is not a window the player opened. It drops on a two-second timer in
 * the middle of a scene and carries a countdown, so the narrator has to get
 * out of the way - and then hand the line back, because nobody chose to leave
 * that scene. Everything on WINDOWS_OVER_TERMINAL is the opposite: the player
 * opened it, which is a decision to stop listening.
 *
 * modal-overlay belongs here too, but only while it carries a NOTICE - the
 * written warning, the rage valve, the ticket jam, H.A.L.G.E.R.D.'s two first
 * words. The same element also carries the end of the day and the night, and
 * those end the line instead. Which of the two it is, is decided when the
 * window OPENS (see interruptsTerminal) and booked in _interruptions: by the
 * time it closes, dismissModal() has already emptied state.modal, so asking
 * then would get the answer for a box that is gone - the isEmailOpen trap a
 * second time.
 */
const INTERRUPTS_TERMINAL = ['email-modal'];

/**
 * A blob as base64, a slice at a time.
 *
 * The card is a 1200x630 PNG. Handing fromCharCode the whole byte array at
 * once blows the argument limit - and it would do so on the day the picture
 * grew a little, not on the first try, which is the worst moment to find out.
 */
async function blobToBase64(blob) {
    const bytes = new Uint8Array(await blob.arrayBuffer());
    let binary = '';
    for (let i = 0; i < bytes.length; i += 0x8000) {
        binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    }
    return btoa(binary);
}

/**
 * Puts the picture on the clipboard.
 *
 * Best effort on purpose: the API wants a secure context and a permission the
 * shell may refuse, and a picture the player can still find in a folder is not
 * worth an error message. Says whether it worked, so the button can.
 */
async function copyPicture(blob) {
    try {
        if (typeof ClipboardItem === 'undefined' || !navigator.clipboard?.write) return false;
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        return true;
    } catch {
        return false;
    }
}

export const ui = {

    /**
     * The captions of the two reset buttons, which no mark can write.
     *
     * Both spans carry a data-i18n mark for their RESTING text, and
     * applyStaticStrings() overwrites every marked element on a language
     * switch - unconditionally, which is the point of a mark. These two say
     * something the mark cannot know:
     *
     *   - the soft reset restarts the WEEK in a week, not "the day at 08:00",
     *     and the mark puts the day wording back;
     *   - the hard reset is a two-step button. Armed, it asks "are you sure?"
     *     while `dataset.armed` says true. The mark restored the calm caption
     *     and left the flag standing, so the next click deleted the save
     *     WITHOUT the second question.
     *
     * So they are dressed here, from openSettings and again after every
     * switch. Disarming rather than re-asking is deliberate: after a repaint
     * the visible button is the calm one, and the state now matches it.
     */
    dressResetButtons: function() {
        // In a week the button does not restart "the day at 08:00" - it
        // returns to the last night checkpoint, which can be a different
        // weekday entirely. Saying 08:00 there would be a plain lie.
        const title = document.getElementById('text-soft-reset');
        const sub = document.getElementById('sub-soft-reset');
        const inWeek = this.state.week.active;
        if (title) title.innerText = t(inWeek ? 'settings.softReset.week' : 'settings.softReset.day');
        if (sub) sub.innerText = t(inWeek ? 'settings.softReset.weekSub' : 'settings.softReset.sub');

        const resetBtn = document.getElementById('btn-hard-reset');
        if (resetBtn) {
            resetBtn.dataset.armed = "false";
            const textSpan = document.getElementById('text-hard-reset');
            const iconSpan = document.getElementById('icon-hard-reset');
            if (textSpan) textSpan.innerText = t('settings.hardReset.short');
            if (iconSpan) iconSpan.className = HARD_RESET_ICON;
            resetBtn.className = HARD_RESET.idle;
        }
    },

    // --- NEWS TICKER ---
    checkForNews: function() {
        if (this.state.activeNews !== null) return;
        // GlobalCorp FM's words stand in the same line (RadioLine.svelte)
        if (this.state.fmOnAir && this.state.fmCaptions) return;
        
        if (typeof DB === 'undefined' || !DB.newsTicker) return;

        // Cooldown: 90 Ingame-Minuten
        if (this.state.time - this.state.lastNewsTime < 90) return;

        // 5% Chance
        if (Math.random() <= 0.05) {
            // The draw is recorded, not the line it produced: both trees carry
            // the same list length, so the same index is the same headline.
            // Drawn without replacement (draw_bag.js) - rolling afresh showed
            // the same headline up to seven times a career while others never
            // came up at all.
            const pick = drawIndex('newsTicker', DB.newsTicker.length);
            this.state.activeNews = { ref: { p: 'newsTicker', path: [pick] } };
            this.state.lastNewsTime = this.state.time;
            this.renderHeader();
        }
    },

    // The header line is components/TerminalHeader.svelte, and it measures and
    // runs the headline itself (ticker.js); at the end of the run it calls
    // endNews(). The clock started here is only the net under it, for a
    // headline nothing on screen has run to its end.
    renderHeader: function() {
        if (this.state.activeNews === null) return;

        if (this.state.newsTimer) clearTimeout(this.state.newsTimer);
        this.state.newsTimer = setTimeout(() => {
            this.state.activeNews = null;
        }, NEWS_MAX_MS);
    },

    endNews: function() {
        clearTimeout(this.state.newsTimer);
        this.state.newsTimer = null;
        this.state.activeNews = null;
    },

    updateUI: function() {
		
        // --- AUTOMATIC INVENTORY SORTING ---
        this.state.inventory.sort((a, b) => {
            let itemA = DB.items[a.id];
            let itemB = DB.items[b.id];
            
            // Fallback for an item missing from the database
            if (!itemA) return 1;
            if (!itemB) return -1;

            // Sort priorities
            const getPrio = (item, id) => {
                if (id === 'stressball' || !item.keep) return 1; // Prio 1: cooldowns and consumables
                if (item.keep && !item.quest) return 2;          // Prio 2: tools
                return 3;                                        // 3: quest items and trophies
            };

            let prioA = getPrio(itemA, a.id);
            let prioB = getPrio(itemB, b.id);

            // Lower number sorts first
            return prioA - prioB;
        });
        // ----------------------------------------------
		
        this.state.fl = Math.max(0, Math.min(100, this.state.fl));
        this.state.al = Math.max(0, Math.min(100, this.state.al));
        this.state.cr = Math.max(0, Math.min(100, this.state.cr));
        this.state.tickets = Math.max(0, this.state.tickets);

        // The band's density follows the same three values the bars show.
        this.followPressure();

        // Clock, stat bars, ticket counter and the phone's standby clock are
        // all rendered by components and update themselves from $state.
		
        this.drunkBlur();

        // --- INVENTORY UPDATE (full view and mini slots) ---
        
        // The five slots and the +N badge are rendered by
        // components/InventorySlots.svelte and InventoryBadge.svelte.
        // Both derive from state.inventory and update on their own.
        this.checkAchievements();
        this.checkEndConditions();
        this.updatePhoneVisibility();
        this.stageValues?.();
    },

    /**
     * How drunk Müller is after the whisky with Bernd or the rum cake:
     * drunkEndTime sits an hour past the drinking, and this falls from 1 to 0
     * over that hour of game time.
     */
    drunkLevel: function() {
        const left = this.state.drunkEndTime - this.state.time;
        return left > 0 ? left / 60 : 0;
    },

    /**
     * The classic look blurs the terminal, the phone and the mail, 3px when
     * the drinking is over and less with every minute after: the only place
     * being drunk could show. The pixel look keeps the
     * words sharp - the narrator reads them anyway - and makes the picture
     * drunk instead (stage/src/render/drunk.js, told by stageValues), so a
     * change of look calls this too.
     */
    drunkBlur: function() {
        const blurVal = this.state.stageLive ? 0 : this.drunkLevel() * 3;
        for (const id of ['terminal', 'smartphone', 'email-modal']) {
            const el = document.getElementById(id);
            if (!el?.style) continue;
            if (blurVal > 0.1) { // small tolerance avoids pointless work
                el.style.filter = `blur(${blurVal}px)`;
                el.style.transition = "filter 1s ease";
            } else {
                el.style.filter = 'none';
            }
        }
    },
    
    // --- VISUAL FEEDBACK: item flies into the backpack ---
    animateItemToBackpack: function(imgUrl) {
        if (!imgUrl) return;

        // Target: the backpack button in the navigation
        const target = document.getElementById('btn-inventory'); 
        if (!target) return;

        // 1. Work out the positions
        const targetRect = target.getBoundingClientRect();

        // Target centre (middle of the backpack button)
        const targetX = targetRect.left + (targetRect.width / 2);
        const targetY = targetRect.top + (targetRect.height / 2);

        // Start point, roughly 60px above the backpack - or below it in the
        // pixel look, where the backpack stands at the window's top edge.
        const drop = this.state.stageLive ? -60 : 60;
        const startX = targetX;
        const startY = targetY - drop;

        // 2. Create the ghost image
        const ghost = document.createElement('img');
        ghost.src = imgUrl;
        
        ghost.className = 'fixed w-16 h-16 z-9999 object-contain pointer-events-none transition-all duration-1000 ease-in-out';
        
        // Centre it on the start point
        ghost.style.left = (startX - 32) + 'px'; 
        ghost.style.top = (startY - 32) + 'px';
        ghost.style.opacity = '1';
        ghost.style.transform = 'scale(1) translateY(0)';

        document.body.appendChild(ghost);

        // Force a reflow so the browser registers the start position
        void ghost.offsetWidth; 

        // 3. Start the animation
        setTimeout(() => {
            // Drops 60px onto the button while shrinking and fading out
            ghost.style.opacity = '0'; 
            ghost.style.transform = `translateY(${drop}px) scale(0.1)`;
        }, 10);

        // 4. Clean up and bump the backpack icon.
        //
        // Two problems with relying on transitionend alone: it fires once per
        // animated property (opacity AND transform), and it never fires at all
        // when the tab is in the background - which left the ghost image in the
        // DOM forever. finish() is idempotent and a timer backs it up.
        let finished = false;
        const finish = () => {
            if (finished) return;
            finished = true;
            clearTimeout(fallback);
            ghost.remove();
            target.classList.add('scale-110', 'brightness-125', 'transition-all');
            setTimeout(() => target.classList.remove('scale-110', 'brightness-125'), 300);
        };

        const fallback = setTimeout(finish, 1500); // transition is 1000ms
        ghost.addEventListener('transitionend', finish, { once: true });
    },
    
    updatePhoneVisibility: function() {
        const phone = document.getElementById('smartphone'); 
        if (!phone) return;

        // The phone is needed while a phone event is being handled
        let isPhoneActive = this.state.currentPhoneEvent && this.state.activeEvent;

        if (this.state.autoHidePhone && !isPhoneActive) {
            // Remove 'flex', otherwise 'hidden' has no effect
            phone.classList.remove('flex');
            phone.classList.add('hidden', 'lg:flex'); 
        } else {
            // Show normally again
            phone.classList.remove('hidden', 'lg:flex');
            phone.classList.add('flex');
        }
    },
    
    // --- TERMINAL PANEL ---
    //
    // components/Terminal.svelte renders the children of #terminal-content;
    // only the container's own class attribute is set here, because the element
    // belongs to index.html and Svelte does not manage its attributes.
    //
    // Nothing outside these functions may touch that element.

    // Top edge of the terminal panel, by event type. Matches the colours
    // EventView uses inside, so the panel and its contents read as one thing.
    TERMINAL_ACCENTS: {
        calls: '#3b82f6', boss: '#ef4444', rep: '#eab308', sidequest: '#a855f7',
        server: '#10b981', coffee: '#f59e0b', party: '#ec4899', lunch: '#14b8a6',
        bill: '#ef4444', favour: '#eab308'
    },

    /**
     * Is the screen narrow enough that the page stacks and scrolls?
     *
     * Below 1025px app.css releases the page height and the five panels sit
     * underneath each other instead of side by side. ONE answer to that
     * question, because both the phone's scroll and the terminal's read it,
     * and the old `innerWidth < 1024` disagreed with the stylesheet's
     * `max-width: 1024px` at exactly 1024.
     */
    PHONE_LAYOUT: '(max-width: 1024px)',
    phoneLayout: function() {
        return window.matchMedia?.(this.PHONE_LAYOUT).matches ?? false;
    },

    /**
     * Where the usable screen ends.
     *
     * On the stacked layout the action bar is pinned over the bottom edge, so
     * window.innerHeight is NOT where content stops being readable. Anything
     * asking "is this on screen" has to ask this instead: the tutorial asked
     * the viewport, called a target behind the bar visible, and skipped the
     * scroll that would have freed it.
     */
    usableBottom: function() {
        if (!this.phoneLayout()) return window.innerHeight;
        const bar = document.getElementById('action-bar');
        const top = bar?.getBoundingClientRect().top;
        return typeof top === 'number' ? Math.min(window.innerHeight, top) : window.innerHeight;
    },

    /**
     * Is this element pinned to the screen rather than scrolled with the page?
     *
     * The four action buttons are, on the stacked layout - they live inside
     * the pinned bar. Scrolling to put one "into view" is both pointless and
     * harmful: it is already there, and the browser aims at its natural place
     * at the end of the page.
     */
    pinnedToScreen: function(el) {
        if (!el || !this.phoneLayout()) return false;
        return document.getElementById('action-bar')?.contains(el) ?? false;
    },

    /**
     * Brings the terminal back under the player's eyes.
     *
     * On a phone the five panels stack: at 375x812 the page is 1838px tall,
     * the action bar sits at 1742 and the event at 358. Tapping an action
     * therefore left the event 652px ABOVE the screen - every single action
     * was scroll down, tap, scroll up to read, scroll down again, with the
     * clock running. The bar is pinned to the bottom edge on that layout
     * (app.css) and the event comes to the player.
     *
     * `start`, not `center`: an event card can be taller than the viewport,
     * and centring it would push its title off the top.
     *
     * Not while a window covers the terminal - the same question the keyboard
     * asks before reaching through one - and not during the tutorial, which
     * scrolls to its own target and would be fighting over the page.
     */
    showTerminal: function() {
        if (!this.phoneLayout()) return;
        if (this.windowOverTerminal() || this.state.isEmailOpen) return;
        if (this.lesson?.isActive) return;
        // After the paint, so the panel has the height its new content gives it.
        setTimeout(() => {
            const panel = document.getElementById('terminal');
            if (panel && !this.windowOverTerminal()) {
                panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 60);
    },

    /**
     * Keeps the end of a chat on the screen of a phone.
     *
     * Stacked, the chat has no height of its own to scroll in: every message
     * makes the page longer, below the bar. The outcome closes itself after a
     * few seconds, and whoever did not scroll by hand never read it.
     *
     * Its end, with the replies - unless the newest message is too long for
     * that, then the beginning of the message. The same refusals as above.
     */
    followPhone: function(newest) {
        if (!this.phoneLayout()) return;
        if (this.windowOverTerminal() || this.state.isEmailOpen) return;
        if (this.lesson?.isActive) return;
        const phone = document.getElementById('smartphone');
        if (!phone) return;
        const end = phone.getBoundingClientRect().bottom, room = this.usableBottom();
        if (end <= room) return;
        if (newest && end - newest.getBoundingClientRect().top > room) newest.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else phone.scrollIntoView({ behavior: 'smooth', block: 'end' });
    },

    _setTerminal: function(className, extra) {
        this.state.terminal = { variant: 'system', className, ...extra };

        const term = document.getElementById('terminal-content');
        if (term) term.className = className;

        // The panel belongs to index.html, so its accent is set here rather
        // than by the component rendering inside it.
        const panel = document.getElementById('terminal');
        if (panel) {
            const type = extra?.event?.type;
            panel.style.setProperty('--panel-accent', this.TERMINAL_ACCENTS[type] ?? '#334155');
        }

        // Every change of what the terminal shows runs through here, so this
        // is the one place the phone layout has to follow - and the one place
        // the narrator has to. `speak` carries the sentence to read, and its
        // absence is how every other screen stops the voice: idle, morning,
        // boot. See engine_voice.narrate().
        this.showTerminal();
        // And the one place the pixel stage learns that the player went on.
        this.stageFollow?.(extra?.mode);
        this.state.favourTip = null;
        this.narrate(extra?.speak ?? null, extra?.kind ?? (extra?.mode === 'morning' ? 'morning' : 'events'));
    },

    EVENT_CLASS: 'flex-1 flex flex-col items-center py-3 w-full min-h-full',
    // 60, not 40: at 40 the idle screen's one instruction - "choose an action
    // below", the first line a new player reads in the terminal - measured a
    // contrast of 3.3. At 60 it passes and still reads as standby.
    IDLE_CLASS: 'flex-1 flex flex-col justify-center items-center text-center opacity-60',

    // Back to the resting screen. `variant` picks between the plain system
    // prompt and the H.A.L.G.E.R.D. one shown during the tutorial.
    setTerminalIdle: function(variant = 'system') {
        this._setTerminal(this.IDLE_CLASS, { mode: 'idle', variant });
        // Idle is the safe moment to save: no open event that would have to
        // be restored half-finished.
        this.saveDay?.();
    },

    // Shows an event. components/EventView.svelte renders it from the view model.
    // `nodes` rides along so the component can tell whether an option's next
    // names another conversation node (badge: goes on) or a result (ends) -
    // the same lookup the engine does on the click.
    // `followUp` is whether the scene follows from an earlier decision - the
    // event's reqStory, which is how the draw tells a continuation apart too -
    // and the card says so in its corner.
    // An emergency is read as its own kind: while that line runs its clock
    // waits (engine_events.triggerBossFight), and a player who would rather
    // read it under pressure switches the kind off.
    setTerminalEvent: function(type, title, text, opts, isChain, charName, nodes, followUp = false) {
        this._setTerminal(this.EVENT_CLASS, {
            mode: 'event',
            event: { type, title, text, opts: opts || [], isChain: !!isChain, charName: charName || null, nodes: nodes || null, followUp: !!followUp },
            speak: text,
            kind: type === 'boss' ? 'emergencies' : 'events'
        });
    },

    // Shows the outcome of a chosen option.
    // `action` names the engine method the button calls - a name, not code.
    //
    // `buttonKey` is a dictionary key, not a caption. It used to be the
    // finished word, which meant the one line on this screen that COULD follow
    // a language switch did not: components/ResultView.svelte now translates it
    // on render, so it changes with everything else. The prose above it cannot
    // follow - it is the outcome of an option already chosen - and that is the
    // documented split, not an oversight.
    // `text` is a RECIPE, not a sentence - components/ResultView.svelte resolves
    // it on every paint, so a finished result follows a language switch like
    // everything else recorded. See engine/recipe.js.
    // `tickets` is what the decision did to the pile, plus or minus. The card
    // showed minutes and the three bars but never this, although the pile is
    // the most common way to lose: 82 options in the stock cost an hour or
    // more, which is two tickets, and the longest costs eight.
    // `speak` is the same outcome as a SENTENCE, for the narrator - `text` above
    // it is a recipe, and a recipe has no words until a component resolves it.
    // Left out where the line comes from the dictionary rather than from the
    // tree: an interface string has no recording, and asking for one would be
    // a request for a file that was never made.
    setTerminalResult: function(text, m, l, a, b, action, buttonKey, buttonColor, tickets = 0, speak = null, { moves = [], undo = null } = {}) {
        this._setTerminal(this.EVENT_CLASS, {
            mode: 'result',
            result: { text, m, l, a, b, action, buttonKey, buttonColor, tickets, moves, undo },
            speak
        });
    },

    // Shows the morning mood before the day starts.
    // The mood's text is read like a scene; the conditions under it are not,
    // they carry the morning's price as a number.
    setTerminalMorning: function(title, text, conditions) {
        this._setTerminal(this.EVENT_CLASS, {
            mode: 'morning',
            morning: { title, text, conditions },
            speak: text
        });
    },

    // The action bar reads this from state; see components/ActionBar.svelte.
    disableButtons: function(disable) {
        this.state.buttonsDisabled = disable;
    },

    /**
     * Writes one line into the activity log.
     *
     * Takes either a finished string, as it always did, or a RECIPE - see
     * engine/recipe.js. A recipe is what lets the line follow a language
     * switch instead of staying in the language it happened to be written in:
     *
     *     this.log(t('log.email.sent'), 'text-blue-400')       // frozen
     *     this.log({ k: 'log.email.sent' }, 'text-blue-400')   // follows
     *
     * A recipe is stored as the recipe and NOTHING else - no rendered copy
     * beside it. The line is resolved by whoever draws it, every time, which is
     * what lets it follow a switch. A string is still accepted and stored as
     * `msg`, which now means one thing only: this line has no identity to hold.
     *
     * `tells` marks the line that says what a point on the day's curve was: the
     * outcome of a decision, never the badge or the lost item beside it. It
     * takes the index of the point recorded last, so recordStatPoint() comes
     * first. The minute cannot stand in for it - a mail, an item and a favour
     * cost none, and a mail's line is written after its minutes have passed.
     */
    log: function(spec, colorClass, tells = false) {
        const entry = (spec && typeof spec === 'object') ? { ...spec } : { msg: String(spec ?? '') };

        // Skip a line identical to the previous one - stops the log exploding
        // when the player hammers a button. Compared by IDENTITY, not by the
        // finished sentence: two unlike events that happen to read alike used
        // to be folded into one, and the same event in two languages was not.
        const key = recipeKey(entry);
        // Not the line that tells a point of the curve: two doughnuts are two
        // points, and the second had nothing to say.
        if (!tells && this.state.lastLogMsg === key) return;
        this.state.lastLogMsg = key;

        // Rendered by components/LogFeed.svelte. The id only has to be unique
        // for the keyed each block, so a counter is enough.
        this.state.logEntries.push({
            ...entry,
            id: this._logId = (this._logId || 0) + 1,
            time: formatClock(this.state.time),
            color: colorClass || '',
            ...(tells ? { point: (this.state.statHistory?.length ?? 0) - 1 } : {})
        });

        // Cap the backlog at LOG_MAX_ENTRIES - nobody scrolls back that far.
        if (this.state.logEntries.length > LOG_MAX_ENTRIES) {
            this.state.logEntries.splice(0, this.state.logEntries.length - LOG_MAX_ENTRIES);
        }
    },
    
    // Collapse or expand the log on mobile
    // Only relevant below the lg breakpoint; above it the panel is always
    // visible via lg:block and the toggle is pointer-events-none.
    //
    // Still classList rather than state: the container belongs to index.html,
    // and having LogFeed reach up into its own parent to set a class would be
    // worse than leaving eight lines of DOM code here. It moves into the
    // component once the whole right-hand column is one.
    toggleLog: function() {
        const log = document.getElementById('log-feed');
        const arrow = document.getElementById('log-arrow');
        if (!log) return;

        const nowHidden = log.classList.toggle('hidden');
        if (arrow) arrow.innerText = nowHidden ? "▼" : "▲";
    },
    
    // Rendered by components/EndModal.svelte, which derives theme and button
    // from the title.
    /**
     * Interstitial notice (warning, valve): a title and one line of text.
     * The end of a day goes through showEnd and carries structured fields.
     */

    /**
     * Who is currently holding the page still.
     *
     * Several windows can be open at once - the key bindings sit on top of the
     * settings, "use this item?" on top of the backpack - so the lock is held
     * by name instead of by a flag. It lifts when the last holder lets go, and
     * a second lock or a stray release changes nothing, which a counter cannot
     * promise: a counter that drifts once leaves the page either locked for
     * good or scrolling behind an open dialog.
     *
     * Only visible below 1024px. Above that app.css keeps the body from
     * scrolling anyway, which is why closing the upper of two windows released
     * the page unnoticed for so long.
     */
    _scrollHolders: new Set(),

    lockScroll: function(holder) {
        this._scrollHolders.add(holder);
        document.body.classList.add('overflow-hidden');
    },

    releaseScroll: function(holder) {
        this._scrollHolders.delete(holder);
        if (this._scrollHolders.size === 0) {
            document.body.classList.remove('overflow-hidden');
        }
    },

    /**
     * Shows a full-screen overlay and locks the page behind it.
     *
     * The three lines this replaces (drop "hidden", add "flex", lock scrolling)
     * appeared in 33 places across the engine. Whenever one of them forgot the
     * scroll lock, the page scrolled underneath the dialog.
     *
     * Accepts an element or an id, because half the call sites already hold
     * the element and the other half only know its name.
     */
    /**
     * The open window the keyboard belongs to, or null.
     *
     * Highest z-index wins, because that is what "on top" means here: the
     * item dialog over the open backpack, a warning over both. Asked by the
     * Tab handler in src/engine.js - a window marked aria-modal has to keep
     * the tab order as well, or the keyboard walks out the back of it.
     */
    topmostDialog: function() {
        let best = null, bestZ = -1;
        for (const el of document.querySelectorAll('[role="dialog"]')) {
            if (el.classList.contains('hidden')) continue;
            const cs = getComputedStyle(el);
            if (el.offsetParent === null && cs.position !== 'fixed') continue;
            // All 21 dialogs are `fixed`, so the line above never rejects one
            // and the `hidden` class is doing all the work. A window hidden
            // some OTHER way would therefore collect the keyboard and trap Tab
            // inside a box nobody can see - which is exactly the shape of the
            // 4.1 failure recorded under isOverlayOpen(). Nothing hides with an
            // inline style today; this is here so that it cannot start.
            if (cs.display === 'none' || cs.visibility === 'hidden') continue;
            const z = parseInt(cs.zIndex, 10) || 0;
            if (z >= bestZ) { bestZ = z; best = el; }
        }
        return best;
    },

    /** What focusable controls a window holds, in tab order. */
    FOCUSABLE: 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), '
             + 'textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',

    focusablesIn: function(el) {
        // tabIndex as well: a row of slots has one in the tab order at a time
        // (the backpack, the archive's rack), and 'button' matches the others.
        return [...(el?.querySelectorAll(this.FOCUSABLE) ?? [])]
            .filter(node => (node.offsetParent !== null || node.tagName === 'INPUT') && !(node.tabIndex < 0));
    },

    /**
     * Where the keyboard was before a window opened, so it can go back.
     * One entry per open window, because they stack (settings over the intro,
     * the item dialog over the backpack).
     */
    _focusReturn: [],

    showOverlay: function(target, lockScroll = true) {
        const el = typeof target === 'string' ? document.getElementById(target) : target;
        if (!el) return null;
        // Asked BEFORE the class comes off: the stack below must only grow
        // when a window actually opens.
        const wasOpen = this.isOverlayOpen(el);
        el.classList.remove('hidden');
        el.classList.add('flex');
        if (lockScroll) this.lockScroll(el.id || 'overlay');
        // GlobalCorp FM ends under ANY window that opens - the player's, a
        // mail, a notice, the end of the day (engine_radio.js).
        if (!wasOpen) this.cutRadio?.();
        // The narrator stops when something covers what it is reading. Only on
        // a window that was CLOSED, and only one from the list - a dialog shown
        // over itself has covered nothing new, and the startup windows stand
        // over a terminal that is not saying anything yet.
        if (!wasOpen && WINDOWS_OVER_TERMINAL.includes(el.id)) this.hushNarration();
        if (this.interruptsTerminal(el)) {
            if (!wasOpen) {
                (this._interruptions ??= new Set()).add(el.id);
                this.pauseNarration();
            }
        } else if (el.id === 'modal-overlay') {
            // The end of the day, or the night: the line is over - and so is
            // a notice this box may have just replaced.
            this._interruptions?.delete(el.id);
            this.hushNarration();
        }

        // The keyboard follows the window. aria-modal tells a SCREEN READER to
        // ignore what is behind it, but the tab order went on walking through
        // the controls back there - open the settings over the start screen and
        // the next Tab landed on EXPORT, behind the dialog, out of sight.
        // Remembered so closing can hand it back; without that a player who
        // opens and closes a window finds the keyboard at the top of the page.
        //
        // Only on a window that was closed. Shown over itself - the mail hint
        // replacing the box already on modal-overlay, a second showModal from
        // the chain in checkEndConditions - it would push a second entry that
        // nothing ever pops, and from then on every close hands the keyboard
        // one window too far back: with the Tab trap, to a control behind a
        // dialog that is still open.
        if (!wasOpen) this._focusReturn.push(document.activeElement);
        // After the paint, or the first control is not laid out yet and
        // offsetParent still reads null.
        setTimeout(() => {
            if (el.classList.contains('hidden')) return;    // closed again already
            if (!playerHasActed) return;                    // see playerHasActed
            // A window that drops UNINVITED onto a decision keeps the keyboard
            // on itself (data-focus-self, the mail). Its first control is an
            // answer: the ring sat on it 30 ms after the letter arrived, and
            // Space pressed for the screen behind answered the letter. Tab
            // still walks into the answers from here.
            if (el.hasAttribute('data-focus-self')) {
                el.setAttribute('tabindex', '-1');
                el.focus();
                return;
            }
            const stops = this.focusablesIn(el);
            // The control the CONFIRM KEY would press, where the window names
            // one - otherwise the ring sits on one button while Space presses
            // another. On the end screen that cost the whole report: the ring
            // landed on the day-curve toggle, Space pressed RESTART, and the
            // page reloaded under a player who thought they were opening a
            // chart. Ring and key have to agree.
            const primary = stops.find(node => node.hasAttribute('data-modal-continue'));
            const first = primary ?? stops[0];
            if (first) first.focus();
            else { el.setAttribute('tabindex', '-1'); el.focus(); }
        }, 30);
        return el;
    },

    /**
     * Counterpart to showOverlay. Always releases this overlay's hold on the
     * page - whether the page then scrolls again is decided by whoever else is
     * still holding it, so there is no second argument to get wrong.
     */
    hideOverlay: function(target) {
        const el = typeof target === 'string' ? document.getElementById(target) : target;
        if (!el) return null;
        const wasOpen = this.isOverlayOpen(el);
        el.classList.add('hidden');
        el.classList.remove('flex');
        this.releaseScroll(el.id || 'overlay');

        // Hand the keyboard back to whatever opened this window. Guarded: the
        // button may be gone by now (a component re-rendered), and focusing a
        // detached node silently moves focus to the body.
        //
        // Only for a window that WAS open, for the same reason the push is
        // conditional. Several callers hide on spec rather than on state:
        // closeModals() hides both save dialogs though one of them is open at
        // most, triggerBossFight() asks whether the mail overlay EXISTS, and
        // reset() hides it unconditionally. Each of those popped the return
        // target of whatever window still stood underneath. releaseScroll is
        // a Set and survives being called twice; a stack does not.
        if (wasOpen) {
            const back = this._focusReturn.pop();
            if (back && typeof back.focus === 'function' && back.isConnected) back.focus();
            // The narrator gets its line back - see INTERRUPTS_TERMINAL. A
            // no-op unless this window is one that took it.
            if (this._interruptions?.delete(el.id)) this.resumeNarration();
        }
        return el;
    },

    /**
     * Is an overlay on screen?
     *
     * The third of the trio, and the reason it exists: until 4.1 the intro and
     * the difficulty picker were switched with style.display while every other
     * overlay used the hidden class. An inline style covers the class but does
     * not remove it, so the difficulty picker kept its `hidden` while visible -
     * and every check asking "is it open?" answered no. Escape then fell
     * through to the bottom of its chain and opened the settings menu on top of
     * the picker.
     *
     * One encoding, asked in one place.
     */
    /**
     * Does this window, as it is being shown, interrupt the terminal rather
     * than end what it was saying? See INTERRUPTS_TERMINAL for why the answer
     * is taken now and not when the window closes.
     */
    interruptsTerminal: function(el) {
        if (INTERRUPTS_TERMINAL.includes(el.id)) return true;
        if (el.id !== 'modal-overlay') return false;
        const m = this.state.modal;
        return !!m?.open && !m.isEnd && !m.isNight;
    },

    isOverlayOpen: function(target) {
        const el = typeof target === 'string' ? document.getElementById(target) : target;
        return !!el && !el.classList.contains('hidden');
    },

    /**
     * Does a window stand over the terminal?
     *
     * The keyboard asks this before it reaches THROUGH one. Until 6.3 it did
     * not: Space pressed the continue button behind an open noticeboard - and
     * behind the vending machine, whose option can carry the clock past noon,
     * so the button under it may well say lunch break, or at 16:30 closing
     * time, and either started behind the player's back. The noticeboard is
     * also the one window that opens without locking the page's scrolling, so
     * Q, W, E and R went through it too and started a coffee break behind it.
     *
     * The same windows the Escape key closes in src/engine.js, asked through
     * the same encoding. The mail and the warning letters are not on the list:
     * the keyboard handles both itself, before it gets this far.
     */
    windowOverTerminal: function() {
        const s = this.state;
        if (s.intranetOpen || s.loreOpen || s.vendingOpen) return true;
        if (s.film) return true;      // the day's film, over everything (engine_film.js)
        return WINDOWS_OVER_TERMINAL.some(id => this.isOverlayOpen(id));
    },

    /**
     * Closes the windows that belong to the working day, for finishGame().
     *
     * A mail used to drop over any of them on its two-second timer, and
     * answering it near closing time ended the day from up there; it waits
     * for them since the audit after 7.1 (triggerEmail), but a day can end
     * on another timer too, the phone's. Until 6.3 every one of
     * them outlived the day: the intranet stood over the next morning's
     * terminal, the noticeboard too - empty, because the new day had cleared
     * its notes - the vending machine with its take unspent, and the
     * chronicle even covered the night screen, standing above it. Measured in
     * the built game, Tuesday into Wednesday. Each closer is safe on a window
     * that is not open.
     */
    closeDayWindows: function() {
        if (this.state.intranetOpen) this.closeIntranet();
        if (this.state.loreOpen) this.closeLoreModal();
        if (this.state.vendingOpen) this.closeVending();
        if (this.isOverlayOpen('board-modal')) this.closeBoard();
        // The excuse belongs to the scene, and the scene ends with the day.
        // It stands ABOVE the end screen (10000 over 1500), and its button
        // then spent an excuse and saved the finished day (audit after 7.1).
        if (this.isOverlayOpen('excuse-modal')) this.closeExcuseModal();
        // The backpack and the colleagues stand under the end screen: an item
        // that ends the day, or the phone's timer, left them open behind it and
        // over the next morning (8.1).
        if (this.isOverlayOpen('item-confirm-modal')) this.closeItemConfirm();
        if (this.isOverlayOpen('inventory-modal')) this.closeInventory();
        if (this.isOverlayOpen('team-modal')) this.closeTeam();
        // These stand above the end screen: the phone's timer could end the
        // day under an open archive.
        if (this.isOverlayOpen('archive-modal')) this.closeArchive();
        if (this.isOverlayOpen('knowledge-modal')) this.closeKnowledge();
        if (this.isOverlayOpen('diary-modal')) this.closeDiary();
        if (this.isOverlayOpen('settings-modal')) this.closeSettings();
    },

    /**
     * Shuts every window the player may have opened, for what needs the whole
     * screen: the film at the end of a day (engine_film.playFilm). Each through
     * its own close, and none of them leads back into the menu.
     */
    closeEveryWindow: function() {
        this.closeDayWindows();
        this.state.menuReturn = null;
        for (const id of WINDOWS_OVER_TERMINAL) if (this.isOverlayOpen(id)) this.hideOverlay(id);
    },

    /**
     * The windows that stand between loading the page and playing: the intro,
     * the question about an interrupted workday, and the difficulty picker.
     *
     * While any of them is up the game is not running. Hotkeys do nothing,
     * Escape does not dismiss them, and the day cannot be restarted - a restart
     * would call clearDay() and throw away the very save the resume dialog is
     * offering.
     *
     * The week's condition picker belongs here as much as the day's (6.1). It
     * was in neither list: not a startup window, and not in the Escape chain
     * either - so Escape fell through to the bottom and opened the settings on
     * top of the picker, the same way it did for the knowledge modal.
     */
    STARTUP_OVERLAYS: ['intro-modal', 'look-modal', 'resume-modal', 'difficulty-modal', 'week-modal'],

    isStartupOverlayOpen: function() {
        return this.STARTUP_OVERLAYS.some(id => this.isOverlayOpen(id));
    },

    /**
     * `tone` names the colour of the box. Only the aggro valve wants one; the
     * written warning and the ticket jam keep the default red. It is passed
     * rather than read off the title, because the title is a dictionary entry
     * and says 'BLOW-OFF' in the other language.
     */
    /**
     * @param {Function|null} then  what happens once the player has read it.
     *        For the two hints that stand IN FRONT of something (the first
     *        mail of a career, the first emergency): the thing they explain
     *        carries a clock, so it may not start while the explanation is
     *        still on screen. See engine_events.firstTimeHint.
     */
    showModal: function(title, text, isEnd, tone = null, then = null) {
        // One shape for the box, whoever opens it. A warning has no balance
        // sheet and no gala report, but the fields are named rather than left
        // absent, so that reading one of them somewhere never depends on which
        // function opened the window.
        this.state.modal = { open: true, title, text, isEnd: !!isEnd,
                             lead: '', cause: null, diary: null, tone,
                             balance: null, party: null, then };
        const overlay = document.getElementById('modal-overlay');
        this.showOverlay(overlay);
    },

    /**
     * Empties the box and hides it - without repainting.
     *
     * The state is the truth here and the overlay only carries it: since 6.1
     * components/EndModal.svelte renders off `modal.open`, so hiding the
     * container alone leaves the old screen mounted behind it. A restart did
     * exactly that, and the end screen it had just cleared away was still in
     * the state afterwards.
     *
     * Separate from closeModal() because of the repaint: a restart calls this
     * while the day it is tearing down is still in the state, and updateUI()
     * runs checkEndConditions() - which would read those dying values and queue
     * an ending for a day that is about to be replaced.
     */
    dismissModal: function() {
        this.state.modal = { open: false, title: '', text: '', isEnd: false,
                             lead: '', cause: null, diary: null,
                             balance: null, party: null };
        this.hideOverlay('modal-overlay');
    },

    closeModal: function() {
        // Read before dismissing: dismissModal empties the state.
        const then = this.state.modal?.then;
        this.dismissModal();
        this.updateUI();
        if (typeof then === 'function') then();
    },

    /**
     * The end of a day. Unlike showModal it does not receive a finished line
     * of HTML but the parts: the closing line (lead), the cause used to
     * highlight the right value in the summary, and the diary paragraphs.
     * components/EndModal.svelte assembles the screen from those.
     */
    showEnd: function(end) {
        this.state.modal = {
            open: true,
            title: end.title,
            text: end.text ?? '',      // nothing uses this any more; a warning does
            lead: end.lead ?? '',
            cause: end.cause ?? null,
            diary: end.diary ?? null,
            isEnd: true,
            // Both of these travel on the end object and both used to be
            // dropped here. isWeek decides whether the tally counts days or
            // weeks - without it a survived week was headed "Arbeitstag Nr.".
            // isWin picks the colour of the screen, which the component used
            // to guess by looking for German words in the title.
            isWeek: end.isWeek ?? false,
            isWin: end.isWin ?? false,
            // Which level and which weekday the report belongs to. Ids, not
            // words - components/DayReport.svelte resolves them, so the header
            // follows a language switch like everything else.
            weekMode: end.weekMode ?? null,
            weekDay: end.weekDay ?? null,
            // The two blocks that used to arrive as finished HTML. Both are
            // snapshots of NUMBERS and IDS now, so the components draw them in
            // whatever language is running - and neither depends on state the
            // ending has already cleared.
            balance: end.balance ?? null,
            party: end.party ?? null,
            // who helped him and who settled an account, by id: here, and in
            // the credits of the film this window can play again
            friends: end.friends ?? null
        };
        const overlay = document.getElementById('modal-overlay');
        this.showOverlay(overlay);

        // The closing line is read out (7.1), after the window is up: showing
        // an end on modal-overlay hushes whatever was running. In a week a
        // fail line arrives wrapped in a note naming the day (week.endsOn),
        // and the voice reads the line inside alone - the frame carries a
        // value, and a value cannot be recorded. The valves do the same.
        const line = end.lead?.k === 'week.endsOn' ? end.lead.v?.base : end.lead;
        if (line?.k && !line.v) this.narrateWindow(t(line.k), 'endings');
    },
    
    // --- EXCUSE SYSTEM ---
    // The text itself is components/ExcuseText.svelte.
    openExcuseModal: function() {
        if (this.state.excusesLeft <= 0) return;

        const modal = document.getElementById('excuse-modal');
        if (!modal) return;

        // Drawn once per event, not once per opening. Whoever closes the dialog
        // and opens it again gets the same excuse back - the texts are the
        // reward for actually fleeing, not a gallery to leaf through.
        if (!this.state.currentExcuse || this.state.excuseFor !== this.state.currentEventId) {
            this.state.currentExcuse = DB.excuses?.length
                ? { ref: { p: 'excuses', path: [drawIndex('excuses', DB.excuses.length)] } }
                : { k: 'excuse.fallback' };
            this.state.excuseFor = this.state.currentEventId;
        }

        this.showOverlay(modal);

        // The excuse is the window's own text (7.1), so it goes through the
        // window's door: showOverlay has just hushed the scene underneath, and
        // narrate() would refuse it for standing over the terminal. Read from
        // the recipe, as ExcuseText shows it, so the checksum is the one the
        // collector took (SPOKEN_LISTS). The fallback is an interface string
        // and has no recording.
        const line = this.state.currentExcuse?.ref ? renderRecipe(this.state.currentExcuse) : null;
        if (line) this.narrateWindow(line, 'excuses');
    },

    closeExcuseModal: function() {
        const modal = document.getElementById('excuse-modal');
        if (modal) {
            // A window's own voice ends with its window. Nothing else would
            // stop it: this window is not one that takes the line and gives it
            // back (INTERRUPTS_TERMINAL), so hideOverlay leaves the voice alone.
            if (this.lineOwner === 'window' && this.lineKind === 'excuses') this.hushNarration();
            this.hideOverlay(modal);
        }
    },

    confirmExcuse: function() {
        if (this.state.excusesLeft <= 0) {
            this.closeExcuseModal();
            return;
        }

        this.state.excusesLeft--;
        this.state.excusesUsed = (this.state.excusesUsed ?? 0) + 1;   // the diary counts lies told

        // Spent: the next event deals a new one. Without this the same text
        // would come back if the engine draws this event again later - fleeing
        // it emptied usedIDs, after all.
        this.state.excuseFor = null;
        
        if (this.state.currentEventId && this.state.usedIDs.has(this.state.currentEventId)) {
            this.state.usedIDs.delete(this.state.currentEventId);
        }
        
        this.closeExcuseModal();
        this.log({ k: 'excuse.success' }, "text-blue-400 italic");
        
        // Back to idle
        this.state.activeEvent = false;
        this.disableButtons(false);
        this.setTerminalIdle();
        
        // Was updateSteamStatus; the name is platform-neutral now because it
        // goes through platform.presence.
        this.updatePresence('system');
        this.updateUI();
    },
    
    // --- ARCHIVE UI (collection) ---
    // Contents are rendered by components/ArchiveView.svelte from
    // state.archive; this only opens the window.
    openArchive: function() {
        const modal = document.getElementById('archive-modal');
        this.showOverlay(modal);
        this.state.archiveOpen = true;
    },

    closeArchive: function() {
        this.state.archiveOpen = false;
        this.hideOverlay('archive-modal');
    },

    // --- KNOWLEDGE (compendium) ---
    // Team shows the live reputation of the seven colleagues; this shows
    // everyone else, and it is permanent. The pool is deferred, so the data
    // is fetched the first time the modal is opened.
    openKnowledge: async function() {
        await ensure('compendium');
        const modal = document.getElementById('knowledge-modal');
        this.showOverlay(modal);
        this.state.knowledgeOpen = true;
    },

    closeKnowledge: function() {
        this.state.knowledgeOpen = false;
        this.hideOverlay('knowledge-modal');
    },

    
    // --- LORE SYSTEM ---
    // The book itself is components/LoreView.svelte.
    showLoreModal: async function() {
        // The book reads chapters, chronicle lines and the gala page straight
        // out of the pool; opened cold it would show empty pages until a
        // language switch. prefetchAll() masks this in practice - the await
        // makes it true by construction. A failed fetch still opens the book:
        // empty pages beat a dead button.
        try { await ensure('lore'); } catch { /* the book opens with what there is */ }
        this.cutRadio?.();
        this.hushNarration();
        this.state.loreOpen = true;
        this.state.loreRead = true;          // for tonight's diary
        this.lockScroll('lore');
    },

    closeLoreModal: function() {
        // A chapter being read ends with the book (7.1, engine_voice.readChapter).
        if (this.lineKind === 'chronicle') this.hushNarration();
        this.state.loreOpen = false;
        this.releaseScroll('lore');
    },

    // --- TEAM AND CHARACTERS ---
    // The cards are rendered by components/TeamView.svelte from
    // state.reputation; this only opens the window.
    openTeam: function() {
        const modal = document.getElementById('team-modal');
        this.showOverlay(modal);
        this.emit('openTeam');
    },

    closeTeam: function() {
        this.hideOverlay('team-modal');
        this.emit('closeTeam');
    },

    // --- INTRANET SYSTEM ---
    // Browser window and pages are components/intranet/IntranetView.svelte.
    // Until v4.0.0 this was an iframe over public/assets/intranet/, which
    // needed a hand-copied stylesheet to look like anything; inside the game
    // document the pages share the one build and the text size works through
    // rem like everywhere else.
    openIntranet: async function() {
        await ensure('intranet');
        this.buildIntranet();
        this.cutRadio?.();
        this.hushNarration();
        this.state.intranetOpen = true;
        this.lockScroll('intranet');
    },

    /**
     * A scene opened the intranet or the noticeboard (CMD:OPEN_INTRANET,
     * CMD:OPEN_BOARD). The window is the same one the side panel opens; what
     * only the scene does is the diary note and the find.
     *
     * @returns {boolean} whether this was the first find, for the log line
     */
    openFromScene: function(door) {
        if (door === 'intranet') this.state.intranetVisited = true;
        if (door === 'board') this.state.boardVisited = true;
        const first = this.findDoor(door);
        if (door === 'intranet') this.openIntranet();
        if (door === 'board') this.openBoard();
        return first;
    },

    /** Puts a door into the archive. True if it was not there yet. */
    findDoor: function(door) {
        if (!DOORS[door]) return false;
        const found = this.state.archive.doors ??= [];
        if (found.includes(door)) return false;
        found.push(door);
        this.saveSystem();
        return true;
    },

    /**
     * A career that took a door under 7.0 has it in seenOptions already, and
     * should not have to wait for the scene a second time. Runs on every load
     * and writes nothing that is there, so it needs no version of its own.
     *
     * Older finds are not in there: seenOptions has been written since 7.0.0,
     * so a door taken in 6.x waits for its scene once more.
     */
    backfillDoors: function() {
        const taken = this.state.archive.seenOptions ?? {};
        for (const [door, d] of Object.entries(DOORS)) {
            const v = taken[d.event];
            if (typeof v !== 'number' || (v >>> 16) !== d.count) continue;
            if (v & (1 << d.option)) {
                const found = this.state.archive.doors ??= [];
                if (!found.includes(door)) found.push(door);
            }
        }
    },

    /**
     * A personnel file opened behind the HR login, for tonight's diary.
     * By record id, never by name: the account names differ by language.
     */
    noteHrRecord: function(record) {
        const read = this.state.hrRecordsRead ??= [];
        if (record && !read.includes(record)) read.push(record);
    },

    /**
     * What the intranet writes about you today.
     *
     * Rebuilt on every open, unlike the bulletin board, which draws its notes
     * once a day and keeps them. A wall is a place and should not reshuffle
     * while you are standing in front of it; a company page is a page, and a
     * page that ignores what happened an hour ago is just wrong.
     *
     * The engine picks, the components render - same split as everywhere else.
     */
    buildIntranet: function() {
        const src = DB.intranet;
        if (!src) return;

        // Drawn fresh on every visit, so a second look at the same page is not
        // the same page. What is drawn is an INDEX - the row itself is looked
        // up while the page is painted, see engine/intranet_pages.js.
        const pick = (n) => Math.floor(Math.random() * n);
        const order = (n) => [...Array(n).keys()].sort(() => Math.random() - 0.5);

        const rep = this.state.reputation ?? {};
        const flags = this.state.storyFlags ?? {};
        const stats = this.state.archive?.stats ?? {};
        const done = this.state.archive?.achievements ?? [];

        // Reputation of the seven colleagues. Müller is the player and has no
        // entry of his own, so DB.chars is not the right list here.
        const names = Object.keys(src.employee);
        const values = names.map(n => rep[n] ?? 0);
        const best = names.reduce((a, b) => ((rep[b] ?? 0) > (rep[a] ?? 0) ? b : a), names[0]);
        const average = values.reduce((a, b) => a + b, 0) / (values.length || 1);

        // Employee of the month. 20 is the FRIENDLY threshold the team view
        // uses; below it the award is not given. If the whole house is on your
        // side, the jury runs out of alternatives.
        const employee = values.every(v => v >= 20) ? { kind: 'self' }
                       : (rep[best] ?? 0) >= 20     ? { kind: 'best', name: best }
                       : { kind: 'none' };

        // Feed: everything you caused today first, filled up to four. Indices
        // into src.feed, so the row is found again in either tree.
        const reactiveIdx = src.feed.map((p, i) => [p, i])
                                    .filter(([p]) => p.reqStory && flags[p.reqStory])
                                    .map(([, i]) => i);
        const generalIdx = src.feed.map((p, i) => [p, i]).filter(([p]) => !p.reqStory).map(([, i]) => i);
        const feed = [...reactiveIdx,
                      ...order(generalIdx.length)
                          .slice(0, Math.max(2, 4 - reactiveIdx.length))
                          .map(i => generalIdx[i])].slice(0, 4);

        // Days without an incident in the server room. Zero on most days.
        // The personnel file knows nothing about modes - see careerStats().
        //
        // `this`, not the window global: engine_ui does not import the engine,
        // so this line reached for window.engine and made the whole function
        // untestable outside a browser. Every module is spread into the one
        // engine object, so `this` is the same thing - minus the global.
        const career = this.careerStats();
        const streak = career.streak;
        const incidentIdx = Math.max(0, src.incident.findIndex(i => streak >= i.min));

        // Key figure of the day. Anyone playing without a ticket counter must not
        // get it back here - the company simply withholds the figure, which is
        // exactly what it would do.
        const tickets = this.state.tickets ?? 0;
        const kpi = this.state.blindTickets
            ? { blind: true }
            : { blind: false, tickets,
                levelIdx: Math.max(0, src.kpi.levels.findIndex(l => tickets >= l.min)) };

        // The canteen plan hangs there all week; only the issue line knows the
        // time of day.
        const clock = this.state.time ?? 0;
        const service = clock < 11 * 60 + 45 ? 'before' : clock <= 13 * 60 + 15 ? 'open' : 'after';

        const dayKey = this.difficultyKey();
        // An id, not a weekday name: the canteen highlights today by
        // comparing this against the menu rows, and comparing display text
        // would simply never match in the English tree - no error, no
        // highlight, nothing to notice.
        const today = dayKey === 'easy' ? 'fri' : dayKey === 'hard' ? 'mon' : 'wed';

        // Human Capital: Müller's own file. Condition here, wording in
        // data_intranet.js - so only the KEY and the number travel.
        const notes = [];
        if (career.warningsChef)    notes.push({ key: 'warningsChef', count: career.warningsChef });
        if (career.rage)            notes.push({ key: 'rage', count: career.rage });
        if (career.ventSaves)       notes.push({ key: 'ventSaves', count: career.ventSaves });
        if (career.streakBest >= 3) notes.push({ key: 'streakBest', count: career.streakBest });
        if (career.survived)        notes.push({ key: 'survived', count: career.survived });

        // IDENTITIES ONLY - no prose past this point.
        //
        // Up to 6.1.1 this object held the finished rows out of the tree, and
        // it was built on opening and never again: a language switch changed
        // the browser frame and left three hundred lines of page text in the
        // old language. Now it says WHICH row, and components/intranet/ looks
        // the words up through tree() while it draws. A page added later is
        // safe by construction, and week-flow.test refuses any prose that
        // finds its way back in here.
        this.state.intranetData = {
            employee,
            feed,
            incident: { days: streak, idx: incidentIdx },
            visionQuote: pick(src.visions.length),
            status: order(src.status.length).slice(0, 3),
            kpi,

            chantal: {
                top: average >= 20 ? 'high' : average <= -20 ? 'low' : null,
                olderIdx: pick(src.chantal.older.length),
            },

            vision: {
                extra: done.includes('ach_wolf') ? 'boss'
                     : (rep['Dr. Wichtig'] ?? 0) >= 20 ? 'good'
                     : (rep['Dr. Wichtig'] ?? 0) <= -20 ? 'bad'
                     : null,
                note: done.includes('ach_hacker'),
            },

            sales: {
                extra: (rep['Markus'] ?? 0) >= 20 ? 'good'
                     : (rep['Markus'] ?? 0) <= -20 ? 'bad'
                     : null,
                phoenix: !!flags['path_phoenix_storno'],
            },

            canteen: { today, service, hygieneIdx: pick(src.hygiene.length), done: !!this.state.lunchDone },

            impressum: {
                version: src.impressum.baseVersion + (stats.daysStarted ?? 0),
                clauseIdx: (() => {
                    const i = src.impressum.clauses.findIndex(c => (stats.daysRageQuit ?? 0) >= c.minRage);
                    return i < 0 ? null : i;
                })(),
            },

            hr: {
                probation: Math.min(14, Math.max(1, stats.daysStarted ?? 1)),
                loyaltyIdx: Math.max(0, src.hr.loyalty.findIndex(l => average >= l.min)),
                notes,
            },
        };
    },

    closeIntranet: function() {
        this.state.intranetOpen = false;
        this.releaseScroll('intranet');
    },

    // --- BULLETIN BOARD ---
    /**
     * The community board.
     *
     * Draws today's notes on first open: a handful of general ones plus every
     * reactive note whose story flag the player has actually tripped. Those
     * come first - a wall that comments on this morning is worth more than one
     * that repeats itself.
     *
     * A later visit pins up the reactive notes that became due since, in
     * front, and takes down a general one for each, never below four - the
     * wall a first draw would have given, without reshuffling it. Since the
     * side panel opens the board at any hour (7.1), a look at nine o'clock
     * would otherwise have fixed the wall before the day had happened.
     */
    openBoard: async function() {
        await ensure('board');
        const pool = DB.board ?? [];

        if (pool.length) {
            const flags = this.state.storyFlags ?? {};
            const pinned = this.state.boardNotes ?? [];
            const isReactive = new Set(pool.filter(n => n.reqStory).map(n => n.id));
            const pinnedReactive = pinned.filter(id => isReactive.has(id));
            // Story flags survive the night in week mode. Without shuffling
            // and a cap, the same reactions stayed pinned for five days and
            // crowded out the general notes along the way. Four reactive ones
            // are plenty; the rest get their turn tomorrow.
            const due = pool.filter(n => n.reqStory && flags[n.reqStory] && !pinned.includes(n.id))
                            .sort(() => Math.random() - 0.5)
                            .slice(0, 4 - pinnedReactive.length)
                            .map(n => n.id);
            if (!pinned.length || due.length) {
                const reactive = [...due, ...pinnedReactive];
                const general = pinned.length
                    ? pinned.filter(id => !isReactive.has(id))
                    : pool.filter(n => !n.reqStory).sort(() => Math.random() - 0.5).map(n => n.id);
                // Ids only - components/BoardView.svelte reads the notes back
                // out of the tree, so the wall follows a language switch.
                this.state.boardNotes = [...reactive, ...general.slice(0, Math.max(4, 8 - reactive.length))];
            }
        }

        this.showOverlay('board-modal', false);
    },

    closeBoard: function() {
        const modal = document.getElementById('board-modal');
        this.hideOverlay(modal);
    },

    // --- VISUAL FEEDBACK (floating text) ---
    showFloatingText: function(elementId, value) {
        if (value === 0) return; // Show nothing at 0

        const target = document.getElementById(elementId);
        if (!target) return;
        if (this.state.stageLive) return this.showFloatingSign(target, value);

        // 1. Create the element (prefixed with + or -)
        const floatEl = document.createElement('div');
        const sign = value > 0 ? '+' : '';
        floatEl.innerText = `${sign}${value}`;
        
        // --- BLIND RUN CHECK ---
        if (this.state.blindStats) {
            floatEl.innerText = '?'; // blind mode shows only a question mark
        } else {
            floatEl.innerText = `${sign}${value}`;
        }

        // 2. Colour follows the bar, regardless of good or bad
        let color = 'text-white'; // Fallback
        if (elementId === 'val-fl') {
            // Laziness is always green
            color = 'text-green-400 drop-shadow-[0_0_10px_rgba(74,222,128,0.8)]';
        } else if (elementId === 'val-al') {
            // Aggro is always orange
            color = 'text-orange-400 drop-shadow-[0_0_10px_rgba(251,146,60,0.8)]';
        } else if (elementId === 'val-cr') {
            // Boss radar is always red
            color = 'text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]';
        }

        // Starting state. Deliberately slow at 3000ms so the item is readable
        // on its way into the backpack.
        floatEl.className = `fixed font-normal text-xl z-9999 pointer-events-none transition-all duration-3000 ease-out ${color}`;

        // 3. Work out the start position
        const rect = target.getBoundingClientRect();
        floatEl.style.left = (rect.left + rect.width / 2) + 'px';
        floatEl.style.top = (rect.top - 10) + 'px';
        floatEl.style.transform = 'translate(-50%, 0) scale(1)';
        floatEl.style.opacity = '1';

        document.body.appendChild(floatEl);

        // 4. Float upwards and fade out
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                // drifts 40px up
                floatEl.style.transform = 'translate(-50%, -40px) scale(1)';
                floatEl.style.opacity = '0';
            });
        });

        // 5. Clean up after three seconds
        setTimeout(() => {
            floatEl.remove();
        }, 3000);
    },
    
    /**
     * The same number in the pixel look: a small sign hanging from the box of
     * the bars, under the bar it belongs to. It is a child of that box, not
     * of the page - measured off the window it hung in the middle of the
     * picture, and a jolt of the page took it along. A second one for the
     * same bar hangs below the first.
     */
    showFloatingSign: function(target, value) {
        const stat = target.closest('.px-stat'), box = stat?.parentElement;
        if (!box) return;
        const above = box.querySelectorAll(`.px-float[data-of="${target.id}"]`).length;
        const sign = document.createElement('span');
        sign.className = 'px-float';
        sign.dataset.of = target.id;
        sign.textContent = this.state.blindStats ? '?' : `${value > 0 ? '+' : ''}${value}`;
        sign.style.left = `${stat.offsetLeft + stat.offsetWidth / 2}px`;
        sign.style.setProperty('--px-below', above);
        box.appendChild(sign);
        setTimeout(() => sign.remove(), 3000);
    },

    /**
     * A decision landed hard - say so, on every channel the player left on.
     *
     * The THRESHOLD belongs to the event, the CHANNELS belong to the settings,
     * and that separation is the point. Up to 6.2 the whole thing sat behind
     * `screenShake`, so the heaviest moments in the game were completely
     * silent for anyone who had switched the shaking off - and that switch is
     * exactly the one a player with motion sensitivity reaches for. They lost
     * the feedback entirely rather than getting it in another form. Now the
     * sound answers to the audio setting and the shake to the shake setting;
     * playAudio() checks its own.
     *
     * Above 30 on aggro or the boss radar. Relief (negative values) stays
     * quiet, as it always has.
     */
    reportImpact: function(a, c) {
        if (a < 30 && c < 30) return;

        this.playAudio('impact');

        if (!this.state.screenShake) return;
        document.body.classList.remove('animate-shake');
        void document.body.offsetWidth; // force a reflow so the animation restarts
        document.body.classList.add('animate-shake');

        setTimeout(() => {
            document.body.classList.remove('animate-shake');
        }, 500);
    },
    
    /**
     * The startup log. In week mode this runs FIVE times per week, so a fixed
     * block of nine lines would be almost half a minute of identical text.
     * Two things follow from that: from the second morning on the sequence is
     * short, and the middle lines report the actual situation instead of
     * decorating it - carried tickets, yesterday's radar, what is in the
     * backpack. The startup screen becomes the briefing it was standing in
     * front of.
     *
     * Only state that is definitely settled at this point is read. Draw
     * budgets are computed lazily on the first draw of the day and would
     * trigger data loading here, so they stay out.
     */
    buildBootLines: function() {
        const w = this.state.week;
        const day = w?.active ? w.dayIndex : 0;
        const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
        // Two draws from the same pool must not return the same line, which a
        // plain pick() does often enough to notice.
        const pickTwo = (arr) => {
            const a = Math.floor(Math.random() * arr.length);
            let b = Math.floor(Math.random() * (arr.length - 1));
            if (b >= a) b++;
            return [arr[a], arr[b]];
        };

        // Situation lines - WEEK MODE ONLY. A workday always starts clean at the
        // chosen difficulty, and nothing is carried over; on top of that the day
        // restart plays this sequence BEFORE reset(), so the state still belongs
        // to the day that just ended. Reporting any of it would both be wrong
        // and suggest a carry-over that does not exist.
        const carryOver = [];
        if (w?.active && day >= 2) {
            // Only from Tuesday on is there anything to carry: Monday's numbers
            // are the starting condition of the chosen level, not a leftover,
            // and a week restart puts the player back exactly there. Calling
            // that an "Übertrag" would report a carry-over that never happened.
            if (this.state.tickets > 0)
                carryOver.push(tf('boot.carry.tickets', { tickets: this.state.tickets }));
            if (this.state.cr >= 30)
                carryOver.push(tf('boot.carry.radar', { value: this.state.cr }));
            if (this.state.al >= 40)
                carryOver.push(tf('boot.carry.aggro', { value: this.state.al }));

            const items = this.state.inventory?.length ?? 0;
            if (items > 0)
                carryOver.push(tf(items === 1 ? 'boot.carry.itemOne' : 'boot.carry.itemMany', { items }));
            if (day < 5)
                carryOver.push(tf('boot.carry.daysLeft', { days: 5 - day }));
            // Friday's meeting outranks everything else that could be reported.
            if (day === 5)
                carryOver.unshift(t('boot.meeting'));
        } else if (w?.active && day === 1) {
            // Monday states the starting condition instead - true both for a
            // fresh week and for a restart over the settings.
            const cfg = WEEK_DIFFS[w.level];
            if (cfg) carryOver.push(tf('boot.startCondition', { mode: t(`week.diff.${cfg.key}`).toUpperCase() }));
            carryOver.push(t('boot.fiveDays'));
        }

        // Flavour, drawn fresh each time so no two mornings read alike.
        const flavour = [
            t('boot.coffee'),
            tf('boot.excuseDb', { module: 12 + Math.floor(Math.random() * 60) }),
            tf('boot.ignoring', { count: (3200 + Math.floor(Math.random() * 2600)).toLocaleString(language()) }),
            t('boot.serverRoom'),
            t('boot.printers'),
            t('boot.licences'),
            t('boot.values'),
            t('boot.calendar'),
            t('boot.backup')
        ];

        // From the second morning on, the greeting is dropped: the header with
        // company and copyright is a welcome, not a daily bulletin.
        if (day > 1) {
            const head = [tf('boot.headDay', { day: this.weekDayName?.() ?? t('boot.newDay') })];
            const middle = carryOver.length ? carryOver.slice(0, 2) : [pick(flavour)];
            return [...head, ...middle, t('boot.ready')];
        }

        return [
            `GlobalCorp OS - Version ${this.VERSION}`,
            `Copyright (c) 1999-2026 GlobalCorp International Synergy GmbH & Co. KGaA`,
            `----------------------------------------------`,
            ...pickTwo(flavour),
            ...carryOver.slice(0, 2),
            t('boot.init')
        ];
    },

    playBootSequence: function(callback) {
        this.playAudio('boot');
        this.state.activeEvent = true;
        this.disableButtons(true);

        // Softer than the classic terminal green, still retro
        this.state.bootLines = [];
        this._setTerminal('flex-1 flex flex-col items-start justify-center p-8 w-full min-h-full bg-slate-950 text-emerald-400 font-mono text-sm md:text-base overflow-hidden border border-slate-800 rounded-xl shadow-inner', { mode: 'boot' });

        const bootLines = this.buildBootLines();

        let i = 0;
        
        // Every step stores its handle in state.bootTimer (registered in
        // DAY_TIMERS): unregistered, the chain could not be stopped - a
        // restart during the boot animation ran two chains at once,
        // interleaving their lines and ending in a double reset().
        const printLine = () => {
            if (i < bootLines.length) {
                this.state.bootLines.push(bootLines[i]);
                i++;
                // Between 300 and 600 milliseconds per line
                this.state.bootTimer = setTimeout(printLine, 300 + Math.random() * 300);
            } else {
                // Hold for 1.5 seconds so the last line can be read
                this.state.bootTimer = setTimeout(() => {
                    this.state.bootTimer = null;
                    this.state.activeEvent = false;
                    this.disableButtons(false);
                    if (callback) callback();
                }, 1500);
            }
        };

        printLine();
    },
    
    // --- SAVEGAME UI HELPERS ---
    // Careful: these are called as engine.ui.openExportModal(), so `this` is
    // this nested object and not the engine. The overlay helpers have to be
    // reached through `engine` - this.showOverlay() silently threw and the
    // dialog simply never opened.
    ui: {
        // Opens the export dialog
        openExportModal: function(from = null) {
            engine.state.menuReturn = from;
            const modal = document.getElementById('save-export-modal');
            const area = document.getElementById('export-area');
            const msg = document.getElementById('export-msg');
            
            // Generate the code
            const code = engine.exportSaveGame();
            // exportSaveGame() returns null when it throws, and the player
            // reads whatever lands in the textarea - so this one is a label,
            // not a developer message.
            area.value = code || t('export.buildFailed');
            clearCodeLine(msg);

            engine.showOverlay(modal);
        },

        // Opens the import dialog
        openImportModal: function(from = null) {
            engine.state.menuReturn = from;
            const modal = document.getElementById('save-import-modal');
            const area = document.getElementById('import-area');
            const msg = document.getElementById('import-msg');

            area.value = "";
            clearCodeLine(msg);

            engine.showOverlay(modal);
        },

        // Closes both dialogs
        closeModals: function() {
            engine.hideOverlay('save-export-modal');
            engine.hideOverlay('save-import-modal');
            engine.backToMenu();
        },

        // Copies the export code.
        copyToClipboard: function() {
            const area = document.getElementById('export-area');
            const msg = document.getElementById('export-msg');

            area.select();
            area.setSelectionRange(0, 99999); 

            navigator.clipboard.writeText(area.value)
                .then(() => sayCodeLine(msg, 'export.copied', 'ok', 2000))
                .catch(() => sayCodeLine(msg, 'export.copyFailed', 'err'));
        },

        // Import function (robust, and fixed)
        performImport: function() {
            const area = document.getElementById('import-area');
            const msg = document.getElementById('import-msg');
            
            // 1. Trim whitespace and strip invisible characters
            let code = area.value.trim().replace(/[\u200B-\u200D\uFEFF]/g, '');

            if (!code) {
                sayCodeLine(msg, 'export.empty', 'err');
                return;
            }

            try {
                let base64, checksum;

                // 2. STRATEGY: split at '--' (new format)
                if (code.includes('--')) {
                    const parts = code.split('--');
                    base64 = parts[0];
                    checksum = parts[1];
                } 
                // 3. FALLBACK: split at the last '-' (old format, or hand-edited)
                else if (code.includes('-')) {
                    const lastDash = code.lastIndexOf('-');
                    base64 = code.substring(0, lastDash);
                    checksum = code.substring(lastDash + 1);
                } else {
                    throw new Error(t('import.badFormat'));
                }

                // Verify the checksum
                const calcedSum = engine.calculateChecksum(base64);
                if (calcedSum !== checksum) {
                    console.error("Checksum Mismatch:", calcedSum, "vs", checksum);
                    throw new Error(t('import.badChecksum'));
                }

                // Decoding
                const jsonString = decodeURIComponent(atob(base64).split('').map(c => 
                    '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
                ).join(''));

                const data = JSON.parse(jsonString);

                // Validation. Shape by shape against freshArchive(), not just
                // "items is an array" - see engine_core.cleanArchive. Whatever
                // it throws never reaches the player: the catch below logs it
                // and shows import.unreadable instead, which is why those
                // messages speak English like their neighbours.
                const archive = engine.cleanArchive(data.arc);

                // --- A REPLACE, OVER A CLEAN SHEET ---
                // Every field a code from an older version lacks comes from a
                // fresh archive. Up to 8.0 it came from the running one: streaks,
                // weeks and seen answers of the career that was to go. What the
                // code's own career has already looked at is asked of the code
                // (archive_news.js), before the empty field hides the question.
                const mergedArchive = engine.deepMerge(freshArchive(), archive);
                mergedArchive.viewed = { ...viewedOf(archive) };

                // Save the repaired and merged archive
                localStorage.setItem(engine.KEYS.archive, JSON.stringify(mergedArchive));

                // Only ever raise the tutorial flag, never lower it.
                // data.tut is the STRING "false" for players who skipped the
                // tutorial, and a non-empty string is truthy — a plain
                // `if (data.tut)` would reset the flag on every import.
                if (data.tut === 'true') localStorage.setItem(engine.KEYS.tutorialDone, 'true');

                // The gala flag FOLLOWS THE CODE, both ways. An import is a
                // replace, not a merge - raise-only here (copied from the
                // cloud path, where it is right) let a never-played code
                // null out arc.gala through deepMerge while the local flag
                // stayed 'true': the invitation blocked forever, and with
                // ach_party only ever awarded by finishParty, the evening
                // and its page were gone for good. Clearing the flag with
                // the record keeps the pair consistent - the gala is simply
                // re-earnable, as it was on the machine the code came from.
                const played = data.party === 'true' || data.party_easy === 'true' ||
                               data.party_normal === 'true' || data.party_hard === 'true';
                if (played) localStorage.setItem(engine.KEYS.partyPlayed, 'true');
                else localStorage.removeItem(engine.KEYS.partyPlayed);
                // The 6.1 leftovers go either way, or migratePartyFlag would
                // resurrect the replaced career's evening at the next boot.
                for (const key of LEGACY_PARTY_KEYS) localStorage.removeItem(key);

                // Same reason as in the hard reset: a running run belongs to
                // the save that was just replaced. Resuming it would mix the
                // imported archive with the reputation of a foreign workday -
                // and a whole week would drag four of them along.
                engine.clearDay();
                engine.clearWeek();

                // --- AND TELL THE CLOUD, BEFORE THE RELOAD ---
                //
                // On the desktop the import used to undo itself. Nothing wrote
                // the cloud copy here, so the reload below found the REPLACED
                // career still sitting in savegame.dat - and loadCloudSave
                // unites rather than overwrites (rightly: the archive is
                // cumulative and a union never regresses a second machine).
                // The imported career therefore got everything the old one had
                // handed straight back to it, and an import of one achievement
                // came back carrying three.
                //
                // An import is a REPLACE, so the cloud has to be told what it
                // now holds. buildCloudPayload reads the flags out of
                // localStorage - all of them already written above - and the
                // archive out of state, which the import did not touch; hence
                // the assignment. `force` skips the 30-second throttle, and on
                // the web platform.save is a no-op, so nothing happens there.
                engine.state.archive = mergedArchive;
                engine.syncRun(true);

                sayCodeLine(msg, 'import.accepted', 'ok');

                setTimeout(() => location.reload(), 800);

            } catch (e) {
                console.error(e);
                sayCodeLine(msg, 'import.unreadable', 'err');
            }
        }
    },
    
    // Closes the game. A browser tab cannot reliably close itself, so the
    // button that calls this is web-hidden anyway.
    quitGame: function() {
        platform.quit();
    },

    // Opens a link outside the game. On desktop this goes through the main
    // process so it lands in the Steam overlay instead of a blank Electron window.
    openExternal: function(url) {
        platform.openExternal(url);
    },

    // Full screen and the window's size are the shell's (electron/window.cjs).
    // In a browser the player has F11, so the button that calls this is hidden
    // there, and the row in the display settings never appears: without a
    // shell there are no sizes to offer.
    toggleFullscreen: function() {
        return this.setWindowMode('toggle');
    },

    /** 'full', 'window', a size, 'toggle' - or nothing, to read how it stands. */
    setWindowMode: async function(want) {
        const got = await platform.windowMode(want);
        if (!got) return;
        this.state.windowMode = got.mode;
        this.state.windowSizes = got.sizes;
        this.state.windowScreen = got.screen;
    },

    // Contents are rendered by components/GlobalStatsView.svelte. `from` is
    // the menu page it was opened from, if any - see backToMenu().
    openGlobalStats: function(from = null) {
        this.closeSettings();

        const modal = document.getElementById('global-stats-modal');
        if (!modal) return;
        this.state.menuReturn = from;
        this.showOverlay(modal);

        this.state.globalStats = { data: null, loading: true, failed: false };
        platform.globalStats()
            .then(data => { this.state.globalStats = { data, loading: false, failed: false }; })
            .catch(() => { this.state.globalStats = { data: null, loading: false, failed: true }; });
    },

    closeGlobalStats: function() {
        const modal = document.getElementById('global-stats-modal');
        if (!modal) return;
        this.hideOverlay(modal);
        this.backToMenu();
    },

    /**
     * A window the menu opened leads back to the menu when it closes.
     *
     * The statistics, the leaderboard, the save dialogs and the feedback form
     * are reached from a menu tile or page, and closing one dropped the
     * player into the game - one level too far, with the menu gone. Each of
     * them records the page it came from in state.menuReturn when it opens
     * (null when it was opened from anywhere else: the end screen, the start
     * screen), and its close calls this. Escape goes the same way, a level up.
     */
    backToMenu: function() {
        const page = this.state.menuReturn;
        this.state.menuReturn = null;
        if (!page) return;
        this.openSettings();
        if (page !== 'menu-main-view') this.showMenuPage(page);
    },

    // The week leaderboards, desktop only. Contents are rendered by
    // components/LeaderboardView.svelte. Opened from the menu and from the
    // end screen of a week, which it stands over.
    openLeaderboard: function(from = null) {
        this.closeSettings();
        const modal = document.getElementById('leaderboard-modal');
        if (!modal) return;
        this.state.menuReturn = from;
        this.showOverlay(modal);
        this.state.leaderboardOpens++;
        // Opened from an end screen (no page to go back to): the board of the
        // run that just ended. From the menu: the mode last looked at, the
        // same remembered choice the archive and the statistics share.
        const run = from ? null : this.state.scoreSubmit;
        let tab = null;
        try { tab = localStorage.getItem(KEYS.statsTab); } catch { /* private mode */ }
        const mode = run?.mode ?? (tab === 'week' ? 'week' : 'day');
        this.loadLeaderboard(this.state.leaderboard.scope ?? 'global', mode);
    },

    /**
     * Fetches the three boards of one mode ('day' or 'week') for one scope
     * ('global' or 'friends'). Only the mode on show: six downloads one after
     * the other would keep the window waiting for boards nobody looks at.
     *
     * One after the other, not at once: each download is a Steam call result
     * the library polls for, and three in flight gain nothing but contention.
     * A newer request - the player flips the scope while this one runs -
     * takes over, and the older one drops its answer instead of painting it
     * over the newer.
     */
    loadLeaderboard: async function(scope, mode = this.state.leaderboard.mode ?? 'day') {
        const token = (this._leaderboardToken = {});
        this.state.leaderboard = { scope, mode, boards: null, mine: null, loading: true, failed: false };
        const boards = {}, mine = {};
        let reached = false;
        for (const level of LEVELS) {
            const res = await platform.leaderboardEntries(BOARD_NAMES[mode][level], scope);
            if (this._leaderboardToken !== token) return;
            if (res) reached = true;
            boards[level] = res?.entries ?? [];
            mine[level] = res?.mine ?? null;
        }
        this.state.leaderboard = { scope, mode, boards, mine, loading: false, failed: !reached };
    },

    closeLeaderboard: function() {
        const modal = document.getElementById('leaderboard-modal');
        if (!modal) return;
        this.hideOverlay(modal);
        this.backToMenu();
    },

    triggerHardReset: function(btn) {
        if (btn.dataset.armed === "true") {
            // Step 2: execute.
            //
            // The tombstone comes FIRST, because the payload below reads it.
            // Emptying the cloud is not enough since the union rewrite:
            // "empty" reads as "nothing to add", the other machine kept its
            // full archive, uploaded it, and the next launch here brought the
            // career back - the button deleted nothing, politely. The
            // timestamp travels with every payload from now on, and each
            // machine applies it exactly once (engine_core.adoptCloudReset).
            localStorage.setItem(KEYS.resetSeenAt, String(Date.now()));

            // One routine for the wipe, shared with the machine on the OTHER
            // side of the tombstone. PROGRESS_KEYS is the single list of what
            // a reset removes; settings, audio and key bindings survive on
            // purpose - a reset wipes the save, not the preferences of the
            // person in front of the screen.
            engine.wipeProgress();

            // The in-memory archive too, and out of the one factory: the
            // hand-built literal that stood here dropped seenEvents,
            // seenFlags, knowledgeRead and the chronicle - harmless only
            // because every reader guards, and exactly the hand-kept-list
            // mistake PROGRESS_KEYS was invented against.
            engine.state.archive = freshArchive();
            engine.state.defaultDiff = 'ask';
            engine.state.defaultWeekDiff = 'ask';

            // platform.save is fire-and-forget by contract, so the push is
            // given a head start but not the power to block: the reload waits
            // for it OR four seconds, whichever ends first. Before this it
            // raced a one-second timer and usually won - usually.
            const pushed = Promise.resolve(platform.save(engine.buildCloudPayload()))
                .catch(() => { /* the local wipe stands either way */ });

            const textSpan = btn.querySelector('#text-hard-reset');
            textSpan.innerText = t('settings.hardReset.restarting');
            
            btn.className = HARD_RESET.going;
            
            setTimeout(() => {
                Promise.race([pushed, new Promise(r => setTimeout(r, 4000))])
                    .then(() => location.reload());
            }, 1000);
        } else {
            // Step 1: arm it.
            btn.dataset.armed = "true";
            const textSpan = btn.querySelector('#text-hard-reset');
            const iconSpan = btn.querySelector('#icon-hard-reset');
            
            textSpan.innerText = t('settings.hardReset.confirm');
            iconSpan.className = "shrink-0";

            btn.className = HARD_RESET.armed;
            
            setTimeout(() => {
                if(btn.dataset.armed === "true") {
                    btn.dataset.armed = "false";
                    textSpan.innerText = t('settings.hardReset.short');
                    iconSpan.className = HARD_RESET_ICON;
                    btn.className = HARD_RESET.idle;
                }
            }, 4000);
        }
    },
    
    // The seventeen controls used to be refreshed from here, one
    // getElementById per option. They now read the state themselves in
    // components/SettingsView.svelte, so opening the dialog no longer has to
    // copy anything into the DOM.
    openSettings: function() {
        const modal = document.getElementById('settings-modal');

        // --- Greyed out while there is no day: "Restart the day", and "Main
        // menu" on the start screen, which is where it leads ---
        const starting = this.isStartupOverlayOpen();
        for (const [id, locked] of [['btn-soft-reset', starting || !!this.lesson?.isActive], ['btn-main-menu', starting]]) {
            const btn = document.getElementById(id);
            if (!btn) continue;
            for (const cls of ['opacity-40', 'pointer-events-none', 'grayscale']) btn.classList.toggle(cls, locked);
            btn.disabled = locked;
        }
        // -------------------------------------------------------------

        this.dressResetButtons();

        // The version, at the menu's foot: the pixel look has no line above
        // the terminal to carry it, and here somebody writing a bug report
        // looks for it.
        const version = document.getElementById('menu-version');
        if (version) version.textContent = `TicketSystem ${this.VERSION}`;

        // The first tile goes back to where the menu was opened from: the
        // desk during a day, the start screen before one. "Back to work"
        // over the start screen would promise a desk that is not there.
        // The marks follow the words, so a language switch keeps them.
        // i18n-uses: menu.resume, menu.resume.sub, menu.close, menu.close.sub
        const startup = this.isStartupOverlayOpen();
        for (const [id, key] of [['text-menu-resume', startup ? 'menu.close' : 'menu.resume'],
                                 ['sub-menu-resume', startup ? 'menu.close.sub' : 'menu.resume.sub']]) {
            const el = document.getElementById(id);
            if (el) { el.dataset.i18n = key; el.innerText = t(key); }
        }

        // Always back to the tiles: a menu closed on a sub-page opened there
        // again, with a back button where the player expected the menu.
        this.showMenuPage('menu-main-view', false);
        this.showOverlay(modal);
    },

    // The menu's pages: the tiles, the settings, and the two behind "Save
    // game" and "Community". One stands at a time, and the title names it.
    // The title's mark follows the page, because applyStaticStrings()
    // rewrites every data-i18n on a language switch - a fixed key there
    // would rename whichever page was open.
    // i18n-uses: menu.title, settings.title, menu.save, menu.community
    MENU_PAGES: {
        'menu-main-view': 'menu.title',
        'menu-settings-view': 'settings.title',
        'menu-save-view': 'menu.save',
        'menu-community-view': 'menu.community',
    },

    /** Which menu page stands, or null while the menu is shut. */
    menuPage: function() {
        if (!this.isOverlayOpen('settings-modal')) return null;
        return Object.keys(this.MENU_PAGES).find(id => this.isOverlayOpen(id)) ?? null;
    },

    showMenuPage: function(id, focus = true) {
        if (!this.MENU_PAGES[id]) return;
        // Binding mode listens to the whole document; leaving the key list
        // has to end it, whichever page the player goes to.
        this.cancelBindingKey();
        for (const page of Object.keys(this.MENU_PAGES)) {
            document.getElementById(page)?.classList.toggle('hidden', page !== id);
        }
        const title = document.getElementById('settings-title');
        if (title) {
            title.dataset.i18n = this.MENU_PAGES[id];
            title.innerText = t(this.MENU_PAGES[id]);
        }
        // The keyboard follows to the page it is now on, the way it follows a
        // window into showOverlay(): the button it pressed has just vanished.
        if (focus) document.getElementById(id)?.querySelector('button')?.focus();
    },
    
    closeSettings: function() {
        this.cancelBindingKey();
        // Its own voice ends with it, like the excuse's.
        if (this.lineOwner === 'window' && this.lineKind === 'sample') this.hushNarration();
        const modal = document.getElementById('settings-modal');
        this.hideOverlay(modal);
    },

    toggleFX: function(isOn) {
        this.state.visualFX = isOn;
        localStorage.setItem(KEYS.visualFX, isOn);
        this.updateUI();
    },
    
    toggleShake: function(isOn) {
        this.state.screenShake = isOn;
        localStorage.setItem(KEYS.screenShake, isOn);
        // the drunk picture of the pixel look sways only with it on
        this.stageValues?.();
    },
    
    toggleOneClick: function(isOn) {
        this.state.oneClickItem = isOn;
        localStorage.setItem(KEYS.oneClickItem, isOn);
    },
    toggleFastChat: function(isOn) {
        this.state.fastChat = isOn;
        localStorage.setItem(KEYS.fastChat, isOn);
    },
    toggleBlindStats: function(isOn) {
        this.state.blindStats = isOn;
        localStorage.setItem(KEYS.blindStats, isOn);
        // Changing the readouts mid-day means the run was not played blind.
        this.state.blindRun = false;
        this.updateUI();
    },
    toggleBlindTickets: function(isOn) {
        this.state.blindTickets = isOn;
        localStorage.setItem(KEYS.blindTickets, isOn);
        // Changing the readouts mid-day means the run was not played blind.
        this.state.blindRun = false;
        this.updateUI();
    },
    toggleAudio: function(isOn) {
        this.state.audioEffects = isOn;
        localStorage.setItem(KEYS.audioEffects, isOn);
        if(isOn) this.playAudio('ui');
    },
	toggleShowHotkeys: function(isOn) {
        this.state.showHotkeys = isOn;
        localStorage.setItem(KEYS.showHotkeys, isOn);
    },
	    
    toggleAutoHidePhone: function(isOn) {
        this.state.autoHidePhone = isOn;
        localStorage.setItem(KEYS.autoHidePhone, isOn);
        this.updatePhoneVisibility();
    },
    
    /**
     * Text size for the game content. This game is largely something to read,
     * so anyone who wants the event texts bigger should be able to have that
     * without zooming the whole browser. The classes live in app.css.
     */
    setTextSize: function(size) {
        const SIZES = ['normal', 'large', 'xlarge'];
        const value = SIZES.includes(size) ? size : 'normal';
        this.state.textSize = value;
        localStorage.setItem(KEYS.textSize, value);
        // On <html>, not <body>: the rule changes the root font size that
        // every rem value refers to.
        document.documentElement.classList.remove('text-size-large', 'text-size-xlarge');
        if (value !== 'normal') document.documentElement.classList.add('text-size-' + value);
        if (this.playAudio) this.playAudio('ui');
    },

    /**
     * Resets every option on the settings page to factory state.
     *
     * Deliberately WITHOUT reloading the page: the workday carries on, and a
     * reload would destroy it. Instead every value goes through the regular
     * setters, which update state, storage and interface together. Also
     * deliberately without a browser dialog - in the Steam build a confirm()
     * would be a foreign object; the question is asked on the button itself.
     *
     * Untouched: the save, the archive, achievements and the running day.
     */
    resetSettings: function() {
        // Display & layout
        this.setTextSize('normal');
        this.toggleCompactMode(false);
        this.toggleAutoHidePhone(false);
        this.toggleFX(true);
        this.toggleShake(true);
        this.toggleDayFilm(true);
        this.toggleFastChat(false);
        this.toggleScanlines(true);
        // Not remembered: the default decides again, released or not.
        this.toggleStage(this.stageDefault(), false);
        this.setStageDetail('full');
        this.setWindowMode('full');

        // Gameplay. The week's preset was on the page and not in here until
        // the settings were rebuilt into tabs - a reset left it standing.
        this.saveDefaultDifficulty('ask');
        this.saveDefaultWeekDifficulty('ask');
        this.toggleOneClick(false);
        this.toggleAutoChart(false);

        // Challenge
        this.toggleBlindStats(false);
        this.toggleBlindTickets(false);

        // Audio - the levels a new player starts with, from one place. The
        // music was reset to 0.2 here after its default had come down to 0.15,
        // and the narrator was not reset at all.
        this.toggleAudio(true);
        this.setVolume(DEFAULT_SFX_VOLUME);
        this.toggleMusic(true);
        this.setMusicVolume(DEFAULT_MUSIC_VOLUME);
        this.state.narrationEnabled = true;
        try { localStorage.setItem(KEYS.narrationEnabled, true); } catch { /* the session keeps it */ }
        this.setNarrationVolume(DEFAULT_NARRATION_VOLUME);
        this.setNarrationRate(DEFAULT_NARRATION_RATE);
        for (const kind of Object.keys(DEFAULT_NARRATION_KINDS)) this.setNarrationKind(kind, DEFAULT_NARRATION_KINDS[kind]);
        this.toggleRadio(true);
        this.toggleRadioCaptions(true);

        // Keyboard: bindings and the key cap hints
        this.resetKeybinds();
        this.toggleShowHotkeys(!window.matchMedia('(pointer: coarse)').matches);

        this.playAudio('ui');
    },

    /**
     * Two-step confirmation on the button itself instead of a browser dialog.
     * The first click asks, the second acts; after five seconds without an
     * answer the button returns to its resting state.
     *
     * Only the flag is set here. What the button then says and how it looks is
     * decided in components/SettingsView.svelte - the same division of labour
     * as flashBinding() and the key bindings.
     */
    confirmResetSettings: function() {
        clearTimeout(this._resetArmTimer);

        if (this.state.settingsResetArmed) {
            this.state.settingsResetArmed = false;
            this.resetSettings();
            return;
        }

        this.state.settingsResetArmed = true;
        this.playAudio('ui');

        this._resetArmTimer = setTimeout(() => {
            this.state.settingsResetArmed = false;
        }, 5000);
    },

    /**
     * The terminal's screen texture (scanlines and glow). Anyone who finds it
     * restless gets a flat surface instead.
     */
    toggleScanlines: function(isOn) {
        this.state.scanlines = isOn;
        localStorage.setItem(KEYS.scanlines, isOn);
        document.body.classList.toggle('no-scanlines', !isOn);
    },

    /**
     * Opens the day curve on the end screen straight away instead of leaving
     * it behind a button. For everyone who looks every time anyway.
     */
    toggleAutoChart: function(isOn) {
        this.state.autoChart = isOn;
        localStorage.setItem(KEYS.autoChart, isOn);
    },

    toggleCompactMode: function(isOn) {
        this.state.compactMode = isOn;
        localStorage.setItem(KEYS.compactMode, isOn);
        if (isOn) {
            document.body.classList.add('compact-mode');
        } else {
            document.body.classList.remove('compact-mode');
        }
    },
    
    /**
     * Which weekday is preselected at startup.
     *
     * Deliberately without a log entry. The activity log is the record of the
     * workday - what happened at the desk - and a setting is not part of it.
     * No other setter writes there either, and the entry said "HARD" in a game
     * that speaks German. The dropdown shows the choice; that is the feedback.
     */
    saveDefaultDifficulty: function(val) {
        this.state.defaultDiff = val;
        localStorage.setItem(engine.KEYS.defaultDiff, val);
        this.playAudio('ui');
    },

    /** The same for the week mode; see the note in engine_state. */
    saveDefaultWeekDifficulty: function(val) {
        this.state.defaultWeekDiff = val;
        localStorage.setItem(engine.KEYS.defaultWeekDiff, val);
        this.playAudio('ui');
    },

    /**
     * The day as a picture, handed to whatever the device shares with.
     *
     * The game is free and lives on being shown to somebody; all a player
     * could pass on was the address, which says nothing about the afternoon
     * they just had. share_card.js draws it, this hands it over - by three
     * roads, because the three shells share in three different ways:
     *
     *  - a phone opens its share sheet (navigator.share with a file),
     *  - the desktop shell writes the picture to the player's pictures and
     *    puts it on the clipboard, asking nobody (see saveSharePicture),
     *  - a browser downloads it, which is what a browser is for.
     *
     * Electron gets its own road because it has NEITHER of the other two:
     * navigator.share and canShare are both undefined there - measured, not
     * assumed - and a download makes it prompt for a save path over a window
     * that starts fullscreen, in front of a Steam Deck player with no mouse.
     *
     * The button says which of the three happened, because a share sheet that
     * never opens and a file that lands somewhere look identical from the sofa.
     */
    shareDayCard: async function(btn) {
        // The resting label is read off the live button, so a second tap
        // inside the 2.6 seconds would capture "Picture saved." as the text to
        // go back to - and keep it for good. One card at a time.
        if (this._sharing) return;
        this._sharing = true;

        const textSpan = btn?.querySelector('#text-share-card') || btn;
        const resting = textSpan?.innerText;
        // The two the button says for itself travel as keys through say(), so
        // lint-i18n cannot see them in a t() call and they are declared here.
        // i18n-uses: end.share.saved, end.share.failed
        const say = (key) => { if (textSpan) textSpan.innerText = t(key); };
        const restore = () => setTimeout(() => {
            if (textSpan && resting !== undefined) textSpan.innerText = resting;
            this._sharing = false;
        }, 2600);

        try {
            const { CARD, drawDayCard } = await import('./share_card.js');
            const canvas = document.createElement('canvas');
            canvas.width = CARD.w; canvas.height = CARD.h;
            const ctx = canvas.getContext('2d');
            if (!ctx) throw new Error('no 2d context');

            const m = this.state.modal ?? {};
            const say2 = (v) => (typeof v === 'string' ? v : renderRecipe(v) ?? '');
            // The week travels on the modal, exactly as it does for DayReport:
            // by the time this screen stands, finishWeek() has called endWeek()
            // and state.week is empty again. Asking the state here labelled
            // every week card with the DAY mode - and since difficultyMult
            // stays at 1.0 in a week by design, that label was always "Normal".
            // i18n-uses: diff.easy.name, diff.normal.name, diff.hard.name
            const isWeek = !!m.isWeek;
            const mode = isWeek
                ? tf('week.badge', { mode: t(`week.diff.${m.weekMode ?? 'normal'}`) })
                : t(`diff.${this.difficultyKey()}.name`);

            // After a gala the state holds the evening, and the card the day.
            const figures = this.closingDay();
            drawDayCard(ctx, {
                title: say2(m.title),
                lead: say2(m.lead),
                mode,
                isWin: !!m.isWin,
                url: platform.shareUrl(),
                // statHistory is ONE DAY. In a week the heading says the
                // week and the panel shows one of its five, so the panel
                // names which - otherwise the picture claims more than it
                // draws.
                // modal.weekDay counts from one and dayName from zero, hence
                // the -1. weekDayName() is the helper for exactly that, but it
                // reads state.week - which is cleared by the time we are here.
                curveLabel: isWeek
                    ? `${t('end.toggle.chart')} · ${dayName((m.weekDay ?? 1) - 1)}`
                    : t('end.toggle.chart'),
                points: this.state.statHistory ?? [],
                stats: [
                    { label: t('stat.lazy'),        value: `${Math.round(figures.fl)}%`, colour: '#34d399' },
                    { label: t('stat.aggro'),       value: `${Math.round(figures.al)}%`, colour: '#fb923c' },
                    { label: t('stat.radar.short'), value: `${Math.round(figures.cr)}%`, colour: '#ef4444' },
                    { label: t('stat.tickets'),     value: String(figures.tickets),      colour: '#c084fc' },
                ],
            });

            const blob = await new Promise(res => canvas.toBlob(res, 'image/png'));
            if (!blob) throw new Error('the canvas produced no picture');
            const name = `layer8problem-${new Date().toISOString().slice(0, 10)}.png`;
            const file = new File([blob], name, { type: 'image/png' });

            // A phone opens its share sheet; everything else gets a file.
            if (navigator.canShare?.({ files: [file] })) {
                await navigator.share({ files: [file], title: t('settings.share.title'), text: t('settings.share.text') });
                restore();
                return;
            }

            // The desktop shell writes it itself. Measured in Electron 45:
            // navigator.share and canShare are both undefined there, so the
            // branch above can never run, and a download would make Electron
            // ask for a save path - over a window that starts fullscreen, with
            // no mouse on a Steam Deck. saveSharePicture answers null anywhere
            // else, and the download below stays the browser's path.
            //
            // The clipboard as well, where it is allowed: a file in a folder
            // is the keepable copy, the clipboard is the one that reaches a
            // chat window without a detour. file:// counts as a secure
            // context, so ClipboardItem exists in the shell.
            // i18n-uses: end.share.copied, end.share.savedTo
            const folder = await platform.saveSharePicture(name, await blobToBase64(blob));
            if (folder) {
                say(await copyPicture(blob) ? 'end.share.copied' : 'end.share.savedTo');
                restore();
                return;
            }

            const href = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = href;
            link.download = name;
            link.click();
            // Not in the same breath as the click: the download is QUEUED,
            // and a URL revoked before the browser has fetched it leaves the
            // player with a failed download and no message - the button still
            // says the picture was saved.
            setTimeout(() => URL.revokeObjectURL(href), 10000);
            say('end.share.saved');
            restore();
        } catch (err) {
            // A share sheet the player closed is not a failure.
            if (err?.name === 'AbortError') { restore(); return; }
            console.warn('Day card could not be produced:', err);
            say('end.share.failed');
            restore();
        }
    },

    shareGame: function(btn) {
        // Desktop hands out the store page; the browser its own URL, or the
        // game's page where that is not the same thing (platform.shareUrl).
        const shareUrl = platform.shareUrl();

        const shareData = {
            title: t('settings.share.title'),
            text: t('settings.share.text'),
            url: shareUrl
        };
        
        const textSpan = btn.querySelector('#text-share') || btn;
        const originalText = textSpan.innerText;

        if (navigator.share) {
            navigator.share(shareData).catch(() => { /* The person closed the share dialog - not an error. */ });
        } else {
            navigator.clipboard.writeText(shareUrl).then(() => {
                textSpan.innerText = t('settings.share.copied');
                btn.classList.add('bg-green-900/30!', 'border-green-500!', 'text-green-400!');
                
                setTimeout(() => {
                    textSpan.innerText = originalText;
                    btn.classList.remove('bg-green-900/30!', 'border-green-500!', 'text-green-400!');
                }, 3000);
            }).catch(() => {
                textSpan.innerText = t('settings.share.failed');
                textSpan.classList.add('text-red-400');
                setTimeout(() => {
                    textSpan.innerText = originalText;
                    textSpan.classList.remove('text-red-400');
                }, 3000);
            });
        }
    },
    
    // --- KEYBINDING FUNCTIONS ---
    startBindingKey: function(action) {
        if (this.state.isBindingKey) return;

        this.state.isBindingKey = true;
        this.state.actionToBind = action;
        this.state.bindFlash = null;
        // Away from the button, or the next key press would count as a click
        // on it as well.
        document.activeElement?.blur?.();
    },

    /** Turns a binding button red for a moment: taken, or reserved. */
    flashBinding: function(action, reserved = false) {
        this.state.bindFlash = action;
        this.state.bindFlashReserved = reserved;
        clearTimeout(this._bindFlashTimer);
        this._bindFlashTimer = setTimeout(() => {
            this.state.bindFlash = null;
            this.state.bindFlashReserved = false;
        }, reserved ? 800 : 500);
    },

    finishBindingKey: function(key) {
        const forbiddenKeys = ['shift', 'control', 'alt', 'meta', 'capslock', 'tab'];
        // Keys that cannot be rebound
        const hardcodedKeys = ['4', '5', '6']; 
        
        if (forbiddenKeys.includes(key.toLowerCase())) return;

        let pressedKey = key === " " ? "Space" : key;
        const currentBind = this.state.keyBinds[this.state.actionToBind];
        
        // 1. Cancel with escape or by pressing the same key again
        if (key.toLowerCase() === 'escape' || (currentBind && currentBind.toLowerCase() === pressedKey.toLowerCase())) {
            this.state.isBindingKey = false;
            this.state.actionToBind = null;
            return;
        }

        // 4, 5 and 6 belong to the fixed slots and cannot be reassigned.
        if (hardcodedKeys.includes(pressedKey)) {
            this.flashBinding(this.state.actionToBind, true);
            return; // reject the key but stay in binding mode
        }

        // A key can only do one thing: point at whoever holds it already.
        for (let act in this.state.keyBinds) {
            if (this.state.keyBinds[act].toLowerCase() === pressedKey.toLowerCase() && act !== this.state.actionToBind) {
                this.flashBinding(act);
                return;
            }
        }

        // 3. Saved successfully
        this.state.keyBinds[this.state.actionToBind] = pressedKey;
        this.state.isBindingKey = false;
        this.state.actionToBind = null;
        this.saveSystem();
    },

    /**
     * Ends a half-done key binding. Binding mode listens to the whole
     * document, so leaving it running when the key list goes out of sight -
     * another tab, back to the menu, the menu closed - would swallow the next
     * key the player presses anywhere. The key bindings were a window of their
     * own until the settings became tabs, and closing that window did this.
     */
    cancelBindingKey: function() {
        this.state.isBindingKey = false;
        this.state.actionToBind = null;
    },

    
    resetKeybinds: function() {
        // Restore the defaults - the same object a new player starts with.
        this.state.keyBinds = { ...DEFAULT_KEYBINDS };
        this.state.isBindingKey = false;
        this.state.actionToBind = null;
        
        this.saveSystem();
        this.playAudio('ui');
        
        // Visual feedback: every button flashes green briefly
        const buttons = document.querySelectorAll('[id^="bind-"]');
        buttons.forEach(btn => {
            btn.classList.add('bg-green-900/40!', 'border-green-500!', 'text-green-400!');
            setTimeout(() => {
                btn.classList.remove('bg-green-900/40!', 'border-green-500!', 'text-green-400!');
            }, 600);
        });
    },
	
    // --- RENDER THE VISUAL HOTKEYS ---
    // --- REPORT SYSTEM ---

    openReportModal: function(from = null) {
        const modal = document.getElementById('report-modal');
        this.state.menuReturn = from;
        this.showOverlay(modal);
    },

    closeReportModal: function() {
        const modal = document.getElementById('report-modal');
        this.hideOverlay(modal);
        this.backToMenu();
    },

    sendReportMail: function() {
        try {
            // --- CONFIG ---
            // In engine/report_form.js, written by tools/report-form.mjs.
            const FORM_URL = REPORT_FORM.url;
            const IDS = { cat: REPORT_FORM.cat, desc: REPORT_FORM.desc, debug: REPORT_FORM.debug };

            // --- READ INPUTS ---
            // The category is an identifier, not prose: index.html carries the
            // German words as option VALUES, and data-i18n only ever replaces
            // an element's text - so this field reaches the ticket in German
            // whichever language is being played. The fallback belongs to that
            // same family and stays with it, GLOSSAR 1.
            const catVal = document.getElementById('report-category')?.value || "Unbekannt";
            const descVal = document.getElementById('report-desc')?.value || "";

            // Catch an empty description (optional, but worth it)
            if (descVal.trim() === "") {
                alert(t('report.needDescription'));
                return;
            }

            // --- STATE DATA ---
            //
            // Everything from here to the end of logData is the diagnostic
            // block. It travels in the ticket and is read by the maintainer,
            // never shown on screen - so it stays in ONE language rather than
            // following the player's. English, because it is a log: GLOSSAR 2a
            // puts machine output in English, and it keeps every ticket
            // greppable no matter who filed it. Nothing here goes through t().
            const s = this.state || {};
            const min = s.time || 480;
            const prettyTime = formatClock(min);
            // inventory holds objects, not ids - joining it straight produced
            // a list of [object Object] in every report so far.
            const invList = s.inventory?.length ? s.inventory.map(i => i.id).join(", ") : "(empty)";
            // There is no state.difficulty - the value is difficultyMult, so
            // every report claimed "Normal" regardless of the day chosen. The
            // identifier, not the label: the same three words difficultyKey()
            // uses everywhere (partyInvitation carried them too, until the
            // gala stopped caring about tiers in 6.2), and a translated name
            // here would make the ticket depend on the reporter's language.
            // In a WEEK difficultyMult is 1.0 for all five days (the level
            // lives in state.week.level), so every week report claimed
            // "normal" - the one mode where the level and the day it broke on
            // matter most.
            const diff = s.week?.active
                ? `week ${s.week.level} / day ${s.week.dayIndex}`
                : s.difficultyMult < 1.0 ? "easy"
                : s.difficultyMult > 1.0 ? "hard"
                : "normal";

            // What a maintainer cannot ask the reporter for afterwards: which
            // build, which shell, which language. A ticket without them starts
            // with three questions.
            const build = `${this.VERSION} ${platform.isDesktop ? 'desktop' : 'web'} / ${language()}`;

            // --- FIND THE LAST EVENT ---
            // activeEvent is a BOOLEAN; the id lives in currentEventId - the
            // old `s.activeEvent?.id` could never match, so the one fact a
            // reporter is on (which event broke) never reached the ticket.
            let lastEventID = "no data";
            if (s.currentPhoneEvent?.id) lastEventID = s.currentPhoneEvent.id + " (phone)";
            else if (s.currentEventId) lastEventID = s.currentEventId + (s.activeEvent ? " (active)" : " (last)");
            else if (s.storyFlags && Object.keys(s.storyFlags).length > 0) {
                const flags = Object.keys(s.storyFlags);
                lastEventID = flags[flags.length - 1] + " (last flag)";
            }

            // --- LOG FEED (last 600 characters) ---
            let logText = "(log empty)";

            if (this.state.logEntries.length > 0) {
                // Through the resolver, not e.msg: since the recipe conversion
                // an entry stores {k,v}/{ref} and no msg, so the report's log
                // block was a chain of "undefined" - the maintainer's main
                // diagnostic channel, empty.
                let rawText = [...this.state.logEntries].reverse()
                    .map(e => `[${e.time}] ${renderRecipe(e) ?? ''}`).join(" // ");
                if (rawText.length > 2000) rawText = rawText.substring(0, 2000) + "...";
                logText = rawText;
            }

            // --- ASSEMBLE ---
            const logData = 
`=== STATUS ===
🏷 Build:     ${build}
📍 Event:     ${lastEventID}
🕒 Time:      ${prettyTime}
💀 Diff:      ${diff}
📊 Stats:     F ${s.fl || 0}% | A ${s.al || 0}% | C ${s.cr || 0}%
🎒 Inv:       ${invList}
--- LOG FEED (LATEST ENTRIES) ---
${logText}
=====================`;

            // --- UI FEEDBACK START (button state) ---
            const sendBtn = document.querySelector('#report-modal button.bg-blue-600');
            let originalText = "";
            if (sendBtn) {
                originalText = sendBtn.innerHTML;
                sendBtn.innerHTML = `<span>⏳</span> ${t('report.sending')}`;
                sendBtn.disabled = true;
                sendBtn.classList.add('opacity-50', 'cursor-not-allowed');
            }

            // --- BUILD THE PAYLOAD ---
            const formData = new URLSearchParams();
            formData.append(IDS.cat, catVal);
            formData.append(IDS.desc, descVal);
            formData.append(IDS.debug, logData);

            // --- Silent POST via no-cors: the response is opaque, which is fine ---
            fetch(FORM_URL, {
                method: 'POST',
                mode: 'no-cors', // Prevents browser security blocks
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                },
                body: formData.toString()
            }).then(() => {
                // UI Erfolgsmeldung
                if (sendBtn) {
                    sendBtn.innerHTML = `<span>✅</span> ${t('report.sent')}`;
                    sendBtn.classList.remove('bg-blue-600', 'hover:bg-blue-500');
                    sendBtn.classList.add('bg-green-600!');
                }
                
                // Close and clean up after 1.5 seconds
                setTimeout(() => {
                    this.closeReportModal();
                    
                    if (sendBtn) {
                        sendBtn.innerHTML = originalText;
                        sendBtn.disabled = false;
                        sendBtn.classList.remove('opacity-50', 'cursor-not-allowed', 'bg-green-600!');
                        sendBtn.classList.add('bg-blue-600', 'hover:bg-blue-500');
                    }
                    // Clear the field for the next report
                    document.getElementById('report-desc').value = "";
                    
                }, 1500);

            }).catch((err) => {
                console.error("Fetch Error:", err);
                alert(t('report.sendFailed'));
                if (sendBtn) {
                    sendBtn.innerHTML = originalText;
                    sendBtn.disabled = false;
                    sendBtn.classList.remove('opacity-50', 'cursor-not-allowed');
                }
            });

        } catch (e) {
            console.error("Report Error:", e);
            alert(t('report.unexpectedError'));
        }
    },

};
