import { HAIR, HAIRBACK, PAL, TORSO } from './sprites.js';

// Seven more people of the house, from the game's own cast list where it
// names them: Lena the marketing intern, Mr Cook in the canteen, Torben the
// agile coach, Tobias the intern, and three colleagues nobody has named.
// They borrow the cut of a figure we have and wear their own colours; none
// of them ever comes up to the IT floor.

export const look = (id, { hair, torso, back, pal }) => {
  HAIR[id] = typeof hair === 'string' ? HAIR[hair] : hair;
  TORSO[id] = TORSO[torso];
  if (back) HAIRBACK[id] = HAIRBACK[back];
  PAL[id] = pal;
};
export const TOQUE = { ox: 0, oy: -7, g: [
  '....OOOOO.....',
  '...OHHHHHO....',
  '..OHHHHHHHO...',
  '..OHHhHHhHO...',
  '..OHHHHHHHO...',
  '...OhhhhhO....',
  '...OOOOOOO....',
  ...HAIR.mueller.g] };
export const BUN = { ox: 0, oy: -2, g: ['......OO......', '.....OHHO.....', ...HAIR.mueller.g] };

// the gala's two from outside: the barkeeper in waistcoat and bow tie,
// the DJ in black (his sunglasses are drawChar's `shades`)
export function dressGalaStaff() {
  if (PAL.barkeeper) return;
  look('barkeeper', { hair: 'markus', torso: 'mueller', pal: { ...PAL.mueller, H: '#2a1f1a', h: '#1a1210', J: '#23252b', j: '#17181c', W: '#f4f4ef', T: '#17181c', P: '#23252b', p: '#17181c', arm: '#f4f4ef', armF: '#d6dadd' } });
  look('dj', { hair: 'markus', torso: 'markus', pal: { ...PAL.markus, H: '#c9a35a', h: '#a8823e', J: '#1c1c22', j: '#111115', W: '#1c1c22', T: '#e0567a', P: '#2c313b', p: '#1f232b', arm: '#1c1c22', armF: '#111115' } });
}

