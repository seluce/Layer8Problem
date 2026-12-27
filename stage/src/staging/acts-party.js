import { thing } from './acts-kit.js';
import { worded } from './words.js';

// The evening, played (src/staging/acts.js says how a line is read, words.js
// the short hand). Each from its German text. An ending that closes the
// evening (the five finales) opens the end screen in the same moment, so
// those have their opening and no more.
//
// The hall: the bar from 14 to 136, its top on 114, the barkeeper behind it
// on 74; the DJ behind his desk on 213, the screen over him from 175 to 251;
// the dance floor from 168 to 258; the buffet from 236 to 280, its top on
// 118, the bowl for management from 283. The lounge: wing chairs on 470 and
// 500, a small table between them. Outside: the canopy from 524 to 591. The
// washroom is a floor of its own: basins on 45 and 69, cabins on 141, 169
// and 197, its door on 11.
const MUSIC = 'tune@eg:184,88,2';
const BAR = { x: 76, z: 1.9 }, BUFFET = { x: 262, z: 1.95, y: 112 }, FLOOR = { x: 214, z: 1.8, y: 121 }, LOUNGE = { x: 486, z: 2 }, CANOPY = { x: 560, z: 1.95 }, WC = { x: 110, z: 1.85 };
const DANCES = 'dance .4 l .2 r .2 again', SWAYS = '=-6 .0.5 =6 .0.5 again', STAGGERS = 'r .0.5 l .0.7 >5 .0.4 <5 .0.4 again';
const onCarpet = (w, o = {}) => thing('puddle', 'eg', 254, 141, { w, col: '92,52,28', grows: 9, depth: 2, ...o });
const RUG = thing('rug', 'eg', 226, 146, { w: 66, depth: 1 });
const CHOCO = o => thing('foam', 'eg', 247, 118, { w: 15, depth: 134, falls: 14, col: ['#5a3418', '#7a4a28', '#9a6a3a'], ...o }), MELON = thing('pic', 'eg', 253, 106, { p: 'melon', depth: 134.5 });
// Frau Elster has her place before the buffet (sim/gala.js), in front of
// whatever goes on there
const ASIDE = { elster: 'eg:336,153<' };
const COUCH = { k: 'pic', p: 'couch', floor: 'eg', x: 468, y: 148, depth: 141, big: true };
const GLASS = o => thing('shards', 'eg', 654, 132, { depth: 153, floorY: 154, ...o });
const SMOKES = 'idle/cigarette .1.4 drink/cigarette .1 idle/cigarette .2 again';
const phones = 'show/torch .0.8 l .1.2 r .1 again';

