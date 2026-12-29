/**
 * Müller's diary as a window (8.2): the page of the evening goes into it, and it
 * can be opened from the side panel, the end of a day and the start screen.
 *
 * What a page is stands in diary_page.js, the book in diary_book.js, how it
 * looks in components/diary/.
 */
import { ensure, POOL_NAMES } from '../data.js';
import { unfold } from './diary_page.js';
import { putPage, pageOf } from './diary_book.js';

/** Whether everything a page tells is still what this day holds. */
const stillToday = (state, page) => (page.p ?? []).every(line => typeof line === 'string' || Array.isArray(line[1])
    || state.answers?.[line[0]]?.[1] === line[1] || state.mailAnswers?.[line[0]]?.[0] === line[1]);

export const book = {
    /**
     * The evening's page goes into the book, and what is shown tonight is read
     * out of it.
     *
     * A night screen can be reached twice, from the save: the page he has
     * already written is the one that stands there, and not a second draw of the
     * same day. Unless he has played on from an earlier save meanwhile, then
     * today's is another one and takes its place.
     */
    keepPage: function(diary) {
        const fresh = diary?.page, { archive } = this.state;
        if (!fresh) return diary;
        archive.diary ??= [];
        const run = this.state.runId || 0, week = this.state.week?.active;
        const there = pageOf(archive.diary, run, fresh.d);
        if (there && there.e === fresh.e && stillToday(this.state, there)) return unfold(there);
        archive.diary = putPage(archive.diary, { ...fresh, at: Date.now(), run, wk: week ? archive.stats?.weeksStarted || 1 : 0 });
        this.saveSystem();
        return unfold(pageOf(archive.diary, run, fresh.d));
    },

    /**
     * @param {number|string} [at] the page to open it on; 'contents' for the
     *                             front, nothing for the last one written
     */
    openDiary: async function(at) {
        if (!this.state.archive.diary?.length) return;
        this.playAudio('ui');
        // Any page may tell of any scene. A pool that does not arrive costs its
        // lines, not the book.
        try { await ensure(...POOL_NAMES); } catch { /* what there is */ }
        this.state.diaryAt = Number(at) || (at === 'contents' ? 0 : this.state.archive.diary.at(-1).no);
        this.state.diaryOpen = true;
        this.showOverlay('diary-modal');
    },

    closeDiary: function() {
        this.state.diaryOpen = false;
        this.hideOverlay('diary-modal');
    },

    /** Folds the corner of a page, or smooths it out again. */
    foldCorner: function(no) {
        const page = this.state.archive.diary?.find(one => one.no === no);
        if (!page) return;
        page.ear = page.ear > 0 ? -Date.now() : Date.now();
        this.playAudio('ui');
        this.saveSystem();
    }
};
