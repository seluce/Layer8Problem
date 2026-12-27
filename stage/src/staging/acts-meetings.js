import { thing } from './acts-kit.js';
import { worded } from './words.js';
import { FLIP } from '../art/first-left.js';

// The twelve meetings, every step of theirs and every way they end, from
// the German texts. They sit in the meeting room on the first floor: Müller
// in the chair by the door, the boss of the department behind the table, the
// guest beside him or across; the screen comes down over the television. A
// step of the chain stands under `nodes`, an ending under `after`.
const T = 'og1';
const tv = (s, o = {}) => thing('slide', T, 558, 88, { s, depth: 2, ...o });
const chart = (de, en, o = {}) => thing('flipboard', T, FLIP.x, FLIP.y, { lines: [de, en], depth: 119.5, ...o });
// the empty sheet, until somebody has walked over to write on it
const BLANK = lasts => chart([''], [''], { lasts });
// Vogl's third word for it, which stays on the sheet (meet_kultur_1)
const WRITTEN = chart(['INVES-', 'TITION', '1900 €'], ['INVEST-', 'MENT', '1900 €'], { done: true, last: '#d94141' });
const LAPTOP = 'laptop@og1:586,126,141';
// and Chantal's, who takes the minutes
const MINUTES = 'laptop@og1:602,126,141';
// (the two chairs behind the table stand there for good now: sim/places.js MEETING_SEATS)
const on = (s, ...more) => [...(s ? [typeof s === 'string' ? tv(s) : s] : []), ...more];
const VIEW = { x: 580, z: 1.9, y: 99 };
const SITS = '^-30,-1 sit r';
const CHEF = 'chef@og1:568,135> sit', BESIDE = 'sit', ACROSS = 'og1:611,139< sit';

