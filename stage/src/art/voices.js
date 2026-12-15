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
  look('echo', { hair: 'mueller', torso: 'elster', pal: suit('elster', '#2a1e14', '#1a1210', '#9a5a7a', '#7a4460', { W: '#f4f4ef', P: '#41557a', p: '#33435f' }) });
}
