import { look } from './cast.js';
import { PAL } from './sprites.js';

// The voices of the house: whoever rings Müller and was nothing but a voice
// in the calls (src/staging/acts-calls.js), each with a face of their own, so
// that Frau Jablonski is the same one when she rings again. They borrow the
// cut of a figure we have and wear their own colours, as the house's other
// people do (art/cast.js); none of them is ever seen outside a call.
const suit = (from, H, h, J, j, o = {}) => ({ ...PAL[from], H, h, J, j, arm: J, armF: j, ...o });
const dress = (H, h, D, d, o = {}) => ({ ...PAL.gabi, H, h, D, d, T: '#f4f4ef', Y: '#f4f4ef', arm: D, armF: d, ...o });

export function dressVoices() {
  if (PAL.meyer) return;
  // accounts, purchasing, contracts, the ladies with the disc drives
  look('meyer', { hair: 'gabi', torso: 'elster', pal: suit('elster', '#8a6a3a', '#6b4f28', '#2f7f86', '#22636a', { W: '#f4f4ef' }) });
  look('jansen', { hair: 'elster', torso: 'gabi', pal: dress('#9a4a2a', '#74351c', '#d9a05b', '#b88243') });
  look('plomp', { hair: 'gabi', torso: 'gabi', pal: dress('#3a2a20', '#281b13', '#c0577a', '#9c4060') });
  look('jablonski', { hair: 'chantal', back: 'chantal', torso: 'elster', pal: suit('elster', '#2a1f1a', '#1a1210', '#4f8a5a', '#3b6d45', { Q: '#2a1f1a', q: '#1a1210', W: '#f4f4ef' }) });
  look('schulze', { hair: 'elster', torso: 'elster', pal: suit('elster', '#c9a86a', '#a6874c', '#b5576a', '#924254', { W: '#f4f4ef' }) });
  look('brandt', { hair: 'chantal', back: 'chantal', torso: 'gabi', pal: dress('#6b4a2f', '#4a311d', '#44546e', '#334056', { Q: '#6b4a2f', q: '#4a311d' }) });
  look('erna', { hair: 'elster', torso: 'gabi', pal: dress('#eceae4', '#c9c6bd', '#a98bc0', '#8b6da3') });
  // a grandmother who has come as far as the fuse box, the paramedic, and a
  // lady from the supervisory board's side
  look('oma', { hair: 'elster', torso: 'gabi', pal: dress('#f4f4ef', '#d6d3ca', '#4f6a9a', '#3b527c') });
  look('medic', { hair: 'mueller', torso: 'egon', pal: suit('egon', '#3a2a1e', '#2a1e14', '#e0522a', '#b83f1e', { W: '#f4f4ef', P: '#e0522a', p: '#b83f1e' }) });
  look('lady', { hair: 'chantal', back: 'chantal', torso: 'gabi', pal: dress('#e9e2d0', '#cfc6ae', '#23262d', '#17181c', { Q: '#e9e2d0', q: '#cfc6ae', T: '#f2c230', Y: '#f2c230' }) });
  // the gala: the head of HR in the white dress that was expensive, and the new
  // trainee in the thin one (acts-party.js)
  look('gown', { hair: 'chantal', back: 'chantal', torso: 'chantal', pal: { ...PAL.chantal, H: '#a5522f', h: '#7d3a20', Q: '#a5522f', q: '#7d3a20', D: '#ffffff', d: '#d9dde6', T: '#e8ebf2', Y: '#e6c66a', K: '#c0262d', k: '#8f1a20' } });
  look('partydress', { hair: 'elster', torso: 'chantal', pal: { ...PAL.chantal, H: '#2a1f1a', h: '#1a1210', D: '#7fb4e0', d: '#5b8fbf', T: '#e6f2fb', Y: '#e6f2fb', K: '#23262d', k: '#16181d' } });
  // Kevin's mother, down at the reception with her laptop
  look('mama', { hair: 'gabi', torso: 'elster', pal: suit('elster', '#b5722f', '#8f5822', '#c05a3a', '#9a4529', { W: '#f4f4ef', P: '#3c4a66', p: '#2d3850' }) });
  // Herr Aluhut, before the foil and after it
  look('aluhut', { hair: 'mueller', torso: 'mueller', pal: suit('mueller', '#4a3a2a', '#33271b', '#6b7a4a', '#525f37', { W: '#e9e2d0', T: '#5a2e1a' }) });
  look('foilhat', { hair: 'kevin', torso: 'mueller', pal: suit('mueller', '#4a3a2a', '#33271b', '#6b7a4a', '#525f37', { C: '#dfe6ec', c: '#a9b4be', B: '#8a959f', W: '#e9e2d0', T: '#5a2e1a' }) });
  // controlling, the other Müller, Herr Panik, the quanta, a manager under
  // pressure, the quality handbook, purchasing with the echo
  look('wuttke', { hair: 'wichtig', torso: 'elster', pal: suit('elster', '#8a8378', '#6b655c', '#7a4a3a', '#5e372a', { W: '#f4f4ef', P: '#3a404d', p: '#2c313b' }) });
  look('namesake', { hair: 'mueller', torso: 'markus', pal: suit('markus', '#b08a4a', '#8a6a35', '#4a7fa8', '#386489', { W: '#4a7fa8', T: '#f4f4ef', Y: '#f4f4ef' }) });
  look('panik', { hair: 'markus', torso: 'mueller', pal: suit('mueller', '#c25a2a', '#97431c', '#cfd6dd', '#a9b4be', { W: '#f4f4ef', T: '#3b6fb0' }) });
  look('quanta', { hair: 'egon', torso: 'wichtig', pal: suit('wichtig', '#f1f1ea', '#c9ccd1', '#f4f4ef', '#d6dadd', { I: '#e1e8ee', W: '#8fa9c9', T: '#7f5af0', P: '#5c6474', p: '#474e5c' }) });
  look('manager', { hair: 'markus', torso: 'wichtig', pal: suit('wichtig', '#5a5a58', '#42423f', '#6b4a5a', '#523845', { I: '#8a6475', W: '#f4f4f0', T: '#c9a227', P: '#523845', p: '#3d2933' }) });
  look('petzold', { hair: 'wichtig', torso: 'mueller', pal: suit('mueller', '#a89a88', '#86796a', '#5f7f6a', '#496552', { W: '#f4f4ef', T: '#7a2333' }) });
  // the sidequests' guests: the men in yellow suits, the canteen's head, the
  // black helmets, an investor in a tailored suit, a passer-by at the desk,
  // Chantal's photographer, the wrong number, and the boss's son
  look('hazmat', { hair: 'kevin', torso: 'egon', pal: suit('egon', '#f2c230', '#c99a1c', '#f2c230', '#c99a1c', { C: '#f2c230', c: '#c99a1c', B: '#8a6a1c', W: '#2a2d33', P: '#f2c230', p: '#c99a1c' }) });
  look('canteen', { hair: 'elster', torso: 'gabi', pal: dress('#7a2a2a', '#5a1e1e', '#f4f4ef', '#d6dadd', { T: '#c0392b', Y: '#c0392b' }) });
  look('swat', { hair: 'kevin', torso: 'egon', pal: suit('egon', '#1d2028', '#121418', '#2a2d33', '#1d2028', { C: '#2a2d33', c: '#1d2028', B: '#121418', W: '#3a3f48', P: '#2a2d33', p: '#1d2028' }) });
  look('investor', { hair: 'markus', torso: 'wichtig', pal: suit('wichtig', '#2a1f1a', '#1a1210', '#1d2a44', '#15203a', { I: '#2a3a5a', W: '#f4f4ef', T: '#c0392b', P: '#1d2a44', p: '#15203a' }) });
  look('visitor', { hair: 'mueller', torso: 'markus', pal: suit('markus', '#8a6a4a', '#6b4f35', '#a89a7a', '#86795e', { W: '#f4f4ef', P: '#4a4f5c', p: '#383c47' }) });
  look('photographer', { hair: 'egon', torso: 'egon', pal: suit('egon', '#3a2a1e', '#2a1e14', '#8a8a5a', '#6b6b42', { C: '#8a8a5a', c: '#6b6b42', B: '#4a4a2a', W: '#2a2d33', P: '#41557a', p: '#33435f' }) });
  look('rowdy', { hair: 'markus', torso: 'kevin', pal: suit('kevin', '#d9b45a', '#b08c3a', '#4f7a4a', '#3b5d38', { R: '#4f7a4a', r: '#3b5d38', W: '#23262d', P: '#2a2d33', p: '#1d2028' }) });
  look('junior', { hair: 'markus', torso: 'kevin', pal: suit('kevin', '#c99a4a', '#a67a34', '#3f8a5a', '#2f6b45', { R: '#3f8a5a', r: '#2f6b45', P: '#41557a', p: '#33435f' }) });
  // the four throat singers from Mongolia, each deel in a colour of its own
  // (lunch_throat_singing; the cut and the hat are WEARS.deel, render/marks.js)
  for (const [i, [J, j, T]] of [['#2f5f9e', '#23497c', '#f2c230'], ['#a63a3a', '#822a2a', '#f2c230'], ['#3f8a5a', '#2f6b45', '#e0702a'], ['#7a4a9a', '#5e3778', '#f2c230']].entries())
    look(`singer${i + 1}`, { hair: 'mueller', torso: 'mueller', pal: suit('mueller', '#1f1814', '#120e0b', J, j, { S: '#dfae82', s: '#bd8c62', W: J, T, P: j, p: j, K: '#4a2f1e', k: '#33200f' }) });
  // the house's everyday (sim/goings.js): the parcel man in blue with his
  // cap, and a visitor in teal
  look('postman', { hair: 'kevin', torso: 'elster', pal: suit('kevin', '#3a2a1e', '#2a1e14', '#3b6fb0', '#2c5590', { C: '#2c4a7a', c: '#223a60', B: '#16263f', W: '#f2c230', P: '#2c3e5c', p: '#1f2d45', K: '#1a1512', k: '#0e0b09' }) });
  look('friend', { hair: 'chantal', back: 'chantal', torso: 'gabi', pal: dress('#c9a86a', '#a6874c', '#4f8a8a', '#3b6d6d', { Q: '#c9a86a', q: '#a6874c' }) });
  look('echo', { hair: 'mueller', torso: 'elster', pal: suit('elster', '#2a1e14', '#1a1210', '#9a5a7a', '#7a4460', { W: '#f4f4ef', P: '#41557a', p: '#33435f' }) });
}
