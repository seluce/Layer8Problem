import { state } from './engine/engine_state.svelte.js';
import { audio } from './engine/engine_audio.js';
import { core } from './engine/engine_core.js';
import { events } from './engine/engine_events.js';
import { hooks } from './engine/engine_hooks.js';
import { inventory } from './engine/engine_inventory.js';
import { ui } from './engine/engine_ui.js';
import { vendingMachine } from './engine/engine_vending.js';
import { voice } from './engine/engine_voice.js';
import { radio } from './engine/engine_radio.js';
import { week } from './engine/engine_week.js';
import { scores } from './engine/engine_scores.js';
import { stage } from './engine/engine_stage.js';
import { film } from './engine/engine_film.js';
import { ambience } from './engine/engine_ambience.js';
import { favour } from './engine/engine_favours.js';
import { excuses } from './engine/engine_excuses.js';
import { firstNotes } from './engine/engine_notes.js';
import { portal } from './engine/engine_portal.js';
import { noticeboard } from './engine/engine_board.js';
import { book } from './engine/engine_book.js';
import { talks } from './engine/engine_talk.js';
import { themeWeeks } from './engine/engine_themes.js';
import { switchLanguage, language, onLanguageChange, t } from './i18n/i18n.svelte.js';

const engine = {
    VERSION: "v8.1.0",

    // 1. Attach the mutable game state
    state: state,

    // 2. Merge the extracted modules into the engine.
    //    Note: these are spread into one flat object, so two modules must never
    //    export the same function name — the later one would silently win.
    ...audio,
    ...core,
    ...events,
    ...hooks,
    ...inventory,
    ...ui,
    ...vendingMachine,
    ...voice,
    ...radio,
    ...week,
    ...scores,
    ...stage,
    ...film,
    ...ambience,
    ...favour,
    ...excuses,
    ...firstNotes,
    ...portal,
    ...noticeboard,
    ...book,
    ...talks,
    ...themeWeeks,

    // 3. Language. Not a module of its own: these two are all the rest of the
    //    game needs, and the shell reaches them through src/actions.js.
    switchLanguage,
    language
};

/*
 * The global, and the one reason it is still here.
 *
 * Until 6.1 it carried the sixty-six inline onclick handlers in index.html.
 * Those are data-action marks now and go through src/actions.js, which imports
 * the engine like every component does - so the shell no longer needs it.
 *
 * What still does is tools/dev-week.js: it is pasted into the browser console,
 * and something pasted into a console cannot import anything. That is the whole
 * remaining purpose, and it is worth one line.
 *
 * window.tutorial is gone as of 6.1: the lesson registers itself in
 * engine.lesson instead, so the engine never reaches for a global either.
 */
window.engine = engine;

// The one thing a language switch cannot repaint by itself: the scene in the
// terminal was copied out of the old data tree when it opened. Registered from
// this side rather than imported from the other, because i18n knows nothing
// about the engine and should stay that way.
// The settings dialog is the ONE place a switch can be triggered from during
// play, so it is also the one dialog that is always open while its own strings
// are being replaced. Its two reset buttons say more than their marks can, and
// the armed hard reset kept its flag while losing its question.
onLanguageChange(() => {
    // The voice first: stop the line that belongs to the old language, so it
    // cannot read German out over the English text replacing it.
    // relocaliseScene() starts the new recording - for a scene, which
    // repaints, and for a result, which does not.
    engine.hushNarration();
    // And the radio: its spot is a recording in the old language too.
    engine.cutRadio();
    // The pixel stage's signs and names.
    engine.stageLanguage();
    engine.relocaliseScene();
    engine.dressResetButtons();
});

/**
 * Global safety net.
 *
 * The game has no mid-day save. An uncaught exception during an action used to
 * leave activeEvent stuck on true with every button disabled, so the player had
 * to reload and lost the whole workday. Recovering the UI is almost always
 * better than freezing it.
 *
 * The error is still reported to the console — this catches the fallout, it does
 * not hide the cause.
 */
let lastRecovery = 0;