export const ACTS_PARTY = worded({
  party_start: {
    view: { x: 206, z: 1.5, y: 108 }, things: [thing('slide', 'eg', 177, 88, { s: 'party', depth: 1 }), thing('dot', 'eg', 180, 58, { w: 62, h: 22, depth: 1.5 })], people: { chantal: 'eg:204,156>' },
    m: '^40,30 l .1.6 ! .2 scratch .1 cross .2 sweat .2 ... .2 again', wichtig: 'r show/mic say:3 ~show/mic say:3 l say:2 r .0.6 again', chantal: '.0.4 *44 @240,160 r reach .1 idle note .0.8 ~thumbs @204,156 clap .2 idle .3 clap .2 again',
    after: {
      0: { m: 'clap .1.6 sweat clap .1.4 idle anger .0.8 again', chantal: 'clap .2 idle heart .2 again', wichtig: 'show/mic say:3 heart say:3 .0.4 again' },
      1: { things: [thing('slide', 'eg', 177, 88, { s: 'party', then: [[1.6, 'nosignal']], depth: 1 }), 'zap@eg:240,128,130+1.4-1.2'], m: '*40 @244,134 l ! ground .1.4 stand ~shrug .1 *40 @253,159 l loop cross note .3 idle .4 again', wichtig: '.1.8 idle/mic ! ? .1 ~shrug .1.4 sweat .2 again', chantal: '.2 idle ! .1.2 heart .2 again' },
      2: { m: 'look/phone .2 zzz chat/phone .3 note .2 again' }
    }
  },
  // the way into the evening, and back again after every scene of it
  party_hub: {
    view: { x: 440, z: 1.5 }, silent: true, extras: { g1: 'jansen@eg:300,152> hidden *34', g2: 'lady@eg:566,148< hidden *30', g3: 'joerg@eg:320,158> hidden *40' },
    m: 'look .1.2 idle r .1.4 l .1.2 ~shrug .2 again', g1: 'idle/beer ^0 back @372,152 .1.4 drink/beer .1 idle/beer @560,148 hide .3 again', g2: 'idle/wine .1.6 ^0 back @458,150 ~cheer .1 @300,152 hide .4 again', g3: 'idle .4 ^0 back @369,124 hide .7 again'
  },

  // ---------- the bar ----------
  party_bar_1: {
    view: { x: 84, z: 1.95 }, things: ['beer@eg:48,114,135', 'empty@eg:108,114,135'], kevin: '^34,1 l sweat .1.6 idle ! .1.4 look .2 again', markus: '^52,0 *20 r say:2 ~point say:2 ~show/whiskey .0.6 drink/whiskey .0.8 idle/- money say:2 again', m: '^-2 r ? .2 idle ... .3 again',
    after: {
      0: { m: 'r say:2 ~cross ... .3', markus: '.1.4 l ! anger:3 ~yell .1.2 *60 off:369,124', kevin: '.4 r l idle heart say:1.4 .2' },
      1: { m: 'r chat/phone ~yell:1 say:1.6 *44 @142,150 l ~point .1 r off:330,152', kevin: '.2 ! >16,8 *48 off:316,150', markus: 'l .3.4 r say:2 ~point say:2 ~show .0.8 say:2 ~shrug again' },
      2: { things: ['beer@eg:48,114,135', 'beans@eg:84,114,135', 'coins@eg:94,114,135+1.6'], m: 'r say:2 ~show say:2 ~point .1 sad shiver .2', markus: 'l ? .1.6 ! write/paper heart .1.8 say:1.6 write/paper .2 again', kevin: 'l .3 ? .2 again' },
      3: { m: '<8 l reach .0.8 r idle/beer .0.6 drink/beer heart .1.4 idle/beer .1.6 drink/beer note .2 again', kevin: '! cheer .1 sad idle .1.6 again', markus: 'r say:3 ~point say:3 ~show/whiskey .0.6 again' }
    }
  },
  party_bar_2: {
    view: { x: 78, z: 1.9 }, things: ['shots@eg:54,114,135', 'shots@eg:84,114,135'], people: { markus: 'eg:108,140< idle' },
    extras: { boss: 'manager@eg:42,138> show/glass', s1: 'salesman@eg:24,143> idle/glass', s2: 'joerg@eg:126,142< idle/glass' },
    m: '^-6 l ? .1.4 ... .2 again', boss: 'say:2 cheer .1 show/glass say:2 .2.4 again', s1: '.0.8 cheer .1 idle/glass .3 again', s2: '.1 ~thumbs .3.4 again', markus: '.1.4 cheer .1 idle/glass .3 again',
    after: {
      0: { m: 'show/glass .0.5 drink/glass .0.9 sweat shiver .1.6 idle/- heart .2 again', boss: '.1.6 cheer .1 >10 reach .0.5 idle .0.4 reach .0.5 idle .2', s1: '.1.4 cheer note .2 drink/glass .2', s2: '.1.5 cheer .1.4 ~thumbs .2', markus: '.1.4 cheer note .2 drink/glass .2' },
      1: { things: ['shots@eg:54,114,135', 'steam@eg:139,104,136+2.8'], m: 'show/glass .0.6 *44 @132,134 r show/glass .0.9 idle/- .0.4 l note .0.6 ~thumbs .3', boss: 'cheer .0.8 drink/glass .2.2 idle ? .2', s1: 'cheer .0.8 drink/glass .3', s2: 'l cheer .0.8 drink/glass .3', markus: '.0.2 l cheer .0.8 drink/glass .3' },
      2: { m: 'say:1.8 ~cross .0.4 cross .3 ... .2 again', boss: '.1.6 anger idle/- .0.6 l .2 say .3', s1: '.1.8 ... idle .4', s2: '.1.8 ~shrug r >20 .4', markus: '.2 anger r >24 .4' },
      3: { m: 'r reach .0.7 l show/glass ~thumbs:1 .0.4 cheer .0.8 drink/glass note .2 cheer .1 idle/glass .2', boss: '.1.6 cheer heart .0.8 drink/glass .2', s1: '.1.6 cheer .1 drink/glass .2', s2: '.1.6 cheer .1 drink/glass .2', markus: '.1.6 cheer .1 drink/glass .2' }
    }
  },
  party_bar_3: {
    view: { x: 72, z: 2, y: 107 }, things: [thing('foam', 'eg', 30, 114, { w: 20, depth: 135 })], extras: { bk: 'barkeeper@eg:74,118> hidden' },
    kevin: '^5 l show/foambeer .1.2 sweat ! .1 idle/foambeer .0.4 show/foambeer .1.4 again', m: '^10 l ? .2 idle .1.4 again',
    after: {
      0: { things: ['beer@eg:26,114,135+2.4'], m: '*36 @46,138 l say:1 tinker/- .1.4 show/beer heart .1 say:1.6 ~point .1 idle/beer .2', kevin: '.0.4 idle/- ! @22,141 r look .2 idea .1.4 ~thumbs .2' },
      1: { things: [thing('foam', 'eg', 30, 114, { w: 20, depth: 135, falls: 24 }), thing('shards', 'eg', 48, 126, { depth: 139, floorY: 140, late: 1.2 }), thing('puddle', 'eg', 50, 141, { w: 44, col: '244,236,210', grows: 2, depth: 2, late: 1.4 })], m: 'cheer say:1.4 note .0.6 ~point clap .1 cheer note .1 again', kevin: 'show/foambeer .0.6 ! .0.6 idle/- shiver .1.2 look sad .2 ~shrug .1 again' },
      2: {
        things: ['beer@eg:56,114,135+5', 'beer@eg:80,114,135+7', 'money@eg:96,114,135+8'], view: { x: 88, z: 1.8 }, m: '*56 @144,136 @144,118 @60,118 loop l tinker/- .1 r show/beer note .1.2 idle/- l tinker/- .1 r show/beer say:1.2 heart again',
        extras: { q1: 'jansen@eg:176,146< hidden *40', q2: 'brandt@eg:190,148< hidden *40', q3: 'erna@eg:204,150< hidden *40' }, q1: '.1.6 back @66,138 .1.4 cheer .0.8 idle/beer heart .2', q2: '.2.4 back @88,140 .2 ~cheer .3', q3: '.3.4 back @108,141 .2 clap .1 idle .3', kevin: '.0.6 idle/- @38,140 r ? .2 heart .1.6 clap .1 idle .2'
      }
    }
  },
  party_bar_4: {
    view: BAR, things: ['bottles@eg:26,114,135', 'empty@eg:40,114,135'], extras: { acc: 'plomp@eg:46,139> show/bluedrink' }, m: '^-2 l ? .2 shiver .0.8 idle ... .2 again', acc: 'say:1.8 ~show/bluedrink .1 look/bluedrink .0.8 show/bluedrink note .2 again',
    after: {
      0: { m: 'show/bluedrink .0.6 drink/bluedrink .0.8 ! sweat:3 shiver .1.4 idle/- r lean .1 sad .2 again', acc: 'idle/- .1.6 ? .1 note ~thumbs .2 again' },
      1: { acc: 'drink/bluedrink .1.2 ! .0.6 idle/- sweat shiver .0.8 *74 off:369,124', m: 'cross .2.4 r note .1 idle ~shrug .3' },
      2: { m: '<10 kick .0.4 idle say:1.6 ~yell cross .3', acc: '.0.6 idle/- ! .0.8 look sad .3 ... .2 again', things: ['bottles@eg:26,114,135', thing('shards', 'eg', 60, 128, { depth: 140, floorY: 140, late: 0.5 }), thing('puddle', 'eg', 62, 141, { w: 34, col: '58,166,196', grows: 1.4, depth: 2, late: 0.8 })] }
    }
  },
  party_bar_5: {
    view: BAR, things: ['bankcard@eg:59,114,135', 'champagne@eg:104,114,135'], people: { kevin: 'eg:20,142>', markus: 'eg:36,141>' }, extras: { bk: 'barkeeper@eg:92,118>' }, bk: 'r ~point say:1.6 l ? ~shrug .1.6 again', m: '^3 l look .1.4 ! .1 r ... .1.6 again',
    after: {
      0: {
        extras: { c1: 'jansen@eg:128,142<', c2: 'sarah@eg:51,140>' }, m: 'l ~point cheer say:2 idle note .2 cheer .1 again', bk: '.1 r reach .0.6 show/bubbly .1.6 heart ~thumbs .1 again',
        c1: '.1.6 cheer heart .1.4 idle/wine drink/wine .1.6 cheer .1 again', c2: '.1.4 cheer .1 clap .1.6 drink/wine .1.4 again', markus: '.1.5 cheer .1.2 drink/wine money .1.6 again', kevin: '.1.7 cheer heart .2 drink/wine .1.6 again'
      },
      1: { view: { x: 268, z: 1.9, y: 110 }, things: [], people: { ...ASIDE, wichtig: 'eg:296,139< idle/plate' }, m: 'reach .0.5 r show/card *70 @282,143 r show/card say:1.2 .0.8 idle/- .1 ... *26 @246,152 l', wichtig: '.4 l ? .0.8 reach .0.6 show/card .0.8 say:0.8 idle/- r .0.6 idle/plate drink/plate .2' },
      2: { things: ['bankcard@eg:59,114,135', 'champagne@eg:104,114,135', 'mojito@eg:86,114,135+2', 'mojito@eg:92,114,135+3.2', 'mojito@eg:98,114,135+4.4'], m: 'r say:1.6 ~point .2 drink/mojito money .1.6 idle/mojito note .1 drink/mojito heart .1 again', bk: 'l ~thumbs tinker/- .1 r .0.4 l tinker/- .1 idle .1.6 ~shrug .2' }
    }
  },
  party_bar_6: {
    view: { x: 98, z: 1.95 }, people: { kevin: 'eg:38,141>', markus: 'eg:18,143>' }, extras: { feel: 'hipster@eg:114,118< show/glass talks' }, m: '^18 r anger .1.4 ~point .2 cross .2 idle .1 again', feel: 'say:2 ~show/glass .0.6 cheer .0.6 show/glass say:2 ~cross .1 show/glass again',
    after: {
      0: { things: [thing('barfridge', 'eg', 100, 112, { depth: 2, late: 2.6 })], m: '*76 @153,137 @153,119 @130,118 l push .0.7 idle .0.2 @126,118 l reach .0.7 show/bottle .0.6 loop drink/bottle heart .1.4 idle/bottle note .1 again', feel: '.0.4 r .0.8 ! =-22 idle/- cross say:1.6 sad .1 ~shrug .2 again' },
      1: { m: 'say:2 ~show say:2 ~point idea say:2 ~shrug say:2 ~thumbs again', feel: 'cross ? .2.4 ~cross say:1 .1 ~shrug .1.4 anger .1 scratch .1 sad >22 cross .3' },
      2: { m: 'reach .0.6 idle/glass ... .0.6 drink/glass .0.9 ! shiver sweat .1.2 idle/glass anger .2 sad .1 again', feel: 'idle/- .1 heart ~thumbs say:2 clap .1.2 idle .2 again' }
    }
  },
  party_bar_7: {
    view: BAR, extras: { bk: 'barkeeper@eg:74,118>' }, bk: 'r show/cocktail say:1.6 ~point .1.2 idle/- sweat loop tinker/- .1.4 l tinker/- .1.4 idle .0.6 r ~point say:1 .1 again', m: '^18 l .2 reach .0.4 show/cocktail ? .1.4 r ... .1.2 l .1 again',
    after: {
      0: { things: ['pinkdrink@eg:88,114,135-4.8'], extras: { in: 'intern@eg:20,144> *34' }, m: 'idle/- ~shrug .0.8 r off:330,152', bk: 'idle/- ! l r say:1.2 ~yell .1 ~shrug .2', in: '.1.6 @74,138 ? r ~point .1 reach .0.5 show/cocktail ! .0.8 sweat loop l .1 r .1 again' },
      1: { m: 'drink/cocktail .1 heart show/cocktail .0.8 drink/cocktail note .1 show/cocktail cheer .0.7 idle/cocktail .0.4 again', bk: 'idle/- .1.6 ! ? .1 ~shrug .2 tinker/- .2' },
      2: { view: { x: 190, z: 1.8, y: 114 }, people: { chantal: 'eg:206,156<' }, m: 'show/cocktail *54 @186,158 r show/cocktail say:1 .0.8 idle/- ... .1.4 ~shrug l .2', chantal: 'dance .2.2 l .0.8 reach .0.5 show/cocktail .0.6 r drink/cocktail .0.8 dance .2' }
    }
  },

  // ---------- the buffet ----------
  party_buffet_1: {
    view: BUFFET, people: ASIDE, egon: '^-16 r cross say:2 ~point .0.6 cross .2 ~cross say:1.4 .1 again', m: 'l heart .1 ? ~point .2 idle .2 again',
    after: {
      0: { m: 'say:2 ~point say:2 ~yell anger say:1.6 ~cross .0.6 again', egon: 'cross ... .3 ~cross .3 again' },
      1: { m: 'l push .0.5 say:1.4 ~yell <4,-2 reach .0.6 idle/plate drink/plate heart .1 again', egon: '.0.6 ! =-34 r ? idle .2 ... .3 again' },
      2: { m: 'l yell ! .0.5 ~point:1.4 say:1.4 .0.8 note <4,-2 reach .0.5 idle/plate .0.5 reach .0.5 show/plate heart .0.6 drink/plate .1 again', egon: '.0.8 ! r ~yell:0.8 *80 off:420,152' }
    }
  },
  party_buffet_2: {
    view: BUFFET, things: ['tupper@eg:250,118,134'], elster: '^2,-14 crouch r *40 reach .0.5 idle .0.3 reach .0.5 idle .0.3 reach .0.6 ! idle .2.4 ... .1.6 l .0.5 r .0.6 again', m: 'l .1.6 ? look .3 idle .2 again',
    after: {
      0: { things: ['tupper@eg:250,118,134', 'tuppers@eg:262,118,134+1.4'], m: 'nod .1.2 l <4,-2 reach .0.5 idle .0.3 reach .0.5 idle heart .0.4 again', elster: 'nod .1.2 reach .0.5 idle .0.3 reach .0.5 idle .0.4 again' },
      1: { things: [], m: 'cross say:1 ~cross .1.4 note cross .3 ~thumbs .1 again', elster: '! .0.2 stand idle/box .0.5 say:1 anger *60 off:150,152' },
      2: { m: 'say:1.2 ~point .1.4 show/plate heart .0.8 drink/plate .1 idle/plate .1 drink/plate .1 again', elster: 'sad .1.2 stand show/plate .0.8 say:1.6 idle/- ~point .0.8 crouch reach .0.6 idle .0.4 reach .0.6 idle .2' }
    }
  },
  party_buffet_3: {
    view: BUFFET, people: { elster: 'eg:306,152<' }, extras: { veg: 'hipster@eg:240,143> cross', bav: 'brandt@eg:286,143< cross' }, silent: true, veg: 'anger .1.6 say:1.6 ~point cross .2 again', bav: '.1.8 say:1.6 ~point anger cross .2.6 again', m: '^0,4 l .1.4 r .1.4 sweat .1 again',
    after: {
      0: { things: [thing('food', 'eg', 246, 124, { w: 40, depth: 150, late: 2 })], m: 'cheer say:2 .0.4 idle ? .1 l .0.6 r note <0,12 clap .1 note .2 again', veg: '.2 ! yell say:2 anger >6 ~kick yell say:1.4 .0.4 home again', bav: '.2.2 ! yell say:2 anger <6 yell say:1.6 ~point .0.4 home again', elster: '.2 ! ~shrug .2 again' },
      1: { m: 'reach .0.5 idle/plate .0.3 *44 r @330,156 l drink/plate .1 ... .2', veg: '.1.4 yell say:2 anger .0.6 ~point .0.6 again', bav: '.1.8 yell say:2 ~kick anger .0.6 again' },
      2: { m: 'tinker/paper .1.4 reach .0.6 tinker/paper .1 reach .0.6 idle/- ~thumbs note .2', veg: '.2.6 idle ... reach .0.6 idle/plate heart .1 drink/plate .1.6 again', bav: '.3 idle reach .0.6 idle/plate .0.8 drink/plate heart .1.6 again' }
    }
  },
  party_buffet_4: {
    view: BUFFET, things: [RUG, onCarpet(36), CHOCO(), MELON], people: ASIDE, kevin: '^-4,2 r sweat ~shrug .1 ! reach .0.6 idle scratch .1.2 again', m: '^12,2 l ! .1.4 ~point say:1.2 .1 again',
    after: {
      0: { things: [RUG, onCarpet(36, { aged: 9 }), CHOCO({ aged: 9, lasts: 1.7 }), MELON], extras: { b1: 'jansen@eg:302,150<', b2: 'lady@eg:208,152>' }, m: 'l crawl .0.4 tinker/cable .1.2 show/cable .0.6 stand idle/- .0.6 ... .1 ~shrug .2', kevin: '.1.4 sad ~shrug .2 look .2', b1: '.2 ! yell say:1.6 anger ~point .0.6 cross .1 again', b2: '.2.2 yell say:1.6 anger .0.6 cross .1.4 again' },
      1: { things: [RUG, onCarpet(36, { aged: 9 }), CHOCO({ aged: 9, lasts: 1.6 }), { ...MELON, lasts: 1.3 }], m: '>6,1 l reach .1.2 ! +chocSleeve show/melon .1.4 sad look/melon .1 idle/melon ... .2 again', kevin: '.1.2 ! clap heart say:1.2 .2 idle .2' },
      2: { things: [RUG, onCarpet(76, { grows: 12, aged: 6 }), CHOCO({ aged: 9 }), MELON], m: '>9,1 l show/skewer .0.8 drink/skewer heart .1 show/skewer .0.8 drink/skewer note .1 again', kevin: '! .0.8 cheer .0.6 idle sweat ~shrug .1.6 again' }
    }
  },
  party_buffet_5: {
    view: { x: 274, z: 2, y: 110 }, things: ['vipcard@eg:286,118,136', 'vegcard@eg:268,118,136'], people: { ...ASIDE, wichtig: 'eg:306,141< idle/plate' }, wichtig: 'reach .0.5 drink/plate heart .1.2 idle/plate .1.4 again', m: '^12,2 r heart .1.4 look .1 sad .1.2 idle .1 again',
    after: {
      0: { m: 'l <8 reach .0.6 idle/plate r drink/plate sad .1.6 idle/plate ... .1.4 again', wichtig: 'drink/plate heart .0.8 reach .0.5 drink/plate note .0.8 reach .0.5 again' },
      1: { things: ['vipcard@eg:286,118,136-1.4', 'vegcard@eg:268,118,136-0.9', 'vegcard@eg:286,118,136+1.8', 'vipcard@eg:268,118,136+2.2'], extras: { b1: 'manager@eg:330,146< *40', b2: 'cfo@eg:350,148< *40' }, m: 'reach .0.6 >8 reach .0.6 idle *40 @240,148 r loop cross note .2 idle .2 again', wichtig: '.2.2 ? look .1 scratch .2 ... .1 again', b1: '.1.8 @290,145 look ? .1 drink/plate .0.6 ! sweat .1.6 ~shrug .2', b2: '.2.2 @326,149 l ? .1 scratch .2 sad .2' },
      2: { extras: { b1: 'manager@eg:246,146>' }, m: '>6 reach .0.5 show/plate .0.4 reach .0.5 show/plate money .0.6 drink/plate heart .1.2 again', b1: '.1 ! ? .1.4 ~point .0.6 idle ... .2 again', wichtig: 'r .1 idle/plate drink/plate .2 again' }
    }
  },
  party_buffet_6: {
    view: { x: 262, z: 1.8, y: 122 }, people: { ...ASIDE, wichtig: 'eg:320,140<' }, things: [thing('puddle', 'eg', 284, 157, { w: 18, col: '240,30,24', depth: 156 })], extras: { hr: 'gown@eg:196,162> *9 look/phone' }, m: '^30,2 l ! .1.2 look .1.4 idle ? .1 again', hr: '>46 .1.6 chat/phone .9',
    after: {
      0: { m: 'cross .1.4 note:3 .2 again', hr: 'idle/phone *46 @282,159 ! cheer .0.4 idle/- ground +ketchup .0.8 anger say:2 ~yell .0.6 sad .2', things: [thing('puddle', 'eg', 284, 157, { w: 18, col: '240,30,24', depth: 156, lasts: 3.3 }), thing('puddle', 'eg', 284, 157, { w: 34, col: '240,30,24', grows: 1, aged: 0.5, depth: 156, late: 3.3 })] },
      1: { things: [thing('puddle', 'eg', 284, 157, { w: 46, col: '240,30,24', grows: 2, aged: 0.8, depth: 156 })], m: '*40 @290,158 @276,158 @294,158 @262,148 l look sad .1 ~shrug .2', hr: '*18 .2.4 @262,163 @372,163 chat/phone .3' },
      2: { m: 'l yell say:1.4 ! ~point .1 idle heart .1.6 ~thumbs .2', hr: '*34 .0.6 @264,160 ! shiver .0.8 idle/- look .0.6 heart say:2 clap .0.8 idle .2' }
    }
  },
  party_buffet_7: {
    view: BUFFET, people: ASIDE, kevin: 'drink/lemon .1 sweat idle/lemon .0.6 drink/lemon .0.8 sad .0.8 again', m: 'l ? .2 look .1.4 again',
    after: {
      0: { m: '~thumbs say:1.8 .1 note .1.4 cross .1 again', kevin: '.1.4 ! drink/lemon .0.8 sweat:3 .0.6 drink/lemon .1 ~thumbs say:1 .1 again' },
      1: { m: 'say:1.8 ~point .1.4 heart .2', kevin: '.1.4 ! .0.3 show/paper .0.7 idle/- ~shrug say:1.6 heart .1 again' },
      2: { m: 'cross note .3 ... .2 again', kevin: 'drink/lemon .0.8 sweat idle/lemon .1 drink/lemon .0.8 ! sad look/lemon .1.6 again' }
    }
  },

  // ---------- the dance floor ----------
  party_dance_1: {
    view: FLOOR, things: [MUSIC], chantal: 'r wave .0.8 show/mic say:1.6 dance/mic .1.6 ~point:1 say:1 wave .0.8 again', m: '^30,2 l ... cross .2 idle sweat .1.4 again',
    after: {
      0: { m: 'l cross ... .4 ... .3 again', chantal: 'dance/mic .1.6 r ? say:1 wave .1 idle/mic .0.8 ... sweat .1 look sad .2' },
      1: { things: ['zap@eg:242,124,130+2.2-0.8'], people: { lena: 'eg:228,161<', tobias: 'eg:184,153>' }, extras: { dj: 'dj@eg:213,114> dance' }, m: '*50 @244,133 l tinker/cable .1 show/cable .1 idle/- r ~shrug say:1.2 note .2', chantal: 'dance/mic .2.6 ! idle/mic ? .1 ~shrug .1 sad .2', dj: '.2.6 ! idle ? .1 ~shrug .2 again', lena: 'dance .2.8 idle ! .1 heart .2 again', tobias: 'dance .2.6 idle .1.2 heart ~thumbs .2 again' },
      2: { m: '*40 @232,154 l show .0.5 cross .0.5 scratch .0.5 cheer .0.5 sad show .0.5 cross .0.5 scratch .0.5 cheer .0.5 again', chantal: 'r clap .1 heart show .0.5 cross .0.5 scratch .0.5 cheer .0.5 show .0.5 cross .0.5 heart scratch .0.5 cheer .0.5 again' }
    }
  },
  party_dance_2: {
    view: FLOOR, things: [MUSIC], people: { chantal: 'eg:172,158>', lena: 'eg:268,161<', elster: 'eg:322,153<' }, wichtig: '^10,4 +rambo dance .1.2 ground l .0.3 r .0.3 l .0.3 r .0.3 l .0.3 stand cheer .0.7 sweat dance .0.8 again', m: '^30,0 l ! .1.4 cross .1 ... .2 again', chantal: 'clap .1.2 ? .1 idle .1 again', lena: 'phoneup .2 idle note .1.4 again',
    after: {
      0: { m: '*40 <4 l reach .0.6 idle say:1.4 ~point .1.4 idle .2', wichtig: 'stand dance .0.9 idle ! sweat:3 .1 + scratch .0.8 tinker/- .1 cross ... .2', lena: '.1 ~shrug .2 idle .2' },
      1: { m: 'phoneup/phone .2 note .1.6 ~thumbs:0.8 .1 again', wichtig: 'ground l .0.3 r .0.3 l .0.3 r .0.3 stand dance .0.8 ground r .0.4 l .0.4 stand cheer .0.6 again' },
      2: { m: 'clap .1.6 cheer .0.6 clap .0.8 note again', wichtig: 'heart dance .0.7 crawl *46 =-12 .0.1 =8 .0.1 =-10 .0.1 =10 ! +tornRambo .0.4 stand idle/- .0.3 reach sweat .1 l .0.5 r shiver .1.2 look .2', chantal: '.3 ! cheer .0.6 note .2', lena: 'phoneup .3.4 ! note .2' }
    }
  },
  party_dance_3: {
    view: FLOOR, things: [MUSIC], extras: { dj: 'dj@eg:213,114> dance' }, people: { lena: 'eg:232,160<', tobias: 'eg:184,153>', chantal: 'eg:198,158>' }, silent: true,
    dj: 'dance .1.6 note cheer .0.8 idle .0.5 again', m: '^32,2 l ... cross .1.4 sad .1.4 scratch .1 again', lena: 'cross sad .2.4 ~shrug .1 again', tobias: 'look .1.4 ... .2 again', chantal: '.1 cross anger .3 again',
    after: {
      0: { m: '*40 @240,132 l ~point say:2 chat/phone .0.8 r idle .0.6 note dance .3', dj: '.1.6 ! idle sweat .0.8 tinker/- .1.2 dance note .4', lena: '.4.6 ! cheer heart .0.8 dance .2 l .3 r again', tobias: '.4.8 cheer .0.6 dance note .4 again', chantal: '.4.6 ! dance heart .4 again' },
      1: { view: { x: 176, z: 1.9, y: 118 }, people: { hrclerk: 'eg:134,155>' }, m: '*46 @163,158 l sleep .0.4 idle .0.3 sleep .0.4 idle .0.3 sleep .0.4 sad idle .0.3 sleep .0.4 idle .0.5 again', hrclerk: '.2 ? ! .1 ~shrug .2 again', dj: 'dance note .2 cheer .0.8 again' },
      2: { people: { kevin: 'eg:262,158<' }, m: '*50 @238,131 l tinker/cable .0.8 show/cable .0.5 chat/phone .0.8 note r cheer .1 phoneup/phone .2', dj: '.1.6 ! idle .0.6 ~shrug say:1 sad look .2', tobias: '.3.4 dance heart .3 again', lena: '.3.6 ... idle .2 again', kevin: '.3.2 cheer heart .0.8 dance .3 again', chantal: '.3.4 ? idle .2 again' }
    }
  },
  party_dance_4: {
    view: FLOOR, things: [MUSIC], people: { chantal: 'eg:184,157> push', tobias: 'eg:170,157> push', lena: 'eg:156,158> push' }, extras: { lead: 'jablonski@eg:198,157>', end: 'erna@eg:142,158> push' }, silent: true, m: '^34,3 l ! .1.4 sweat .1.2 ~cross .1 again',
    lead: '*9 >22 dance note .1.2 idle .0.4 again', chantal: '*9 >22 push .1.4 again', tobias: '*9 >22 push .1.5 again', lena: '*9 >22 push .1.5 again', end: '*9 >22 push .1.4 again',
    after: {
      0: { m: 'cross say:2 ~yell cross anger .2 cheer note .1 cross .2 again', lead: 'stand ! idle .0.6 yell say:1.6 anger ~point .1 cross .2', chantal: '.0.6 ! idle ? .1 l <8,-8 .2', tobias: '.0.8 ! idle .0.6 <22,6 dance .3', lena: '.1 idle ~shrug <30,-2 .3', end: '.1.2 idle .0.4 l <24 .3' },
      1: { m: '*74 @160,164 crawl .0.8 stand @138,134 r sweat .1.2 look .1.4 idle heart .2', lead: '*24 @340,157 hide', chantal: '*24 @326,157 hide', tobias: '*24 @312,157 hide', lena: '*24 @298,158 hide', end: '*24 @284,158 hide' },
      2: { m: '*52 @196,166 @146,160 r push .1 *17 @226,158 push sad .0.8 =8 .0.5 =-8 ... again', lead: 'dance .1.6 *18 @300,157 dance note .3', chantal: 'push .1.6 *18 @286,157 push .3', tobias: 'push .1.6 *18 @272,157 push .3', lena: 'push .1.6 *18 @258,158 push .3', end: 'push .1.6 *18 @244,158 push .3' }
    }
  },
  party_dance_5: {
    view: FLOOR, things: [MUSIC], people: { chantal: 'eg:283,154<', tobias: 'eg:270,153>', lena: 'eg:178,151>', elster: 'eg:322,153<' }, extras: { her: 'gossip2@eg:172,157> *10 idle/wine' }, silent: true, tobias: SWAYS, chantal: SWAYS, m: '^30,2 l ! sweat .1.4 r .0.6 l shiver .1 idle .1 again', her: 'heart >24 wave .0.8 idle/wine drink/wine .1 heart .1.4 again',
    after: {
      0: { people: { kevin: 'eg:268,157<' }, m: '*46 @256,155 r reach .0.7 idle *40 @262,166 .0.4 r @308,160 loop idle/beer l drink/beer heart .1.6 idle/beer .1 again', kevin: '.1 ! *40 @225,156 l sweat .0.8 shiver .1 idle loop =-43 .0.6 =-39 .0.6 =-43 ! .0.6 =-39 .0.6 again', her: '.1.6 *20 @212,157 reach heart loop =40 .0.6 =44 .0.6 again' },
      1: { view: { x: 224, z: 1.75, y: 118 }, people: { egon: 'eg:236,140>' }, m: 'r *84 off:369,124', her: '.0.3 ? .0.7 l .0.4 r .0.2 *44 @220,144 reach loop heart =50 .0.7 =46 .0.7 again', egon: '.1.2 l .0.6 ! ? .1 idle .0.5 =2 .0.7 =-2 ... .0.7 again' },
      2: { m: '@220,154 l ... reach .0.2 loop =2 .0.6 =-2 .0.6 ! =2 .0.6 =-2 .0.6 sad =2 .0.6 =-2 .0.6 again', her: '*30 @204,157 reach heart loop =34 .0.6 =30 .0.6 =34 .0.6 =30 .0.6 say:1 =34 .0.6 =30 .0.6 again' }
    }
  },
  party_dance_6: {
    view: FLOOR, things: [MUSIC], people: { chantal: 'eg:170,157>', lena: 'eg:264,161<', tobias: 'eg:282,154<', elster: 'eg:322,153<' }, extras: { bob: 'logistics@eg:196,156> *54 dance' }, silent: true, bob: 'cheer note =10 dance .0.3 =-12 cheer .0.2 l =8 r dance .0.3 =32 cheer .0.3 =0 dance .0.5 again', m: '^24,2 l .1.6 ! anger =30 scratch .1 =24 .1 idle .1.4 again',
    after: {
      0: { m: '*50 =-6 push .0.2 =6 heart .0.4 =-8 push .0.2 =8 cheer .0.3 again', bob: 'dance .0.4 ! =-10 note .0.4 =-2 push .0.2 =-8 cheer .0.4 =-4 push .0.2 again', tobias: '.2 cheer .0.6 dance .1 again', lena: '.2 clap .1 dance .1 again' },
      1: { m: 'anger scratch .0.8 *34 r @304,158 l cross sad .2 ... .2 again' },
      2: { m: '=26 l kick .0.8 idle .0.6 loop cross note .2 ... .2 again', bob: 'r =30 .0.3 l crawl *50 =12 ! .0.6 ground sad .1.6 look .0.8 stand idle .0.6 loop *20 dance .1.2 idle .0.8 again' }
    }
  },
  party_dance_7: {
    view: { x: 244, z: 1.85, y: 122 }, things: [MUSIC], people: { elster: 'eg:328,152<', chantal: 'eg:196,152<', tobias: 'eg:182,152>', lena: 'eg:168,160>' }, silent: true, extras: { n1: 'technician@eg:272,162< nod/beer', n2: 'nightshift@eg:290,163< nod/beer', n3: 'oldadmin@eg:308,162< nod/beer' }, m: '^36,10 l idle/beer .2 nod/beer .4 again',
    after: {
      0: { m: 'nod/beer heart .5 again', n1: 'nod/beer .2 heart .6 again', n2: 'nod/beer .9 again', n3: 'nod/beer .3 heart .5 again' },
      1: { m: 'r yell say:1.2 reach .0.7 *40 @232,149 .0.3 @266,150 l ~point cheer .2', n1: '.1.4 ! *36 @240,161 r sweat shiver .1.2 dance .0.8 idle sad .2 again', n2: '.1.8 ! *36 @222,157 l sweat shiver .1 look .1.6 sad .1 again', n3: '.2.2 ! *36 @206,162 r ... shiver .1.6 anger cross .2 again' },
      2: { m: 'r point .0.4 cross .0.4 l point .0.4 cheer .0.4 r shrug .0.4 show .0.4 l cross .0.4 again', n1: 'nod/beer .1.4 note cheer .0.8 again', n2: '.1 ~thumbs nod/beer .1.6 note .1 again', n3: 'nod/beer .2 show/beer heart .0.8 again' }
    }
  },

  // ---------- the lounge ----------
  party_lounge_1: {
    view: LOUNGE, gabi: 'say:2 ~point say:1.6 note .0.6 look .0.6 ~shrug say:1.6 .1.6 again', m: '^4 l ? .2 ! .1.6 ~shrug .1 again', extras: { boss: 'vicechef@eg:56,139> idle/whiskey' }, boss: 'l sweat .1 drink/whiskey .0.8 r sweat .1.4 again', shots: ['eg:58,112,2.2+4-4'],
    after: {
      0: { m: '~cross say:1.6 .0.4 *34 l @330,152', gabi: '.1.4 anger ~shrug say:1.6 cross .3' },
      1: { m: 'nod .1 idea write/paper .1.4 idle/- r note .1 l ~thumbs .2', gabi: 'say:2 ~point .1 note .1.6 again' },
      2: { m: '@500,132 l sit say:2 note ~point .1 cheer .0.6 idle say:1.6 ~shrug .1 again', gabi: '.1.4 heart say:2 ~point .1.4 cheer note .1 again' }
    }
  },
  party_lounge_2: {
    view: LOUNGE, people: { gabi: 'eg:336,150<' }, gabi: 'hide', silent: true, m: 'look .1.4 zzz .1 lean .1.6 heart .2 again',
    after: {
      0: { things: ['cushions@eg:472,135,142+1.2', 'cushions@eg:476,128,142+2.4', 'cushions@eg:473,121,142+3.6'], m: 'tinker/- .3 idle heart .1.6 zzz .2 again' },
      1: { extras: { joker: 'intern@eg:560,146< hidden *30' }, m: 'sleep zzz:3 .4.4 +smiley .1.6 zzz:3 .2.4 idle ! .0.8 heart .1 ~shrug .3', joker: '.2 back @490,141 l .0.4 reach .0.8 idle note .0.6 *44 off:560,146' },
      2: { m: 'idle .0.8 ! l .0.9 r .0.9 ... l .0.6 r .0.8 sweat .0.6 again' }
    }
  },
  party_lounge_3: {
    view: LOUNGE, m: '^2 l <8 reach .0.8 ! show/redwine .1.4 money look/redwine .1.2 idle/redwine .0.8 again',
    after: {
      0: { m: 'r drink/redwine .1.4 heart idle/redwine .0.8 drink/redwine note .1.4 lean/- .1 idle/redwine .0.4 again' },
      1: { view: { x: 428, z: 1.6 }, m: 'cheer .0.5 idle/redwine *54 l @372,126 l note .0.4 hide .1.6 back r idle/- ~thumbs .0.8 cross .2', extras: { on: 'joerg@eg:404,152> ' }, on: '.2 ! l ? .3 ~shrug .2 again' },
      2: { view: { x: 86, z: 1.9 }, m: 'tinker/- .0.5 idle .0.4 *90 @82,138 l .0.4 drink/glass ... .1.4 idle/glass anger .1.6 again' }
    }
  },
  party_lounge_4: {
    view: LOUNGE, people: { gabi: 'eg:436,150<' }, extras: { him: 'logistics@eg:470,134> sit owns talks' }, him: 'sad:3 sleep .1 idle say:1.6 reach .0.8 sad:3 idle say:2 sleep .0.8 again', m: '^2 l ! .1.4 ... .2 sweat .1.6 again',
    after: {
      0: { m: '~shrug say:1.8 .0.6 r >16 cross ... .3', him: '.1.4 look .0.8 sad:4 sleep .2 idle .0.6 sad:3 again' },
      1: { m: '@488,139 l reach .1 nod .1 sad .1 reach .1.6 idle sweat .1 again', him: 'say:2 sad:3 =10 sleep .2.4 idle heart .1 say:1.6 again' },
      2: { m: 'l show/can .0.8 idle/- say:0.8 ~thumbs *44 =60 hide', him: '.0.8 idle/can ? .1.4 sad drink/can .1.6 idle/can .1 again' }
    }
  },
  party_lounge_5: {
    view: { x: 486, z: 2, y: 112 }, people: { gabi: 'eg:424,128>' }, things: [COUCH], silent: true, extras: { i1: 'intern@eg:478,147> sit chat/phone', i2: 'influencer@eg:496,147< sit chat/phone', i3: 'student@eg:512,147< sit chat/phone' },
    i1: 'chat/phone note .3 ~point .1 again', i2: 'chat/phone .2 note .3 again', i3: 'chat/phone .4 note .2 again', m: '^-30,12 r cross anger .2 ... .2 again',
    after: {
      0: { m: '*40 @462,154 @487,150 r sit .0.6 loop lean/- heart .2 note .2 again', i1: '.1.6 ! =-5 sit idle ... .3 again', i2: '.1.8 ! =8 sit sweat idle .3 again', i3: '.2 =5 sit ? chat/phone .4 again' },
      1: { things: [COUCH, 'router@eg:436,104,2'], m: 'chat/phone .1.6 idea tinker/phone .1 idle/- note .3 *30 @462,154 @494,150 r sit heart .3', i1: '.2 ? show/phone .0.8 anger say:1 stand *40 off:560,150', i2: '.2.2 ! show/phone .0.8 anger stand *40 off:560,152', i3: '.2.4 ? .0.8 ~yell:1 anger stand *40 off:560,154' },
      2: { m: 'cross anger .2 scratch sad .1.6 look .1 ... again', i1: 'chat/phone note .4 again', i2: '.1 r ? .0.8 l chat/phone .3 again' }
    }
  },
  party_lounge_6: {
    view: LOUNGE, people: { gabi: 'eg:424,128>' }, things: ['phone@eg:483,123,137', thing('glow', 'eg', 481, 114, { w: 9, h: 9, col: '159,216,255', a: 0.28, depth: 137 }), 'heart@eg:482,110,138'], m: '^14 l ? look .1.6 idle .1.4 again',
    after: {
      0: { things: [], m: 'l reach .0.5 chat/phone .1.6 note cheer .0.6 idle/phone .0.6 show/phone note .1.4 again' },
      1: { things: [], view: { x: 446, z: 1.8 }, m: 'l reach .0.5 idle/phone *50 @452,150 l show/phone say:1.6 .1 idle/- ~thumbs .2', gabi: '.1.6 ! .0.8 r heart .1.4 show/phone .1 say:1.4 ~thumbs .2' },
      2: { m: 'r ~shrug .0.6 *22 >46 look .2 ' }
    }
  },
  party_lounge_7: {
    view: LOUNGE, people: { gabi: 'eg:430,150<' }, silent: true, wichtig: 'look/whiskey ... .2.4 idle/whiskey r l .1 look/whiskey .2 again', m: 'lean .1.4 ! idle .1.2 ... .2 again',
    after: {
      0: { m: 'nod .1.2 idle .3 ... .2 idle .3 again', wichtig: 'nod/whiskey .1.4 look/whiskey .3 drink/whiskey .1.4 look/whiskey .3 note .2 again' },
      1: { m: '! stand sweat *84 off:590,146', wichtig: 'idle/whiskey r .0.8 ? .0.6 l ... .1.2 look/whiskey sad .1.4 drink/whiskey .2 again' },
      2: { m: 'say:1.4 .2 ... .3 sweat .2 again', wichtig: '.1.6 look/whiskey sad .0.6 say:3 ~show/whiskey .1 look/whiskey .3 ... .2 again' }
    }
  },

  // ---------- before the door ----------
  party_outside_1: {
    view: CANOPY, silent: true, people: { clerk1: 'eg:552,134> idle/cigarette', clerk2: 'eg:582,135< idle/cigarette' }, extras: { old: 'erna@eg:568,139> idle/cigarette' }, clerk1: SMOKES, clerk2: `.1.2 ${SMOKES}`, old: `.0.6 ${SMOKES}`, m: '^-6 r shiver .1.2 idle .1.6 ... .2 again',
    after: {
      0: { m: 'cross .3 ... .3 look .2 heart .2 again' },
      1: { m: 'say:1.2 ? .3.2 show/cigarette .0.6 drink/cigarette .0.8 ! shiver sweat .1 idle/cigarette .1 drink/cigarette heart .1.6 again', old: 'l look .2.2 show/cigarette .1 idle/cigarette say:1.6 .1 drink/cigarette .2 again' },
      2: { m: 'say:1.2 .1 ? .2 look .3 again', old: '.1.2 cheer note .0.8 l idle/cigarette .2 drink/cigarette .1.6 again', clerk1: '.1.3 note .0.8 l say:2 ~point drink/cigarette .0.8 say:1.6 ~show ! r idle/cigarette .0.4 look/cigarette .3', clerk2: '.1.2 cheer note .0.8 idle/cigarette .3.4 ! look/cigarette .3' }
    }
  },
  party_outside_2: {
    view: { x: 572, z: 1.8 }, extras: { r: 'fixer@eg:576,142> phone/phone talks' }, people: { clerk1: 'eg:606,146> idle/cigarette', clerk2: 'eg:622,146< idle/cigarette' }, r: 'say:1.4 anger =5 ~yell =-4 say:1.2 idle/phone sweat =4 .0.5 =0 phone/phone .0.6 again', m: '^-2 r ? .2 idle .1.4 again',
    after: {
      0: { m: '~shrug .1 l off:500,134', r: 'say:1.4 ~yell =5 .0.6 =-5 ? .1 idle/phone sad .1 again' },
      1: { things: [thing('car', 'eg', 596, 156, { col: '#e8dfae', roof: 'taxi', depth: 156, dir: -1, way: [[3, 900], [6, 600], [12, 600], [15, 300]] })], m: 'chat/phone .1.4 ~thumbs idle .1.4 ? .1 sweat .2', r: 'idle/phone ? .1.4 *26 @556,138 l reach heart sad .0.8 say:2 .1.4 idle .1 r *34 @622,150 hide' },
      2: { people: { egon: 'eg:700,150<' }, things: [thing('van', 'eg', 600, 156, { depth: 156, dir: -1, way: [[2, 900], [5, 604], [11, 604], [14, 300]] })], m: 'phone/phone say:1.2 idle/- .3.4 r ~thumbs .3 ~cheer .2', r: 'idle/phone ... .1.4 =4 .0.6 =-4 .0.6 =0 .2 *26 @612,150 hide', egon: 'hide .4.8 ^-40 back *40 @596,152 l ~point say:1.6 .0.4 ~cross .0.8 r *40 @636,152 hide' }
    }
  },
  party_outside_3: {
    view: CANOPY, people: { clerk1: 'eg:568,135<', clerk2: 'eg:602,137<' }, extras: { old: 'erna@eg:584,139<' }, silent: true, m: '^-4 l push .0.8 ! idle .0.8 r ~shrug .1 l .0.6 again', clerk1: 'shiver .2 ... idle .1 again', clerk2: '.1 shiver .2.4 look sad .1 again', old: 'cross anger .1.6 shiver .2 again',
    after: {
      0: { things: [thing('backdoor', 'eg', 526, 112, { depth: 113, late: 4 })], extras: { grin: 'kevin@eg:533,121> hidden' }, m: 'l push .0.3 yell .0.5 kick .0.3 push .0.4 yell .0.6 anger *40 >14,9 l ! .1.6 ... .2 anger .2', grin: '.4.2 back r note cheer .1 idle say:1 ~point note .1.4 again', clerk1: 'shiver .4.6 ! heart .0.8 cross .2', clerk2: 'shiver .4.8 ! .0.8 sad .2', old: 'cross .4.6 ! .0.8 ~cross anger .2' },
      1: { view: { x: 640, z: 1.6 }, extras: { gate: 'chantal@eg:722,154< hidden' }, m: 'r heart .0.6 show/key *40 @692,154 ! idle/- .1.4 sad *26 @566,146', gate: '.2.8 back l yell say:1.6 cheer .1 *40 @704,154 reach heart .0.4 *26 @580,147' }
    }
  },
  party_outside_4: {
    view: CANOPY, people: { clerk1: 'eg:612,146> idle/cigarette', clerk2: 'eg:628,146< idle/cigarette' }, extras: { rich: 'manager@eg:576,138< idle/cigar talks' }, rich: 'say:2 ~show/cigar drink/cigar .1 idle/cigar =3 .0.4 =-3 say:2 heart ~thumbs =0 .1 again', m: '^4 r ? .2 ! .1.4 sweat .1.4 again',
    after: {
      0: { m: 'cheer .0.7 idle say:2 ~thumbs note .2 l ... .1 r again', rich: '.1.6 heart ~thumbs say:1.4 drink/cigar .1.4 idle/cigar .1 again' },
      1: { m: 'look .0.6 sweat:3 scratch .1.4 shiver .0.8 ! *80 off:500,134', rich: '.3 ? .1 ~shrug drink/cigar .2' },
      2: { m: 'say:2 ~cross ... .1.6 cross .2', rich: '.1.8 ! .0.6 idle/- anger .0.4 *70 off:528,132' }
    }
  },
  party_outside_5: {
    view: CANOPY, people: { clerk1: 'eg:612,146> idle/cigarette', clerk2: 'eg:628,146< idle/cigarette' }, things: [thing('wind', 'eg', 530, 92, { w: 90, depth: 900 })], extras: { new: 'partydress@eg:574,139> shiver' }, new: 'shiver .1.6 look/phone sad .1 shiver .1.4 again', m: '^2 r ? .2 idle .1.6 again',
    after: {
      0: { m: 'tinker/- .0.8 >14 reach .0.7 +shirtsleeves idle .0.4 home r shiver .2 sad .1.6 again', new: '.1.8 l ! .0.4 +jacket idle heart say:1.4 cross .2 ~thumbs .1.6 again' },
      1: { m: 'clap say:1.6 cheer .0.6 clap note .1 dance .1 ? .1 again', new: 'l idle ? .1.6 anger say:1.4 ~cross r shiver .2' },
      2: { m: '~shrug say:1.2 .0.4 l off:500,134', new: 'l .1 ... .0.8 r shiver sad .2 look/phone .1 again' }
    }
  },
  party_outside_6: {
    view: { x: 682, z: 1.45, y: 108 }, things: [thing('car', 'eg', 578, 152, { col: '#5c6474', dir: -1, depth: 152, way: [[0.8, 540], [2.6, 586]], heads: [['lohmann', 36, 0, 3.6]] }), GLASS({ late: 2.6 })], extras: { law: 'lohmann@eg:602,158> hidden talks' }, m: '^-40,8 l .2.6 ! .1.6 ? .1.4 idle .4', law: '.3.6 back r ! .0.6 look sweat .1.4 scratch .1 sweat .2',
    after: {
      0: { things: [thing('car', 'eg', 586, 152, { col: '#5c6474', dir: -1, depth: 152, way: [[1.8, 586], [4.4, 330]], heads: [['lohmann', 36, 1.3]] }), GLASS({ aged: 3 })], m: 'scratch .0.8 r idle note .2 look note .2 again', law: 'back .0.6 ? .0.6 hide' },
      1: { things: [thing('car', 'eg', 586, 152, { col: '#5c6474', dir: -1, depth: 152, way: [[4.6, 586], [6.4, 330]], heads: [['lohmann', 36, 4.2]] }), GLASS({ aged: 3 })], m: 'cross say:2 .0.6 ~point .1.6 note .1 money .2', law: 'back .1.8 nod .1.2 sweat scratch .0.8 hide' },
      2: { m: 'phoneup/phone .1.4 ~thumbs:0.8 idle/phone .1 =4 ... .2', law: 'back .1.2 ! anger yell say:2 *40 @700,160 yell say:2 ~point anger .0.6 again', things: [thing('car', 'eg', 586, 152, { col: '#5c6474', dir: -1, depth: 152 }), GLASS({ aged: 3 })] }
    }
  },
  party_outside_7: {
    view: { x: 858, z: 1.9 }, neighbour: 'anger yell say:2 ~point .0.6 cross .0.8 yell say:1.6 again', m: '^-38 r ! .1.6 ? .1.6 again',
    after: {
      0: { m: 'yell say:2 anger ~point .0.5 yell say:1.6 heart .0.4 again', neighbour: 'yell say:1.6 anger .0.5 ~point yell say:2 .0.3 again' },
      1: { m: 'nod say:1.8 ~thumbs .0.8 l note *34 off:700,150', neighbour: '.1.2 ? .0.8 nod .1 cross ... .3 again' },
      2: { things: [thing('car', 'eg', 800, 164, { col: '#e9ecef', roof: 'police', dir: -1, depth: 164, way: [[5, 960], [8, 838]] })], m: 'cheer say:1.8 ~point cross note .3 ! heart cheer .1.4 idle .2', neighbour: '.1.6 phone/phone anger say:2 .1.6 ~point cross .2' }
    }
  },

  // ---------- the washroom ----------
  party_toilet_1: {
    view: WC, silent: true, extras: { in1: 'gown@washroom:167,111<' }, in1: 'heart:2 .2 heart:2 .1.6 again', m: '^4 l ... .1 r ! .1.6 look .1.4 again',
    after: {
      0: { m: '*20 @148,126 r crouch show/phone .1.6 note .1 show/phone .1.4 again' },
      1: { things: [thing('drip', 'washroom', 60, 100, { depth: 125, every: 0.3 })], m: '*40 @58,124 l wash .1.8 ... .0.6 idle *80 off:16,130' },
      2: { m: '@158,123 r kick .0.5 push .0.4 say:1.4 ~yell .0.6 l cheer note:3 .1.4 cross .1 again', in1: '.1 ! sweat .0.6 ! .0.6 anger .0.8 sweat .1 ! .2 again' }
    }
  },
  party_toilet_2: {
    view: WC, m: '^0,-6 l wash .1.6 idle ? .1.4 ... .1 again', salesman: 'r look .0.6 say:1.6 ~point cheer .0.6 idle .0.6 say:1.4 ~thumbs .1 again',
    after: {
      0: { m: 'cheer say:1.2 ~thumbs note .2', salesman: '.1 ! .1 heart point .1 ~thumbs point .1 idle .1.4 again' },
      1: { m: '~cross .0.6 r *30 @92,127 reach .0.6 idle/paper .1 idle/- l *36 off:16,132', salesman: '.2 ? .0.8 ~shrug r look say:1.4 ~point .1 again' },
      2: { m: 'r look .0.8 say:1.6 ~point nod .1.4 idle say:1.4 heart .1.6 again', salesman: 'l .2.4 nod .1 r say:1.6 ~point nod .1.4 idle .1 again' }
    }
  },
  party_toilet_3: {
    view: WC, silent: true, m: '.1.6 ... .2 ! .1.4 anger .2 again', gossip1: 'r say:2 ~point note .1.6 cheer .0.6 idle .1.4 again', gossip2: '.2.2 l say:1.8 ~shrug note .1.4 idle .0.4 again',
    after: {
      0: { m: 'anger:3 .2 ! .1 idea .2 again', gossip1: 'say:2 ~show .0.6 note .1.6 cheer .0.5 idle again', gossip2: '.2 say:2 ~point .1 note .1.2 again' },
      1: { dress: { open: 1 }, m: '.0.8 *30 @169,126 l cross anger .1.8 *22 @16,136 hide', gossip1: '.1 r ! .0.4 idle .0.6 sweat:3 .2 ... .2', gossip2: '.0.9 r ! idle .0.8 sweat:3 .1.6 look .2' }
    }
  },
  party_toilet_4: {
    view: { x: 130, z: 2.1 }, silent: true, m: '.1 ! .1.4 ? .1.6 look ... .1 again',
    after: {
      0: { things: ['money@washroom:150,114,113+1.8-2.2', 'paper@washroom:150,113,113+4.4-2'], m: 'money:3 .2 heart .1.6 money .2' },
      1: { dress: { open: 1 }, m: '... .0.6 *16 @164,128 l ... @16,134 hide' },
      2: { things: ['paper@washroom:150,113,113+1-2.4'], m: '.1 heart .1.6 note .2' }
    }
  },
  party_toilet_5: {
    view: { x: 150, z: 2.1 }, silent: true, m: 'anger .1.6 sweat .1.4 ! .1.4 again',
    after: {
      0: { m: 'stand anger .0.6 @190,127 l ~yell say:1.6 ~kick *36 @16,134 hide' },
      1: { view: WC, m: 'sweat .1 ! sweat .1.6 stand *30 @190,127 l @72,124 loop wash .0.8 kick .0.2 wash .0.6 ! shiver .1 wash .1.4 again' },
      2: { extras: { who: 'clerk1@washroom:24,132> *34' }, who: '.0.4 @184,124 r reach .0.6 ! .1 sweat say:0.7 *90 @16,134 hide', m: '.2.4 ... .3.4 note .2 ~shrug .2' }
    }
  },
  party_toilet_6: {
    view: WC, kevin: '^0,-4 l show/can .0.6 +shades cheer note .1 idle/can .1.4 again', azubi: 'r show/can .1 note .1 idle/can .1.6 again', m: '^10,-5 l ! shiver .1 scratch sweat .1.4 idle .1 again',
    after: {
      0: { view: { x: 108, z: 1.9, y: 92 }, dressed: [[1.6, { window: 'open' }], [2.8, { haze: false }]], things: [thing('wind', 'washroom', 60, 66, { w: 90, depth: 900, late: 1.8 })], m: '*50 @116,122 r raise .1.2 l idle .0.8 heart .1.4 lean .2', kevin: '.2.6 ! idle/- shiver .1.6 sad .1 again', azubi: '.2.8 idle/- shiver .1.2 ! .1.4 again' },
      1: { m: 'shiver .0.6 wave anger say:1.6 ~yell .0.6 scratch sad .1.6 again', kevin: '.1.6 r note ~thumbs say:1.8 .1.6 again', azubi: '.2 note .1 show/can .1 ~thumbs .1 again' },
      2: { m: 'cheer .0.8 sweat say:1.2 =0 reach .0.5 idle cross heart .1.4 shiver .0.6 again', kevin: 'r .1.8 heart reach .0.6 idle/- note .1.6 again', azubi: '.2 cheer .0.8 ~thumbs .1.4 again' }
    }
  },
  party_toilet_7: {
    view: { x: 130, z: 2.1 }, m: 'r ! .1.4 look .1.2 sweat .1.2 again',
    after: {
      0: { dressed: [[0.7, { clogged: 'over' }]], things: [thing('puddle', 'washroom', 169, 114, { w: 46, grows: 1.2, depth: 2, late: 0.9 }), thing('puddle', 'washroom', 170, 121, { w: 74, grows: 2, depth: 2, late: 1.4 }), thing('puddle', 'washroom', 172, 129, { w: 100, grows: 3.4, depth: 2, late: 2 })], m: 'reach .0.8 ! *60 <22,5 cheer .0.4 idle sweat .0.5 l *84 @16,136 hide' },
      1: { dress: { open: null, busy: [1] }, things: [thing('sign', 'washroom', 169, 84, { text: ['DEFEKT!', 'BROKEN!'], depth: 113, late: 2 })], m: 'write/paper .1.6 reach .0.6 idle/- <12 r ~thumbs .0.8 note .2' },
      2: { dressed: [[1.75, { plunger: 'taken' }], [5.2, { clogged: false }]], m: '*44 @112,126 reach .0.5 idle/plunger @164,124 r push/plunger .0.5 idle/plunger .0.3 push/plunger .0.5 sweat idle/plunger .0.3 push/plunger .0.5 idle/plunger .0.8 heart cheer/plunger .0.8 idle/plunger .3' }
    }
  },

  // ---------- 23:00: the power goes ----------
  party_finale_rage: {
    view: { x: 214, z: 1.9, y: 122 }, things: ['zap@eg:246,126,130-1.6'], people: { lena: 'eg:266,161< show/torch', tobias: 'eg:178,154> show/torch' }, extras: { f1: 'joerg@eg:250,134> huddle' }, silent: true,
    wichtig: '! yell say:1.8 l .0.5 r yell say:1.6 shiver .1 again', m: '^20,2 l anger:3 shiver .1.4 anger:3 cross .2 again', lena: phones, tobias: `.0.6 ${phones}`, f1: '! .1.4 scratch .1 sad .1.6 again'
  },
  party_finale_houdini: {
    view: { x: 226, z: 1.75, y: 121 }, things: ['zap@eg:246,126,130-1.6'], people: { tobias: 'eg:180,154> show/torch', chantal: 'eg:200,156>', lena: 'eg:232,161<' }, extras: { r1: 'joerg@eg:150,160> *66', r2: 'sarah@eg:290,154< *62' }, silent: true,
    tobias: phones, chantal: 'yell ! .1 shiver .1 l .0.5 r again', lena: 'cheer ! .0.8 *50 <34,2 .0.4 ! home again', r1: '! >60 .0.3 yell .0.5 l <10 .0.4 r again', r2: '.0.6 ! <50 shiver .0.6 home .0.4 again', m: '^34,2 idle .1.6 l .0.8 r idea .1.4 ... .1.6 again'
  },
  party_finale_hero: {
    view: { x: 222, z: 1.8, y: 121 }, things: [thing('zap', 'eg', 248, 110, { depth: 130 }), thing('shards', 'eg', 152, 134, { depth: 160, floorY: 159, late: 1.2 })], people: { lena: 'eg:270,161<', tobias: 'eg:176,154> show/torch', wichtig: 'eg:290,142<' }, silent: true,
    chantal: 'yell ! .1 shiver .0.8 yell say:1 again', lena: 'shiver ! .1.4 l .0.5 r again', tobias: phones, wichtig: 'sweat l .0.8 r shiver .1.2 again', m: '^30,2 l idle .1 r look .1 idea .2 ~point .1.4 again'
  },
  party_finale_gossip: {
    view: { x: 486, z: 2.1 }, silent: true, people: { gabi: 'eg:430,150> show/torch' }, gabi: phones, wichtig: '^-4 r say:1.8 ~cross .1.6 again', elster: '^-16 .1.8 l say:1.6 ~point .2 again', m: '^26,4 l idle .1.4 ! .0.8 r .1 idea ... .1.6 l .1 again'
  },
  party_finale_standard: {
    view: FLOOR, extras: { singer: 'logistics@eg:184,160> show/beer' }, people: { kevin: 'eg:244,155<', lena: 'eg:258,161< show/torch', chantal: 'eg:204,157>', tobias: 'eg:166,154> show/torch' }, silent: true,
    singer: 'cheer note say:2.4 =5 .0.4 =-5 .0.4 =0 again', chantal: '.1 ? .1.4 ! .1 note .2 =3 .0.6 =-3 .0.6 again', kevin: '.1.6 ? .1.6 note =-3 .0.6 =3 .0.6 again', lena: phones, tobias: phones, m: '^8,4 l ? .1.4 sad .1 ... .1.4 again'
  }
});