// who a scene brings on for itself (sim/walkons.js): the neighbour in his
// bathrobe, the salesman in a sharp suit with gelled hair, the two who
// gossip at the basins in what they wore to the office, the other
// apprentice in a tight T-shirt for the party, the finance chief in grey.
// The coffee pool's: Sarah from HR, red hair and a blue blouse; Bernd from
// sales in a brown suit with a mustard tie; Jürgen from sales in a green
// polo; the new controller, chestnut hair and a light grey jacket (not
// fair: the agile coach is called Torben too); the new intern in a yellow
// jumper; the man from McKinsey in charcoal; the technician in overalls and
// a red cap (not Egon: no grey, and the cap); Holger in an orange shirt;
// Frau Sonntag, grey, in a lilac cardigan; Herr Kowalski in a beige jacket.
// The server pool's: the 'Cleaner' all in black with a goatee (and the
// sunglasses, sim/walkons.js); the courier in a mustard jacket and a brown
// cap; the cleaning man in a teal tunic; the ISO auditor in a grey suit;
// the carpenter in black with white sleeves; the vice chief in navy
// pinstripe; Jörg in an olive fleece, beige chinos and sandals (bare feet);
// the commander under a white helmet; the marketing man in a rust cardigan
// and jeans; the retired admin, white-haired, in a brown knit; the
// security man in grey with a yellow collar; the data protection officer
// in shirtsleeves; the head of logistics in grey with an orange collar;
// the night shift in a grey hoodie; the working student in a denim jacket;
// Herr Blaschke in a green-grey work jacket.
export function dressWalkOns() {
  if (PAL.neighbour) return;
  look('neighbour', { hair: 'wichtig', torso: 'mueller', pal: { ...PAL.wichtig, H: '#b8b8b0', h: '#8f8f88', J: '#8fa9c9', j: '#6f8aac', W: '#dfe7f0', T: '#8fa9c9', P: '#d6c9b0', p: '#c4b49a', K: '#6b4a2f', k: '#4a311d', arm: '#8fa9c9', armF: '#6f8aac' } });
  look('salesman', { hair: 'markus', torso: 'mueller', pal: { ...PAL.mueller, H: '#1a1512', h: '#0e0b09', J: '#2b3a5c', j: '#1f2b45', W: '#f4f4ef', T: '#c0392b', P: '#2b3a5c', p: '#1f2b45', K: '#1a1512', k: '#0e0b09', arm: '#2b3a5c', armF: '#1f2b45' } });
  look('gossip1', { hair: 'elster', torso: 'elster', pal: { ...PAL.elster, H: '#a8823e', h: '#7d5f2a', J: '#3f7a6a', j: '#2f5d50', W: '#f4f4ef', P: '#3a404d', p: '#2c313b', arm: '#3f7a6a', armF: '#2f5d50' } });
  look('gossip2', { hair: 'gabi', torso: 'elster', pal: { ...PAL.gabi, H: '#5a3a2a', h: '#3e271b', J: '#8a6a9a', j: '#6c527a', W: '#f4f4ef', P: '#2f3b55', p: '#232c40', arm: '#8a6a9a', armF: '#6c527a' } });
  look('cfo', { hair: 'wichtig', torso: 'mueller', pal: { ...PAL.wichtig, H: '#c9ccd1', h: '#9aa0a8', J: '#3b3f47', j: '#2c2f36', W: '#f4f4ef', T: '#7a2333', P: '#3b3f47', p: '#2c2f36', K: '#5a2e1a', k: '#3e1f11', arm: '#3b3f47', armF: '#2c2f36' } });
  look('sarah', { hair: 'chantal', back: 'chantal', torso: 'gabi', pal: { ...PAL.gabi, H: '#7a2e1c', h: '#5a1f12', Q: '#7a2e1c', q: '#5a1f12', D: '#3b6fb0', d: '#2c5590', T: '#f4f4ef', Y: '#f4f4ef', P: '#2f3540', p: '#22272f', K: '#2a2420', k: '#1a1512', arm: '#3b6fb0', armF: '#2c5590' } });
  look('bernd', { hair: 'wichtig', torso: 'mueller', pal: { ...PAL.mueller, H: '#5a4632', h: '#3e3022', J: '#7a5c3e', j: '#5e462f', W: '#efe6d0', T: '#c9a227', P: '#5e462f', p: '#47351f', K: '#2a2420', k: '#1a1512', arm: '#7a5c3e', armF: '#5e462f' } });
  look('juergen', { hair: 'egon', torso: 'markus', pal: { ...PAL.markus, H: '#3a2a1e', h: '#2a1e14', J: '#5f8a4a', j: '#4a6e39', W: '#5f8a4a', T: '#5f8a4a', Y: '#5f8a4a', P: '#4a4f5c', p: '#383c47', arm: '#5f8a4a', armF: '#4a6e39' } });
  look('newbie', { hair: 'markus', torso: 'mueller', pal: { ...PAL.mueller, H: '#6b3e1f', h: '#4e2c15', J: '#9aa3ad', j: '#7d8691', W: '#cfe3f5', T: '#2b3a5c', P: '#4a4f5c', p: '#383c47', K: '#1a1512', k: '#0e0b09', arm: '#9aa3ad', armF: '#7d8691' } });
  look('intern', { hair: 'gabi', torso: 'gabi', pal: { ...PAL.gabi, H: '#2a1f1a', h: '#1a1210', D: '#e9c46a', d: '#c9a44a', T: '#f4f4ef', Y: '#f4f4ef', P: '#41557a', p: '#33435f', K: '#eef2f7', k: '#c2c8d2', arm: '#e9c46a', armF: '#c9a44a' } });
  look('consultant', { hair: 'markus', torso: 'mueller', pal: { ...PAL.mueller, H: '#15171c', h: '#0b0c10', J: '#2b2d33', j: '#1e2025', W: '#f4f4f0', T: '#8fa9c9', P: '#2b2d33', p: '#1e2025', K: '#0e0b09', k: '#000000', arm: '#2b2d33', armF: '#1e2025' } });
  look('kaiuwe', { hair: 'markus', torso: 'mueller', pal: { ...PAL.mueller, H: '#8a5a34', h: '#6b4326', J: '#d8c49a', j: '#b8a277', W: '#f4f4f0', T: '#5aa9ff', P: '#d8c49a', p: '#b8a277', K: '#8a5a2c', k: '#5e3c1c', arm: '#d8c49a', armF: '#b8a277' } });
  // the man in grey nobody has asked for (sq_berater_1, sq_berater_3), and the consultant who left her headphones, in navy
  look('greyman', { hair: 'mueller', torso: 'mueller', pal: { ...PAL.mueller, H: '#2b2d33', h: '#1c1e22', J: '#868d96', j: '#6b727b', W: '#f4f4f0', T: '#3b3f47', P: '#868d96', p: '#6b727b', K: '#1a1512', k: '#0e0b09', arm: '#868d96', armF: '#6b727b' } });
  look('advisor', { hair: 'elster', torso: 'mueller', pal: { ...PAL.mueller, H: '#23191a', h: '#140e10', J: '#2f3f66', j: '#22304f', W: '#f4f4ef', T: '#f4f4ef', P: '#2f3f66', p: '#22304f', K: '#1a1512', k: '#0e0b09', arm: '#2f3f66', armF: '#22304f' } });
  // Kevin in the suit for what the raccoon left (srv_raccoon_2c)
  look('kevinsuit', { hair: 'kevin', torso: 'egon', pal: { ...PAL.kevin, C: '#f2d23a', c: '#cfae22', B: '#a88a14', W: '#f2d23a', J: '#f2d23a', j: '#cfae22', P: '#f2d23a', p: '#cfae22', K: '#3a404d', k: '#2c313b', arm: '#f2d23a', armF: '#cfae22' } });
  look('technician', { hair: 'kevin', torso: 'egon', pal: { ...PAL.egon, H: '#3a2a1e', h: '#2a1e14', C: '#c0392b', c: '#9a2d22', B: '#6e1f18', W: '#d6dadd', J: '#2f6db5', j: '#245594', P: '#2f6db5', p: '#245594', arm: '#d6dadd', armF: '#b8bec6' } });
  // the man from the leasing firm, in a long grey coat
  look('leaser', { hair: 'mueller', torso: 'mueller', pal: { ...PAL.mueller, H: '#2a2420', h: '#1a1512', J: '#8b929b', j: '#6f767f', W: '#f4f4ef', T: '#3a3f48', P: '#8b929b', p: '#3a404d', K: '#2a2420', k: '#1a1512', arm: '#8b929b', armF: '#6f767f' } });
  look('holger', { hair: 'mueller', torso: 'markus', pal: { ...PAL.markus, H: '#8a5a3a', h: '#6a4128', J: '#e07b39', j: '#bf6229', W: '#e07b39', T: '#f2c230', Y: '#f2c230', P: '#5c564c', p: '#48433b', arm: '#e07b39', armF: '#bf6229' } });
  look('sonntag', { hair: 'elster', torso: 'elster', pal: { ...PAL.elster, H: '#b8b8b0', h: '#8f8f88', J: '#9b7fb5', j: '#7d6396', W: '#f4f4ef', P: '#5c564c', p: '#48433b', arm: '#9b7fb5', armF: '#7d6396' } });
  look('kowalski', { hair: 'wichtig', torso: 'mueller', pal: { ...PAL.mueller, H: '#6b6b66', h: '#4f4f4b', J: '#c2a878', j: '#a08a5e', W: '#f4f4ef', T: '#c0392b', P: '#5c564c', p: '#48433b', K: '#3a2a20', k: '#24180f', arm: '#c2a878', armF: '#a08a5e' } });
  look('fixer', { hair: 'wichtig', torso: 'mueller', pal: { ...PAL.mueller, H: '#15171c', h: '#0b0c10', J: '#17181c', j: '#0e0f12', W: '#2b2d33', T: '#17181c', P: '#17181c', p: '#0e0f12', K: '#0e0b09', k: '#000000', arm: '#17181c', armF: '#0e0f12' } });
  look('courier', { hair: 'kevin', torso: 'elster', pal: { ...PAL.kevin, H: '#5a3a2a', h: '#3e271b', C: '#6b4a2f', c: '#4a311d', B: '#2e2016', J: '#c9a227', j: '#a8861c', W: '#f4f4ef', P: '#3a404d', p: '#2c313b', K: '#1a1512', k: '#0e0b09', arm: '#c9a227', armF: '#a8861c' } });
  look('cleaner', { hair: 'mueller', torso: 'egon', pal: { ...PAL.egon, H: '#6b6b66', h: '#4f4f4b', W: '#d6dadd', J: '#3f7a6a', j: '#2f5d50', P: '#3f7a6a', p: '#2f5d50', K: '#2a2420', k: '#1a1512', arm: '#3f7a6a', armF: '#2f5d50' } });
  look('auditor', { hair: 'mueller', torso: 'mueller', pal: { ...PAL.mueller, H: '#9a8a6a', h: '#7a6a4e', J: '#8d939b', j: '#6f757d', W: '#f4f4ef', T: '#2b3a5c', P: '#6f757d', p: '#5c6168', K: '#2a2420', k: '#1a1512', arm: '#8d939b', armF: '#6f757d' } });
  look('carpenter', { hair: 'egon', torso: 'egon', pal: { ...PAL.egon, H: '#5a3a2a', h: '#3e271b', W: '#f4f4ef', J: '#1a1512', j: '#0e0b09', P: '#1a1512', p: '#0e0b09', K: '#3a2a20', k: '#24180f', arm: '#f4f4ef', armF: '#d6dadd' } });
  look('vicechef', { hair: 'markus', torso: 'wichtig', pal: { ...PAL.wichtig, H: '#3a2a1e', h: '#2a1e14', J: '#2c3e5c', j: '#1f2d45', I: '#4a5f80', W: '#f1f1ea', T: '#c9a227', P: '#2c3e5c', p: '#1f2d45', K: '#15171c', k: '#0b0c10', arm: '#2c3e5c', armF: '#1f2d45' } });
  look('joerg', { hair: 'egon', torso: 'elster', pal: { ...PAL.egon, H: '#8a7a66', h: '#6b5d4c', J: '#6b7f5a', j: '#54654a', W: '#efe6d0', P: '#c2a878', p: '#a08a5e', K: '#e8b994', k: '#6b4a2f', arm: '#6b7f5a', armF: '#54654a' } });
  look('firefighter', { hair: 'kevin', torso: 'egon', pal: { ...PAL.egon, H: '#3a2a1e', h: '#2a1e14', C: '#f4f4ef', c: '#c9cfd6', B: '#c9a227', W: '#e0c040', J: '#1f2b45', j: '#17203a', P: '#1f2b45', p: '#17203a', K: '#15171c', k: '#0b0c10', arm: '#1f2b45', armF: '#17203a' } });
  look('hipster', { hair: 'egon', torso: 'elster', pal: { ...PAL.markus, H: '#2a1e14', h: '#1a1210', J: '#b5482a', j: '#8a3420', W: '#e9e2d0', P: '#41557a', p: '#33435f', K: '#6b4a2f', k: '#4a311d', arm: '#b5482a', armF: '#8a3420' } });
  look('oldadmin', { hair: 'wichtig', torso: 'elster', pal: { ...PAL.egon, H: '#e9ecef', h: '#c2c8d2', J: '#7a6a5a', j: '#5e5044', W: '#c9cfd6', P: '#5c564c', p: '#48433b', K: '#3a2a20', k: '#24180f', arm: '#7a6a5a', armF: '#5e5044' } });
  look('security', { hair: 'kevin', torso: 'egon', pal: { ...PAL.egon, H: '#1a1512', h: '#0e0b09', C: '#4a5160', c: '#373d4a', B: '#23252b', W: '#e0a91a', J: '#4a5160', j: '#373d4a', P: '#3a404d', p: '#2c313b', K: '#15171c', k: '#0b0c10', arm: '#4a5160', armF: '#373d4a' } });
  look('dpo', { hair: 'mueller', torso: 'markus', pal: { ...PAL.markus, H: '#8a7a66', h: '#6b5d4c', J: '#e9ecef', j: '#c9cfd6', W: '#e9ecef', T: '#5a7479', Y: '#46606a', P: '#5c564c', p: '#48433b', K: '#3a2a20', k: '#24180f', arm: '#f2c4a0', armF: '#d49f7a' } });
  look('logistics', { hair: 'markus', torso: 'egon', pal: { ...PAL.egon, H: '#5a4632', h: '#3e3022', W: '#e07b39', J: '#5c6474', j: '#474e5c', P: '#3a404d', p: '#2c313b', K: '#2a2420', k: '#1a1512', arm: '#5c6474', armF: '#474e5c' } });
  look('nightshift', { hair: 'mueller', torso: 'kevin', pal: { ...PAL.kevin, H: '#1a1512', h: '#0e0b09', R: '#3a404d', r: '#2c313b', W: '#9aa3ad', P: '#41557a', p: '#33435f', K: '#2a2420', k: '#1a1512', arm: '#3a404d', armF: '#2c313b' } });
  look('student', { hair: 'markus', torso: 'elster', pal: { ...PAL.mueller, H: '#c9a35a', h: '#a8823e', J: '#41557a', j: '#33435f', W: '#f4f4ef', P: '#2f3540', p: '#22272f', K: '#eef2f7', k: '#c2c8d2', arm: '#41557a', armF: '#33435f' } });
  look('blaschke', { hair: 'wichtig', torso: 'egon', pal: { ...PAL.egon, H: '#6b5a4a', h: '#4f4236', W: '#d6c9b0', J: '#6b7a5a', j: '#545f46', P: '#4a4f5c', p: '#383c47', K: '#3a2a20', k: '#24180f', arm: '#6b7a5a', armF: '#545f46' } });
  look('azubi', { hair: 'markus', torso: 'mueller', pal: { ...PAL.mueller, H: '#e0c070', h: '#b89850', J: '#f4f4ef', j: '#d6dadd', W: '#f4f4ef', T: '#f4f4ef', P: '#41557a', p: '#33435f', K: '#eef2f7', k: '#c2c8d2', arm: '#f1c6a0', armF: '#d4a07c' } });
  // Möller, IT (extern): the man in Müller's shirt (cof_schatten_1), Müller's figure line for line
  look('moeller', { hair: 'mueller', torso: 'mueller', pal: { ...PAL.mueller } });
}

