// The gala: all 49 events, each read in full (German tree, 13.12.2026).
// The canteen is the hall (the bar at the counter, the DJ and the screen of
// the boss's speech in the middle, the buffet by the right wall, the dance
// floor in front), the hub is the foyer, the lounge sits by the stairwell,
// outside is the canopy at the entrance and the car park, and the toilet
// scenes are cut to the washroom behind the door by the lift (a set).
// `sits` names who sits rather than stands: the lounge's wing chair and
// sofa. `dark`: the power goes - every one of the five finales opens with
// it at 23:00. `marks`: what the opening text leaves behind for the rest
// of the evening (sim/gala.js), `walkOn`: who it brings on for its scene
// alone (sim/scene.js), `dress`: how the washroom stands for it
// (sim/places.js SET_DRESS).
// The crowd the texts describe (sales, logistics, interns) stays off the
// stage, except where a scene is about one of them: that one comes on for
// it (`walkOn`). The colleagues who are on the stage react by name.

export const STAGE_PARTY = {
  party_start: { at: 'galaStage', cast: ['wichtig'] },
  party_hub: { at: 'galaHub' },
  party_bar_1: { at: 'counter', cast: ['markus', 'kevin'], react: { 0: { markus: 'anger', kevin: 'heart' }, 1: { kevin: 'heart' }, 2: { markus: 'idea' }, 3: { kevin: 'sweat' } } },
  party_bar_2: { at: 'counter' },
  party_bar_3: { at: 'counter', cast: ['kevin'], react: { 0: { kevin: 'idea' }, 1: { kevin: 'sweat' } } },
  party_bar_4: { at: 'counter' },
  party_bar_5: { at: 'counter', react: { 1: { wichtig: '...' } } },
  party_bar_6: { at: 'counter' },
  party_bar_7: { at: 'counter', react: { 2: { chantal: '...' } } },
  party_buffet_1: { at: 'galaBuffet', cast: ['egon'], react: { 0: { egon: 'anger' }, 1: { egon: '?' }, 2: { egon: '!' } } },
  party_buffet_2: { at: 'galaBuffet', cast: ['elster'], react: { 0: { elster: 'heart' }, 1: { elster: 'anger' }, 2: { elster: '...' } } },
  party_buffet_3: { at: 'galaBuffet' },
  party_buffet_4: { at: 'galaBuffet', cast: ['kevin'] },
  party_buffet_5: { at: 'galaBuffet' },
  party_buffet_6: { at: 'galaBuffet' },
  party_buffet_7: { at: 'galaBuffet', cast: ['kevin'], react: { 0: { kevin: 'sweat' }, 1: { kevin: 'heart' } } },
  party_dance_1: { at: 'galaFloor', cast: ['chantal'], react: { 0: { chantal: 'sweat' }, 1: { chantal: '?' }, 2: { chantal: 'heart' } } },
  party_dance_2: { at: 'galaFloor', cast: ['wichtig'], react: { 0: { wichtig: 'sweat' }, 2: { wichtig: '!' } } },
  party_dance_3: { at: 'galaFloor' },
  party_dance_4: { at: 'galaFloor' },
  // "Das Licht wird gedimmt": the hall's lamps go down for the song (dim)
  party_dance_5: { at: 'galaFloor', dim: true, react: { 0: { kevin: 'sweat' }, 1: { egon: '?' } } },
  party_dance_6: { at: 'galaFloor' },
  party_dance_7: { at: 'galaFloor' },
  party_lounge_1: { at: 'galaLounge', cast: ['gabi'], sits: ['gabi'], react: { 0: { gabi: 'anger' }, 2: { gabi: 'heart' } } },
  party_lounge_2: { at: 'galaLounge', sits: ['mueller'] },
  party_lounge_3: { at: 'galaLounge' },
  party_lounge_4: { at: 'galaLounge' },
  party_lounge_5: { at: 'galaLounge' },
  party_lounge_6: { at: 'galaLounge', react: { 1: { gabi: 'note' } } },
  party_lounge_7: { at: 'galaLounge', cast: ['wichtig'], sits: ['mueller', 'wichtig'], react: { 0: { wichtig: 'note' }, 1: { wichtig: '...' }, 2: { wichtig: '...' } } },
  party_outside_1: { at: 'entrance' },
  party_outside_2: { at: 'entrance', react: { 2: { egon: '...' } } },
  // the back door falls shut, the cup kicked away: it stays shut all evening
  party_outside_3: { at: 'entrance', marks: { door: 'shut' }, weather: 'rain', react: { 0: { kevin: 'note' }, 1: { chantal: 'heart' } } },
  party_outside_4: { at: 'entrance', react: { 2: { markus: 'sweat' } } },
  party_outside_5: { at: 'entrance' },
  // "Das Glas splittert": the CFO's SUV keeps its smashed tail light
  party_outside_6: { at: 'parking', marks: { suv: 'dented' } },
  // the neighbour in his bathrobe at the fence, for this scene alone
  party_outside_7: { at: 'barrier', walkOn: ['neighbour'] },
  // the washroom, a set behind the WC door (sim/places.js SETS):
  // in the middle cabin the rhythm and the HR boss's red pumps under the door
  party_toilet_1: { at: 'washMid', dress: { busy: [1], feet: { 1: 'pumps' }, rattle: 1 } },
  // at the basin beside the salesman who stares into the mirror
  party_toilet_2: { at: 'washSink2', walkOn: ['salesman'] },
  // shut in a cabin while two gossip about him at the basins
  party_toilet_3: { at: 'washIn2', walkOn: ['gossip1', 'gossip2'] },
  // somebody in the next cabin knocks on the partition: no paper
  party_toilet_4: { at: 'washIn2', dress: { busy: [0], feet: { 0: 'shoes' }, knock: 1 } },
  // the bolt kicked off: on the bowl, the door held with a foot
  party_toilet_5: { at: 'washIn3', sits: ['mueller'], dress: { ajar: 2 } },
  // Kevin and the other apprentice in a cloud of body spray at the mirror
  party_toilet_6: { at: 'washSink2', cast: ['kevin'], walkOn: ['azubi'], dress: { haze: true }, react: { 1: { kevin: 'note' }, 2: { kevin: 'heart' } } },
  // a cabin opened on a bowl full to the brim, the paper floating on it
  party_toilet_7: { at: 'washCabins', dress: { open: 1, clogged: true } },
  party_finale_rage: { at: 'galaFloor', cast: ['wichtig'], dark: true },
  party_finale_houdini: { at: 'galaFloor', dark: true },
  party_finale_hero: { at: 'galaFloor', cast: ['chantal'], dark: true },
  party_finale_gossip: { at: 'galaLounge', cast: ['wichtig', 'elster'], dark: true },
  party_finale_standard: { at: 'galaFloor', dark: true }
};