function recoverFromError(err) {
    console.error("Uncaught error:", err);

    // Repeated failures usually mean the same broken action retriggering.
    // Recovering once every few seconds is enough and keeps the log readable.
    const now = Date.now();
    if (now - lastRecovery < 3000) return;
    lastRecovery = now;

    try {
        engine.state.activeEvent = false;

        // While the tutorial runs, the bar belongs to the lesson. Unlocking it
        // here left all four buttons dimmed and clickable at once - the display
        // said "shut", the button said "press me", and a press earned the
        // player a red "not in this phase". Its own step logic knows which
        // button is free and puts the lights back with it.
        if (engine.lesson?.isActive) {
            engine.lesson.applyStepLogic();
        } else {
            engine.disableButtons(false);
        }

        engine.log({ k: 'log.halgerd.internalError' }, "text-red-500");
    } catch (recoveryError) {
        // Engine not far enough along to recover — nothing sensible left to do.
        console.error("Recovery failed:", recoveryError);
    }
}

window.addEventListener('error', (e) => recoverFromError(e.error || e.message));
window.addEventListener('unhandledrejection', (e) => recoverFromError(e.reason));

// The music asks once whether this browser keeps a four-channel file apart
// (engine_audio.probeLayers). The question needs a gesture to be heard, and
// playMusic() asks it in the same click that starts the first piece - too
// late for that piece, which then plays its stereo file. The first input of
// any kind is usually a few clicks before the day begins, so the answer is
// in when the first piece is drawn. touchend, not touchstart: only the end of
// a touch counts as a gesture for play().
for (const ev of ['pointerdown', 'keydown', 'touchend']) {
    document.addEventListener(ev, () => {
        if (engine.state.musicEnabled) engine.probeLayers();
    }, { once: true, capture: true });
}

// The way everything inside the bundle reaches the engine - components,
// actions.js and the tutorial. The global above is for the console tool only.
export { engine };

// Deliberately NOT booted here (6.0).
//
// Fourteen components import this module, so the static import graph pulls
// engine.js in before main.js reaches its first await. Booting from the module
// body therefore meant init() ran before the language was known - and the
// language decides which data tree DB is filled from. main.js now calls
// engine.init() itself, after the language is settled and the core tier is in.