// the theme weeks' people (staging/acts-visit.js, acts-audit.js), each to be
// told from the others at the size of a thumb. The eight who may be
// headquarters: the man with the flask and the folding chair in olive under a
// railway cap; the lady with the case in a cream coat (and sunglasses); the
// young man with the clipboard in a green jumper; the old lady who knits,
// white-haired, in raspberry; the man with the ladder in white overalls and a
// blue cap; the gentleman who is translated in a black three-piece, and his
// interpreter in light blue; the woman with the folding rule in mustard; the
// man with the case at his wrist in black. The two auditors: Frau Nagel in
// plum, everything about her pinned back, Herr Weich in a cardigan the colour
// of porridge.
export function dressThemes() {
  if (PAL.trainspotter) return;
  const suit = (J, j, W, T, o = {}) => ({ J, j, W, T, P: J, p: j, arm: J, armF: j, ...o });
  look('trainspotter', { hair: 'kevin', torso: 'elster', pal: { ...PAL.kevin, H: '#b8b8b0', h: '#8f8f88', C: '#23305a', c: '#182244', B: '#c9a227', ...suit('#6b7046', '#535734', '#e9e2d0', '#c0392b'), P: '#8a7a5a', p: '#6e6046', K: '#4a3524', k: '#33241a' } });
  look('hotelguest', { hair: 'gabi', torso: 'elster', pal: { ...PAL.gabi, H: '#ece3c8', h: '#cbbf9c', ...suit('#efe6d2', '#d3c8ae', '#c0392b', '#c0392b'), P: '#23262d', p: '#15171c', K: '#c0392b', k: '#8e2a20' } });
  look('asker', { hair: 'markus', torso: 'kevin', pal: { ...PAL.kevin, H: '#c98a4a', h: '#a56d35', R: '#3f8a5a', r: '#2f6b45', W: '#f4f4ef', P: '#41557a', p: '#33435f', K: '#eef2f7', k: '#c2c8d2', arm: '#3f8a5a', armF: '#2f6b45' } });
  look('knitter', { hair: BUN, torso: 'elster', pal: { ...PAL.elster, H: '#f1f1ea', h: '#cfd4d9', ...suit('#b03a64', '#8a2a4e', '#f4f4ef', '#f4f4ef'), P: '#5c564c', p: '#48433b', K: '#6b4a2f', k: '#4a311d' } });
  look('ladderman', { hair: 'kevin', torso: 'egon', pal: { ...PAL.egon, H: '#3a2a1e', h: '#2a1e14', C: '#2f6db5', c: '#245594', B: '#1a3f70', W: '#5aa9ff', J: '#eef1f3', j: '#cdd4da', P: '#eef1f3', p: '#cdd4da', K: '#6b4a2f', k: '#4a311d', arm: '#5aa9ff', armF: '#3f86d6' } });
  look('quietman', { hair: 'wichtig', torso: 'wichtig', pal: { ...PAL.wichtig, H: '#23262d', h: '#15171c', ...suit('#1d2028', '#121419', '#f4f4ef', '#8a929c'), I: '#3a3f48', K: '#0e0b09', k: '#000000' } });
  look('interpreter', { hair: 'mueller', torso: 'mueller', pal: { ...PAL.mueller, H: '#8a3a1c', h: '#6b2a12', ...suit('#8fb3d9', '#6f94bb', '#ffffff', '#2f5fa8'), K: '#6b4a2f', k: '#4a311d' } });
  look('measurer', { hair: 'chantal', back: 'chantal', torso: 'mueller', pal: { ...PAL.mueller, H: '#3a1e14', h: '#28130c', Q: '#3a1e14', q: '#28130c', ...suit('#d9a01c', '#b58212', '#23262d', '#23262d'), P: '#2f3540', p: '#22272f' } });
  look('cuffman', { hair: 'markus', torso: 'mueller', pal: { ...PAL.mueller, H: '#4a4f58', h: '#373b43', ...suit('#23262d', '#15171c', '#f4f4ef', '#23262d'), K: '#0e0b09', k: '#000000' } });
  look('nagel', { hair: 'elster', torso: 'mueller', pal: { ...PAL.elster, H: '#2a2024', h: '#1a1216', ...suit('#6a2f5a', '#4e2042', '#f4f4ef', '#6a2f5a'), K: '#1a1512', k: '#0e0b09' } });
  look('weich', { hair: 'wichtig', torso: 'elster', pal: { ...PAL.egon, H: '#d9b98a', h: '#b8986a', ...suit('#cdbf9f', '#ae9f7e', '#a8c4e0', '#a8c4e0'), P: '#6b7f94', p: '#546577', K: '#8a5a2c', k: '#5e3c1c' } });
}

