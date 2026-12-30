import { KEYS } from './keys.js';
import { NOTE_SHOWS, noteHangs, notesOf } from './notes.js';

/** The way of the two yellow notes; the rules are in notes.js. */
export const firstNotes = {
    _writeNote: function(which, count) {
        const s = this.state;
        s.notes = { ...notesOf(s), [which]: count };
        try { localStorage.setItem(KEYS.notes, JSON.stringify(s.notes)); } catch { /* kept until the tab closes */ }
    },

    /** It hung there and the player went on without it. */
    noteSeen: function(which) {
        if (this.lesson?.isActive || !noteHangs(this.state, which)) return;
        this._writeNote(which, notesOf(this.state)[which] + 1);
    },

    /** Its button was used, or the note was taken off. */
    noteDone: function(which) {
        if (this.lesson?.isActive || notesOf(this.state)[which] >= NOTE_SHOWS) return;
        this._writeNote(which, NOTE_SHOWS);
    }
};