// --- GLOBAL KEYBOARD CONTROL ---
document.addEventListener('keydown', (event) => {
    // 1. Is the player currently rebinding a key?
    if (engine.state.isBindingKey) {
        event.preventDefault(); // Prevents scrolling on space, for one
        engine.finishBindingKey(event.key);
        return;
    }

    // 1b. Tab stays inside the open window.
    //
    // aria-modal tells a screen reader to ignore what is behind a dialog; the
    // TAB ORDER knows nothing about it. Open the settings over the start
    // screen and the next Tab landed on EXPORT - behind the dialog, invisible,
    // and pressing it did something the player could not see. Handled before
    // the form-field guard below, because a dialog full of inputs is exactly
    // where this matters.
    if (event.key === 'Tab') {
        const dialog = engine.topmostDialog();
        const stops = dialog ? engine.focusablesIn(dialog) : [];
        if (stops.length) {
            const first = stops[0], last = stops[stops.length - 1];
            const here = document.activeElement;
            // The window itself counts as outside: a window that holds the
            // keyboard on itself (data-focus-self) sits before its first
            // control, and Shift+Tab from there walked out behind it.
            if (here === dialog || !dialog.contains(here)) { event.preventDefault(); (event.shiftKey ? last : first).focus(); }
            else if (event.shiftKey && here === first) { event.preventDefault(); last.focus(); }
            else if (!event.shiftKey && here === last) { event.preventDefault(); first.focus(); }
        }
        return;
    }

    // An open dropdown has the keyboard to itself: Escape shuts the list, not
    // the menu around it. Its entries are elements of the page since the list
    // is drawn by us (src/app.css), so their keys come through here.
    if (event.target.tagName === 'OPTION') return;

    // Ignore keystrokes inside form fields
    if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') return;

    // A key held with Ctrl, Cmd or Alt is the browser's or the system's, never
    // the game's. Up to 7.2.1 every shortcut below took it as well: Ctrl+R
    // started a phone call instead of reloading the page, and Ctrl+F, once F
    // was the station's key, would have played a spot instead of searching.
    // AltGr is the exception - on a German keyboard it types @ and the
    // brackets, and Windows reports it as Ctrl+Alt.
    if ((event.ctrlKey || event.metaKey || event.altKey) && !event.getModifierState?.('AltGraph')) return;

    // A key the game acts on belongs to the game. Without preventDefault the
    // browser acts on it as well: Space scrolls the page wherever it can
    // scroll - below 1025 px, or in an embed smaller than the layout, such as
    // itch.io's - and a bound arrow key does the same.
    const press = (button) => { event.preventDefault(); button.click(); };

    let key = event.key.toLowerCase();
    if (key === ' ') key = 'space'; // normalise the space bar

    // 1c. The day's film has the picture to itself. The keys that lead on
    // lead to its end, and nothing else reaches the game behind it.
    if (engine.state.film) {
        // full screen and reload stay the browser's
        if (/^f\d+$/.test(key)) return;
        event.preventDefault();
        if (!event.repeat && (key === 'escape' || key === 'enter' || key === engine.state.keyBinds.confirm.toLowerCase())) engine.skipFilm();
        return;
    }

    // 2. Escape always closes the topmost overlay
    if (key === 'escape') {
        
        // Is the element present and visible? engine_ui owns the answer, so
        // show, hide and ask all agree on how "open" is written down.
        const isVisible = (id) => engine.isOverlayOpen(id);

        // A. Nothing here can be dismissed with a key.
        //    The startup windows because the game has not begun yet - but the
        //    archive or the menu opened from one of them closes (8.1) -, the
        //    tutorial question because it is a question, and the mail because
        //    it is an open decision: it has no close button, and every option
        //    including deleting it counts. Escape must not become the way out.
        //    Once ANSWERED it is a window showing an outcome (7.1), and closes
        //    like one.
        if (isVisible('email-modal') && engine.state.emailOutcome) { engine.closeEmail(); return; }
        if (engine.STARTUP_OVERLAYS.includes(engine.topmostDialog()?.id) || isVisible('tut-ask-modal') || isVisible('email-modal')) return;

        // B. The lore book
        if (engine.state.loreOpen) {
            engine.closeLoreModal();
            return;
        }

        // C. Close submenus and overlays, innermost first
        if (isVisible('item-confirm-modal')) { engine.closeItemConfirm(); return; }
        if (isVisible('save-export-modal') || isVisible('save-import-modal')) { engine.ui.closeModals(); return; }
        if (isVisible('report-modal')) { engine.closeReportModal(); return; }
        if (isVisible('global-stats-modal')) { engine.closeGlobalStats(); return; }
        if (isVisible('leaderboard-modal')) { engine.closeLeaderboard(); return; }

        if (isVisible('inventory-modal')) { engine.closeInventory(); return; }
        if (isVisible('team-modal')) { engine.closeTeam(); return; }
        if (isVisible('archive-modal')) { engine.closeArchive(); return; }
        if (isVisible('knowledge-modal')) { engine.closeKnowledge(); return; }
        if (isVisible('diary-modal')) { engine.closeDiary(); return; }
        if (engine.state.intranetOpen) { engine.closeIntranet(); return; }
        if (engine.state.vendingOpen) { engine.closeVending(); return; }
        if (isVisible('board-modal')) { engine.closeBoard(); return; }
        if (isVisible('folder-modal')) { engine.closeFolder(); return; }
        // The development talk is an open decision like a mail: it ends signed.
        if (isVisible('talk-modal')) return;
        
        if (isVisible('excuse-modal')) { engine.closeExcuseModal(); return; }

        // D. Warning modals - closable, unlike a game over screen
        if (isVisible('modal-overlay')) {
            // Which box may be dismissed is a property of the box, not of the
            // word on its button. This used to read
            //     okBtn.innerText === 'VERSTANDEN'
            // which stopped being true the moment that button said
            // 'UNDERSTOOD' - and then ESC silently did nothing on a warning.
            // A game over needs a restart and a night screen wants its click,
            // so both stay closed to ESC; everything else is a warning.
            const box = engine.state.modal;
            if (box && !box.isEnd && !box.isNight) engine.closeModal();
            return;
        }

        // E. Nothing open at all -> toggle the settings menu. On one of its
        // pages (settings, save game, community) Escape goes back to the
        // tiles first: one level up, the way it leads from the statistics or
        // the leaderboard back into the menu. It used to close the whole menu
        // from a page, and from a window opened on that page it went back.
        if (!isVisible('settings-modal') && engine.state.favourTip) {
            // The card beside a colleague's face goes first.
            engine.state.favourTip = null;
        } else if (!isVisible('settings-modal') && engine.state.stageWatching) {
            // Looking around the building: Escape is back to work.
            engine.stageWatch(null);
        } else if (isVisible('settings-modal')) {
            if (engine.menuPage() !== 'menu-main-view') engine.showMenuPage('menu-main-view');
            else engine.closeSettings();
        } else {
            engine.openSettings();
        }
        return;
    }

    // --- HOTKEY BLOCKING WHILE THE GAME IS STILL STARTING ---
    // Intro, the resume question and the difficulty picker all block the keys.
    // The resume question used to be covered by accident: the picker's inline
    // display was still empty at that point, and '' !== 'none' read as "open".
    if (engine.isStartupOverlayOpen()) return;

    // 3. CONFIRM (popups, answering the phone, continue buttons)
    if (key === engine.state.keyBinds.confirm.toLowerCase()) {
        // A button the player has tabbed to answers for ITSELF.
        //
        // Since 6.4 focus moves into a window when it opens and Tab stays
        // inside it, so there is a focused button to speak of - and press()
        // below calls preventDefault, which takes away the browser's own
        // "space activates the focused button". Without this line the ring sat
        // on "Share the day" while Space pressed RESTART underneath it: the
        // report, the curve and the picture gone, on the one screen a player
        // holds still and reads. Enter was unaffected, which is how it hid.
        //
        // Space and Enter the browser presses by itself. A rebound key it
        // knows nothing about, so the game presses for it: bound to F, the
        // confirm key did nothing at all on every window whose button holds
        // the ring - a notice, the end screen, the answered mail.
        const here = document.activeElement;
        if (here?.tagName === 'BUTTON' && !here.disabled
            && engine.topmostDialog()?.contains(here)) {
            if (key !== 'space' && key !== 'enter') press(here);
            return;
        }
        // The station's button above the terminal answers for itself the
        // same way once Tab has brought the ring to it (7.2.1): Space pressed
        // the result's continue button past it. It stands in no window, so it
        // needs its own line. The button lets go of the focus after a press
        // (TerminalHeader.svelte), so the next Space is the terminal's again.
        // So do the colleagues' faces and Frau Elster's "Have it cancelled"
        // (8.1): Space went on past the one chance to cancel that answer. And
        // the morning's line about the folder of a theme week (8.3). The
        // read-aloud button does not, on purpose (ReadButton.svelte).
        if (here?.closest?.('[data-fm-station], [data-favour], [data-favour-void], [data-folder]')
            && !engine.topmostDialog() && !engine.windowOverTerminal()) {
            if (key !== 'space' && key !== 'enter') press(here);
            return;
        }

        // A: Tutorial
        const tutPointer = document.getElementById('tut-pointer');
        if (tutPointer && !tutPointer.classList.contains('hidden')) {
            // The "Verstanden" button in the tooltip. TutorialPointer.svelte
            // attaches its handler the Svelte way, so there is no onclick
            // attribute left to select on — a stable id does the job instead.
            const advanceBtn = document.getElementById('tut-advance-btn');
            if (advanceBtn) { press(advanceBtn); return; }
        }
        
        const tutModal = document.getElementById('tut-ask-modal');
        if (tutModal && !tutModal.classList.contains('hidden')) {
            // End screen first ("Arbeitstag starten", injected by
            // tutorial.js), otherwise the start screen — confirm always
            // triggers the recommended button. Both carry stable ids now
            // instead of onclick-attribute lookups.
            const finishBtn = document.getElementById('tut-finish-btn');
            if (finishBtn) { press(finishBtn); return; }
            const startBtn = document.getElementById('tut-start-btn');
            if (startBtn) { press(startBtn); return; }
        }
        
        // A2: an answered mail (7.1). Before the modals, because it stands
        //     above them: a mail drops on its timer onto a notice that is
        //     still open (the ticket jam the same click raised), and that
        //     notice's button, still rendered, would be pressed through it.
        const mailCont = document.querySelector('#email-modal button[data-continue]');
        if (mailCont && mailCont.offsetParent !== null) { press(mailCont); return; }

        // A2b: an open mail takes the key it has no button for. Everything
        //      below stands BEHIND it - a notice's button, the phone, the
        //      terminal's continue - and Space reached through an unanswered
        //      letter to all three: the terminal went idle under it, and a
        //      continue that read closing time ended the day from there.
        if (engine.state.isEmailOpen) { event.preventDefault(); return; }

        // A3: the development talk: on to the next sheet, or the signature.
        //     An article without an answer has no such button, and the key
        //     goes no further than the desk.
        if (engine.state.talk && engine.isOverlayOpen('talk-modal')) {
            const on = document.querySelector('#talk-content button[data-talk-go]');
            if (on) press(on); else event.preventDefault();
            return;
        }

        // B: modals (warning letter, ending, item confirm)
        // The continue button carries data-modal-continue (EndModal.svelte).
        // "First button in the modal" stopped being it in 6.1, when the
        // chart/diary toggles moved above it - Space then only flipped the
        // curve and no keyboard ever passed a week night. The bare-button
        // fallback stays for modal content that predates the marker.
        const okBtn = document.querySelector('#modal-content button[data-modal-continue]')
                   ?? document.querySelector('#modal-content button');
        // Not through a window above it: with the leaderboard open over the end
        // of the day, Space restarted the game underneath.
        const top = engine.topmostDialog();
        if (okBtn && okBtn.offsetParent !== null && (!top || top.contains(okBtn))) { press(okBtn); return; }
        // The item confirmation modal. By id: the class-based selector
        // (bg-green-600) went stale the day the button was restyled to
        // emerald, and the miss fell through to branch D below - which then
        // clicked the screen BEHIND the open dialog.
        const itemUseBtn = document.getElementById('item-confirm-use');
        if (itemUseBtn && itemUseBtn.offsetParent !== null) { press(itemUseBtn); return; }

        // B2: the card beside a colleague's face: redeem it. Its button holds
        //     the focus, but a rebound key does not press by itself.
        const favourGo = document.querySelector('#favour-tip [data-favour-go]');
        if (favourGo && !engine.windowOverTerminal()) { press(favourGo); return; }

        // C: accept the phone notification
        const phoneNotif = document.getElementById('phone-notification');
        if (phoneNotif && phoneNotif.offsetParent !== null && !phoneNotif.classList.contains('hidden')) {
            press(phoneNotif);
            return;
        }

        // C2: the chat - what is still on its way, and going on after its
        //     outcome (8.2). The replies stay with the number keys.
        const chat = document.querySelector('#app-actions button[data-continue], #app-actions button[data-hurry]');
        if (chat && chat.offsetParent !== null && !engine.windowOverTerminal()) { press(chat); return; }

        // D: Terminal continue button (Weiter / Mittagspause / Feierabend /
        // morning start). ResultView and MorningView mark theirs with a
        // data-continue attribute — matching on the caption text broke as
        // soon as a label was reworded, and "exactly one button on screen"
        // was only ever a proxy for the same idea.
        // Visibility-guarded like its siblings: without the check, Space
        // reached this button THROUGH any overlay standing above the terminal
        // (an open item dialog, a mail) and resolved the screen behind it.
        // offsetParent only says the button is rendered, not that it can be
        // seen - a window over the terminal covers it without hiding it, and
        // Space pressed it through the noticeboard and the vending machine.
        const contBtn = document.querySelector('#terminal-content button[data-continue]');
        if (contBtn && contBtn.offsetParent !== null && !engine.windowOverTerminal()) { press(contBtn); return; }
    }

    // 3b. READ ALOUD (V unless rebound)
    // The keyboard twin of the speaker button beside the excuse, for somebody
    // who plays with the narrator off and wants the odd long scene read. The
    // same three refusals the button has by construction: not through a window
    // over the terminal or under a mail, where the button cannot be reached
    // either, and nothing to do when there is nothing to offer.
    if (key === engine.state.keyBinds.readAloud.toLowerCase()) {
        if (engine.windowOverTerminal() || engine.state.isEmailOpen
            || document.body.classList.contains('overflow-hidden')) return;
        if (!engine.canReplayNarration()) return;
        event.preventDefault();
        engine.replayNarration();
        return;
    }

    // 3c. GLOBALCORP FM (F unless rebound)
    // The keyboard twin of the station's button above the terminal (7.2.1).
    // askRadio() decides what a press means, as it does for the button: play
    // a waiting spot, wait for the narrator, cancel that wait, end the spot
    // on air - and nothing while no spot is due. Not through a window or
    // under a mail, where the button cannot be reached either.
    if (key === engine.state.keyBinds.radio.toLowerCase()) {
        if (engine.windowOverTerminal() || engine.state.isEmailOpen
            || document.body.classList.contains('overflow-hidden')) return;
        event.preventDefault();
        engine.askRadio();
        return;
    }

    // 3d. FAVOURS (G unless rebound)
    // From one face at the displays to the next, and at a result Frau Elster's
    // cancellation. Empty for a player who had the key for something else.
    if (key === engine.state.keyBinds.favour?.toLowerCase()) {
        if (engine.windowOverTerminal() || engine.state.isEmailOpen
            || document.body.classList.contains('overflow-hidden')) return;
        if (engine.favourKey()) event.preventDefault();
        return;
    }

    // 4. ACTION SHORTCUTS (Q, W, E, R)
    // Only while no event, no open mail and no window is up. The scroll lock
    // alone did not say so: the noticeboard opens without it, and Q started a
    // coffee break behind the board.
    // Nor while the player looks around the building: the four signs are off
    // the screen then, and the way back is Escape or its button.
    if (!engine.state.activeEvent && !engine.state.isEmailOpen && !document.body.classList.contains('overflow-hidden')
        && !engine.windowOverTerminal() && !engine.state.stageWatching) {
        // preventDefault spelled out rather than wrapped: i18n.test.mjs reads
        // the four trigger() calls out of this file to hold the friends-list
        // activities against PRESENCE_TYPES, and a wrapper hides them from it.
        if (key === engine.state.keyBinds.actCoffee.toLowerCase()) { event.preventDefault(); engine.trigger('coffee'); return; }
        if (key === engine.state.keyBinds.actQuest.toLowerCase()) { event.preventDefault(); engine.trigger('sidequest'); return; }
        if (key === engine.state.keyBinds.actServer.toLowerCase()) { event.preventDefault(); engine.trigger('server'); return; }
        if (key === engine.state.keyBinds.actCall.toLowerCase()) { event.preventDefault(); engine.trigger('calls'); return; }
    }

    // 5a. The box of excuses: 1, 2, 3 pull a card. It lies over the terminal,
    // so the answers underneath are out of reach while it stands open.
    if (engine.isOverlayOpen('excuse-modal') && !engine.state.isEmailOpen) {
        const cards = document.querySelectorAll('#excuse-root button[data-excuse]');
        const at = [engine.state.keyBinds.opt1, engine.state.keyBinds.opt2, engine.state.keyBinds.opt3].findIndex(k => k && k.toLowerCase() === key);
        if (cards[at]) { event.preventDefault(); press(cards[at]); }
        return;
    }

    // 5b. The development talk: 1, 2, 3 answer the sheet on the desk.
    if (engine.state.talk && engine.isOverlayOpen('talk-modal')) {
        const answers = document.querySelectorAll('#talk-content button[data-talk-option]');
        const at = [engine.state.keyBinds.opt1, engine.state.keyBinds.opt2, engine.state.keyBinds.opt3].findIndex(k => k && k.toLowerCase() === key);
        if (answers[at]) { event.preventDefault(); press(answers[at]); }
        return;
    }

    // 5. OPTION SHORTCUTS (1, 2, 3 - plus 4, 5, 6 during the party)
    // Mails set overflow-hidden, so that case needs an explicit exception
    // The noticeboard opens without the scroll lock, so it is asked for by name.
    if ((engine.state.activeEvent && !document.body.classList.contains('overflow-hidden') && !engine.windowOverTerminal())
        || engine.state.isEmailOpen) {
        let visibleOptions = [];
        
        // A: is a mail open?
        const emailModal = document.getElementById('email-modal');
        if (emailModal && !emailModal.classList.contains('hidden')) {
            const emailActions = document.getElementById('email-actions');
            if (emailActions) {
                // The delete button is generated like any other, so it is included automatically
                visibleOptions = Array.from(emailActions.querySelectorAll('button'));
            }
        }
        // B: the phone
        else if (document.getElementById('app-actions') && document.getElementById('app-actions').offsetParent !== null) {
            visibleOptions = Array.from(document.querySelectorAll('#app-actions button[data-option]'));
        } 
        // C: the terminal - the OPTIONS, by their mark, and nothing else.
        //
        // This took every button in the terminal that was not a continue
        // button, which counted the tools under the options as options too:
        // with two of them on screen, 3 opened the excuse window, and the
        // read-aloud button beside it would have been 4. Found while
        // giving that button its own key.
        else {
            visibleOptions = Array.from(document.querySelectorAll('#terminal-content button[data-option]'));
        }

        if (key === engine.state.keyBinds.opt1.toLowerCase() && visibleOptions[0]) press(visibleOptions[0]);
        if (key === engine.state.keyBinds.opt2.toLowerCase() && visibleOptions[1]) press(visibleOptions[1]);
        if (key === engine.state.keyBinds.opt3.toLowerCase() && visibleOptions[2]) press(visibleOptions[2]);

        if (key === '4' && visibleOptions[3]) press(visibleOptions[3]);
        if (key === '5' && visibleOptions[4]) press(visibleOptions[4]);
        if (key === '6' && visibleOptions[5]) press(visibleOptions[5]);
    }
});