export function dressExtras() {
  if (PAL.lena) return;
  look('lena', { hair: 'chantal', back: 'chantal', torso: 'gabi', pal: { ...PAL.gabi, H: '#4a2f1e', h: '#33200f', Q: '#4a2f1e', q: '#33200f', D: '#7c4dbd', d: '#5f3a94', T: '#f4f4ef', Y: '#f4f4ef', P: '#3a404d', p: '#2c313b', K: '#2a2420', k: '#1a1512', arm: '#7c4dbd', armF: '#5f3a94' } });
  look('koch', { hair: TOQUE, torso: 'mueller', pal: { ...PAL.mueller, H: '#f4f4ef', h: '#cfd4d9', J: '#f4f4ef', j: '#d6dadd', W: '#f4f4ef', T: '#c9cfd6', P: '#3a404d', p: '#2c313b', arm: '#f4f4ef', armF: '#d6dadd' } });
  look('torben', { hair: BUN, torso: 'elster', pal: { ...PAL.mueller, H: '#c9a35a', h: '#a8823e', J: '#2f2f35', j: '#232328', W: '#2f2f35', P: '#5a6b8a', p: '#46557a', K: '#e9ecef', k: '#c2c8d2', arm: '#2f2f35', armF: '#232328' } });
  look('tobias', { hair: 'markus', torso: 'mueller', pal: { ...PAL.mueller, H: '#8a5a3a', h: '#6a4128', J: '#9fc6e0', j: '#7aa6c4', W: '#f1f1ea', T: '#d94141', P: '#3a404d', p: '#2c313b', arm: '#9fc6e0', armF: '#7aa6c4' } });
  look('clerk1', { hair: 'wichtig', torso: 'elster', pal: { ...PAL.wichtig, J: '#8a7a66', j: '#6e604f', W: '#e9e2d0', P: '#5c564c', p: '#48433b', arm: '#8a7a66', armF: '#6e604f' } });
  look('clerk2', { hair: 'gabi', torso: 'elster', pal: { ...PAL.gabi, H: '#2a1f1a', h: '#1a1210', J: '#c0504d', j: '#9a3a38', W: '#f4f4ef', P: '#2f3b55', p: '#232c40', arm: '#c0504d', armF: '#9a3a38' } });
  look('hrclerk', { hair: 'elster', torso: 'markus', pal: { ...PAL.markus, H: '#6b4a2f', h: '#4a311d', J: '#6b5a8a', j: '#54476e', T: '#f2c230', P: '#3a404d', p: '#2c313b', arm: '#6b5a8a', armF: '#54476e' } });
}
