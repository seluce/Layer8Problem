import { INK, HAIR, HEAD, PAL, grid, lx, put } from './sprites.js';
import { INKS, PICS } from './pics.js';

// What somebody is talking about, as a picture in their speech bubble.
//
// The bubbles over the heads (art/figures.js ICONS) say how somebody feels, in
// twelve signs. What the talk is about stood in the text alone. Every scene has
// had a picture of its subject since 8.0 (src/engine/motifs.js); the game hands
// its name to the stage with the event, and this table says what it looks like
// at the size of a head. No words in it: the text stands beside the picture
// already, in two languages. sim/topics.js says who shows it, and when.

/** Drawn for the bubble; everything else is a thing of the house (art/pics.js). */
const OWN = Object.fromEntries(Object.entries({
  machine: 'OOOOOOOOO/OdddddLdO/OOOOOOOOO/OdOgggOdO/OdO.M.OdO/OdOWWWOdO/OdOWWWOdO/OOOOOOOOO',
  fridge: '.OOOOOOO./.OwwwwwO./.OwdwwwO./.OwwwwwO./.OOOOOOO./.OwwwwwO./.OwdwwwO./.OwdwwwO./.OwwwwwO./.OOOOOOO.',
  note: 'OOOOOOOOO/OYYYYYYYO/OYyyyyYYO/OYYYYYYYO/OYyyyyyYO/OYYYYYYYO/OYyyyYOOO/OYYYYYOyO/OOOOOOOO.',
  form: 'OOOOOOOO./OWWWWWWO./OWggggWO./OWWWWWWO./OWgWgggO./OWWWWWWO./OWRWgggO./OWWWWWWO./OOOOOOOO.',
  binder: 'OOOOOOOO./ObbbbbbO./ObWWWWbO./ObWggWbO./ObWWWWbO./ObbbbbbO./ObbOObbO./ObbOObbO./ObbbbbbO./OOOOOOOO.',
  calendar: '.O.....O./OOOOOOOOO/ORRRRRRRO/OOOOOOOOO/OWgWgWgWO/OWWWWWWWO/OWgWRWgWO/OWWWWWWWO/OOOOOOOOO',
  chart: 'OOOOOOOOOO/OWWWWWWWRO/OWWWWWWRWO/OWBWWWRWWO/OWBWRRWGWO/OWBRWYWGWO/OWBWWYWGWO/OWWWWWWWWO/OOOOOOOOOO',
  sheet: 'OOOOOOOOOO/OnnnnnnnnO/OWWgWWgWWO/OggggggggO/OWWgGGgWWO/OggggggggO/OWWgWWgRRO/OOOOOOOOOO',
  heat: '...OOO.../...OWO.../...OWO.../...ORO.../...ORO.../...ORO.../..ORRRO../.ORRRRRO./.ORRWRRO./..ORRRO../...OOO...',
  cold: '....B..../.B..B..B./..B.B.B../...BBB.../BBBBWBBBB/...BBB.../..B.B.B../.B..B..B./....B....',
  thermostat: '.OOOOOOO./OwwwwwwwO/OwOOOOOwO/OwOTTTOwO/OwOOOOOwO/OwwwwwwwO/OwRwwwBwO/OwwwwwwwO/.OOOOOOO.',
  fan: '..OOOOO../.OCCOBBO./OCCCOBBBO/OCCOWOBBO/OOOWWWOOO/OBBOWOCCO/OBBBOCCCO/.OBBOCCO./..OOOOO../...OgO.../..OOOOO..',
  wind: '....bbb.../...b...b../......bb../bbbbbb..../........../bbbbbbbbb./.........b/......b..b/.......bb.',
  drip: '....O..../...OBO.../...OBO.../..OBBBO../.OBBBBBO./.OBWBBBO./.OBWBBBO./..OBBBO../...OOO...',
  puddle: '....O..../...OBO.../...OBO.../....O..../........./..OOOOO../.OBBCCBO./OBBBBBBBO/.OOOOOOO.',
  fire: '....O..../...OTO.../..OTTO.O./..OTTTOTO/.OTTYTTTO/OTTYYYTTO/OTYYWYYTO/OTYWWWYTO/.OTYWYTO./..OOOOO..',
  smoke: '...OOO.../..OgggO../.OgwggOO./OgwggggwO/OggggwwgO/.OOgggOO./...OgO.../..OgO..../...OgO...',
  extinguisher: '..OOOO../.OkkkkO./..OOOkOO/.ORRROkO/ORRRRROO/ORWWWRO./ORWrWRO./ORWWWRO./ORRRRRO./ORRRRRO./.OOOOO..',
  warning: '.....O...../....OYO..../....OYO..../...OYOYO.../...OYOYO.../..OYYOYYO../..OYYYYYO../.OYYYOYYYO./OYYYYYYYYYO/OOOOOOOOOOO',
  bulb: '..OOOOO../.OYYYYYO./OYWYYYYYO/OYWYYYYYO/OYYYYYYYO/.OYYYYYO./..OyYyO../..OgggO../..OgggO../...OOO...',
  tangle: '.BB...RRR./B..B.R...R/B...BR...R/.B..RB..R./..BRR.BR../..RB.YRB../.R..Y..BY./R..Y...YB./RRY...Y..B',
  port: 'OOOOOOOOOO/OwwwwwwwwO/OwOOOOOOwO/OwOYYYYOwO/OwOkkkkOwO/OwOOkkOOwO/OwwOOOOwwO/OwwwwwwLwO/OOOOOOOOOO',
  ram: 'OOOOOOOOOOO/OGGGGGGGGGO/OGkkGkkGkkO/OGkkGkkGkkO/OGGGGGGGGGO/OYYYYGYYYYO/OOOOOOOOOOO',
  drive: 'OOOOOOOOO/OwwwwwwwO/OwOOOOOwO/OwOWWWOwO/OwOWOWOwO/OwOWWWOwO/OwOOOOOwO/OwwwwwLwO/OOOOOOOOO',
  floppy: 'OOOOOOOOO/ObObwwObO/ObObwwObO/ObOOOOObO/ObbbbbbbO/ObWWWWWbO/ObWgggWbO/ObWWWWWbO/OOOOOOOOO',
  tape: 'OOOOOOOOOOO/OdddddddddO/OdeeeeeeedO/OdeOeeeOedO/OdeeeeeeedO/OddOOOOOddO/OOOOOOOOOOO',
  disc: '..OOOOO../.OCwwwPO./OwCwwPwwO/OwwOOOwwO/OwwOWOwwO/OwwOOOwwO/OwwPwwCwO/.OPwwwCO./..OOOOO..',
  coin: '..OOOOO../.OYYYYYO./OYYYyYYYO/OYYyyyYYO/OYYyYYYYO/OYYyyyYYO/OYYYyYYYO/.OYYYYYO./..OOOOO..',
  update: '..nnnn..n/.n....nnn/n....nnnn/n......../........./........n/nnnn....n/nnn....n./n..nnnn..',
  screen: 'OOOOOOOOOOO/OkkkkkkkkkO/OkBBBBBBBkO/OkBWWWBBBkO/OkBBBBBBBkO/OkBWWWWBBkO/OkkkkkkkkkO/OOOOOOOOOOO/....OgO..../...OOOOO...',
  globe: '..OOOOO../.OBGGBBO./OBGGGBBBO/OBBGGBGBO/OBBBBGGGO/OBGBBGGBO/OBGGBBBBO/.OBGBBBO./..OOOOO..',
  cloud: '....OOO..../...OWWWOO../.OOWWWWWWO./OWWWWWWWWWO/OWWWWWWWWWO/OwwwwwwwwwO/.OOOOOOOOO.',
  lights: 'O........O/.O......O./..OOOOOO../..R..Y..G./.RRRYYYGGG/.RWRYWYGWG/..R..Y..G.',
  password: 'OOOOOOOOOOO/OWWWWWWWWWO/OWOWOWOWWWO/OWWOWWOWWWO/OWOWOWOWBWO/OWWWWWWWBWO/OOOOOOOOOOO',
  lock: '..OOOOO../.OwOOOwO./.OwO.OwO./.OwO.OwO./OOOOOOOOO/OYYYYYYYO/OYYYOYYYO/OYYYOYYYO/OyyyyyyyO/OOOOOOOOO',
  door: 'OOOOOOOO/OMMMMMMO/OMmmmmMO/OMmmmmMO/OMMMMMMO/OMMMMYMO/OMmmmmMO/OMmmmmMO/OMMMMMMO/OOOOOOOO',
  key: '.OOOO....../OYYYYO...../OYOOYOOOOO./OYOOYYYYYYO/OYYYYOOYOYO/.OOOO..O.O.',
  cctv: 'OO........./OgO......../OOOOOOOOO../.OwwwwwwwO./.OwwwwwkCO./.OwwRwwwO../.OOOOOOO...',
  eye: '...OOOOO.../.OOWWWWWOO./OWWWBBBWWWO/OWWBBOBBWWO/OWWWBBBWWWO/.OOWWWWWOO./...OOOOO...',
  mask: '..OOOOO../.OkkkkkO./OkkkkkkkO/OSSSSSSSO/OkWkkkWkO/OkkkOkkkO/OSSSSSSSO/.OSSOSSO./..OOOOO..',
  police: '....OO...../...OBBO..../..OBCBBO.../.OOOOOOOO../.OWWWWWWO../OBBBBBBBBO./OBWBBBBWBO./OOOOOOOOOO./.OO....OO..',
  rat: '.OO...OO./OPPO.OPPO/OPPOOOPPO/.OOgggOO./.OgOgOgO./.OgggggO./..OgPgO../...OOO...',
  raccoon: 'OO.....OO/OgO...OgO/OggOOOggO/OgggggggO/OkkWgWkkO/OkOkgkOkO/OggWWWggO/.OgWOWgO./..OOOOO..',
  paw: '..OO.OO../.OMMOMMO./.OMMOMMO./OO.OOO.OO/OMO...OMO/OMOOOOOMO/.OOMMMOO./.OMMMMMO./.OMMMMMO./..OOOOO..',
  bug: '.O.....O./..O...O../...OOO.../O.OkkkO.O/.ORRORRO./OORRORRO./.OROORRO./OORRORROO/.ORRORRO./O.OOOOO.O',
  wasp: '..OO.OO..../.OCCOCCO.../..OCOCO..../.OOOOOOOO../OkYYkYYkYO./OOYYkYYkYOO/OkYYkYYkYO./.OOOOOOOO..',
  dog: 'OO.......OO/OMOOOOOOOMO/OMOmmmmmOMO/OMOmOmOmOMO/.OOmmmmmOO./..OmOOOmO../..OmmOmmO../..OmRRRmO../...OOOOO...',
  aquarium: 'OOOOOOOOOOO/OCCCCCCCCCO/OCTCCCCCGCO/OTTTOCCGCCO/OCTCCCCCGCO/OCCCCWCGCCO/OCCGCCCCGCO/OyyyyyyyyyO/OOOOOOOOOOO',
  tools: '.OO....OO./OwO....OwO/OwwO..OwwO/.OwwOOwwO./..OwwwwO../...OwwO.../..OwwwwO../.OwwOORRO./OwwO..ORRO/.OO....OO.',
  screws: '.OOOOO./OwwOwwO/OwOOOwO/OwwOwwO/.OOOOO./..OgO../..OwO../..OgO../..OwO../...O...',
  dust: '...OOO...../..OgwgO.O../.OgggggOgO./OgwgggggggO/OggggwgggO./.OggggggO../..OOOOOO...',
  printer: '..OOOOOOO../..OWWWWWO../..OWgggWO../OOOOOOOOOOO/OwwwwwwwwwO/OwwwwwwwLwO/OwOOOOOOOwO/OOOWWWWWOOO/..OWgggWO../..OOOOOOO..',
  toner: 'OOOOOOOOOOO/OddddddddgO/OdCCPPYYddO/OddddddddgO/OOOOOOOOOOO/....k.k..../...k.k.k...',
  shredder: '..OOOOOOO../..OWWWWWO../..OWggWWO../OOOOOOOOOOO/OdddddddRdO/OOOOOOOOOOO/..g.w.g.w../..w.g.w.g../...g...w...',
  chair: '..OOOOO../..OdddO../..OdddO../..OdddO../..OOOOO../.OdddddO./.OOOOOOO./....O..../..OOOOO../..O.O.O..',
  desk: '...OOOOO.../...OBBBO.../...OOOOO.../OOOOOOOOOOO/OmmmmmmmmmO/OOOOOOOOOOO/OMO.....OMO/OMO.....OMO/OMO.....OMO',
  plant: '...OO.OO.../..OGGOGGO../.OGnGOGnGO./.OGGGOGGGO./..OOGnGOO../....OnO..../..OOOOOOO../..OTTTTTO../...OTTTO.../...OOOOO...',
  elevator: 'OOOOOOOOO/OggOROggO/OOOOOOOOO/OwwwOwwwO/OwwwOwwwO/OwwwOwwwO/OwwwOwwwO/OwwwOwwwO/OOOOOOOOO',
  badge: '...OBO.../...OBO.../OOOOOOOOO/OWWWWWWWO/OWSSWggWO/OWSSWWWWO/OWbbWggWO/OOOOOOOOO',
  digger: '...OO....../..OYYO.OOOO/.OYOOYOOYYO/OYO..OYOYCO/OYO.OOOOYYO/OgOOOYYYYYO/.OO.OOOOOOO/...OkgkgkgO/....OOOOOO.',
  car: '...OOOOO.../..OCCOCCO../.OCCCOCCCO./OOOOOOOOOOO/ORRRRRRRRRO/ORRRRRRRRYO/OOOkOOOkOOO/..OwO.OwO../...O...O...',
  parking: 'OOOOOOOOO/ObbbbbbbO/ObWWWWbbO/ObWbbbWbO/ObWWWWbbO/ObWbbbbbO/ObWbbbbbO/ObbbbbbbO/OOOOOOOOO',
  phone: '.OOOOOO./.OkkkkO./.OBBBBO./.OBWWBO./.OBBBBO./.OBWBBO./.OBBBBO./.OkkkkO./.OkwwkO./.OOOOOO.',
  webcam: '..OOOOO../.OdddddO./OddOOOddO/OdOBCBOdO/OdOBBBOdO/OddOOOddO/.OdddddO./..OOOOO../.OOOOOOO.',
  play: 'OOOOOOOOOOO/ORRRRRRRRRO/ORRRWRRRRRO/ORRRWWWRRRO/ORRRWWWWRRO/ORRRWWWRRRO/ORRRWRRRRRO/ORRRRRRRRRO/OOOOOOOOOOO',
  music: '...OOOOOO/...OVVVVO/...OOOOVO/...O..OVO/...O..OVO/.OOO.OOVO/OVVO.OVVO/OVVO.OVVO/.OO...OO.',
  gamepad: '..OO....OO../.OddOOOOddO./OddddddddddO/OdWdddddRddO/OWWWdddYdGdO/OdWdddddBddO/OdddOOOOdddO/.OOO....OOO.',
  moon: '...OOOO../..OYYO.../.OYYO..../OYYYO..../OYYYO..../OYYYYO..O/.OYYYYOOO/..OYYYYO./...OOOO..',
  wallet: '.OOOOOOOO./OMMMMMMMMO/OOOOOOOOOO/OMMMMMMMMO/OMMMMMOOOO/OMMMMMOYOO/OMMMMMOOOO/OMMMMMMMMO/.OOOOOOOO.',
  trolley: 'OO........./.OOOOOOOOOO/.OwgwgwgwO./.OgwgwgwgO./..OwgwgwO../..OOOOOOO../..O......../...OOOOOO../..OwO..OwO.',
  microwave: 'OOOOOOOOOOO/OwwwwwwwwwO/OwOOOOOOwGO/OwOYYyYOwwO/OwOYyYYOwgO/OwOOOOOOwgO/OwwwwwwwwwO/OOOOOOOOOOO',
  kicker: 'OOOOOOOOOOO/OGGGGGGGGGO/OGRGGGGBGGO/OGGGWGGGGGO/OGRGGGGBGGO/OGGGGGGGGGO/OOOOOOOOOOO/.OMO...OMO./.OMO...OMO.',
  sofa: '..OOOOOOO../.OrrrrrrrO./.OrrrrrrrO./OOOOOOOOOOO/OROrrrrrORO/ORRRRRRRRRO/OOOOOOOOOOO/.OO.....OO.',
  walk: '..OOO...../.ONNNO..../.ONNNO.OO./.ONNNOONNO/..OOO.ONNO/.ONNO.ONNO/.OOOO..OO./.......OO./......ONNO/.......OO.',
  handshake: 'OO.......OO/OBOOOOOOORO/OBBSSSSSRRO/OBBSSSSSRRO/OBOSSSSSORO/OO.OSOSO.OO/....O.O....',
  crowd: '....OOO..../...OSSSO.../.OOOSSSOOO./OSSOOOOOSSO/OSSOBBBOSSO/OOOBBBBBOOO/ORROBBBOGGO/ORROBBBOGGO/OOOOOOOOOOO',
  mug: 'OOOOOOO../OWNNNWO../OWWWWWOOO/OWWWWWOWO/OWWWWWOWO/OWWWWWOOO/.OWWWO.../..OOO....',
  'party/toilet': 'OOO......./OwO......./OwO......./OwOOOOOOO./OwOWWWWWWO/OOOOOOOOO./.OWWWWWO../..OOWOO.../...OWO..../..OWWWO.../..OOOOO...',
  // the theme weeks'
  clipboard: '...OOO.../.OOwwwOO./OmmOOOmmO/OmWWWWWmO/OmWnggWmO/OmWWWWWmO/OmWnggWmO/OmWWWWWmO/OmWRggWmO/OmWWWWWmO/OmmmmmmmO/OOOOOOOOO',
  knitting: '...........W/W.........y./.y.......y../..yOOOOOy.../..ObbBbbO.../.ObBbbBbbO../.OBbbBbbBO../.ObbBbbBbO../.ObBbbBbbO../..ObbBbbOOOO/...OOOOO...B/.......BBBB.',
  ladder: 'O......O/OmmmmmmO/O......O/O......O/OmmmmmmO/O......O/O......O/OmmmmmmO/O......O/O......O/OmmmmmmO/O......O',
  rule: 'OO............/OYO.........../.OYO......OOO./.OYkO....OYYO./..OYO...OkYO../..OYYO.OYYO.../...OkYOYkO..../...OYYYYO...../....OYYO....../.....OO.......',
  cuff: '.OOOO.....OOOO./OwwwwO...OwwwwO/OwO.OwO.OwO.OwO/Ow...wOgOw...wO/Ow...wgOgw...wO/OwO.OwO.OwO.OwO/OwwwwO...OwwwwO/.OOOO.....OOOO.',
  hen: '......RR../.....OWWO./O...OWkWYY/OOOOOWWWR./OWWwWWWWO./OWwwwWWWO./.OWWWWWO../..OOOOO.../...Y..Y.../...YY.YY..',
  beachchair: '..OOOOOOOOO./.OWWBBWWBBWO/OWWBBWWBBWWO/OmOOOOOOOOmO/OMOBBWWBBOMO/OmOBBWWBBOmO/OMOBBWWBBOMO/OOOOOOOOOOOO/OMmMmMmMmMmO/OmMmMmMmMmMO/OOOOOOOOOOOO',
  pinball: '.OOOOOOOO./.OvYvRvBvO/.OvvvvvvvO/.OOOOOOOOO/OOOOOOOOO./ObBbYbbWbO/ObbRbbYbbO/OwwwwwwwwO/.OOOOOOOO./.O......O./.O......O./.O......O.',
  pool: '....OOOOOO..../..OOWCCCCWOO../.OCCCWCCCCCCO./OBCCCCCCWCCCBO/OBBCCCCCCCCBBO/ObBBBBBBBBBBbO/ObbbbbbbbbbbbO/.OObbbbbbbbOO./...OOOOOOOO...',
  gnome: '...OO.../..ORRO../.ORRRRO./ORRRRRRO/OSkSSkSO/OSSppSSO/OWWWWWWO/.OWWWWO./ObOWWObO/ObbOObbO/OYYYYYYO/ObbOObbO/ONNOONNO',
  clip: '..OOO../.O...O./.O.O.O./.O.O.O./.O.O.O./.O.O.O./.O.O.O./.O.O.O./.O.OO../.O...../..OOO..',
  alarm: '.OO...OO./OrROOORrO/OOOWWWOOO/.OWWkWWO./OWWWkWWWO/OWWWkkkWO/OWWWWWWWO/.OWWWWWO./..OOOOO../.O.....O.',
  mirror: '..OOOOO../.OyYYYyO./OyOCCCOyO/OYCCCWCYO/OYCCWCCYO/OYCWCCCYO/OYCCCCCYO/OYCCCWCYO/OYCCWCCYO/OyOCCCOyO/.OyYYYyO./..OOOOO..',
  box: 'OOOOOOOOOOOOO/OmmmmmeemmmmO/OmmmmmeemmmmO/OOOOOOOOOOOOO/OmmmmmeemmmmO/OmmmmmmmmmmmO/OmWWWWmmmmmmO/OmWggWmmmmmmO/OmWWWWmmmmmmO/OMMMMMMMMMMMO/OOOOOOOOOOOOO',
  cooler: '..OOOOO../.OCCWCCO./.OCWCCCO./.OCCCCCO./..OOOOO../.OwwwwwO./.OwBwRwO./.OwwwwwO./.OwOOOwO./.OwwwwwO./.OwwwwwO./.OOOOOOO.',
  broom: '.........OO/........OMO/.......OMO./......OMO../.....OMO.../...OOMO..../..OYYOO..../.OYyYYyO.../OYYyYyYO.../OyYYyYO..../OYyYYO...../.OOOO......',
  roll: '..OOOOOOO../.OWWOWWWWO./OWWOeOWWWwO/OWWOmOWWWwO/OWWOeOWWWwO/.OWWOWWWWwO/.OOOOOOWWwO/......OWWwO/......OWWwO/.......O.O.'
}).map(([k, s]) => [k, s.split('/')]));

