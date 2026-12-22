// Meetings: all 12, every node and every result read (German tree,
// 13.12.2026). They play in the meeting room on the first floor; "der Chef"
// and the consultants come with the scripts (acts-meetings.js). A meeting ends in a named result,
// so its faces are keyed by the result's name, not by an option's index.
// Somebody who only comes in on one path (Egon with the ladder, Markus,
// Gabi with the post) reacts through the result's `rep`. A meeting has the
// room to itself (`empty`): whoever else's desk or way it is, is not seen in it.

export const STAGE_MEETINGS = {
  meet_review_1: { at: 'meetingTable', empty: true },
  meet_synergie_1: { at: 'meetingTable', empty: true, cast: ['chantal'], react: { res_chantal_allein: { chantal: 'note' }, res_intern: { chantal: '?' } } },
  meet_kennzahlen_1: { at: 'meetingTable', empty: true, cast: ['wichtig', 'kevin'], react: { res_uhr_kenn: { wichtig: '!' }, res_malen: { kevin: 'sweat' } } },
  meet_beamer_1: { at: 'meetingScreen', empty: true },
  meet_tool_1: { at: 'meetingTable', empty: true, cast: ['elster'] },
  meet_neuling_1: { at: 'meetingTable', empty: true },
  meet_umfrage_1: { at: 'meetingScreen', empty: true, cast: ['hrclerk'], react: { res_stichprobe: { hrclerk: '...' }, res_app: { hrclerk: 'heart' } } },
  meet_video_1: { at: 'meetingScreen', empty: true },
  meet_leer_1: { at: 'meetingTable', empty: true },
  meet_audit_1: { at: 'meetingTable', empty: true, cast: ['elster'], react: { res_fragezeichen: { elster: '?' }, res_weiter: { elster: '?' } } },
  meet_ki_1: { at: 'meetingScreen', empty: true },
  meet_kultur_1: { at: 'meetingTable', empty: true }
};
