/**
 * Platform abstraction.
 *
 * The game runs in two shells: a plain browser (GitHub Pages) and an Electron
 * desktop build that talks to Steam. Everything that only exists in one of them
 * lives behind this object, so the engine itself stays identical in both.
 *
 * The web implementation below is the default and does nothing. Under Electron
 * the Steam bridge is loaded and merged in, which is why `platform` is a stable
 * `const` object that gets mutated rather than reassigned — importers keep the
 * same reference either way.
 *
 * Every method must stay safe to call unconditionally: the engine never asks
 * whether it is on desktop before calling one of these.
 */
// Hosts that serve the game from somewhere other than its own page, and the
// page to hand out instead. See shareUrl() below.
const FRONT_DOORS = [
    { host: /(^|\.)itch\.zone$/, url: 'https://seluce.itch.io/layer8problem' },
];

export const platform = {

    // True only in the Electron/Steam build. Used to toggle UI that makes no
    // sense in the other shell (fullscreen button, global stats, quit, ...).
    isDesktop: false,

    /** Returns a previously stored cloud payload, or null when there is none. */
    load: async () => null,

    /** Mirrors the given payload to cloud storage. Fire and forget. */
    save: (payload) => {},

    /** Reports an unlocked achievement by its internal id. */
    achievement: (id) => {},

    /** Reports a counter. `key` is the internal stat name, `value` the new total. */
    stat: (key, value) => {},

    /**
     * Sets the status shown to friends. Takes a Steam rich presence TOKEN
     * (`#Status_coffee`), not a sentence - Steam resolves it in the language of
     * whoever is looking. See engine_core.updatePresence().
     */
    presence: (token) => {},

    /**
     * Full screen or a window of a fixed size: `want` is 'full', a size such
     * as '1280x720', or 'toggle', and nothing at all only asks. Resolves to
     * { mode, sizes }, the choice and what the screen has room for - or null
     * in a browser, whose window is not the game's to set.
     */
    windowMode: async (want) => null,

    /** Closes the game window. Not possible from a browser tab. */
    quit: () => {},

    /** Opens a URL outside the game. */
    openExternal: (url) => window.open(url, '_blank', 'noopener'),

    /**
     * The URL to hand out when the player shares the game.
     *
     * Where the game is SERVED from is not always where a player should be
     * sent. itch.io runs HTML games from itch.zone, under a number that
     * changes with every upload - so a shared link rots, and whoever follows
     * it lands on the bare game instead of its page with the description,
     * the comments and the rating. Known hosts therefore name their front
     * door; anywhere else shares the address it is running on, which is
     * right for GitHub Pages and for anyone hosting their own copy.
     */
    shareUrl: () => {
        const door = FRONT_DOORS.find(entry => entry.host.test(window.location.hostname));
        return door ? door.url : window.location.href;
    },

    /**
     * Where the desktop shell puts a shared picture. The browser has no such
     * place - it hands the file to the download the shell already has - so it
     * answers null and the caller falls through to that.
     */
    saveSharePicture: async () => null,

    /** Aggregated worldwide statistics, or null when unavailable. */
    globalStats: async () => null,

    /**
     * Submits a finished week to its Steam board. `board` is one of
     * BOARD_NAMES in engine/leaderboard.js. Resolves to
     * { ok, scoreChanged, rank, previousRank }, or null where there is no
     * Steam - which is always, in a browser: the leaderboards are one of the
     * things the Steam version adds.
     */
    leaderboardSubmit: async (board, score, details) => null,

    /**
     * One board's entries, `scope` 'global' (top 100) or 'friends'. Resolves to
     * { entries, mine }, or null when unavailable.
     */
    leaderboardEntries: async (board, scope) => null,

    /**
     * The language Steam was told to start the game in, or null.
     *
     * Steam keeps a per-game language setting that can differ from the one the
     * operating system reports, so on the desktop this outranks
     * navigator.language. The browser has nothing to answer here.
     */
    language: async () => null
};

// --- DESKTOP UPGRADE ---
// The desktop shell's preload (electron/preload.cjs) puts `desktopBridge` on
// the window, and nothing else does. That single check is what separates the
// two builds; the browser never fetches the Steam file. Until 7.0 the check
// was `typeof require`, which existed because the page ran with Node in it.
if (globalThis.desktopBridge) {
    try {
        const { desktop } = await import('./platform_steam.js');
        Object.assign(platform, desktop);
    } catch (err) {
        // Desktop shell without a usable bridge: keep the web defaults rather
        // than breaking the whole boot. The game is fully playable without Steam.
        console.warn("Desktop bridge unavailable, continuing with web defaults.", err);
    }
}

/**
 * Strips the platform markers from the DOM.
 *
 * Elements tagged .platform-desktop or .platform-web only belong to one shell.
 * The ones for the wrong shell are removed outright; the ones for the current
 * shell lose the marker class so their normal layout classes take over again
 * (.platform-desktop is display:none by default, see the style block in
 * index.html).
 *
 * Called once from engine.init().
 */
export function applyPlatformVisibility() {
    const keep = platform.isDesktop ? 'platform-desktop' : 'platform-web';
    const drop = platform.isDesktop ? 'platform-web' : 'platform-desktop';
    document.querySelectorAll('.' + drop).forEach(el => el.remove());
    document.querySelectorAll('.' + keep).forEach(el => el.classList.remove(keep));
}