/** The scenes' pictures (src/engine/motifs.js) that are things of the house,
 *  or somebody else's drawing; what is in neither list has no picture here: a
 *  scream, tears, gossip and a question have their signs already. */
const SAME = {
  beans: 'beans', spill: 'spill', milk: 'milk', mould: 'mould', cake: 'cake', cookie: 'cookies', donut: 'donut1', chocolate: 'chocolate', sandwich: 'pastrami', sugar: 'sugartin', fruit: 'fruit', piggy: 'piggy',
  glass: 'wine', can: 'warmcan', notice: 'petition', folder: 'oldfolder', book: 'book', mail: 'envelope', clock: 'clockface', smartplug: 'smartplug', battery: 'battery', wifi: 'router', usb: 'usbstick',
  skull: 'skull', robot: 'robot', safe: 'safe', fish: 'fish', parcel: 'parcel', mouse: 'mouse', headset: 'headset', camera: 'camera', headphones: 'overears', firstaid: 'firstaid', trophy: 'trophy', money: 'money', tray: 'tray',
  pizza: 'pizza', sushi: 'sushi', doener: 'doener', burger: 'burger', pot: 'pot', tupper: 'tupper', mettigel: 'igel', shoe: 'shoes', dumbbell: 'dumbbell', heart: 'heart', ball: 'ballbox', 'party/bar': 'mojito', 'party/buffet': 'canapes',
  thermos: 'thermos', suitcase: 'suitcase', tub: 'powdertub', envelope: 'envelope', cushion: 'cushion'
};
export const NO_PICTURE = ['question', 'gossip', 'shout', 'tears', 'sleep', 'stage', 'party/dance', 'party/lounge', 'party/outside'];
/** The drawing of `motif`: a grid, or whose head it is, or null. */
export function pictureOf(motif) {
  if (!motif) return null;
  if (motif[0] === '@') return PAL[motif.slice(1)] ? { head: motif.slice(1) } : null;
  const g = OWN[motif] ?? OWN[SAME[motif]] ?? PICS[SAME[motif]];
  return g ? { g } : null;
}
export const TOPICS_DRAWN = { OWN, SAME };

