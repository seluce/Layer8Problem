import { DB, ensure } from '../data.js';
import { NEWS_FROM, THEME_IDS, mergeThemes, newsOfDay, settledTheme, takeTheme, nextCase, waitingChat } from './themes.js';
import { topSheet } from './theme_folder.js';

/**
 * The theme weeks (8.3): giving a week its theme, handing out the day's case,
 * and the folder with the company's sheets. The rules are in themes.js.
 *
 * What the folder shows is worked out while it is drawn, from the theme and
 * the answers (theme_folder.js); the state keeps only which sheet lay on top
 * when he last opened it, and the sheets themselves wait for their pool: a component
 * reads them once `weeksThere` is up, or it would keep the empty first look.
 */
export const themeWeeks = {
    /** The week that begins has a theme or none (startWeek, behind newRun). */
    themeStarts: function() {
        const s = this.state, played = (s.archive.stats?.weeksStarted ?? 0) > 0;
        [s.week.theme, s.archive.themes] = takeTheme(mergeThemes(s.archive.themes, played), s.archive.turn.seed, s.runId);
        this.themeLoads();
    },

    /** Another morning of it: its case is handed out (advanceWeekNight). */
    themeGoesOn: function() {
        const s = this.state, { theme, dayIndex } = s.week;
        if (theme) s.archive.themes = nextCase(mergeThemes(s.archive.themes), theme, dayIndex);
    },

    themeLoads: function() {
        if (!this.state.week.theme || this.state.weeksThere) return;
        ensure('weeks').then(() => { this.state.weeksThere = true; }).catch(() => { /* the week goes on without its sheets */ });
    },

    /** The chat the day's first errand is about, while it waits. */
    themeChat: function() {
        const id = waitingChat(this.state);
        return id && !this.state.usedIDs.has(id) ? DB.sidequests?.find(ev => ev.id === id) ?? null : null;
    },

    /** The day's line of the news about it, once a day and ahead of the draw (checkForNews). */
    themeNews: function() {
        const { week, weeksThere, isPartyMode, time } = this.state, theme = week.active && week.theme;
        if (!theme || !weeksThere || isPartyMode || time < NEWS_FROM || theme.told === week.dayIndex) return null;
        theme.told = week.dayIndex;
        return newsOfDay(theme, week.dayIndex);
    },

    /** Friday's chat has been answered: this theme has been seen through. */
    themeSettled: function() {
        const s = this.state;
        s.archive.themes = settledTheme(s.archive.themes, s.week.theme.id);
        if (THEME_IDS.every(id => s.archive.themes.done.includes(id))) this.unlockAchievement('ach_themes');
    },

    openFolder: async function() {
        if (!this.state.week.theme) return;
        await ensure('weeks');
        const { week, answers } = this.state;
        week.theme.opened = topSheet(week.theme, week.dayIndex, answers);
        this.state.weeksThere = this.state.folderOpen = true;
        this.showOverlay('folder-modal', false);
    },

    closeFolder: function() {
        this.hideOverlay('folder-modal');
        this.state.folderOpen = false;
    },
};