export const ACTS_MEETINGS = worded({
  meet_review_1: {
    view: VIEW, things: on('synerqon'), extras: { chef: CHEF, brandtner: `consultant@og1:592,135< ${BESIDE}`, vogl: `vogl@${ACROSS} look/clipboard` },
    m: `${SITS} .2 ... .2 ?`, chef: 'l say:2 ~show .0.8 say:2 r ~show .1 l .2 again', brandtner: '.2.4 ~thumbs .3 again', vogl: '.4 write/clipboard .2 look/clipboard again',
    nodes: {
      berater: { m: 'l r say:1.6 ~shrug .3 ...', vogl: 'write/clipboard .1 say:3 .1 look/clipboard', brandtner: '.2.6 ~thumbs .1 say:2 ~show', chef: 'r .1 note .2 write/clipboard' },
      gruen: { m: '~thumbs .2.4 ! .1 ?', brandtner: 'say:2.4 scratch .1 idle ~point say:1.6', chef: '.2 ! write/clipboard .1.6 again', vogl: 'look/clipboard' },
      klartext_folgen: { things: on('synerqon', chart(['SYMPTOM'], ['SYMPTOM'], { under: 1, late: 3.4 })), m: 'say:1 .3 l ? .2 ...', vogl: 'idle .0.6 say:1.4 *40 @566,146 @552,147 l reach write .2.4 idle r say:1.6 ~point', chef: '.4.4 l write/clipboard .2', brandtner: '.2 ~thumbs' },
      folien: { things: on(tv('rings', { then: [[3, 'arrows'], [7, 'words'], [9.5, 'synerqon']] })), m: '.2 ... .2.4 zzz .2 sweat .1 again', brandtner: 'l say:3 ~show .1 say:3 ~point .2 again', chef: '.3 ~thumbs .3 say:1.4', vogl: 'look/clipboard .3 ~cross' },
      quelle_frage: { things: on('zeros', LAPTOP), m: 'l ? .1.6 r lean .1 ! .1 ...', brandtner: 'push .0.8 say:2 ~point .2 idle', chef: '.2 r lean .1 idea ~thumbs' },
      commitment: { things: on('commitment'), m: 'sweat .2 l .1 r shiver .2 ...', vogl: 'say:1.4 ~thumbs .1 ~point say:2 idle', chef: '.2.6 l ... .3', brandtner: '.3 l cross' }
    },
    after: {
      res_klartext: { line: { floor: T, x: 478, y: 138 }, people: { kevin: 'og1:470,138>' }, kevin: '.2.4 ! ~thumbs:3 .1 again', m: 'say:1.4 .1 sad .1.6 l .1 note', vogl: '.1.4 cross say:1.6', chef: '.3 r sweat say:2 ~shrug', brandtner: '.2 ...' },
      res_nicken: { things: on(tv('rings', { then: [[2, 'arrows'], [4, 'words'], [6, 'commitment']] })), m: 'zzz .2.4 lean .2 sleep', chef: 'write/clipboard .2 idle .2 zzz .2 sleep', brandtner: 'l say:3 ~show .1 say:3 ~point', vogl: 'look/clipboard .4 ~thumbs' },
      res_zweifel: { things: on('zeros', LAPTOP), m: '.0.8 lean .1.4 ... .1 note', brandtner: 'idle .1 ~thumbs heart', chef: '~thumbs write/clipboard .2 idle' },
      res_zerknirscht: { things: on('commitment'), m: 'sad ~thumbs .1 ~thumbs .1.4 l sweat', chef: '.0.4 ~thumbs .1 ~thumbs', vogl: '.0.6 ~thumbs .1 ~thumbs', brandtner: '.0.8 ~thumbs .1 ~thumbs note' },
      res_einlenken: { things: on('synerqon', chart(FLIP.symptom.de, FLIP.symptom.en, { under: 1 })), m: 'say:1 ~shrug .1.6 l ... .1 sad', vogl: '.1 heart say:1.6 ~point', chef: '.2 ~cheer note' },
      res_frage: { things: on(tv('arrows')), m: 'say:1 .0.8 ! sweat .2 lean zzz', brandtner: '.1 heart ~cheer .0.6 l say:4 ~show .1 again', chef: '.1.8 l anger cross', vogl: '.2 lean' },
      res_aufdecken: { things: on('zeros', LAPTOP), m: 'say:1.6 ~point say:1.4 .1 ~show', chef: '.2 ? say:1 .1 ? say:1 .1 ! scratch', brandtner: '.2 look/paper .2', vogl: '.2 sweat look/clipboard' },
      res_ausweichen: { things: on('commitment'), m: '~cross say:1.6 .1 idle ...', vogl: '.1.4 write/clipboard .2 look/clipboard', chef: '.1.6 ... .2 cross .1 ~thumbs' }
    }
  },
  meet_synergie_1: {
    view: VIEW, things: on('mckandy', LAPTOP, MINUTES), extras: { chef: CHEF, petersen: 'consultant@og1:592,135< sit' },
    m: `${SITS} .2.4 ? .2 ...`, chef: 'l ! say:1.6 .0.6 r say:1.4 ~show .2 again', petersen: 'idle .3 ~thumbs .2 look/clipboard .2 idle again', chantal: '^49 sit l type .3 look/phone note .3 again',
    nodes: {
      bericht: { m: 'say:2.4 ~show .1.4 ! .1 ...', chantal: 'type .1.6 ~point say:3 .0.4 type', petersen: '.2 write/clipboard .4 idle', chef: 'l ~thumbs' },
      petersen: { things: on('delta', LAPTOP, MINUTES), m: '.2 ? lean .2', petersen: 'push .0.8 say:2 ~point say:1 .0.4 say:1 ~show .1 again', chef: '.2 r look/phone ! .2 selfie/phone', chantal: 'look/phone .2 note' },
      diktat: { m: 'say:1 .0.6 say:1 .0.6 say:1 .2 ?', chantal: 'type .2.6 ~point say:2 ? type', petersen: 'zzz .3 ! l lean', chef: '.2 write/clipboard' },
      asynchron: { m: 'say:1 .2 ... .1 ! .1 sweat', petersen: 'write/clipboard .1 say:2 idle ~thumbs .0.6 say:2 ~point', chef: '.4 ~thumbs:2', chantal: 'look/phone .2 note' },
      workshop: { things: on(tv('delta', { then: [[3, 'workshop']] }), LAPTOP, MINUTES), m: 'say:1.4 ? .1.6 ! .1 sweat', petersen: 'say:2 ~shrug .0.6 ~point say:1.6', chef: '.4 lean say:1 ...', chantal: 'look/phone' },
      kugelschreiber: { things: on('delta', LAPTOP, MINUTES, 'pen@og1:574,126,141'), m: 'say:1 .1.6 reach/pen .0.8 show/pen .1 l', petersen: 'heart ~cheer .1 ~show/pen:2 .0.6 idle', chef: '.2.4 l ! .1 lean .1 ... again', chantal: 'look/phone' }
    },
    after: {
      res_protokoll: { m: 'say:1 .0.6 say:1 .0.6 say:1 .1 again', chantal: 'type .3 ~thumbs .0.6 type', petersen: 'sleep zzz .3 zzz', chef: '.2 heart write/clipboard .1 ~thumbs' },
      res_mail: { things: on('mckandy', LAPTOP), m: '~thumbs .2 ~shrug', chantal: 'say:1 idle .0.8 ~thumbs note', petersen: '.1.4 ! say:1.6 ~cross', chef: '.3 idea write/clipboard' },
      res_delta: { things: on('workshop', LAPTOP, MINUTES), m: '~point say:1 ? .2 ! look/paper .1 shiver sweat', petersen: '.1 say:2 ~shrug .1 say:1.4 ~thumbs', chef: '.3 ...' },
      res_lob: { things: on('delta', LAPTOP, MINUTES, 'pen@og1:574,126,141-1.6'), m: 'push .1.4 idle ~thumbs .1 sweat', chef: '.1.6 heart show/pen .1 ~cheer', petersen: 'note ~thumbs' },
      res_vorfall: { m: 'say:1 ~shrug .2 sweat .1 ...', chantal: 'type .0.4 ! type .3 ~show/paper', petersen: '.2 ! write/clipboard .1.4 ~point say:1.6 ?', chef: '.3 sweat' },
      res_intern: { m: '~cross say:1.4 .2 type', petersen: '.1.2 ... ~thumbs', chantal: '.1 l .0.6 r .0.6 l ?', chef: '.1.8 cross say:1.4 ~shrug' },
      res_mhm: { things: on('workshop', LAPTOP, MINUTES), m: '... .1.4 look/paper .1.6 ! sad', chef: 'say:0.8 ~thumbs .2 idle', petersen: '.1 write/clipboard ~thumbs' },
      res_stift: { things: on('delta', LAPTOP, MINUTES, 'pen@og1:574,126,141-3.4'), m: 'reach/pen .0.6 idle/- .1 ...', petersen: '.3 reach .0.6 show/pen .0.6 idle/-', chef: 'l ! .2 r .1.4 l anger cross' },
      res_chantal_allein: { m: 'lean .2 ! ~thumbs', chantal: 'type .2 look/paper say:2 ~cheer', petersen: 'say:1.6 ~show .2 ~shrug', chef: '.3 ~thumbs' }
    }
  },
  meet_kennzahlen_1: {
    view: VIEW, things: on('synerqon'), extras: { chef: 'chef@og1:568,135> sit', berger: 'consultant@og1:592,135< sit' },
    m: `${SITS} .2 ! .2 ...`, chef: 'sweat say:1.6 ~show .2 cross .2 again', wichtig: '^49 sit l look/phone .3 idle ? say:1.4 .0.6 look/phone .3 again', kevin: '^-96,4 idle/plate .2 *30 @530,146 r .0.8 ~show/plate .2 drink/plate .2 again', berger: 'look/clipboard .3 ~thumbs .2 again',
    nodes: {
      zahlen: { things: on('falls'), m: 'say:1.4 ~show .1.4 l r ? .1 scratch', berger: '.1.6 say:2 ~point .1 ~thumbs', wichtig: '.3 idle ! say:1.4 ~point', chef: 'r sweat .2 ~thumbs' },
      kevin: { m: 'l .0.8 ~thumbs .1 ... .2', kevin: '@530,146 r .1 lean say:1.6 .0.8 ? .1.6 say:1.4 ~shrug .0.8 look/plate sweat', wichtig: 'look/phone .4.4 ! idle l .1', chef: 'sweat .3 l' },
      datenlake: { things: on('falls'), m: '.1.6 ? .1 l sweat .1 ...', berger: 'say:1.8 ~show .1 ~thumbs', wichtig: '.2 ! write/card .1.4 idle say:2 ~point', chef: '.3 ~thumbs sweat' },
      wachstumsstory: { things: on('falls'), m: 'lean .2 ! .1 ...', wichtig: '*36 @628,128 l ~point:2 say:2 .0.6 ~show say:2 .1 again', chef: 'r .2 ~thumbs heart', berger: '~thumbs .2 note' },
      kevin_malt: { things: on('falls', 'paper@og1:562,126,141'), m: 'l .1 ... .2 ?', kevin: 'cross ... .2 idle write/paper .2 note write/paper .1 again', berger: '.3 r ! lean say:2 ?', wichtig: 'look/phone' },
      augenbraue: { things: on('falls'), m: 'l say:0.8 .1 ! l sweat', kevin: '.1 ~cheer note .0.6 shiver .1 sweat', wichtig: '.2 idle l anger .1 cross say:2.4 ~point', chef: '.1.8 ! l sweat', berger: '.1.8 ! r' }
    },
    after: {
      res_quelle: { things: on('falls'), m: 'lean .1.6 ... .1 ~shrug', berger: 'say:1.6 ~thumbs', wichtig: '.1.6 ! write/card ~cheer .1 write/card', chef: '.2 ~thumbs' },
      res_wirken: { things: on('falls'), m: '~thumbs say:1 .2 ...', wichtig: '@628,128 l heart ~cheer .1 say:1.6 ~point', chef: '.1.6 sweat .0.6 ~thumbs lean', berger: '.1 note ~thumbs' },
      res_konzentrier: { things: on('falls', 'paper@og1:562,126,141'), m: 'l ~point say:0.8 .2 ~thumbs', kevin: '~thumbs cross .1.8 write/paper note .1.4 ~show/paper', wichtig: 'look/phone', berger: '.2 ~thumbs' },
      res_zustimmen: { things: on('falls'), m: 'l say:1 .1 ! l sweat', kevin: '.1 ~cheer note .1 shiver', wichtig: '.2 idle l anger cross .3 ...', chef: '.2 ! l', berger: '.2 ! r' },
      res_ordner: { things: on('folder'), m: 'say:2 ~show .0.6 say:2 ~shrug .1 again', berger: 'write/clipboard .4 ~thumbs', wichtig: 'write/card .2 idle .1 zzz look/phone', chef: '.3 l sweat say:1.4 ~point' },
      res_donnerstag: { things: on('falls'), m: '~point say:1.6 .1 cross', wichtig: '@628,128 l .1.6 r ... .0.8 l say:1 ~shrug *34 @611,139 sit', chef: '.1.4 ! sweat', berger: '.2 note ...' },
      res_malen: { things: on('falls', 'paper@og1:562,126,141-5'), m: 'l ~point say:1 .2 ...', kevin: 'write/paper .1.6 ! sweat .1.4 idle/- .1 off:480,140', berger: '.1.4 ~cheer note .0.6 ~cheer', wichtig: 'look/phone .2 ?', chef: '.1.4 ...' },
      res_laut: { things: on('falls'), m: 'l say:1.8 .2 sweat', kevin: '.1.4 ! .2.6 heart ~cheer', wichtig: 'cross .2.4 ... .1 say:1.6 ~shrug', chef: '.1.4 ! shiver sweat', berger: '.2 !' },
      res_uhr_kenn: { things: on('falls'), m: 'look/phone .1.4 idle/- ! sweat', wichtig: '@628,128 l .1 l ... cross', chef: '.1.6 l sweat', berger: '.1.6 r ...' }
    }
  },
  meet_beamer_1: {
    view: { x: 580, z: 1.5, y: 96 }, things: [tv('nosignal'), thing('projector', T, 587, 56, { depth: 700 })], extras: { chef: 'chef@og1:612,126< point/phone', kienzle: 'kienzle@og1:632,128< show/usb' },
    m: '^-30,15 sit r .2 ! .1 ...', chef: 'r point/phone .0.6 l point/phone .0.6 sweat r .0.8 say:1.6 l ~show:1 .1 again', kienzle: '.2 ~cross .2 look/usb .1 show/usb .1 again',
    nodes: {
      beamer: { things: [tv('nosignal'), thing('projector', T, 587, 56, { depth: 700 })], extras: { egon: 'egon@og1:500,140> carry/ladder' }, m: 'stand @586,144 @580,124 r reach/phone .1 point/phone .1.4 l ?', egon: '.2.4 @548,140 r say:2 .0.4 show/ladder .1 say:1.4 idle/ladder', chef: 'l idle/- .2 ~point say:1', kienzle: '... .3 again' },
      warten: { things: [tv('nosignal'), thing('projector', T, 587, 56, { depth: 700 })], m: 'lean .2 drink/mug .2 ... .2 again', kienzle: '*30 @606,128 l reach/usb .1.4 idle/- scratch .1 reach/usb .1.4 anger .1 again', chef: '@632,128 l idle/- ~thumbs say:1 .1.6 ~thumbs say:1 .1 again' },
      zwei_klicks: { things: [tv('nosignal', { then: [[2, 'works']] }), thing('projector', T, 587, 56, { on: true, depth: 700 })], m: 'r point/phone .0.8 point/phone .1 ~thumbs .1 ...', kienzle: '.2.6 heart l say:1.4 ~thumbs .0.8 say:1.6 ~show', chef: '.3 r ~cheer note .1 ~thumbs', egon: '.2.4 ~shrug .1 scratch' },
      leiter: { things: [tv('nosignal', { then: [[7, 'works']] }), thing('projector', T, 587, 56, { on: true, depth: 700 }), thing('pic', T, 602, 128, { p: 'ladder', big: true, depth: 125, late: 3.4 })], m: 'l idle/- .2 r .3.4 ... .1 ?', egon: '*44 @596,131 @610,124 l .0.4 idle/- *15 @610,100 l push/pen .0.6 show/pen .0.6 tinker/pen .1.4 show/pen say:1.4 .1 ... .20', chef: '@630,129 l ... .5.6 heart ~thumbs', kienzle: '@646,133 l .7 ~thumbs' },
      sechs_minuten: { things: [tv('nosignal', { then: [[3.4, 'works']] }), thing('projector', T, 587, 56, { on: true, depth: 700 })], m: 'stand *44 @586,144 @580,124 r point/phone .0.5 point/phone .1 idle/- ...', kienzle: '.3.8 cross say:1.6 ~shrug', chef: '.4 write/clipboard .2 look/clipboard' },
      kienzle_probiert: { things: [tv('nosignal', { then: [[2.6, 'works'], [6, 'blame']] }), thing('projector', T, 587, 56, { on: true, depth: 700 })], m: 'lean ~thumbs .2.4 ... .3 !', kienzle: 'l .0.6 r .0.6 l point/phone .0.6 point/phone .1 idle/- cross', chef: '.5.6 heart ~thumbs say:1.4' }
    },
    after: {
      res_eingang: { m: 'idle/- ... .2 ~shrug:1 sad', kienzle: 'l say:1.4 ~thumbs heart', chef: '.1.4 ~cheer note .1 ~thumbs', egon: '.1 ~shrug *30 @500,140 hide' },
      res_leiter: { m: '~thumbs .1.4 ... note', egon: 'l show/pen .0.8 *18 @610,124 l ~thumbs say:1.4 .20', chef: '.2 heart ~thumbs:2', kienzle: '.1.6 ~thumbs' },
      res_spaet: { things: [tv('works'), thing('projector', T, 587, 56, { on: true, depth: 700 })], m: '... .2 sad ~shrug', kienzle: 'say:1.6 ~shrug', chef: 'write/clipboard .1.6 look/clipboard .1 ~thumbs' },
      res_lob: { things: [tv('blame'), thing('projector', T, 587, 56, { on: true, depth: 700 })], m: 'lean .2 zzz .2 ...', kienzle: 'say:3 ~point .1 again', chef: 'heart .1 ~thumbs' },
      res_richtigstellen: { m: 'r ~point say:1.8 .1 cross', kienzle: '.1.4 ! .1 ...', chef: '.1.8 ? write/clipboard .2 look/clipboard', egon: '.1.4 ~thumbs *30 @500,140 hide' },
      res_aufloesen: { things: [tv('works'), thing('projector', T, 587, 56, { on: true, depth: 700 }), thing('pic', T, 602, 128, { p: 'ladder', big: true, depth: 125, lasts: 2.6 })], m: '~point say:1.4 .1.6 ! sad', egon: 'l ... *16 @610,124 .0.6 idle/ladder .0.6 *40 @530,127 @500,140 hide', chef: '.1.4 ? .1 scratch ? ', kienzle: '.1.4 !' },
      res_gerufen: { things: [tv('works'), thing('projector', T, 587, 56, { on: true, depth: 700 })], m: '~shrug say:1.6 .2 l r ?', chef: '.1.6 look/clipboard ... .0.8 write/clipboard .1.4 l .0.6 write/clipboard', kienzle: '.1.4 ~cross' },
      res_folie9: { things: [tv('blame', { then: [[4, 'words'], [5.4, 'works']] }), thing('projector', T, 587, 56, { on: true, depth: 700 })], m: '~point say:1.2 ? .2 note ~thumbs', kienzle: '.1.2 ! heart say:1.8 .0.6 *40 point .0.8 ~show', chef: '.3 ~thumbs ...' },
      res_weggesehen: { things: [tv('works'), thing('projector', T, 587, 56, { on: true, depth: 700 }), thing('pic', T, 602, 128, { p: 'ladder', big: true, depth: 125, lasts: 3 })], m: 'l .1 ... note', egon: 'l ~thumbs *16 @610,124 .0.6 idle/ladder .0.8 *40 @530,127 @500,140 hide', chef: '.1 ~thumbs heart', kienzle: 'l ~thumbs' }
    }
  },
  meet_tool_1: {
    view: VIEW, things: on('ticketing'), extras: { chef: CHEF, sobotka: 'salesman@og1:592,135< sit' },
    m: `${SITS} .2.4 ? lean .2 ...`, chef: 'l say:1.6 ~show heart .2 again', sobotka: '.2 ~point say:1.6 .2 again', elster: '^49 sit l idle/folder .2 sweat .2 look/folder .2 idle/folder again',
    nodes: {
      logo: { things: on(tv('ticketing', { then: [[2.4, 'ours']] })), m: 'lean .2.8 ! ~point .1 ...', sobotka: 'say:2 ~cheer .0.6 push .1 say:2 ~show', chef: 'r heart .2 ~thumbs' },
      elster: { m: 'r ? .1.4 lean .2', elster: 'idle/folder shiver say:2.6 .0.6 ~show/folder ? .2 again', sobotka: '.2 ~thumbs heart .2 again', chef: 'r ~thumbs' },
      individualisiert: { things: on(tv('ours', { then: [[3, 'price']] })), m: '... .2.4 ! shiver .1 sweat', sobotka: 'heart say:2 ~shrug .0.6 push', chef: '.1.6 ~thumbs .1.4 ...', elster: '.3 ! write/folder' },
      preisfolie: { things: on(tv('price', { then: [[3, 'later']] })), m: '! .2 l r ?', elster: '! shiver .1 sad', sobotka: '.2.4 sweat push .0.6 say:1.8 ~show', chef: '.1 ? .2 ~thumbs' },
      zahl_lesen: { things: on('ticketing', 'folders@og1:596,126,141'), m: 'lean look/paper .1.6 ! .1 sweat', elster: 'push .0.8 ~point .1.4 ~point ... .1 again', sobotka: '.2 ? scratch', chef: 'r ?' },
      elster_legt_weg: { things: on('ticketing', 'folders@og1:596,126,141'), m: '.1 ~thumbs .2 ! .1 sweat ?', elster: 'push/- .0.8 idle/- cross .1 l say:1.4 ~show', sobotka: '.3.4 l show/paper heart say:1.8', chef: '.3.4 l ~thumbs' }
    },
    after: {
      res_logo: { things: on('ours'), m: 'lean ... .2 sad', sobotka: 'say:1.8 ~thumbs heart', chef: 'r ~thumbs .1.6 l say:1.6 ~shrug ?', elster: 'write/folder' },
      res_preis: { things: on(tv('price', { then: [[3, 'later']] })), m: '~thumbs .1 ! .1 ...', elster: '.1 ! shiver sad', sobotka: '.2.4 push sweat .0.6 say:1.6', chef: '.2 ~thumbs' },
      res_zahl: { things: on('ticketing', 'folders@og1:596,126,141'), m: 'look/paper say:3 ~point .1 cross', elster: '.1 write/folder .1.4 ~show/folder write/folder', sobotka: '.2 ! sweat scratch', chef: '.2 r ? .1 ...' },
      res_nichts: { m: 'look/paper say:1 .1.4 ... scratch', elster: 'idle/- cross say:1.4 ~show', sobotka: '.2 ~thumbs heart write/clipboard', chef: 'l ~thumbs' },
      res_stelle: { things: on('price'), m: 'say:1.8 ~point .1 cross ...', chef: '.1.8 look/paper .1.4 ! shiver .1 sad', sobotka: '.1.6 sweat say:1 ~shrug', elster: '.2 ~thumbs' },
      res_jetzt: { things: on(tv('later', { then: [[2, 'price']] })), m: '~point say:1.4 .1 cross', sobotka: '.1 ... push .1 sweat .1.6 scratch', elster: '.2 write/folder .2 note', chef: '.3 ? say:1.6 ~shrug' },
      res_zuklappen: { m: '~thumbs:2 .1.6 ...', elster: '.0.8 ~thumbs push/- .1.6 cross say:0.8', sobotka: '.1.4 sweat idle/bag .0.8 say:1.4 stand *32 @600,146 @530,146 @500,140 hide', chef: '.1.4 l ? r ?' },
      res_kein_termin: { things: on('ticketing', 'paper@og1:578,126,141+2.4'), m: '~cross say:1.4 .2.4 ! sweat', sobotka: '.1.2 heart push/paper .1 idle/- ~thumbs', elster: '.2 ~thumbs', chef: '.1.4 l ?' },
      res_elster_macht: { things: on('price'), m: 'lean note .2 drink/mug .2 ~thumbs', elster: 'idle/folder ~point say:1.2 .0.6 ~point say:1.2 .0.6 ~point say:1.2 .1 again', sobotka: '.1 sweat push .1.4 shiver .1 idle/bag', chef: 'r ? .2 l .1 r' }
    }
  },
  meet_neuling_1: {
    view: VIEW, things: on(null, LAPTOP), extras: { lohmann: 'lohmann@og1:592,135< sit look/paper', loud: 'consultant@og1:508,138< call' },
    m: `${SITS} .1 ... .2 l .1 r .2 again`, lohmann: 'look/paper .1.6 sweat .1 write/paper .1.4 again', loud: 'call say:3 ~cheer .1 say:3 ~point .1 again',
    nodes: {
      vorstellen: { m: 'stand say:1 *44 @536,128 @572,128 r hold/- .3 idle .0.8 ? .1 @536,128 @550,139 r sit', lohmann: '! idle/- stand @590,128 l .0.8 hold/- say:1.2 .2.4 idle/paper .0.6 r look/paper .0.8 say:3 .1 sweat .1 home l look/paper .20' },
      warten: { people: { markus: 'og1:500,141> *50' }, m: '.1 l ? .2 ...', markus: '*50 @530,127 @628,127 @628,139 @611,139 l sit say:1.4 cross .0.8 say:1.6 ~point ? .1 look/phone .20', lohmann: 'idle/- ! r .2.4 sweat look/paper .1 ?' },
      notiert_woertlich: { m: '@550,139 r sit say:1.6 ~shrug .2 ?', lohmann: 'home l write/paper .2.4 ! idle/paper l say:2 .0.8 look/paper' },
      verliert_faden: { m: '@550,139 r sit say:3 ~show .0.4 say:3 ~point .1 ...', lohmann: 'home l type .3 sweat type .2 ! ~shrug say:1.4', loud: 'call say:4 ~cheer .0.6 say:4 ~yell .0.6 again' },
      abschlussquoten: { m: 'lean zzz .3 drink/mug .2 ?', markus: 'say:4 ~cheer .0.4 say:3 ~point stand *50 @628,139 @628,127 @530,127 @500,141 hide', lohmann: 'write/paper .4 note write/paper .4 l say:1.4 ? ' },
      beauftragt_von: { m: 'say:1 ~show .2 ...', markus: 'anger say:1.6 ~point .3 ? .1 phone stand *44 @628,139 @628,127 @530,127 @500,141 hide', lohmann: '.1.6 look/paper sweat .1 ~show/paper look/paper .1 say:1 ~shrug' }
    },
    after: {
      res_drucker: { m: '... ~shrug .1 say:1 ~show', lohmann: 'write/paper .2.4 ~thumbs note' },
      res_ernst: { m: 'say:3 ~show .0.4 say:3 again', lohmann: 'type .2 sweat .0.6 type .1.4 ~shrug say:1 again', loud: 'call say:5 ~yell .0.5 again' },
      res_markus: { m: '~cross say:0.6 .2 ~shrug ...', lohmann: 'write/paper .1.6 ? l say:1 scratch' },
      res_erklaeren: { view: { x: 536, z: 1.7, y: 99 }, m: 'write/paper .1.8 idle/- ...', mk: 'say:2 ~point .1.6 say:2 .1 ~cheer .1 again', loud: 'l idle/- .2 say:1.6 .2 ~shrug say:1.6 .0.6 again', extras: { mk: 'markus@og1:480,139>' }, lohmann: 'look/paper sweat .2 again' },
      res_haekchen: { m: '~point:2 say:0.8 .2 note', lohmann: '! shiver sweat .1 push/paper .0.8 idle/- .0.6 say:1.4 ~show ? .1 say:1.4' },
      res_schicken: { m: 'say:1.2 ~thumbs .1.6 ?', lohmann: 'heart ~cheer .1 write/paper .1.4 ~thumbs' },
      res_erklaerung: { m: 'say:2 ~show .0.5 say:2 ~shrug .1 again', lohmann: 'write/paper .2.6 ~thumbs write/paper .1 ?' },
      res_kaffee: { m: 'stand *54 l @534,146 @505,140 hide .1.4 back r idle/mug @534,145 @612,144 l show/mug .1 idle/- .20', lohmann: '... .4.8 r ! reach .0.8 drink/mug .1.6 heart idle/- say:3 .20', loud: 'call say:3 .1 again' },
      res_ablauf: { m: '... .2 ~thumbs .1.4 ~shrug', lohmann: 'look/paper say:1 .0.4 say:1 .0.4 say:0.7 .0.3 say:0.5 .0.4 ! idle/- ~thumbs .1 ~thumbs' }
    }
  },
  meet_umfrage_1: {
    view: VIEW, things: on('survey'), extras: { chef: CHEF },
    m: '^-30,15 sit r .2 ? .2 ...', hrclerk: '^64,5 l ~cheer say:1.8 ~point:2 say:2 .1 again', chef: 'l r .1 ~thumbs .3 again',
    nodes: {
      beteiligung: { things: on('hundred'), m: 'say:1 ? .2 ! .1 ...', hrclerk: 'l say:2.4 ~show .1 ~thumbs', chef: '.2 ! write/clipboard .1.6 look/clipboard' },
      grau: { things: on(tv('survey', { then: [[4, 'measures']] })), m: 'cross ... .2.6 ! ', hrclerk: 'sweat say:2 ~shrug .1 push .1 say:1.4 ~point', chef: '~thumbs .3 write/clipboard' },
      statistik: { things: on('hundred'), m: 'say:2 ~show .0.4 say:1.8 ~point', hrclerk: '.1.4 ... .1.6 ? say:1.6 ~shrug', chef: 'write/clipboard .3.4 ! idle/- l' },
      antworten: { things: on('answers'), m: 'lean .1.4 ! .1 cross', hrclerk: 'push .0.8 say:1 ~point say:1 ~point .1 say:1.6 ~shrug', chef: 'look/clipboard .2 ?' },
      massnahmen: { things: on('measures'), m: 'look .1.4 ... .1.6 ! sweat shiver', hrclerk: '~point say:1 .0.4 say:1 .0.4 say:1 .0.4 l heart .2', chef: '.4 l ... .1 ~point' },
      farbe: { things: on('survey'), m: '~point say:1 ? .2 ! .1 ...', hrclerk: '.1 heart say:2.4 ~shrug', chef: '.3 ~thumbs:2 lean' }
    },
    after: {
      res_stichprobe: { things: on('hundred', 'laptop@og1:600,126,141-3'), m: '~cross say:1.6 .1 idle', hrclerk: '.1.6 sad .1 push .0.8 idle/laptop', chef: '.1.6 look/clipboard ?' },
      res_zurueck: { things: on('hundred'), m: 'sweat ~shrug say:1 .1 sad', hrclerk: '.0.8 heart ~thumbs note', chef: 'write/clipboard ~thumbs', line: { floor: 'og2', x: 384, y: 124 }, extras: { pin: 'hrclerk@og2:388,124<' }, pin: 'reach/paper .1.4 ~point .1 reach/paper .1.4 heart again' },
      res_einzelmeinung: { things: on('answers'), m: '~point say:1.8 cross', hrclerk: '.1.6 ! write/clipboard .1.6 ~thumbs', chef: '.2 ? .1 ...' },
      res_protokolliert: { line: { floor: 'ug', x: 820, y: 126 }, extras: { file: 'hrclerk@ug:812,128> idle/folder' }, file: '.1.4 reach/folder .1.4 idle/- ~thumbs .1 look', m: '~point say:1 .1 ~shrug', hrclerk: 'write/clipboard .1 ~thumbs', chef: '~thumbs' },
      res_app: { things: on('measures'), m: '~thumbs say:1.2 .1.6 sweat', hrclerk: '.1 heart ~cheer note .1 ~cheer', chef: '.1.6 ~thumbs' },
      res_obstkorb: { things: on('measures'), m: '~point say:1.2 .2 cross ...', hrclerk: '.1.2 ... .0.8 say:1.4 ~show', chef: '.3.4 ~thumbs say:1' },
      res_regel: { things: on('survey'), m: 'lean ... .2 sad', hrclerk: '~thumbs .1 ~show', chef: '~thumbs lean' },
      res_nachfragen: { things: on('survey'), m: '~point say:1.4 .2 cross note', hrclerk: '.1.4 look/clipboard ! sweat .1 ~shrug say:1.4 write/clipboard', chef: '.2 l ?' },
      res_schweigen_umf: { things: on('hundred'), m: 'cross ... .2 ! .1 heart', chef: 'r say:2 ~show .0.6 ~thumbs', hrclerk: '.1.4 write/clipboard .1 ~thumbs' },
      res_foto: { things: on('survey'), m: 'phoneup/phone .1.6 ! .0.6 say:1 idle/- ~shrug', hrclerk: '.1.4 ? say:1 .1 heart ~thumbs', chef: 'l ...' }
    }
  },
  meet_video_1: {
    view: VIEW, things: on(tv('southwave', { then: [[4, 'south']] })), extras: { chef: CHEF },
    m: '^-30,15 sit r .1.6 ? .2 ...', chef: 'r wave say:1.6 .0.6 idle .1.4 ? .1 again',
    nodes: {
      ton: { things: on(tv('south', { then: [[5, 'southheard']] })), m: '~point .0.8 type/laptop .2 idle ... .1 ?', chef: 'r ~shrug .2 ? .2 again' },
      abwarten: { things: on('southnod'), m: 'lean .2 sweat .1 ...', chef: 'r yell say:1.6 .0.6 ~point say:1.6 .0.6 ~show say:1.6 .0.4 again' },
      selbst: { things: on(tv('south', { then: [[2, 'southheard'], [4.6, 'southstill']] })), m: 'lean .2 ! .2 sweat', chef: 'r .2 ! .2 l say:1.4 ?' },
      anrufen: { things: on(tv('south', { then: [[4.4, 'southwave']] })), m: 'phone/phone .2.4 say:1 .1 ? .1 ! .0.6 r', chef: 'r wave .2 ? .1 wave again' },
      weitermachen: { things: on(tv('southnod', { then: [[4, 'southsign']] })), m: 'lean .2 zzz .2 ! .1 ...', chef: 'r say:4 ~cheer .0.4 say:4 ~show .0.4 again' },
      eingreifen: { things: on('southnod'), m: '~cross say:1.4 .1 ... .1 sweat', chef: '.1 ! l .0.6 r .0.6 l say:1 ? .1 say:1.6 ~point anger' }
    },
    after: {
      res_deckel: { things: on(tv('southstill', { then: [[2.4, 'southok']] })), m: '~shrug say:1.2 .1.4 ~thumbs note', chef: 'r .1.4 ~thumbs' },
      res_wiederholen: { things: on('southstill'), m: 'say:2 ~show .1 ...', chef: '.1.6 ! say:1 ? .1 r say:1.2 ~point ?' },
      res_erklaeren_sued: { things: on(tv('southwave', { then: [[4, 'southok']] })), m: 'phone/phone say:1.4 ~point say:1.2 .1 idle/- .1 heart', chef: 'r .3.6 ! ~cheer' },
      res_winkt: { things: on(tv('southwave', { then: [[3.6, 'southok']] })), m: 'phone/phone say:1.4 .1 ... .0.6 idle/- note', chef: 'wave .3 ! ~cheer say:1.4' },
      res_blatt: { things: on('southsign'), m: '~point:2 say:0.8 .2 ...', chef: '.1.4 r ! look/clipboard .1 sad .0.6 l say:1.2 ~cross' },
      res_vortrag: { things: on('southsign'), m: 'lean ~thumbs .2 ...', chef: 'r say:2 ~cheer .0.6 ! .0.8 l ? say:1.4 ~show' },
      res_antwort: { things: on('southnod'), m: '~shrug say:1.4 .1.6 ... sad', chef: '.1.4 l say:1 ~point:2 .0.6 cross' },
      res_reparieren: { things: on(tv('south', { then: [[3, 'southheard']] })), m: 'type/laptop .1 phone/phone .1 idle/- ~thumbs .2 lean zzz', chef: 'l ? .2.4 r ! ~cheer heart' },
      res_ton_aus: { things: on(tv('southheard', { then: [[0.8, 'south']] })), m: 'push .0.8 idle ~shrug say:0.8 note', chef: '.0.8 ? l say:1 ?' }
    }
  },
  meet_leer_1: {
    view: VIEW, things: [tv('start'), thing('glasses', T, 557, 126, { depth: 141 })],
    m: `${SITS} .1.4 l .1 r ... .1.6 look/phone .1.4 idle/- ? again`,
    nodes: {
      warten: { extras: { lost: 'wuttke@og1:496,140>', gabs: 'gabi@og1:496,142> idle/mail' }, m: 'lean zzz .2 idle l .4 ... .1 l', lost: '*36 .1.4 @532,145 r ? .0.8 l r say:1.2 ~shrug @496,140 hide', gabs: 'hide .6 back @532,146 r say:1.4 ?' },
      einladung: { m: 'look/phone .1.6 ! .1 scratch look/phone .1 sweat ~shrug' },
      termin_verteidigen: { m: 'l say:1 ~point .1.4 look/phone .1 r .0.8 l sweat', gabs: 'back @532,146 r .1 heart say:1.2 ? .1.4 ... lean/mail' },
      raum_frei: { things: [tv('start'), thing('glasses', T, 557, 126, { depth: 141 }), 'papers@og1:596,126,142+2.6'], m: 'l ~show say:0.8 .2 r ! .2 lean', gabs: 'back @560,146 @600,145 l push/mail .0.6 idle/- write/paper say:3 .0.4 say:3 ~point .0.5 again' },
      urheber: { m: 'look/phone .1 ? scratch .1 look/phone .1.4 ... again' },
      rueckwirkend: { m: 'type/phone ~thumbs .1.2 look/phone .1.4 ! .1 sad again' }
    },
    after: {
      res_mit_mir: { things: [tv('start'), thing('glasses', T, 557, 126, { depth: 141 }), 'papers@og1:600,126,142+2'], m: 'say:0.6 ~shrug .2 ... .2 lean note', gabs: '~thumbs @560,146 @611,139 l push/mail .0.4 idle/- sit .0.8 ... .2 lean' },
      res_gabi_weiss: { m: '? say:1 .2 ! .1 ~shrug', gabs: '.1.2 idea say:3 ~shrug .0.6 say:1.6 ~cross' },
      res_serientermin: { things: [tv('start'), thing('glasses', T, 557, 126, { depth: 141 }), 'papers@og1:596,126,142'], m: 'say:1 ? .2 ! .0.8 cross ...', gabs: '.1.2 say:2 ~cheer note .1 ~point' },
      res_kopierer: { things: [tv('start'), thing('glasses', T, 557, 126, { depth: 141 }), 'papers@og1:596,126,142'], line: { floor: 'og3', x: 722, y: 126, w: 100 }, extras: { tech: 'technician@og3:742,128<' }, tech: 'inspect/clipboard .1.4 ~cross push .1.4 again', m: 'say:1 ? .2 ... scratch', gabs: '.1.2 say:3 ~shrug .1 write/paper' },
      res_loeschen: { m: 'look/phone .1 point/phone .0.6 ~thumbs idle/- .1 lean note' },
      res_absage: { m: 'look/phone .1 write/paper .1.4 idle/- ... .1 sad' },
      res_naechster: { m: 'type/phone .1 look/phone ! .1 type/phone .1 look/phone ! .1 shiver again' },
      res_gehen: { m: 'stand *34 l @532,145 @505,140 l .1.4 ? .0.6 r @532,145 @560,146 r ... scratch' },
      res_ueberlassen: { m: 'stand *34 l @546,147 @505,141 l .0.6 r .1 note', gabs: '*34 idle/- @590,145 l phone/phone say:3 ~cheer .0.5 note say:3 again' }
    }
  },
  meet_audit_1: {
    view: VIEW, things: on('lists', 'folders@og1:592,126,141'), extras: { chef: CHEF },
    m: `${SITS} .2 ! .1 sweat .2 ...`, chef: 'l look/clipboard say:2.4 ~point .2 again', elster: '^49 sit l look/paper .1.6 write/paper .1.4 again',
    nodes: {
      punkte: { m: '~thumbs .1.6 ~thumbs .1.6 ! sweat', chef: 'look/clipboard say:1 .0.8 say:1 .0.8 say:1 ~point', elster: 'look/folder .3.4 idle/folder l ... .2' },
      liste: { things: on('lists', 'papers@og1:578,126,141+1.6', 'folders@og1:592,126,141'), m: 'say:1 ? .2.4 ! ', elster: 'say:1.4 .0.4 push/paper .0.6 say:1.4 ~point idle/-', chef: '.4 ~thumbs say:1.4 ~shrug' },
      punkt_drei: { m: 'say:1.6 ~shrug .1.4 ! shiver sweat', elster: '.1.2 ~thumbs look/folder .1 ~show/folder:2 .0.6 say:1.2', chef: '.1.6 ! l .1 r ?' },
      abhaken: { m: 'write/paper .1.4 ~thumbs .0.6 write/paper .1.4 l r ?', elster: 'write/paper ? .1.6 look/paper .1 write/paper ? .1.6 again', chef: 'heart ~thumbs .2 again' },
      zweimal: { things: on('lists', 'papers@og1:578,126,141', 'folders@og1:592,126,141'), m: 'say:1 ~point .2 ... sad', elster: '.1 say:2.4 ~shrug idle', chef: '.2.6 sweat say:0.6 scratch' },
      anbieten: { m: '~thumbs say:1.4 .2 ... sweat', chef: '.1 heart say:0.8 ~thumbs .0.4 say:0.8 ~thumbs', elster: 'write/paper .2.6 say:1.6' }
    },
    after: {
      res_bereinigen: { m: 'say:1.4 ~thumbs .1.6 sweat', elster: '.1 look/phone .0.6 write/paper .1.6 ~thumbs', chef: '~thumbs' },
      res_zustaendig: { m: '~shrug say:1.6 .1 cross', chef: '.1.4 say:1 ~point .1.6 ! sweat .1 l r ...', elster: '.2.8 say:0.8 ? cross' },
      res_fragezeichen: { m: '~point say:1.2 ? .1.6 ! shiver', elster: '.1 idle/paper l .0.6 heart say:1.2 write/paper', chef: 'l ...' },
      res_weiter: { m: 'write/paper .0.6 ~thumbs .0.6 write/paper .0.6 ~thumbs again', chef: 'heart ~thumbs .1 lean', elster: 'write/paper ? .1 write/paper ? .1 again' },
      res_realistisch: { m: 'say:1.4 ~show .1 cross', chef: '.1.2 ? ~shrug say:1', elster: '.2 ~thumbs heart write/paper' },
      res_alle: { m: '~cheer say:1 .1 sweat .1.4 shiver', chef: '.1 ~cheer heart say:1.4', elster: '.1 write/paper ... .2 look/paper' },
      res_neben: { m: '~shrug say:1.2 .1.6 ...', elster: '.1.2 ~thumbs write/paper .2 look/paper', chef: 'heart ~thumbs' },
      res_liegenbleiben: { m: 'say:1.4 ~show .0.4 say:1.4 ~point .0.4 say:1.4 .1 again', chef: '.1.6 zzz look/phone', elster: 'write/paper .3 ~thumbs write/paper' },
      res_elster_rat: { m: 'say:1.2 ? .2 write/paper .1 heart', elster: '! .0.8 ... .1 say:1.8 ~show .0.6 say:1.4', chef: 'l .1 r ?' }
    }
  },
  meet_ki_1: {
    view: { ...VIEW, y: 91 }, things: on('aiden', LAPTOP), extras: { chef: CHEF, berater: 'consultant@og1:628,130< point' },
    m: '^-30,15 sit r .2 ? .1.6 ! .2 ...', berater: 'l say:2 ~point .1 say:1.4 ~show .2 again', chef: 'r heart ~cheer .2 ~thumbs .2 again',
    nodes: {
      freigabe: { things: on('aiden', LAPTOP), m: '~point say:1.2 ? .2 cross', berater: '.1 l ? .1.6 say:1.6 ~shrug', chef: '.1.6 ! look/clipboard sweat' },
      test: { things: on(tv('aiden', { then: [[3.4, 'comma']] }), LAPTOP), m: 'lean .3.6 ! .1 ...', berater: '@604,130 l type .1.6 idle @628,130 l ~show say:1.4', chef: 'r .3 heart ~thumbs' },
      nachhaken: { m: 'say:1.4 ? cross .2', berater: 'say:1.6 ~shrug .1 sweat', chef: '.2.4 say:1.6 ~point .1 ~shrug' },
      zusehen: { things: on('aiden', LAPTOP), m: 'cross .2.4 ~thumbs .1 ! shiver', berater: '~point .1 ~thumbs .1 ~cheer', chef: 'heart .2 ~cheer again' },
      komma: { things: on('comma', LAPTOP), m: '~point say:1.2 .2 ...', berater: 'l heart say:1 ~shrug .1 ! ? .1', chef: '.2.4 ? l .0.6 r ? scratch' },
      // it is pushed over to him
      schwierig: { things: on('essay', 'laptop@og1:562,126,141'), m: 'type .2.4 idle .0.6 ... cross', berater: '.2 ~thumbs heart', chef: '.2.6 heart ~cheer say:1.4' }
    },
    after: {
      res_protokoll_ki: { m: '~point say:1 .1.6 ...', chef: 'write/clipboard .1.4 ~thumbs', berater: '~thumbs' },
      res_keine_rechts: { m: '~cross say:1.4 .1 idle', berater: '.1 ! look/paper .1.4 sweat write/paper', chef: '.2 ~shrug say:1.4' },
      res_vierte: { things: on('aiden', LAPTOP), m: 'look/paper say:3 ~point .1 cross', berater: '.2.4 sweat say:1.4 ~shrug', chef: '.3 ? say:1.2' },
      res_still: { m: 'lean ... .2 look/paper .1 idle/- ~shrug:1 note', berater: 'say:2 ~cheer', chef: '~thumbs heart' },
      res_mein_komma: { things: on('comma', LAPTOP), m: 'say:1.2 ~point .1 sad', berater: '.1.6 ... .0.6 heart say:1.6 ~thumbs', chef: 'l ! ...' },
      res_gut_problem: { things: on(tv('comma', { then: [[3.4, 'savings'], [5.4, 'words']] }), LAPTOP), m: 'say:1.8 cross .2.4 !', chef: '.1 ? .1 ! sad ...', berater: '.2.6 push .1.4 ! sweat push' },
      res_daneben: { things: on('right', LAPTOP), m: '~point say:1.6 .1 ~thumbs', berater: '.1.4 ! phoneup/phone .1.6 idle/- heart say:1.4', chef: '.1.6 l r ?' },
      res_loben: { things: on('wrong', LAPTOP), m: 'lean ... .2 ~shrug', chef: 'r say:2 ~cheer heart .0.6 say:1.6 ~point', berater: '~thumbs note .1 ~cheer' },
      res_haftung: { m: 'say:1.2 ? .2 say:1 ? .1.4 ! shiver', berater: '.1.2 say:1 ~shrug .1.4 l say:0.8 ~point:2', chef: '.4.6 l ... .1 ~point' }
    }
  },
  meet_kultur_1: {
    view: { ...VIEW, y: 95 }, things: on('hours', chart([''], [''])), extras: { chef: CHEF, expert: 'vogl@og1:592,135< sit' },
    m: `${SITS} .2 ? .2 ...`, chef: 'l say:1 cross .0.6 say:1 ~point .2 again', expert: 'look/clipboard .2.6 ~point say:2 .1 again',
    nodes: {
      kategorie: { things: on('hours', BLANK(4.4), chart(['INVES-', 'TITION', '1900 €'], ['INVEST-', 'MENT', '1900 €'], { late: 4.4, last: '#d94141' })), m: 'say:1.2 ? .2 l .1.6 !', expert: '.1 note ~cheer .1 ... say:1.4 *44 stand @590,126 @556,128 l write .2.4 idle .0.8 @590,126 home', chef: '.1.4 ! .2 l sweat' },
      restliche: { things: on('depts', chart([''], [''])), m: 'lean .1.6 ? ', expert: 'say:2 ~show push .1 ~point say:1.6', chef: 'r .2 sweat' },
      zahl_kommentieren: { things: on('hours', WRITTEN), m: 'l ~point say:2.4 ~show .1 cross', expert: '... .2.4 say:1.6 ~shrug', chef: '.4 ~thumbs look/phone' },
      regeln: { things: on('rules', WRITTEN), m: '~thumbs .1.4 ~thumbs .1 ! ...', expert: 'say:1 ~point .0.4 say:1 ~point .0.4 say:1 ~cross', chef: 'r ~thumbs .1 write/clipboard' },
      sonstige: { things: on('depts', chart([''], [''])), m: 'say:1 ? .2 lean ! .1 anger', expert: '.1 say:1.8 ~shrug push .1 ~point ...', chef: '.3 l ?' },
      serientermine: { things: on('series', chart([''], [''])), m: '~point say:1.6 .1 ! ', expert: '.1.4 heart ~thumbs push .0.6 say:1.6 ~point', chef: '.3 ! sweat' }
    },
    after: {
      res_folgetermin: { things: on('hours', WRITTEN), m: 'look/phone ~point say:1.2 .1 ... heart', expert: '.1.2 look/clipboard ~thumbs say:1.4', chef: '.2 ~thumbs' },
      res_belassen: { m: 'lean ... .2 zzz', chef: 'look/phone', expert: '.0.4 *46 stand @590,126 @556,128 l reach .0.8 idle/paper .0.8 *34 @536,128 @500,140 hide', things: on('hours', chart(['INVES-', 'TITION', '1900 €'], ['INVEST-', 'MENT', '1900 €'], { done: true, last: '#d94141', lasts: 3 }), thing('flipboard', T, 521, 119, { lines: [[''], ['']], depth: 119.5, late: 3 })) },
      res_verstoss: { things: on('rules', WRITTEN), m: '~point say:1.4 .1 ... .1 heart', expert: '.1.6 ... .0.8 note ~cheer say:0.6 .1 ~thumbs', chef: '.1.4 ! sweat .1 look/phone' },
      res_anwenden: { things: on('rules', WRITTEN), m: 'write/paper .2 ~thumbs .0.6 write/paper', expert: 'heart ~thumbs', chef: '.2.4 l ? say:1' },
      res_schreibweise: { things: on(tv('depts', { then: [[2.6, 'deptsours']] }), chart([''], [''])), m: '~point say:1.2 .1.4 ! sweat', expert: 'push .1.4 ~thumbs', chef: '.2 r ! .1 l cross ...' },
      res_auswertung: { things: on(tv('depts', { then: [[2.4, 'deptsnew']] }), chart([''], [''])), m: 'say:1 ? .2 note', expert: '.1 push ! .1 sweat say:1.4 ~shrug', chef: '.2.4 ?' },
      res_bereinigen_serien: { things: on('series', chart([''], [''])), m: '~thumbs say:1.2 .1.6 type/laptop sweat', chef: '.1 ~cheer heart', expert: '.1.4 write/clipboard ~thumbs' },
      res_warum: { things: on('series', BLANK(4.6), chart(FLIP.duty.de, FLIP.duty.en, { under: 2, late: 4.6 })), m: 'say:1.2 ? .2 l .2 ~thumbs', chef: '.1 ! look/clipboard sweat', expert: 'l ... .1 say:1 stand *44 @590,126 @556,128 l write .2.6 idle .0.8 @590,126 home' },
      res_auch_gf: { things: on('rules', { ...WRITTEN, lasts: 4 }, chart(['3 REGELN', 'CHEF'], ['3 RULES', 'BOSS'], { late: 4 })), m: 'say:1.4 ? .1 cross', chef: '.1.4 ! say:0.8 ~thumbs .1 anger', expert: 'l .1.6 ... stand *44 @590,126 @556,128 l write .2 idle .0.4 ~thumbs .1.6 @590,126 home' }
    }
  }
});