const HEAD_W = 14, HEAD_H = 14;
/** How large the bubble is: the picture, and two pixels of paper round it. */
export function bubbleSize(p, pad = 2) {
  const w = p.head ? HEAD_W : Math.max(...p.g.map(r => r.length)), h = p.head ? HEAD_H : p.g.length;
  return [w + 2 + pad * 2, h + 2 + pad * 2];
}
/** The bubble with `p` in it, its tail at x, y. `side` is where it leans to,
 *  `wire` the jagged one of a voice out of a receiver. Kept
 *  inside `within`, and says where it hangs. */
export function drawTopic(x, y, p, age, { side = 1, wire = false, pad = 2, within = null } = {}) {
  const [w, h] = bubbleSize(p, pad), pop = age < 0.1 ? 1 : 0;
  let left = side > 0 ? x - 4 : x + 4 - w;
  if (within) { left = Math.max(within[0], Math.min(within[2] - w, left)); y = Math.max(within[1] + h + 2, Math.min(within[3] - 4, y)); }
  const top = y - h - 2 + pop;
  lx.fillStyle = INK; lx.fillRect(left + 1, top, w - 2, h); lx.fillRect(left, top + 1, w, h - 2);
  lx.fillStyle = '#ffffff'; lx.fillRect(left + 2, top + 1, w - 4, h - 2); lx.fillRect(left + 1, top + 2, w - 2, h - 4);
  // the tail, or a crackle where the voice comes down a wire
  if (wire) { put(x - 1, top + h - 1, 3, 1, '#ffffff'); put(x + side, top + h, 2, 1, INK); put(x, top + h + 1, 2, 1, INK); put(x - side, top + h + 2, 2, 1, INK); } else { put(x - 1, top + h - 1, 3, 1, '#ffffff'); put(x - 2, top + h, 5, 1, INK); put(x - 1, top + h, 3, 1, '#ffffff'); put(x - 1, top + h + 1, 3, 1, INK); put(x, top + h + 1, 1, 1, '#ffffff'); put(x, top + h + 2, 1, 1, INK); }
  if (p.head) { const pal = PAL[p.head], H = HAIR[p.head]; grid(HEAD, pal, left + 1 + pad, top + 1 + pad); if (H) grid(H.g, pal, left + 1 + pad + H.ox, top + 1 + pad + (H.oy || 0)); return [left, top, w, h]; }
  const wide = Math.max(...p.g.map(r => r.length));
  grid(p.g, INKS, left + Math.round((w - wide) / 2), top + 1 + pad);
  return [left, top, w, h];
}
