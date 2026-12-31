// Small things the scripts put on a table, a floor or a wall (things of
// src/staging/acts-*.js, `name@floor:x,y`), drawn as rows of letters: one
// letter, one pixel. `x` is the left edge, `y` the line it stands on.
// Rows only and no painter (art/effects.js `pic`): the tables of the staging
// are read without a canvas.
export const INKS = { O: '#1c1f2b', W: '#f4f4ef', w: '#c9cfd6', g: '#8a929c', d: '#4a5160', k: '#23262d', R: '#e0453a', r: '#a8322a', Y: '#f2c230', y: '#b98a1c', B: '#5aa9ff', b: '#2f5fa8', G: '#5fb85a', n: '#2f7a45',
  P: '#f49ac8', p: '#c0577a', N: '#6b3f24', m: '#c08a52', M: '#9a6a3a', e: '#e9dcc0', T: '#f2802b', V: '#9b6ad0', v: '#6a3f9c', C: '#8fe0ee', c: '#3f9fb8', S: '#f0c39c', L: '#5dff8a' };

export const PICS = {
  // ---------- to eat ----------
  plate: ['...OOOOO...', '.OOTTmYYOO.', 'OWWWWWWWWWO', '.OOOOOOOOO.'],
  steak: ['...OOOOOO..', '..ORrRRSRO.', '..OrRSRrRO.', 'OWWWWWWWWWO', '.OOOOOOOOO.'],
  empty: ['.OOOOOOOOO.', 'OWWWwwwWWWO', '.OOOOOOOOO.'],
  tray: ['..OOOO.OOO...', '..OTmO.OBO...', 'OOOOOOOOOOOOO', 'OwwwwwwwwwwwO', 'OOOOOOOOOOOOO'],
  tofu: ['..OOO.OOO..', '.OeeOOeeeO.', 'OWMMMMMMMWO', '.OOOOOOOOO.'],
  soup: ['OOOOOOOOO', 'OWmmmmmWO', '.OWWWWWO.', '..OOOOO..'],
  bread: ['.OOOOOO.', 'OmmmmmmO', 'OGGeeGGO', 'OMMMMMMO', '.OOOOOO.'],
  // Markus' pastrami one, and the same one two days later
  pastrami: ['.OOOOOOOO.', 'OmmNmmNmmO', 'OGGeGGeGGO', 'ORrRRrRRrO', 'OMMMMMMMMO', '.OOOOOOOO.'],
  greybread: ['..OOOOOO..', '.OgwggwgO.', 'OgdgnggwgO', 'OnnGnnGnnO', 'OddrddrddO', 'OggwggwggO', '.OOOOOOOO.'],
  doener: ['..OOOOO.', '.OGReGRO', 'OmmmmmmO', 'OWWWWWWO', '.OWWWWO.', '..OOOO..'],
  burger: ['.OOOOO.', 'OmmmmmO', 'OGYGYGO', 'ONNNNNO', 'OmmmmmO', '.OOOOO.'],
  burgerbox: ['OOOOOOOOOOOOOOOO', 'OMMMMMMMMMMMMMMO', 'OmmmmmYYYYmmmmmO', 'OmmmmYYmmYYmmmmO', 'OmmmmYmmmmYmmmmO', 'OmmmmmmmmmmmmmmO', 'OOOOOOOOOOOOOOOO'],
  pizza: ['OOOOOOOOOOOOOOOO', 'OeYRYYRYYYRYYReO', 'OmmmmmmmmmmmmmmO', 'OOOOOOOOOOOOOOOO'],
  sushi: ['.OOO.OOO.OOO.', 'OTTTOTTTORRRO', 'OWWWOWWWOWWWO', 'OOOOOOOOOOOOO', 'OkkkkkkkkkkkO', 'OOOOOOOOOOOOO'],
  salami: ['.OOOO.', 'ORRWRO', 'OWRRRO', '.OOOO.'],
  cake: ['....O.O.O....', '....Y.Y.Y....', '.OOOOOOOOOOO.', '.OnGnGnGnGnO.', '.OmmmmmmmmmO.', '.OMmMmMmMmMO.', 'OWWWWWWWWWWWO', '.OOOOOOOOOOO.'],
  // the chocolate cream cake of sq_cake_1: whole, with a piece out of it, its last piece
  torte: ['...R..R..R...', '...W..W..W...', '.OOOOOOOOOOO.', '.ONNNNNNNNNO.', '.OWWWWWWWWWO.', '.ONNNNNNNNNO.', 'OwwwwwwwwwwwO', '.OOOOOOOOOOO.'],
  tortecut: ['...R..R......', '...W..W......', '.OOOOOOOO....', '.ONNNNNNO....', '.OWWWWWWO....', '.ONNNNNNO....', 'OwwwwwwwwwwwO', '.OOOOOOOOOOO.'],
  tortelast: ['......R......', '....OOWOO....', '....ONNNO....', '....OWWWO....', '....ONNNO....', 'OwwwwwwwwwwwO', '.OOOOOOOOOOO.'],
  // the chocolate cake out of the corridor, whole and with a piece gone
  chococake: ['..ORO..ORO..ORO..', '.OWWWOOWWWOOWWWO.', '.ONNNNNNNNNNNNNO.', '.ONmNNNmNNNmNNNO.', '.OMMMMMMMMMMMMMO.', '.OeeeeeeeeeeeeeO.', '.ONNNNNNNNNNNNNO.', 'OWWWWWWWWWWWWWWWO', '.OOOOOOOOOOOOOOO.'],
  cakecut: ['.......ORO..ORO..', '......OWWWOOWWWO.', '.....ONNNNNNNNNO.', '.....ONmNNNmNNNO.', '.....OMMMMMMMMMO.', '.....OeeeeeeeeeO.', '.....ONNNNNNNNNO.', 'OWWWWWWWWWWWWWWWO', '.OOOOOOOOOOOOOOO.'],
  // the birthday cake on the reception's counter, three tiers in pink
  // icing (sq_bday_1); art/leftovers.js has it with Müller's piece cut out
  pinkcake: ['........Y...Y...Y........', '........W...W...W........', '......OOOOOOOOOOOOO......', '......OPPpPPPpPPPpO......', '......OSPSSPSSPSSPO......', '......OSSSSSSSSSSSO......', '...OOOOOOOOOOOOOOOOOOO...', '...OPPPpPPPpPPPpPPPpPO...', '...OSPSSSPSSSPSSSPSSSO...', '...OSSSSSSSSSSSSSSSSSO...', 'OOOOOOOOOOOOOOOOOOOOOOOOO', 'OPPPpPPPpPPPpPPPpPPPpPPPO', 'OPPPpPPPpPPPpPPPpPPPpPPPO', 'OSPSSSPSSSPSSSPSSSPSSSPSO', 'OSSSSSSSSSSSSSSSSSSSSSSSO', 'OOOOOOOOOOOOOOOOOOOOOOOOO', 'wwwwwwwwwwwwwwwwwwwwwwwww'],
  // raw mince, with onions for its spines and an olive for the nose
  igel: ['....W.W.W.W...', '...WpWpWpWpW..', '.OOpPpPpPpPpO.', 'OkPPOPpPpPpPpO', '.OPPPPPPPPPPPO', 'OWWWWWWWWWWWWWO', '.OOOOOOOOOOOOO.'],
  // what a kitchen has standing about
  mug: ['OOOOO.', 'ONNNOO', 'OWWWwO', 'OWWWOO', '.OOO..'],
  milk: ['..OO..', '.OWWO.', 'OWWWWO', 'OBBBBO', 'OWWWWO', 'OWBBWO', 'OWWWWO', 'OOOOOO'],
  banana: ['.....OO', 'OO..OYO', 'OYOOYYO', '.OYYYO.', '..OOO..'],
  chocolate: ['OOOOOOOOOO', 'ORRRRONmNO', 'OYYYYONNNO', 'OOOOOOOOOO'],
  chocbar: ['OOOOOOOOO', 'OWWNNmNNO', 'OWWNNmNNO', 'OOOOOOOOO'],
  chocolates: ['OOOOOOOOOOOO', 'ONOmONOmONOO', 'OONOmONOmONO', 'OOOOOOOOOOOO', 'ORRRRYYRRRRO', 'OOOOOOOOOOOO'],
  // three sachets of sweetener
  sachets: ['.OO..OO..OO.', 'OWPOOWPOOWPO', 'OWWOOWWOOWWO', '.OO..OO..OO.'],
  // the sugar tin beside the coffee things
  sugartin: ['..OO..', 'OOOOOO', 'ORRRRO', 'OWWWWO', 'OWWWWO', 'ORRRRO', 'OOOOOO'],
  cookie1: ['.OOOO.', 'OmNmmO', 'OmmmNO', '.OOOO.'],
  donut1: ['.OOOO.', 'OPPPPO', 'OPOOPO', 'OmPPmO', '.OOOO.'],
  cakeslice: ['....OOOOO..', '..OOGGGGRO.', '.OGGGGGGGO.', '.OeeeeeemO.', '.ONNNNNNNO.', '.OeeeeeemO.', 'OWWWWWWWWWO', '.OOOOOOOOO.'],
  cakeplate: ['....OOO...OOO..', '...OmNmO.OPPPO.', '..OmNNmmOPPOPPO', '..ONmmNmOmPPPmO', 'OWWWWWWWWWWWWWO', '.OOOOOOOOOOOOO.'],
  // a caterer's platter in two tiers, one piece short, and bare (sq_falle_kuchen)
  platter: ['...OOOOOOOOOOOOOOOOOOO...', '...OPPOYYONNOPPOYYONNO...', '...OmmOmmOmmOmmOmmOmmO...', '.OOOOOOOOOOOOOOOOOOOOOO..', '.OYYONNOPPOYYONNOPPOYYO..', '.OmmOmmOmmOmmOmmOmmOmmO..', 'OWWWWWWWWWWWWWWWWWWWWWWWO', '.OOOOOOOOOOOOOOOOOOOOOOO.'],
  platterone: ['...OOOOOOO..OOOOOOOOOO...', '...OPPOYYO..OPPOYYONNO...', '...OmmOmmO..OmmOmmOmmO...', '.OOOOOOOOOOOOOOOOOOOOOO..', '.OYYONNOPPOYYONNOPPOYYO..', '.OmmOmmOmmOmmOmmOmmOmmO..', 'OWWWWWWWWWWWWWWWWWWWWWWWO', '.OOOOOOOOOOOOOOOOOOOOOOO.'],
  platterbare: ['....m...M.....m....M.m...', 'OWWmWWWMWWWWWmWWWWMWWWWWO', '.OOOOOOOOOOOOOOOOOOOOOOO.'],
  loaf: ['...OOOOOO...', '..OemNmmMO..', '..OmeNNmMO..', '..OmmmNmMO..', 'OWWWWWWWWWWO', '.OOOOOOOOOO.'],
  kettle: ['..OOO....', '.OwwwO.OO', 'OwwwwwOwO', 'OwWwwwwO.', 'OwWwwwO..', 'OgggggO..', '.OOOOO...'],
  thermos: ['.OOO.', 'OrrrO', 'OOOOO', 'OwwWO', 'OwwWO', 'OWWWO', 'OWkWO', 'OWWWO', 'OwwWO', '.OOO.'],
  // Egon's own, as he carries it (figures.js prop 'thermos')
  flask: ['OOOOO', 'OwwwO', 'OwwwO', 'OnnnO', 'OGnnO', 'OGnnO', 'OGnnO', 'OnnnO', 'OOOOO'],
  bowl: ['O.........O', 'OCccccccccO', '.OccccccccO', '..OOOOOOO..'],
  smear: ['..NNNNNN.N', 'NNNNNNNNN.'],
  mugrow: ['OOOO..OOOO..OOOO..OOOO..', 'OWWOO.OBBOO.OWWOO.ORROO.', 'OWWOO.OBBOO.OWWOO.ORROO.', 'OOOO..OOOO..OOOO..OOOO..', 'MMMMMMMMMMMMMMMMMMMMMMMM'],
  teabox: ['OOOOOOOOO', 'OrrrrrrrO', 'OrYYYYYrO', 'OrWWWWWrO', 'OrrrrrrrO', 'OOOOOOOOO'],
  tealabel: ['w..', 'w..', 'RRR', 'RYR', 'RRR'],
  bag: ['.OOOOO.', 'OwWWWwO', 'OWWWWWO', 'OWBBBWO', 'OWWWWWO', 'OwWWWwO', '.OOOOO.'],
  frenchpress: ['....W....', '...WWW...', '....w....', '.OOOOOO..', '.OwBwwOOO', '.OwBwwO.O', '.OggggO.O', '.ONNNNO.O', '.ONNNNOOO', '.ONNNNO..', '.ONNNNO..', '.OOOOOO..'],
  tin: ['.OOOOOO.', 'OwwwwwwO', 'OOOOOOOO', 'OggggggO', 'OWWWWWWO', 'OWkWkkWO', 'OggggggO', '.OOOOOO.'],
  piggy: ['..OOOOOO..', '.OPPkkPPO.', 'OPOPPPPPPO', 'pPPPPPPPPO', 'OPPPPPPPPO', '.OPPPPPPO.', '..OO..OO..'],
  rock: ['..OOOO..', '.OwwWwO.', 'OwWwwgwO', 'OwwgwwgO', '.OOOOOO.'],
  barcode: ['WWWWW', 'kWkkW', 'kWkkW', 'WWWWW'],
  pinkletter: ['OOOOOOOOO', 'OpPPPPPpO', 'OPpPPPpPO', 'OPPpRpPPO', 'OPPPPPPPO', 'OOOOOOOOO'],
  wanted: ['OOOOOOOOOOO', 'OeRRRRRRReO', 'OeeeeeeeeeO', 'OeeNNNNNeeO', 'OeeNSSSNeeO', 'OeeSkSkSeeO', 'OeeSSSSSeeO', 'OeeeSrSeeeO', 'OeebbbbbeeO', 'OeeeeeeeeeO', 'OOOOOOOOOOO'],
  // Kevin's print job: Müller's face on a clown, white paint, red nose and
  // mouth, a ruff in three colours (rep_kevin_nemesis_2b)
  clownprint: ['OOOOOOOOOOO', 'OWWWWWWWWWO', 'OWTTNNNTTWO', 'OWTWWWWWTWO', 'OWWkWWWkWWO', 'OWWWWRWWWWO', 'OWWRrrrRWWO', 'OWYBYBYBYWO', 'OWWVVVVVWWO', 'OWWVVVVVWWO', 'OOOOOOOOOOO'],
  moustache: ['k...k', 'kkkkk', '.k.k.'],
  // Chantal's printout of Müller's face, as it goes on hanging there
  // (crossedFace, art/things.js), and what he paints on it
  crossface: ['OwwwOOOOOOOwwwO', 'OWWWWWWWWWWWWWO', 'OWWRNNNNNNNRWWO', 'OWNNRNNNNNRNWWO', 'OWNNNRNNNRNNNWO', 'OWNSSSRSRSSSNWO', 'OWNSSSSRSSSSNWO', 'OWWSSkRSRkSSWWO', 'OWWSSRSSSRSSWWO', 'OWWSRSrrrSRSWWO', 'OWWRSSSSSSSRWWO', 'OWWWWWWWWWWWWWO', 'OWWWWWWWWWWWWWO', 'OWdddddddddddWO', 'OWWWWWWWWWWWWWO', 'OWWWdddddddWWWO', 'OWWWWWWWWWWWWWO', 'OOOOOOOOOOOOOOO'],
  stache: ['kk.....kk', '.kkkkkkk.'],
  orgonetray: ['..ORO..OGO.....', '..RRR..GGG...C.', 'OOOOOOOOOOOOOOO', 'OTyyyyTTTTTCCTO', 'OyTTTTyTTTTTCTO', 'OOOOOOOOOOOOOOO'],
  espresso: ['OOOOOOOOOOOOOOOOOO', 'OwWWwwwwwwwwwwRGwO', 'OwwwwwwwwwwwwwwwwO', 'OOOOOOOOOOOOOOOOOO', '..OggO...OggO..Og.', 'NNNkkO.NNNkkO..Og.', '..............Og..', '..OWWO...OWWO.....', 'OOOOOOOOOOOOOOOOOO', 'OggggggggggggggggO', 'OOOOOOOOOOOOOOOOOO'],
  // what they bring to the desk, and what ends up on a wall
  stapler: ['.OOOOOOOO..', 'OrRRRRRRRO.', 'OrrrrrrrrrO', 'OOOOOOOOOOO', 'OwwwwwwwwwO', 'OOOOOOOOOOO'],
  usbstick: ['OOOO..', 'OddOOO', 'OddwwO', 'OOOOOO'],
  headset: ['...OOOOO...', '..O.....O..', '.O.......O.', 'OOO.....OOO', 'OdO.....OdO', 'OdO.....OdO', 'OOO....OOOO', '.......O...', '.....OO....'],
  // big ones for over the ears, padded in light grey (sq_kopfhoerer_fund and after)
  overears: ['...OOOOOOO...', '..OdddddddO..', '.OdOOOOOOOdO.', '.OdO.....OdO.', 'OOOOO...OOOOO', 'OdwwO...OwwdO', 'OdwwO...OwwdO', 'OdwwO...OwwdO', 'OOOOO...OOOOO'],
  // a roll of the good tape (sq_handwerker_wagen_2a)
  taperoll: ['.OOOOO.', 'OggwggO', 'OgOOOgO', 'OgO.OgO', 'OgOOOgO', 'OggwggO', '.OOOOO.'],
  icecream: ['..OOOO..', '.OmNNmO.', '.ONNNNO.', '.ONNNNO.', '.ONNNNO.', '.ONNNNO.', '.OOOOOO.', '...me...', '...me...', '...OO...'],
  parcel: ['OOOOOOOOOOOOOO', 'OmmmmeemmmmmmO', 'OmmmmeemmmmmmO', 'OMMMMeeMMMMMMO', 'OmmmmeemmWWWmO', 'OmmmmeemmWkWmO', 'OmmmmeemmWWWmO', 'OOOOOOOOOOOOOO'],
  whiskybox: ['....OOO....', '....OkO....', '....OmO....', '...OmmmO...', '...OmmmO...', '..OeeeeeO..', '..OekkkeO..', '..OeeeeeO..', '..OmmmmmO..', '..OOOOOOO..'],
  snackbox: ['..eGeO.eGeO.eGeO..', '.OeNeOOeNeOOeNeOO.', 'OOOOOOOOOOOOOOOOOO', 'OmmmmmYYYYYYmmmmmO', 'OmmmmmmmmmmmmmmmmO', 'OOOOOOOOOOOOOOOOOO'],
  // foam balls in a giveaway's carton, a cloud printed on it (cof_ball_1)
  ballbox: ['...OOO.OOO.OOO..', '..ORRROrRROrRRO.', '.OOOOOOOOOOOOOOO', 'OmMMMMMMMMMMMMmO', 'OmmmmmmWWmmmmmmO', 'OmmmmWWWWWWmmmmO', 'OmmmWWWWWWWWmmmO', 'OmmmmmmmmmmmmmmO', 'OOOOOOOOOOOOOOOO'],
  iron: ['......OOOOO...', '.....O....O...', '...OOOOOOOOO..', '..OBBBBBBBBBO.', '.OBBBBBBBBBBO.', 'OwwwwwwwwwwwwO', 'OOOOOOOOOOOOOO', 'WWWWeWWWWWWW..'],
  // the sign with a stick man falling on his nose (art/things.js slipSign),
  // and with the overalls and the broom Müller gives him
  slipsign: ['...OOOO...', 'OOOOOOOOOO', 'OYYYYYYYYO', 'OYYYYYYYYO', 'OYYYYOOYYO', 'OYYYYOOYYO', 'OYYYOOYYYO', 'OYYOOOOYYO', 'OYOYYYOYYO', 'OYOYYYOYYO', 'OYYYYYYYYO', 'OYOOOOOOYO', 'OYYYYYYYYO', 'OYrrrrrrYO', 'OYYYYYYYYO', 'OOOOOOOOOO'],
  slipegon: ['...OOOO...', 'OOOOOOOOOO', 'OYYYYYYYYO', 'OYNYYYYYYO', 'OYNYYOOYYO', 'OYNYYOOYYO', 'OYNYbbbYYO', 'OYNObbbOYO', 'OYNbbbYYYO', 'OyyyYYbYYO', 'OyyyYYYYYO', 'OYOOOOOOYO', 'OYYYYYYYYO', 'OYrrrrrrYO', 'OYYYYYYYYO', 'OOOOOOOOOO'],
  wetsign: ['...OOOO...', '...OYYO...', '..OYYYYO..', '..OYOOYO..', '..OYOOYO..', '..OYYYYO..', '.OYYOOYYO.', '.OYYYYYYO.', '.OYOYYOYO.', '.OYYYYYYO.', 'OYYYYYYYYO', 'OYYYYYYYYO', 'OyyOOOOyyO', 'OOO....OOO'],
  mocking: ['OOOOOOOOOOOOOO', 'OPPPPPPPPPPPPO', 'OPPPkNNNkPPPPO', 'OPPkNNNNNkPPPO', 'OPPSSkSkSSPPPO', 'OPPSSSSSSSPPPO', 'OPPBSrrrSPPPPO', 'OPBBSSSSSPPPPO', 'OPPBddddddPPPO', 'OPPdddddddPPPO', 'OPPPPPPPPPPPPO', 'OrrPrrrPrrPrrO', 'OPPPPPPPPPPPPO', 'OOOOOOOOOOOOOO'],
  bottleglow: ['..OOO..', '..OwO..', '.OOOOO.', '.OLLLO.', '.OLWLO.', '.OLLLO.', '.OwwwO.', '.OwwwO.', '.OwwwO.', '.OOOOO.'],
  loudspeaker: ['OOOOOOOOOOOO', 'OwwwwwwwwwwO', 'OwkwkwkwkwwO', 'OwwkwkwkwkwO', 'OwkwkwkwkwRO', 'OwwwwwwwwwwO', 'OOOOOOOOOOOO'],
  spill: ['.NNNNNNNNNN.N.', 'NNNNNNNNNNNNNN'],
  muffin: ['.OOOO.', 'OPPPPO', 'OpPPpO', '.OYYO.', '.OOOO.'],
  canapes: ['.OO.OO.OO.OO.', 'OTGOTGOTGOTGO', 'OeeOeeOeeOeeO', 'OwwwwwwwwwwwO', '.OOOOOOOOOOO.'],
  pudding: ['OOOOOOO', 'OWWWWWO', '.ONNNO.', '.ONNNO.', '..OOO..'],
  fish: ['.........O.', '.OOOOOO.OO.', 'OkwwwwwOwO.', 'OwwwwwwwOO.', '.OOOOOO.OO.'],
  chicken: ['.....OOOO..', '.OOOOwCwCO.', 'OeCeweCeweO', 'OCweCeweCeO', '.OOOOOOOOO.'],
  pot: ['....OO.....', '.OOOOOOOOO.', 'OOwwwwwwwOO', 'OOgggggggOO', '.OgggggggO.', '.OgggggggO.', '.OOOOOOOOO.'],
  beer: ['.OOOO..', 'OWWWWO.', 'OYYYYOO', 'OYyYYOO', 'OYyYYO.', '.OOOO..'],
  bottles: ['.OO...OO..', '.OO...OO..', 'OnnO.OnnO.', 'OWWO.OYYO.', 'OnnO.OnnO.', 'OnnO.OnnO.', '.OO...OO..'],
  wine: ['OOOOO', 'OrrrO', '.OrO.', '..O..', '..O..', '.OOO.'],
  cookies: ['OOOOOOOOOOOO', 'OBmNBmNBmNBO', 'OBNmBNmBNmBO', 'ObbbbbbbbbbO', 'OOOOOOOOOOOO'],
  // the fruit bowl beside the machine: empty, full, half eaten, and with the
  // wholesaler's barcode on every piece of it (cof_orgone_1, cof_orgone_barcodes)
  bowlbare: ['.OOOOOOOOOOOOOOO.', 'OddddddddddddddwO', 'OWWWWWWWWWWWWWWwO', 'OcCCCCCCCCCCCCCcO', '.OCCCCCCCCCCCCcO.', '..OcCCCCCCCCCcO..', '...OOOOOOOOOOO...'],
  bowlfull: ['......OO...OO....', '...OOORRO.OGGOOO.', '..ORRRRRROGGGGGGO', '.OORRRRRROGGGGGGO', 'OYYRRRRRROGGGGGOO', 'OYYYRRRROOGGGGOYO', 'OYYYYYOOYYYOOOYYO', 'OYYYYYYYYYYYYYYYO', 'OOYYYYYYYYYYYYOOO', 'OWWWWWWWWWWWWWWwO', 'OcCCCCCCCCCCCCCcO', '.OCCCCCCCCCCCCcO.', '..OcCCCCCCCCCcO..', '...OOOOOOOOOOO...'],
  bowlhalf: ['....OOO..........', '...ORRRO.........', '..ORRRRRO.OOOO...', '..ORRRRROOYYYYOO.', 'OOOORRROOYYYYYYOO', 'OWWWWWWWWWWWWWWwO', 'OcCCCCCCCCCCCCCcO', '.OCCCCCCCCCCCCcO.', '..OcCCCCCCCCCcO..', '...OOOOOOOOOOO...'],
  bowlcoded: ['....O............', '..OOOOO...OOOOO..', '.ORRRRROOOGGGGGO.', 'ORRRRRRROGGGGGGGO', 'ORRRRRRRROGGGGGGO', 'ORRWWWWWWWWWGGGGO', 'OYRWkWkkWkWWGGGOO', 'OYYWkWkkWkWWOOOYO', 'OYYWkWkkWkWWYYYYO', 'OYYWWWWWWWWWYYYYO', 'OOYYYYYYYYYYYYYOO', 'OWWWWWWWWWWWWWWwO', 'OcCCCCCCCCCCCCCcO', '.OCCCCCCCCCCCCcO.', '..OcCCCCCCCCCcO..', '...OOOOOOOOOOO...'],
  fruit: ['...OO.OO...', '..ORROGGO..', '.OYYROGTTO.', 'OmmmmmmmmmO', '.OMMMMMMMO.', '..OOOOOOO..'],
  popcorn: ['.OOOOO.', 'OWeWeWO', 'ORWRWRO', 'ORWRWRO', '.OWRWO.', '.OOOOO.'],
  tupper: ['OOOOOOOOO', 'OBBBBBBBO', 'OWTTmTTWO', 'OWmTTmTWO', 'OOOOOOOOO'],
  tuppers: ['OOOOOOOOO.OOOOOOOOO.OOOOOOOOO', 'OBBBBBBBO.OBBBBBBBO.OBBBBBBBO', 'OWwwwwwWO.OWwwwwwWO.OWwwwwwWO', 'OOOOOOOOO.OOOOOOOOO.OOOOOOOOO'],
  mould: ['..OOOOO..', 'OOBBBBBOO', 'OBBBBBBBO', 'OWgnGngWO', 'OWnggnGWO', 'OOOOOOOOO'],
  // the yoghurt of May 2012 in its pot, a size larger, what it does to a
  // sandwich, and the heart it makes
  yogmould: ['..GLG..', '.GLLLG.', 'OGLGLGO', 'OWLWGWO', 'OWpppWO', '.OWWWO.', '.OOOOO.'],
  yogbig: ['..GLG.GLG..', '.GLLLGLLLG.', 'GLLGLLLLGLG', '.GOLGLLGOG.', '..OWLWGWO..', '..OWpppWO..', '...OWWWO...', '...OOOOO...'],
  furbread: ['.GLG.GL.', 'GLLGGLLG', 'OLmLGmLO', 'OGGeLGGO', '.OOOOOO.'],
  furheart: ['.nn.nn.', 'nLLnLLn', 'nLGLGLn', '.nLGLn.', '..nLn..', '...n...'],
  taped: ['OOOOOOOOO', 'OgwgwgwgO', 'OwgwgwgwO', 'OgwgwgwgO', 'OOOOOOOOO'],
  beans: ['OOOOOOO', 'ONNNNNO', 'ONYYYNO', 'ONYNYNO', 'ONNNNNO', 'ONNNNNO', 'OOOOOOO'],
  thermomix: ['....OOOO.....', '...OwwwwO....', '..OgggggOO...', '..OwwwwwOO...', '..OwwwwwO....', '.OOOOOOOOO...', 'OWWWWWWWWWO..', 'OWkLLkWRWWO..', 'OOOOOOOOOOO..'],
  // the smart plug between the coffee machine and the socket, its case running
  // down the wall, and what is left of it
  smartplug: ['OOOOOOOOOO', 'OWWBBBWWWO', 'OWWBkBWWWO', 'OWWBBBWwNO', 'OWWWWwNNkO', 'OwwwNNNkkO', 'OOwNOONOOO', '.OwO.ONO..', '..O..OwO..', '......O...'],
  burntplug: ['.OOOOOOOO.', 'OkkkkNkkkO', 'OkNkRkkkkO', 'OkkkkkkNkO', 'OOkkOOkkOO', '.OkO.OkO..', '..O...O...'],
  strip: ['OOOOOOOOOOOOOO', 'OWkWkWWkWkWWRO', 'OOOOOOOOOOOOOO'],
  // ---------- of the office ----------
  paper: ['OOOOOOO', 'OWWWWWO', 'OWgggWO', 'OWWWWWO', 'OWggWWO', 'OWWWWWO', 'OOOOOOO'],
  papers: ['..OOOOOOOO', '.OWWWWWWWO', 'OWWgggggO.', 'OWWWWWWWO.', 'OOOOOOOO..'],
  pile: ['.OOOOOOOOO', 'OWWWWWWWWO', 'OwgggwwwwO', '.OWWWWWWWWO', 'OWWWWWWWWO', '.OwwwwwwwwO', 'OWWWWWWWWO', '.OOOOOOOOO'],
  folders: ['OOO.OOO.OOO', 'ORO.OBO.OYO', 'OWO.OWO.OWO', 'ORO.OBO.OYO', 'ORO.OBO.OYO', 'OOOOOOOOOOO'],
  // one of them lying flat, under whoever sits on it
  flatfolder: ['OOOOOOOOOOOOOOOOOO', 'OrRRRRRRRRRRWWWWrO', 'OeeeeeeeeeeeeeeeeO', 'OOOOOOOOOOOOOOOOOO'],
  book: ['OOOOOOOOO', 'ObbbbbbbO', 'OWWWWWWWO', 'OOOOOOOOO'],
  // 'Die 4-Stunden-Woche' flat under the monitor, where it has the perfect height
  bookFlat: ['OTTTTO', 'OWWWWO', 'OOOOOO'],
  // a thick one under a monitor's foot
  monbook: ['OOOOOOOOOOOOOO', 'ObbbbbbbbbbbbO', 'OWWwWWwWWwWWbO', 'OOOOOOOOOOOOOO'],
  envelope: ['OOOOOOOOO', 'OWgWWWgWO', 'OWWgWgWWO', 'OWWWgWWWO', 'OOOOOOOOO'],
  // the same halfway under a door, from outside
  envelopehalf: ['OWWWgWWWO', 'OWWWWWWWO', 'OOOOOOOOO'],
  letter: ['OOOOOOOOO', 'OeMeeeMeO', 'OeeMrMeeO', 'OeeeMeeeO', 'OOOOOOOOO'],
  money: ['OOOOOOOOO', 'OGGGGGGGO', 'OGnWWWnGO', 'OGGGGGGGO', 'OOOOOOOOO'],
  coins: ['..OO..', '.OYYO.', 'OOyyOO', 'OYYYYO', 'OyyyyO', '.OOOO.'],
  jar: ['.OOOOO.', 'OwwwwwO', 'OWYyYWO', 'OWyYyWO', 'OWYyYWO', '.OOOOO.'],
  laptop: ['.OOOOOOOOOOO.', '.OkkkkkkkkkO.', '.OkLLLkLLkkO.', '.OkLLkLLLkkO.', '.OkkkkkkkkkO.', 'OgwwwwwwwwwgO', 'OOOOOOOOOOOOO'],
  // his second one, without power and with it
  deadmonitor: ['OOOOOOOOOOOOOO', 'OkkkkkkkkkkkkO', 'OkddkkkkkkkkkO', 'OkdkkkkkkkkkkO', 'OkdkkkkkkkkkkO', 'OkkkkkkkkkkkkO', 'OkkkkkkkkkkkkO', 'OkkkkkkkkkkkkO', 'OkkkkkkkkkkkkO', 'OkkkkkkkkkkkkO', 'OOOOOOOOOOOOOO', '.....OggO.....', '...OOOOOOOO...'],
  secondmonitor: ['OOOOOOOOOOOOOO', 'OkkkkkkkkkkkkO', 'OkBBBBBBBBBBkO', 'OkBWWWWBWWBBkO', 'OkBBBBBBWWBBkO', 'OkBWWWBBBBBBkO', 'OkBBBBBBBBBBkO', 'OkBWWWWWWBBBkO', 'OkBBBBBBBBBBkO', 'OkkkkkkkkkkkkO', 'OOOOOOOOOOOOOO', '.....OggO.....', '...OOOOOOOO...'],
  monitor: ['OOOOOOOOOOOOOO', 'OkkkkkkkkkkkkO', 'OkBBBBBBBBBBkO', 'OkBWWWBBWBBBkO', 'OkBBBBBBWBBBkO', 'OkkkkkkkkkkkkO', 'OOOOOOOOOOOOOO', '.....OggO.....', '...OOOOOOOO...'],
  pc: ['OOOOOOOOO', 'OwwwwwwwO', 'OwkkkkkwO', 'OwwwwwwwO', 'OwwwwwGwO', 'OgggggggO', 'OwwwwwwwO', 'OgggggggO', 'OwwwwwwwO', 'OOOOOOOOO'],
  keyboard: ['OOOOOOOOOOOOOO', 'OwgwgwgwgwgwwO', 'OgwgwgwgwgwgwO', 'OOOOOOOOOOOOOO'],
  phone: ['OOOOO', 'OkkkO', 'OkBkO', 'OkBkO', 'OkkkO', 'OOOOO'],
  disks: ['OOOOOOO', 'ObwwwbO', 'ObbbbbO', 'ObWWWbO', 'OOOOOOO'],
  router: ['..O....O..', '..O....O..', 'OOOOOOOOOO', 'OddddddddO', 'OdLdLdRddO', 'OOOOOOOOOO'],
  toolbox: ['....OOOO....', '...O....O...', 'OOOOOOOOOOOO', 'ORRRRRRRRRRO', 'OrrrrYYrrrrO', 'ORRRRRRRRRRO', 'OOOOOOOOOOOO'],
  // open, with a hammer in it, and with none any more (cof_worker_1)
  toolopen: ['...OOOOO........', '...OgggO...O....', '...OOmOO..OYO...', '....OmO...OYO...', 'OOOOOmOOOOOgOOOO', 'OkkkkmkkkkkgkkkO', 'OOOOOOOOOOOOOOOO', 'ORRRRRRRRRRRRRRO', 'OrrrrrrYYrrrrrrO', 'ORRRRRRRRRRRRRRO', 'OOOOOOOOOOOOOOOO'],
  toolbare: ['...........O....', '..........OYO...', '..........OYO...', 'OOOOOOOOOOOgOOOO', 'OkkkkkkkkkkgkkkO', 'OOOOOOOOOOOOOOOO', 'ORRRRRRRRRRRRRRO', 'OrrrrrrYYrrrrrrO', 'ORRRRRRRRRRRRRRO', 'OOOOOOOOOOOOOOOO'],
  // its door swung open to the left: a roll of gauze, scissors, a gold blanket
  firstaidopen: ['OOOOOOOOOOOOOOOOOOOOO', 'OWWWGWWOkkkkkkkkkkkkO', 'OWWGGGWOkWWkkgkgkYYkO', 'OWWWGWWOkWWkkkgkkYykO', 'OWWWWWWOkkkkkRkRkkkkO', 'OwwwwwwOggggggggggggO', 'OWWWWWWOkRRkkWWWkCCkO', 'OWWWWWWOkRRkkWgWkCCkO', 'OwwwwwwOkkkkkkkkkkkkO', 'OOOOOOOOOOOOOOOOOOOOO'],
  keypad: ['OOOOOOO', 'OGGGGGO', 'OwOwOwO', 'OOOOOOO', 'OwOwOwO', 'OOOOOOO', 'OwOwOwO', 'OOOOOOO', 'OROwOGO', 'OOOOOOO'],
  firstaid: ['OOOOOOOOOOO', 'OWWWWRWWWWO', 'OWWWRRRWWWO', 'OWWWWRWWWWO', 'OwwwwwwwwwO', 'OOOOOOOOOOO'],
  camera: ['...OOO....', 'OOOOOOOOOO', 'OddOCCOdRO', 'OddOCCOddO', 'OOOOOOOOOO', '...OO.OO..', '..OO...OO.', '.OO.....OO', '.O.......O'],
  // Kevin's pink one, laid down
  pinkmic: ['.OOOO......', 'OPpPpOOOOOO', 'OpPpPOPPPPO', 'OPpPpOOOOOO', '.OOOO......'],
  mic: ['.OOO.', 'OgwgO', 'OwgwO', '.OOO.', '..O..', '..O..', '..O..', '..O..', '..O..', '..O..', '.OOO.', 'OOOOO'],
  speaker: ['OOOOOOOOOO', 'OddddddddO', 'OddOOOOddO', 'OdOgggkOdO', 'OdOgkkgOdO', 'OddOOOOddO', 'OddddddddO', 'OdOOOOOOdO', 'OdOggggOdO', 'OdOgkkgOdO', 'OdOggggOdO', 'OdOOOOOOdO', 'OddddddddO', 'OOOOOOOOOO'],
  shots: ['OOO.OOO.OOO', 'OCO.OCO.OCO', 'OCO.OCO.OCO', 'OOO.OOO.OOO'],
  // Chantal's green detox, set down
  // Kevin's petition, as its trace has it on the board (art/things.js petitionNote)
  petition: ['....R.....', 'WWWWWWWWWW', 'WRRRRRRRRW', 'WWWWWWWWWW', 'WRRRRRRWWW', 'WWWWWWWWWW', 'WbbbbbbbWW', 'WWWWWWWWWW', 'WWbbbbbbWW', 'WWWWWWWWWW', 'WbbbbbWWWW', 'WWWWWWWWWW', 'WWbbbbbbbW', 'WWWWWWWWWW'],
  smoothie: ['...n.', '...n.', 'OOnOO', 'OLLLO', 'OGGGO', 'OGGGO', 'OOOOO'],
  champagne: ['.Y..Y..Y..Y..Y.', '.Y..Y..Y..Y..Y.', 'OnOOnOOnOOnOOnO', 'OnOOnOOnOOnOOnO', 'OeOOeOOeOOeOOeO', 'OnOOnOOnOOnOOnO', 'OOOOOOOOOOOOOOO'],
  mojito: ['.G...', 'OOOOO', 'OCGCO', 'OGCGO', 'OCCCO', '.OOO.'],
  pinkdrink: ['..Y...', '..w..R', 'OOOOOO', 'OPPPPO', '.OPPO.', '..OO..', '.OOOO.'],
  melon: ['.OOOO.', 'OTTTTO', 'OTTTTO', 'ONNNNO'],
  bankcard: ['WWWWWWWWW', 'WkkkkkkkW', 'WkYYkkkkW', 'WkkkkkggW', 'WWWWWWWWW'],
  vipcard: ['OOOOOOOOO', 'OWYYYYYWO', 'OWWYYYWWO', 'OOOOOOOOO'],
  vegcard: ['OOOOOOOOO', 'OWWGGGWWO', 'OWGGGGGWO', 'OOOOOOOOO'],
  cushions: ['..OOOOOOOOO...OOOOOOOOO..', '.OVVVVVVVVVO.OTTTTTTTTTO.', 'OVVwwVVVVVVVOTTwwTTTTTTTO', 'OVVVVVVVVVVVOTTTTTTTTTTTO', 'OvVVVVVVVVVvOyTTTTTTTTTyO', '.OvvvvvvvvvO.OyyyyyyyyyO.', '..OOOOOOOOO...OOOOOOOOO..'],
  present: ['...OO.OO...', '..OYYOYYO..', 'OOOOOOOOOOO', 'ORRRRYRRRRO', 'OOOOOYOOOOO', 'ORRRRYRRRRO', 'ORRRRYRRRRO', 'ORRRRYRRRRO', 'OOOOOOOOOOO'],
  trophy: ['OOOOOOOOO', 'OYYYYYYYO', '.OYYYYYO.', '..OyyyO..', '...OyO...', '..OOOOO..', '..ONNNO..', '..OOOOO..'],
  flowers: ['..P.R.Y..', '.PYPRYYY.', '..P.R.Y..', '..nGnGn..', '...nnn...', '..OOOOO..', '..OCCCO..', '..OCCCO..', '..OOOOO..'],
  cactus: ['...OO....', '..OGGO...', 'O.OGGO.O.', 'GOOGGOOG.', 'OGGGGGGO.', '.OOGGOO..', '..OGGO...', '.OOOOOO..', '.OTTTTO..', '..OOOO...'],
  crystal: ['...OO...', '..OVWO..', '.OVVWVO.', '.OVvVWO.', 'OvVvVVVO', 'OOOOOOOO'],
  candle: ['..Y..', '.YTY.', '..O..', '.OWO.', '.OWO.', '.OWO.', 'OOOOO'],
  skull: ['.OOOOOO.', 'OWWWWWWO', 'OWkWWkWO', 'OWWkkWWO', '.OWWWWO.', '.OWOOWO.', '..OOOO..'],
  duck: ['..OOO...', '.OYkYO..', '.OYYTT..', 'OOYYO.O.', 'OYYYYYYO', 'OYYyyYYO', '.OOOOOO.'],
  bell: ['...O...', '..OYO..', '.OYYYO.', '.OYyYO.', 'OYYyYYO', 'OOOOOOO', '...O...'],
  clockface: ['..OOOOO..', '.OWWWWWO.', 'OWWWOWWWO', 'OWWWOWWWO', 'OWWWOOOWO', 'OWWWWWWWO', 'OWWWWWWWO', '.OWWWWWO.', '..OOOOO..'],
  ballot: ['.OOOOOOOOO.', 'OwwwOOOwwwO', 'OOOOOOOOOOO', 'OWWWWWWWWWO', 'OWWRRRRRWWO', 'OWWWWWWWWWO', 'OWWWWWWWWWO', 'OOOOOOOOOOO'],
  // two packs of copying paper, wrapped (rep_elster_nemesis_2b)
  copypaper: ['OOOOOOOOOOOOO', 'OWWWBBBBBWWWO', 'OwwwbbbbbwwwO', 'OOOOOOOOOOOOO', 'OWWWBBBBBWWWO', 'OwwwbbbbbwwwO', 'OOOOOOOOOOOOO'],
  // the excuses (staging/acts-excuses.js): a socket and one that is painted on the
  // wall, a pen standing upright, and the paper hung over and under
  wallsocket: ['ggggggg', 'gWWWWWg', 'gWOWOWg', 'gWWWWWg', 'ggggggg'],
  drawnsocket: ['k.kkk.k', '.......', 'k.k.k.k', '.......', 'k.kkk.k'],
  penup: ['kk', 'BB', 'BB', 'BB', 'BB', 'BB', 'WW', '.k'],
  loneshoe: ['.OOO.....', '.OgOO....', '.OddOOOO.', '.OdddddkO', 'OOOOOOOOO'],
  rollover: ['.OOOO..', 'OWWWWO.', 'OWggWWO', 'OWggWWO', 'OWWWWWO', '.OOOOWO', '....OWO', '....OWO', '....OOO'],
  rollunder: ['..OOOO.', '.OWWWWO', 'OWWggWO', 'OWWggWO', 'OWWWWWO', 'OWOOOO.', 'OWO....', 'OWO....', 'OOO....'],
  // a cloth thrown down (rep_ceo_nemesis_2b)
  rag: ['..OOOOOO...', '.OeeepeeOO.', 'OepeeeepeeO', '.OOOOOOOOO.'],
  // a mug knocked over, and the receipt lying in it (rep_elster_simple_bad_2b)
  coffeedoc: ['..OOOOOOOO..............', '..OMmMmMmO......OOOOO...', '..OmNNNNMO.....NWWWWOO..', '..OMmMNmMO...NNNWWWWOOO.', '.NOmMmMmMONNNNNNOOOOO...', 'NNNNNNNNNNNNNNNNNNNNNNN.', '.NNNNNNNNNNNNNNNNNNNNNNN'],
  bin: ['OOOOOOOOO', '.OgdgdgO.', '.OgdgdgO.', '.OgdgdgO.', '.OgdgdgO.', '.OOOOOOO.'],
  cart: ['O.............', 'OOOOOOOOOOOOOO', 'OmmmmmOeeeeeeO', 'OmmmmmOeeeeeeO', 'OOOOOOOOOOOOOO', 'O............O', 'OOOOOOOOOOOOOO', '..OO......OO..', '..OO......OO..'],
  suitcase: ['...OOOO...', '...O..O...', 'OOOOOOOOOO', 'ObbbbbbbbO', 'ObWbbbbWbO', 'ObbbbbbbbO', 'ObbbbbbbbO', 'OOOOOOOOOO'],
  // the finance chief's, as he carries it (sq_falle_tuer)
  attachecase: ['...OOOOO.....', '...O...O.....', 'OOOOOOOOOOOOO', 'ONNNNNNNNNNNO', 'ONNNNNNNNNNNO', 'ONNNNNNNNNNNO', 'ONNNNYYNNNNNO', 'ONNNNYYNNNNNO', 'ONNNNNNNNNNNO', 'ONNNNNNNNNNNO', 'ONNNNNNNNNNNO', 'OOOOOOOOOOOOO'],
  safe: ['OOOOOOOOOOOOOO', 'OggggggggggggO', 'OgOOOOOOOOOOgO', 'OgOddddddddOgO', 'OgOddOOOdddOgO', 'OgOdOYYYOddOgO', 'OgOddOOOdddOgO', 'OgOddddddddOgO', 'OgOOOOOOOOOOgO', 'OOOOOOOOOOOOOO'],
  // a battery lying on its side, its plus end to the right
  battery: ['OOOOO.', 'OkkYYO', 'OOOOO.'],
  cable: ['..OOOOO..', '.OBBBBBO.', 'OBBOOOBBO', 'OBO...OBO', 'OBBOOOBBO', '.OBBBBBO.', '..OOOOO..'],
  robot: ['....O....', '..OOOOO..', '..OCkCO..', '..OOOOO..', '.OOwwwOO.', 'OwOwLwOwO', 'O.OwwwO.O', '..OOOOO..', '..OdOdO..', '..OO.OO..'],
  vacuum: ['..OOOOOOOO..', '.OddddddddO.', 'OddddLdddddO', 'OkkkkkkkkkkO', '.OOOOOOOOOO.'],
  drone: ['OOOOO...OOOOO', '..O.......O..', '..OOOOOOOOO..', '...OddRddO...', '...OOOOOOO...', '..O.......O..'],
  watchmouse: ['...OOOOOO...', '.OOkOYYOkOO.', 'OwkOYWWYOkwO', 'OwkOYWOYOkwO', 'OwwkOYYOkwwO', '.OOOOOOOOOO.'],
  mouse: ['.......OO', '..OOOOOpO', 'OOgggggkO', '.OgggggOO', '..O.O.O..'],
  tent: ['......OO......', '.....OTTO.....', '....OTTTTO....', '...OTTkkTTO...', '..OTTkkkkTTO..', '.OTTTkkkkTTTO.', 'OTTTTkkkkTTTTO', 'OOOOOOOOOOOOOO'],
  bed: ['OO................', 'OO.OOOO...........', 'OOOWWWWOOOOOOOOOO.', 'OOOWWWWbbbbbbbbbOO', 'OOObbbbbbbbbbbbbOO', 'OOOOOOOOOOOOOOOOOO', 'OO..............OO'],
  yogamat: ['OOOOOOOOOOOOOOOOOOOOOOOOOO', 'OVVVVVVVVVVVVVVVVVVVVVVVVO', 'OOOOOOOOOOOOOOOOOOOOOOOOOO'],
  dumbbell: ['OO.......OO', 'OdO.....OdO', 'OdOOOOOOOdO', 'OdOgggggOdO', 'OdOOOOOOOdO', 'OdO.....OdO', 'OO.......OO'],
  shoes: ['.OOO...OOO.', 'ORRO..ORRO.', 'ORRROOORRRO', 'OWWWWOWWWWO', 'OOOOOOOOOOO'],
  // one gentleman's shoe, and rather chewed (sq_investigation_2b)
  loafer: ['OOOO......', 'OmMNO.....', 'OMMMNOOO..', 'ONMMMMMMO.', 'OMMMMNMMMO', 'OeeeeeeeeO', 'OOO.OOOOO.'],
  umbrella: ['....O....', '..OOOOO..', '.ORRRRRO.', 'ORRRRRRRO', 'OOOOOOOOO', '....O....', '....O....', '....O....', '...OO....'],
  scissors: ['O.....O', '.O...O.', '..O.O..', '...O...', '..O.O..', '.RR.RR.', 'R.RRR.R', '.RR.RR.'],
  longladder: Array.from({ length: 48 }, (_, i) => (i % 6 === 1 ? 'OmmmmmmmmO' : i % 6 === 2 ? 'OMMMMMMMMO' : 'Om......mO')),
  ladder: ['O......O', 'OOOOOOOO', 'O......O', 'O......O', 'OOOOOOOO', 'O......O', 'O......O', 'OOOOOOOO', 'O......O', 'O......O', 'OOOOOOOO', 'O......O', 'O......O', 'OOOOOOOO', 'O......O', 'O......O', 'OOOOOOOO', 'O......O', 'O......O', 'OOOOOOOO', 'O......O', 'O......O'],
  // the same in bare metal, for before a dark rack
  steps: ['g......g', 'gwwwwwwg', 'g......g', 'g......g', 'gwwwwwwg', 'g......g', 'g......g', 'gwwwwwwg', 'g......g', 'g......g', 'gwwwwwwg', 'g......g', 'g......g', 'gwwwwwwg', 'g......g', 'g......g', 'gwwwwwwg', 'g......g', 'g......g', 'gwwwwwwg', 'g......g', 'g......g'],
  // ---------- on the wall ----------
  kpi: ['OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO', 'OWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWO', 'OWbbbbbbbbbbWWWWWWWWWWWWWWWWWWWWRRWO', 'OWWWWWWWWWWWWWWWWWWWWWWWWWWWWWRRWWWO', 'OWggggggWWWWWWWWWWWWWWWWWWRRRRWWWWWO', 'OWWWWWWWWWWWWWWWWWWWWWWRRRWWWWWGGGWO',
    'OWggggWWWWWWWWWWWWWWWWRWWWWWBBWGGGWO', 'OWWWWWWWWWWWWWWWTTWWWRWWWWWWBBWGGGWO', 'OWggggggWWWWWWWWTTWRRRRWYYWWBBWGGGWO', 'OWWWWWWWWWWWWWWWTTWWWWWWYYWWBBWGGGWO', 'OWggggWWWWWWWWWWTTWWWWWWYYWWBBWGGGWO', 'OWWWWWWWWWWWWWWgggggggggggggggggggWO', 'OWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWO', 'OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO'],
  // a game of patience as big as a wall, and a page nobody else should see
  patience: ['OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO', 'OnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnO', 'OnWWWnBBBnnnnnnWWWnWWWnnnnnnWWWnnnnO', 'OnWRWnBBBnnnnnnWkWnWRWnnnnnnWkWnnnnO', 'OnWWWnBBBnnnnnnWWWnWWWnnnnnnWWWnnnnO', 'OnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnO', 'OnBBBnBBBnWWWnBBBnBBBnWWWnBBBnWWWnnO', 'OnWWWnBBBnWRWnWWWnBBBnWkWnBBBnWRWnnO', 'OnWkWnWWWnWWWnWRWnWWWnWWWnWWWnWWWnnO', 'OnWWWnWRWnnnnnWWWnWkWnnnnnWRWnnnnnnO', 'OnnnnnWWWnnnnnnnnnWWWnnnnnWWWnnnnnnO', 'OnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnO', 'OnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnO', 'OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO'],
  privately: ['OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO', 'OwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwRwwwO', 'OPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPO', 'OPPRRPRRPPWWWWWWWWWWPPPOOOPPPPRRPRPO', 'OPRRRRRRRPWggggggWWWPPOSSSOPPRRRRRPO', 'OPRRRRRRRPWWWWWWWWWWPPOSkSOPPRRRRRPO', 'OPPRRRRRPPWggggWWWWWPPOSSSOPPPRRRPPO', 'OPPPRRRPPPWWWWWWWWWWPPROOORPPPPRPPPO', 'OPPPPRPPPPWgggggggWWPRRRRRRRPPPPPPPO', 'OPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPO', 'OPPWWWWWWPPWWWWWWPPWWWWWWPPPPPPPPPPO', 'OPPWggggWPPWgggWWPPWggggWPPPPPPPPPPO', 'OPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPO', 'OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO'],
  pen: ['OOOOOOO', 'OBBBBYO', 'OOOOOOO'],
  postit: ['YYYYY', 'YOOYY', 'YYYYY', 'YOOOY', 'YYYYy'],
  // the one with three exclamation marks (art/things.js noteWar)
  bangnote: ['YYYYYYY', 'YRYRYRY', 'YRYRYRY', 'YYYYYYY', 'YRYRYRY', 'yyyyyyy'],
  // what is left of a laminated notice torn off the tiles: the corners
  foilRest: ['WW.......WW', 'Wg.......gW', 'W.........W', '...........', '...........', '...........', '..........W', '.........WW'],
  certificate: ['OOOOOOOOOOO', 'OyWWWWWWWyO', 'OWWgggggWWO', 'OWWWWWWWWWO', 'OWggggggWWO', 'OWWWWWWRWWO', 'OyWWWWWRWyO', 'OOOOOOOOOOO'],
  banner: ['OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO', 'OVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVO', 'OVVWVVWWWVWVWVVWWWVWWVVWWWVWVVVWWVVVVO', 'OVVWVVWVWVWVWVVWVVVWVWVWVVVWVVVVWVVVVO', 'OVVWWVWWWVVWVVVWWWVWVWVWWWVWWVVWWVVVVO', 'OvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvO', 'OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO'],
  garland: ['R...Y...B...G...P...R...Y...B...G...P...', 'RR.YYY.BBB.GGG.PPP.RRR.YYY.BBB.GGG.PPP.R', '.R..Y...B...G...P...R...Y...B...G...P...'],
  balloons: ['..OOO...OOO..', '.ORRROOOBBBO.', 'ORWRROBWBBO..', 'ORRRROBBBBO..', '.ORRO.OBBO...', '..OO...OO....', '...g...g.....', '...g..g......', '....g.g......', '.....g.......', '.....g.......'],
  heart: ['.OO.OO.', 'ORROWRO', 'ORRRRRO', '.ORRRO.', '..ORO..', '...O...'],
  // ---------- big ones ----------
  // two men on either side of eleven on a rod
  kicker: ['g....g....g....g....g....g....g...', 'OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO', 'OnnRnnnnBnnnnRnnnnBnnnnRnnnnBnnnnO', 'OnnRnnnnBnnnnRnnWnBnnnnRnnnnBnnnnO', 'OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO', 'OmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmO', 'OMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMO', 'OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO', '..OMO........................OMO..', '..OMO........................OMO..', '..OMO........................OMO..', '..OMO........................OMO..', '..OOO........................OOO..'],
  // a long table with a white cloth, and what the caterers put on it
  buffet: ['......OOOO................OOO.......OO.......', '....OOwwwwOO....OO.OO....ONRNO....OOYYOO.....', '...OwwwwwwwwO..OGROTTO..OWWWWWO..OPYPPYPO....', 'OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO', 'OWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWO', 'OWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwO', 'OWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwO', 'OWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwO', 'OWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwO', 'OWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwO', 'OWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwWWWwO', 'OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO'],
  // a stand-up figure's board: a logo, a smile and a telephone number
  rollup: ['OOOOOOOOOOOOOO', 'OVVVVVVVVVVVVO', 'OVWWVVVVVVWWVO', 'OVWVVWWWWVVWVO', 'OVVVWVVVVWVVVO', 'OVVVWVWWVWVVVO', 'OVVVWVVVVWVVVO', 'OVVVVWWWWVVVVO', 'OVVVVVVVVVVVVO', 'OWWWWWWWWWWWWO', 'OWggggggggWWWO', 'OWWWWWWWWWWWWO', 'OWgggggWWWWWWO', 'OWWWWWWWWWWWWO', 'OWggggggggggWO', 'OWWWWWWWWWWWWO', 'OWWWWRRRRWWWWO', 'OWWWWWWWWWWWWO', 'OOOOOOOOOOOOOO', '.OOOOOOOOOOOO.'],
  couch: ['.OOOOOOOOOOOOOOOOOOOOOOOO.', 'ObbbbbbbbbbbbbbbbbbbbbbbbO', 'ObBBBBBBBBBBbBBBBBBBBBBBbO', 'ObBBBBBBBBBBbBBBBBBBBBBBbO', 'ObbbbbbbbbbbbbbbbbbbbbbbbO', 'ObBBBBBBBBBBBBBBBBBBBBBBbO', 'ObbbbbbbbbbbbbbbbbbbbbbbbO', 'OOOOOOOOOOOOOOOOOOOOOOOOOO', '.OO....................OO.'],
  // ---------- what the server room has lying about ----------
  rollfoil: ['.OOOOOOOOOOOO..', 'OCWCwCWCwCwOOO.', 'OwCwCwCwCwOWWWO', 'OCWCwCWCwCOWOWO', 'OwCwCwCwCwOWWWO', 'OcwcwcwcwcwOOO.', '.OOOOOOOOOOOO..'],
  // caught by the rat, on its back
  roach: ['.O.O.O..O', 'ONNNNNOO.', 'ONMNMNNO.', '.OOOOOO..'],
  ties: ['.W..W..W....', '.WW.WW.WW.W.', 'OWWWWWWWWWWO', 'OwWWwWWwWWwO', '.OOOOOOOOOO.'],
  warmcan: ['.OOOOO.', 'OwwwwwO', 'OGGGGGO', 'OGYYYGO', 'OGGYGGO', 'OGYYYGO', 'OGGGGGO', 'OwwwwwO', '.OOOOO.'],
  firebottle: ['...OOOO...', '..OkkkkOO.', '...OOOO.kO', '..OrrrrOkO', '.OrRRRrrkO', '.OrRRRrOkO', '.OrWWWrOO.', '.OrWgWrO..', '.OrWWWrO..', '.OrRRRrO..', '.OrRRRrO..', '.OrRRRrO..', '.OrRRRrO..', '.OrrrrrO..', '.OOOOOOO..'],
  oldbottle: ['...OOOO...', '..OggggOO.', '...OOOO.gO', '..OrrrrOgO', '.OrMMMrrgO', '.OrMMMrOgO', '.OreeerOO.', '.OreOerO..', '.OreeerO..', '.OrMMMrO..', '.OrMMMrO..', '.OrrrrrO..', '.OOOOOOO..'],
  newbottle: ['...OOOO...', '..OkkkkOO.', '...OOOO.kO', '..ORRRROkO', '.ORPRRRRkO', '.ORPRRROkO', '.ORWWWROO.', '.ORWRWRO..', '.ORWWWRO..', '.ORPRRRO..', '.ORPRRRO..', '.ORPRRRO..', '.ORRRRRO..', '.ORRRRRO..', '.OOOOOOO..'],
  hammer0: ['OOOO..........', 'OggO..........', 'OggOOOOOOOOOOO', 'OggmmmmmmmmmmO', 'OggOOOOOOOOOOO', 'OOOO..........'],
  phones0: ['...OOOOO...', '..O.....O..', '.O.......O.', 'OOOO...OOOO', 'OkRO...ORkO', 'OkRO...ORkO', 'OOOO...OOOO'],
  toolcaseshut: ['.........OOOOOO.........', '........OO....OO........', 'OOOOOOOOOOOOOOOOOOOOOOOO', 'ORRRRRRRRRRRRRRRRRRRRRRO', 'ORRRRRRRRRRRRRRRRRRRRRRO', 'OrrrrrrrrrOOOOrrrrrrrrrO', 'OOOOOOOOOOOYYOOOOOOOOOOO', 'ORRRRRRRRRROORRRRRRRRRRO', 'OrrrrrrrrrrrrrrrrrrrrrrO', 'OOOOOOOOOOOOOOOOOOOOOOOO'],
  toolcase: ['.OOOOOOOOOOOOOOOOOOOOOO.', '.OkkkkkkkkkkkkkkkkkkkkO.', '.OkgkkRkkYkkwkkgkkTkkkO.', '.OkgkkRkkYkkwkkgkkTkkkO.', '.OkgkkmkkmkkwkkmkkTkkkO.', '.OkkkkkkkkkkkkkkkkkkkkO.', 'OOOOOOOOOOOOOOOOOOOOOOOO', 'ORRRRRRRRRRRRRRRRRRRRRRO', 'ORRRRRRRRRRYYRRRRRRRRRRO', 'OrrrrrrrrrrrrrrrrrrrrrrO', 'OOOOOOOOOOOOOOOOOOOOOOOO'],
  blackbox: ['OOOOOOOOOOO', 'OdddddddddO', 'OkkkkkkkkkO', 'OkkkkkkkRkO', 'OkkkkkkkkkO', 'OOOOOOOOOOO'],
  dustybox: ['...O......OO....O...', '..OBO....OwwO..OYO..', '..OBO....OwwO..OYO..', 'OOOOOOOOOOOOOOOOOOOO', 'OwwWwwwwWwwwwwwWwwwO', 'OMwMMMwwMMMMwMMMMwMO', 'OMMMMMwMMMMMMMMMMMMO', 'OOOOOOOOOOOOOOOOOOOO', 'OMMMMMMMMMMMMMMMMMMO', 'OMMMMMMMMMMMMMMMMMMO', 'OOOOOOOOOOOOOOOOOOOO'],
  greasybag: ['.OOOOOOO.', 'OmmmmmmmO', 'OeeeeeeeO', 'OeMeeeeeO', 'OeeeeMeeO', 'OeMMeMMeO', 'OMMMMeMMO', 'OeMMMMMeO', 'OMMMMMMMO', 'OOOOOOOOO'],
  crate: ['OOOOOOOOOOOOOOOOOOOO', 'OmmmmmmmmmmmmmmmmmmO', 'OMMMMMMMMMMMMMMMMMMO', 'OOOOOOOOOOOOOOOOOOOO', 'OmmmmmmmmmmmmmmmmmmO', 'OMMMMMMMMMMMMMMMMMMO', 'OOOOOOOOOOOOOOOOOOOO'],
  candy: ['O..OOOO..O', 'OPOPWPWOPO', 'OPOWPWPOPO', 'O..OOOO..O'],
  // the yellow toy Lambo Müller bought off Kevin for five euros
  lambo: ['...OOOO...', '..OBBBBO..', 'OYYYYYYYYO', 'OWYYYYYYyO', '.OkOOOOkO.'],
  toycar: ['...OOOOO....', '..OBBOBBO...', '.ORRRRRRROO.', 'ORRRRRRRRRRO', 'OYRRRRRRRRRO', '.OOkkOOOkkO.', '...kk...kk..'],
  iceblock: ['..OOOOOOOOOOOOOOOOOOOO..', '.OCWWCCCCCCCWCCCCCCCCCO.', 'OCCWCCCCCCCCWWCCCCCCCcCO', 'OCCCCCCWCCCCCCCCCCWCCccO', 'OCCCCCWWCCCCCCCCCCWWCccO', 'OCCCCCCCCCWCCCCCCCCCCccO', 'OcCCCCCCCCCCCCCCWCCCcccO', '.OccccccccccccccccccccO.', '..OOOOOOOOOOOOOOOOOOOO..'],
  acidice: ['...OOOOOOOOOOOOOOO..', '..OCWWCCYGCCCCCCCCO.', '.OCCWCCCGYYCCCCWCCcO', 'OCCCCCCCCYGCCCCWWCcO', 'OcCCCWCCCCCCYCCCCccO', '.OcccccccccccccccO..', '..OOOOOOOOOOOOOOO...'],
  mush: ['....OOO...OOO.....', '..OOmMMOOOmMMOO...', '.OmMYMMmMMMYMMmOO.', 'OMMYYMMMmMMYYMMMMO', '.OOOOOOOOOOOOOOOO.'],
  crank: ['OOOOOOOO......', 'OggggggO...OO.', 'OgOOOOgO...OmO', 'OgOwwOgO...OmO', 'OggggggOOOOOmO', 'OOOOOOOOgggO..', '.......OOOO...'],
  // the one for waste paper, blue, its lid hanging down behind
  paperbin: ['.................OOO', 'OOOOOOOOOOOOOOOOOOBO', 'OBBBBBBBBBBBBBBBBOBO', 'OOOOOOOOOOOOOOOOOOBO', '.ObBbbbbbbbbbbbbbbO.', '.ObBbbbbbbbbbbbbbbO.', '.ObBbbbbbbbbbbbbbbO.', '.ObBbbbWWWWWbbbbbbO.', '.ObBbbbWwwwWWbbbbbO.', '.ObBbbbWWWWWWbbbbbO.', '.ObBbbbWwwwwWbbbbbO.', '.ObBbbbWWWWWWbbbbbO.', '.ObBbbbbbbbbbbbbbbO.', '.ObBbbbbbbbbbbbbbbO.', '.ObBbbbbbbbbbbbbbbO.', '.OOOOOOOOOOOOOOOOOO.', '..OkkO........OkkO..', '...OO..........OO...'],
  bintall: ['..OOOOOOOOOOOOOOOO..', '.OnnnnnnnnnnnnnnnnO.', 'OGGGGGGGGGGGGGGGGGGO', 'OOOOOOOOOOOOOOOOOOOO', '.OnGnnnnnnnnnnnnnnO.', '.OnGnnnnnnnnnnnnnnO.', '.OnGnnnnnnnnnnnnnnO.', '.OnGnnnnnnnnnnnnnnO.', '.OnGnnnnnnnnnnnnnnO.', '.OnGnnWWWWWWnnnnnnO.', '.OnGnnWnnnnWnnnnnnO.', '.OnGnnWWWWWWnnnnnnO.', '.OnGnnnnnnnnnnnnnnO.', '.OnGnnnnnnnnnnnnnnO.', '.OnGnnnnnnnnnnnnnnO.', '.OnGnnnnnnnnnnnnnnO.', '.OnGnnnnnnnnnnnnnnO.', '.OnGnnnnnnnnnnnnnnO.', '.OOOOOOOOOOOOOOOOOO.', '..OkkO........OkkO..', '...OO..........OO...'],
  blackbin: ['..OOOOOOOOOOOOOOOO..', '.OkkkkkkkkkkkkkkkkO.', 'OddddddddddddddddddO', 'OOOOOOOOOOOOOOOOOOOO', '.OkdkkkkkkkkkkkkkkO.', '.OkdkkkkkkkkkkkkkkO.', '.OkdkkkkkkkkkkkkkkO.', '.OkdkkkkkkkkkkkkkkO.', '.OkdkkkkkkkkkkkkkkO.', '.OkdkkwwwwwwkkkkkkO.', '.OkdkkwkkkkwkkkkkkO.', '.OkdkkwwwwwwkkkkkkO.', '.OkdkkkkkkkkkkkkkkO.', '.OkdkkkkkkkkkkkkkkO.', '.OkdkkkkkkkkkkkkkkO.', '.OkdkkkkkkkkkkkkkkO.', '.OkdkkkkkkkkkkkkkkO.', '.OkdkkkkkkkkkkkkkkO.', '.OOOOOOOOOOOOOOOOOO.', '..OkkO........OkkO..', '...OO..........OO...'],
  fullbin: ['...WW..WWW....', '..WwwWWwwwWW..', '.WwWWwwWWwwwW.', 'OOOOOOOOOOOOOO', 'OgggggggggggdO', '.OgwggggggddO.', '.OgwggggggddO.', '.OgwggggggddO.', '..OgwggggddO..', '..OgwggggddO..', '..OgwggggddO..', '..OOOOOOOOOO..'],
  lockedbin: ['OOOOOOOOOOOOOO', 'OwgggggggggddO', 'OOOOOOOOOOOOOO', 'OgggggYYgggddO', '.OggggOYOggdO.', '.OgggYYYYggdO.', '.OgwgYOOYgddO.', '.OgwgYYYYgddO.', '..OgwggggddO..', '..OgwggggddO..', '..OgwggggddO..', '..OOOOOOOOOO..'],
  brick: ['OOOOOOOOOOOOOO', 'ObbbbbbbbbbbbO', 'OeWeWeWeWeWeWO', 'ObbbbbbbbbbbbO', 'OOOOOOOOOOOOOO'],
  screwbox: ['OOOOOOOOOO', 'OmmmmmmmmO', 'OmWWWWWWmO', 'OmWgwgwWmO', 'OmmmmmmmmO', 'OOOOOOOOOO'],
  fluff: ['...gg..g.', '.ggwwgwgg', 'ggwgwwggw', 'gwggwgwgg', '.gggwggg.'],
  oldfolder: ['OOOOOOOOO', 'OMMMMMMMO', 'OMeeeeeMO', 'OMeRRReMO', 'OMeeeeeMO', 'OMeOOOeMO', 'OMeeeeeMO', 'OMMMMMMMO', 'OMMOOOMMO', 'OMMOkOMMO', 'OMMOOOMMO', 'OMMMMMMMO', 'OMMMMMMMO', 'OOOOOOOOO'],
  tapedcase: ['.OOOOOOOOOOOOO.', '.OeeeeeeeeeeeO.', 'OgggggggggggggO', 'OgwggwgggwgggwO', 'OgggggggggggggO', 'OggwgggwggwgggO', '.OeeeeeeeeeeeO.', '.OeOOOOOOOOOeO.', '.OeeeeeeeeeeeO.', '.OeeeeeeeeGeeO.', '.OeeeeeeeeeeeO.', '.OemmmmmmmmmeO.', '.OeeeeeeeeeeeO.', '.OemmmmmmmmmeO.', '.OeeeeeeeeeeeO.', '.OemmmmmmmmmeO.', '.OeeeeeeeeeeeO.', '.OOOOOOOOOOOOO.'],
  opencase: ['.OOOOOOOOOOOOO.', '.OeeeeeeeeeeeO.', '.OekkkkkkkkkeO.', '.OOOOOOOOOOOOO.', '.OwWWWWWWWWWwO.', '.OOOOOOOOOOOOO.', '.OeeeeeeeeeeeO.', '.OeOOOOOOOOOeO.', '.OeeeeeeeeeeeO.', '.OeeeeeeeeGeeO.', '.OeeeeeeeeeeeO.', '.OemmmmmmmmmeO.', '.OeeeeeeeeeeeO.', '.OemmmmmmmmmeO.', '.OeeeeeeeeeeeO.', '.OemmmmmmmmmeO.', '.OeeeeeeeeeeeO.', '.OOOOOOOOOOOOO.'],
  cd: ['.OOOOOOO.', 'OwWCWPWwO', '.OOOOOOO.'],
  greyprinter: ['OOOOOOOOOOOOOOOOOOO', 'OWWWWWWWWWWWWWWWWWO', 'OwwwwwwwwwwwwwwwwwO', 'OwOOOOOOOOOOOOwwwGO', 'OwwwwwwwwwwwwwwwwwO', 'OgggggggggggggggggO', 'OwwwwwwwwwwwwwwwwwO', 'OwOOOOOOOOOOOOOwwwO', 'OwOWWWWWWWWWWWOwwwO', 'OwOWWWWWWWWWWWOwwwO', 'OwOOOOOOOOOOOOOwwwO', 'OwwwwwwwwwwwwwwwwwO', 'OgggggggggggggggggO', 'OwwwwwwwwwwwwwwwwwO', 'OwwwwwwwwwwwwwwwwwO', 'OwwwwwwwwwwwwwwwwwO', 'OwwwwwwwwwwwwwwwwwO', 'OwwwwwwwwwwwwwwwwwO', 'OwwwwwwwwwwwwwwwwwO', 'OgggggggggggggggggO', 'OwwwwwwwwwwwwwwwwwO', 'OwwwwwwwwwwwwwwwwwO', 'OOOOOOOOOOOOOOOOOOO'],
  greyshredder: ['OOOOOOOOOOOOOOOOOOO', 'OWWWWWWWWWWWWWWWWWO', 'OwwwwwwwwwwwwwwwwwO', 'OwOOOOOOOOOOOOwwwGO', 'OwwwwwwwwwwwwwwwwwO', 'OgggggggggggggggggO', 'OwwwwwwwwwwwwwwwwwO', 'OwOOOOOOOOOOOOOwwwO', 'OwOWkWwYWkWWwWOwwwO', 'OwOWwWkWWwYkWWOwwwO', 'OwOkWwWkWWwWkWOwwwO', 'OwOWYkWWwWkWwWOwwwO', 'OwOWWwYkWWkWWkOwwwO', 'OwOkWWwWkYWwWWOwwwO', 'OwOWwkWWwWkWWYOwwwO', 'OwOWkWYwWkWwWkOwwwO', 'OwOOOOOOOOOOOOOwwwO', 'OwwwwwwwwwwwwwwwwwO', 'OwwwwwwwwwwwwwwwwwO', 'OgggggggggggggggggO', 'OwwwwwwwwwwwwwwwwwO', 'OwwwwwwwwwwwwwwwwwO', 'OOOOOOOOOOOOOOOOOOO'],
  shredder: ['.OOOOOOOOOOOOOOO.', 'OkkkkkkkkkkkkkkkO', 'OkOOOOOOOOOOkkLkO', 'OkkkkkkkkkkkkkkkO', 'OOOOOOOOOOOOOOOOO', '.OddddddddddddkO.', '.OdWwWWwWwWWwdkO.', '.OdwWwWWwWwWWdkO.', '.OdWWwWwWWwWwdkO.', '.OdwWWwWwWwWWdkO.', '.OddddddddddddkO.', '.OOOOOOOOOOOOOOO.'],
  livetrap: ['.............OO.', '............OgO.', '...........OgO..', 'OOOOOOOOOOOOO...', 'OgwgwgwgwgwgO...', 'OwkkkkkkkkkkO...', 'OgkkYYkkkkkkOOO.', 'OwgwYYgwgwgwwwwO', 'OOOOOOOOOOOOOOOO'],
  stool: ['OOOOOOOOOOOOOOOO', 'OmmmmmmmmmmmmmmO', 'OMMMMMMMMMMMMMMO', 'OOOOOOOOOOOOOOOO', '.OM..........MO.', '.OM..........MO.', '.OM..........MO.', '.OM..........MO.', '.OM..........MO.', '.OM..........MO.', '.OM..........MO.', '.OM..........MO.', '.OM..........MO.', '.OM..........MO.', '.OM..........MO.', '.OM..........MO.', '.OM..........MO.', '.OO..........OO.'],
  carbattery: ['.RR..........kk...', '.RRO........Okk...', 'OOOOOOOOOOOOOOOO..', 'OkkkkkkkkkkkkkkO..', 'OkYYYYYYYYYYYYkO..', 'OkYOYYOOYYOYYYkORR', 'OkYYYYYYYYYYYYkO.R', 'OkkkkkkkkkkkkkkORR', 'OOOOOOOOOOOOOOOOkk'],
  oldmonitor: ['OOOOOOOOOOOOOOOOOOOO', 'OeeeeeeeeeeeeeeeeeeO', 'OeOOOOOOOOOOOOOOOOeO', 'OeOkkkkkkkkkkkkkkOeO', 'OeOkWkkkkkkkkkkkkOeO', 'OeOkWkkkkkkkkkkkkOeO', 'OeOkkkkkkkkkkkkkkOeO', 'OeOkkkkkkkkkkkkkkOeO', 'OeOkkkkkkkkkkkkkkOeO', 'OeOkkkkkkkkkkkkkkOeO', 'OeOOOOOOOOOOOOOOOOeO', 'OeeeeeeeeeeeeeemmeeO', 'OOOOOOOOOOOOOOOOOOOO', '.....OeeeeeeeeO.....', '...OOOOOOOOOOOOOO...'],
  beamer: ['..OOOOOOOOOOOO', '.OOWWWWWWWWWWO', 'OCOWWWWWWWgWgO', 'OCOWWWWWWWWWWO', '.OOwwwwwwwwwwO', '..OOOOOOOOOOOO', 'OOOOOOOOOOOOOO', 'OMMMMMMMMMMMMO', 'OOOOOOOOOOOOOO', '.OgO......OgO.', '.OgO......OgO.', '.OgO......OgO.', '.OgO......OgO.', '.OgO......OgO.', '.OOOOOOOOOOOO.', '.OMMMMMMMMMMO.', '.OOOOOOOOOOOO.', '.OgO......OgO.', '.OgO......OgO.', '.OgO......OgO.', '.OgO......OgO.', '.OOO......OOO.', '..OO......OO..'],
  overhead: ['....OOOOOOO...', '....OggggCO...', '....OOOOOOO...', '...........OO.', '...........OO.', '...........OO.', '...........OO.', '...........OO.', '...........OO.', '...........OO.', 'OOOOOOOOOOOOOO', 'OCCCCCCCCCCCdO', 'OOOOOOOOOOOOOO', 'OwwwwwwwwwwwwO', 'OwggwggwggwwwO', 'OwwwwwwwwwwwwO', 'OOOOOOOOOOOOOO'],
  chewed: ['.........kk.......', '..kkkkkkk..kkkkTY.', 'kk......k....k..TT', 'OOO.....kkkkk.....', 'OWO...............', 'OOO...............'],
  screwjar: ['.OOOOOO.', '.OggggO.', 'OOOOOOOO', 'OCwgwgCO', 'OCgwwgCO', 'OCwgwwCO', 'OCgwgwCO', 'OOOOOOOO'],
  freshtree: ['...w...', '...O...', '..OGO..', '.OGGGO.', '..OGO..', '.OGGGO.', 'OGGGGGO', '.OGGGO.', 'OGGGGGO', 'OOOMOOO', '..OMO..'],
  blankrouter: ['..O....O..', '..O....O..', 'OOOOOOOOOO', 'OwwwwwwwwO', 'OwTwwwwwwO', 'OOOOOOOOOO'],
  // what Detlef left on his desk: a mug with a football crest, a hole punch,
  // a photograph; and Frau Özdemir's notebook, lying open
  crestmug: ['OOOOOO..', 'OWWWWOOO', 'OWGGWO.O', 'OWGGWOOO', 'OWWWWO..', '.OOOO...'],
  holepunch: ['.OOOOO..', 'OddddkO.', '.OO.OkO.', 'OggggggO', 'OOOOOOOO'],
  photoframe: ['OOOOOOOO', 'OmmmmmmO', 'OmCCCCmO', 'OmCSSCmO', 'OmGRRGmO', 'OmmmmmmO', 'OOOOOOOO'],
  opennotebook: ['.OOOOO.OOOOO.', 'OWwwWWOWwwWWO', 'OWWwwWOWWwwWO', 'OOOOOOOOOOOOO'],
  // ---------- what the sidequests bring ----------
  // the boss's old throne, its leather worn; and without its rollers
  bosschair: ['......OOOOOOOOOOOO......', '....OONNNNNNNNNNNNOO....', '...ONNNNNNNNNNNNNNNNO...', '...ONmNNNNmNNmNNNNmNO...', '...ONNNNNNNNNNNNNNNNO...', '...ONNNNmNNNNNNmNNNNO...', '...ONNNNNNNNNNNNNNNNO...', '...ONmNNNNmNNmNNNNmNO...', '...ONNNNNNNNNNNNNNNNO...', '...ONNNNmNNNNNNmNNNNO...', '...ONNNNNNNNNNNNNNNNO...', '...ONmNNNNmNNmNNNNmNO...', '...ONNNNNNNNNNNNNNNNO...', '...ONNNNmNNNNNNmNNNNO...', '...ONNNNNNNNNNNNNNNNO...', '...ONNNNNNNNNNNNNNNNO...', '.OOOONNNNNNNNNNNNNNOOOO.', 'ONNNOOOOOOOOOOOOOOOONNNO', 'ONmNONNNNNNNNNNNNNNONmNO', 'ONNNONmNNNNNNNNNNmNONNNO', 'ONNNONNNNNNNNNNNNNNONNNO', 'OOOOOOOOOOOOOOOOOOOOOOOO', '..ONNNNNNNNNNNNNNNNNNO..', '..OOOOOOOOOOOOOOOOOOOO..', '..........OkkO..........', '..........OkkO..........', '......OOOOOOOOOOOO......', '....OOkOOOOkkOOOOkOO....', '...OkkO...OkkO...OkkO...', '...OOOO...OOOO...OOOO...'],
  bosschairbare: ['......OOOOOOOOOOOO......', '....OONNNNNNNNNNNNOO....', '...ONNNNNNNNNNNNNNNNO...', '...ONmNNNNmNNmNNNNmNO...', '...ONNNNNNNNNNNNNNNNO...', '...ONNNNmNNNNNNmNNNNO...', '...ONNNNNNNNNNNNNNNNO...', '...ONmNNNNmNNmNNNNmNO...', '...ONNNNNNNNNNNNNNNNO...', '...ONNNNmNNNNNNmNNNNO...', '...ONNNNNNNNNNNNNNNNO...', '...ONmNNNNmNNmNNNNmNO...', '...ONNNNNNNNNNNNNNNNO...', '...ONNNNmNNNNNNmNNNNO...', '...ONNNNNNNNNNNNNNNNO...', '...ONNNNNNNNNNNNNNNNO...', '.OOOONNNNNNNNNNNNNNOOOO.', 'ONNNOOOOOOOOOOOOOOOONNNO', 'ONmNONNNNNNNNNNNNNNONmNO', 'ONNNONmNNNNNNNNNNmNONNNO', 'ONNNONNNNNNNNNNNNNNONNNO', 'OOOOOOOOOOOOOOOOOOOOOOOO', '..ONNNNNNNNNNNNNNNNNNO..', '..OOOOOOOOOOOOOOOOOOOO..', '..........OkkO..........', '..........OkkO..........', '......OOOOOOOOOOOO......', '....OOkOOOOkkOOOOkOO....'],
  gpu: ['OOOOOOOOOOOOOO', 'OkkkkkkkkkkkkO', 'OkOOOkkkkOOOkO', 'OkOgOkkkkOgOkO', 'OkOOOkkkkOOOkO', 'OOOOOOOOOOOOOO', '.YYYYYYYYY....'],
  manual: ['OOOOOOOOOOOO', 'ObbbbbbbbbbO', 'ObWWWWWWWWbO', 'ObbbbbbbbbbO', 'OWWWWWWWWWWO', 'OOOOOOOOOOOO'],
  bubblewrap: ['OOOOOOOOOOOO', 'OWCWCWCWCWCO', 'OCWCWCWCWCWO', 'OWCWCWCWCWCO', 'OOOOOOOOOOOO'],
  mats: ['OOOOOOOOOOOO', 'OkkkRkkkkkkO', 'OOOOOOOOOOOO', 'OkkkkkkkRkkO', 'OOOOOOOOOOOO', 'OkkRkkkkkkkO', 'OOOOOOOOOOOO'],
  mat: ['OOOOOOOOOOOO', 'OkkkkRRkkkkO', 'OOOOOOOOOOOO'],
  qrstand: ['OOOOOOOOO', 'OWWWWWWWO', 'OWOOWOOWO', 'OWOWWWOWO', 'OWWOWOWWO', 'OWOOWWOWO', 'OWWWWWWWO', 'OWbbbbbWO', 'OWWWWWWWO', 'OOOOOOOOO', '...OOO...', '..OOOOO..'],
  stepchart: ['OOOOOOOOOOOOOOOO', 'OWWWWWWWWWWWWWWO', 'OWGGGGGGGGGGWWWO', 'OWWWWWWWWWWWWWWO', 'OWbbbbbbbbWWWWWO', 'OWWWWWWWWWWWWWWO', 'OWRRRRRRWWWWWWWO', 'OWWWWWWWWWWWWWWO', 'OWYYWWWWWWWWWWWO', 'OWWWWWWWWWWWWWWO', 'OOOOOOOOOOOOOOOO'],
  footprint: ['..NNN.', '.NNNNN', '......', '.NNNNN', '......', '.NNNN.', '......', '.NNN..', '......', 'NNN...', 'NNN...', 'NNN...'],
  // paper towels thrown into a basin, a heap over its rim (sq_wc_fall_1)
  towelheap: ['....OOO..OOO........', '..OOWWWOOWWWOOO.....', '.OWWwWWWWwWWWWWOO...', 'OWWWWwWWWWWwWWWWWO..', 'OWwWWWWOOWWWWWOOOOO.', '.OOOOOO..OWWwWWwWWO.', '..........OOOOOOOO..'],
  greencan: ['OOOO', 'OGGO', 'OnGO', 'OGGO', 'OnGO', 'OGGO', 'OOOO'],
  orgone: ['....O....', '...OTO...', '..OTyTO..', '..OyCyO..', '.OTyTyTO.', 'OOOOOOOOO'],
  toaster: ['.OOOOOOOOO.', 'OwwkkwkkwwO', 'OwwwwwwwwwO', 'OwgwwwwwwwO', 'OwwwwwwwwRO', 'OOOOOOOOOOO'],
  cans: ['..OOO.......', '..OGO..OOO..', '..OGO.ORRO..', 'OOOOOOORRO..', 'ORRROGGOOOOO', 'ORRROGGOBBBO', 'OOOOOOOOOOOO'],
  basket: ['..OOOOOOOOOOOOOOOOOO..', '.OPPPPPPPPPPPPPPPPPPO.', 'OMOOOOOOOOOOOOOOOOOOMO', 'OmMmMmMmMmMmMmMmMmMmmO', 'OMmMmMmMmMmMmMmMmMmMMO', '.OOOOOOOOOOOOOOOOOOOO.'],
  // ---------- the ten stories of 8.2 (staging/acts-stories.js) ----------
  // Gabi's copper pot from home, three cups turned over on the table, and one
  // left half full on the window sill
  mokka: ['.OOOOO...', '.OmmmO...', '..OmOOOOO', '.OmmmO...', 'OmYmmMO..', 'OmmmmMO..', '.OOOOO...'],
  cupsdown: ['.OO..OO..OO.', 'OWWOOWWOOWWO', 'OOOOOOOOOOOO'],
  mokkacup: ['OOOOO', 'OWNWO', '.OWO.', '.OOO.'],
  // a carrier pigeon with a ring on its foot
  pigeon: ['..OOO....', '.OgggO...', 'YOkggO...', '.OgVgOOO.', '.OgwwwwgO', '..OwwwwgO', '...OOOOO.', '...R.O...'],
  // a crate of slats, hip high, something white inside; and what is in it
  slatcrate: ['OOOOOOOOOOOOOOOOOOOO', 'OmmmmmmmmmmmmmmmmmmO', 'OMMMMMMMMMMMMMMMMMMO', 'OOOOOOOOOOOOOOOOOOOO', 'OmOWWWWOmmOWWWWWOmmO', 'OmOWWWWOmmOWWWWWOmmO', 'OMOOOOOOMMOOOOOOOMMO', 'OmmmmmmmmmmmmmmmmmmO', 'OOOOOOOOOOOOOOOOOOOO', 'OmOWWWWOmmOWWwWWOmmO',
    'OmOWWWWOmmOWwwWWOmmO', 'OMOOOOOOMMOOOOOOOMMO', 'OmmmmmmmmmmmmmmmmmmO', 'OMMMMMMMMMMMMMMMMMMO', 'OOOOOOOOOOOOOOOOOOOO'],
  bust: ['...OOOOOO...', '..OWWWWWWO..', '..OWkWWkWO..', '..OWWWwWWO..', '..OWWwwWWO..', '...OWWWWO...', '.OOOWWWWOOO.', 'OWWWWwwWWWWO', 'OWWWWwwWWWWO', 'OWWWWWwWWWWO', 'OOOOOOOOOOOO', '.OwwwwwwwwO.', '.OOOOOOOOOO.'],
  // the computing department's time capsule: a biscuit tin, soldered shut
  biscuittin: ['.OOOOOOOOOO.', 'OwwwwwwwwwwO', 'OOOOOOOOOOOO', 'ObbYbbbbYbbO', 'ObYYYbbYYYbO', 'ObbYbbbbYbbO', 'OOOOOOOOOOOO'],
  // a mug in holo pink with a face on it
  pinkmug: ['OOOOOO..', 'OPPPPOOO', 'OPSSPO.O', 'OPkkPOOO', 'OPPPPO..', '.OOOO...'],
  // the boss's box for ideas, of acrylic glass, full of slips
  ideabox: ['OOOOOOOOOOO', 'OCCCCCCCCCO', 'OCkkkkkkkCO', 'OCCCCCCCCCO', 'OCWCCWWCCCO', 'OCWWCWCWWCO', 'OCWWWWWWWCO', 'OCWwWWwWWCO', 'OCWWWWWWWCO', 'OOOOOOOOOOO'],
  // the choir's: a music stand; and what the room needs since they breathe in it
  musicstand: ['OOOOOOOOO', 'OWWWWWWWO', 'OWkkWkkWO', 'OWWWWWWWO', 'OWkWkkkWO', 'OWWWWWWWO', 'OOOOOOOOO', '....O....', '....O....', '....O....', '....O....', '....O....', '....O....', '....O....', '...OOO...', '..O.O.O..', '.O..O..O.'],
  dehumid: ['OOOOOOOOOO', 'OwwwwwwwwO', 'OwkkkkkkwO', 'OwwwwwwwwO', 'OwkkkkkkwO', 'OwwwwwwwwO', 'OwkkkkkkwO', 'OwwwwwwwwO', 'OwwwwwLwwO', 'OwwwwwwwwO', 'OOOOOOOOOO', '.O......O.'],
  // knitted in dark green, with a cable pattern
  knit: ['OOOOOOOOOOOOOO', 'OnGnnGnnGnnGnO', 'OnnGnnGnnGnnGO', 'OnGnnGnnGnnGnO', 'OnnGnnGnnGnnGO', 'OOOOOOOOOOOOOO'],
  // a white flag on every cable of a rack, and the printer they came out of
  flagrow: ['d..d..d..d..d..d..d..d.', 'WW.WW.WW.WW.WW.WW.WW.WW', 'WW.WW.WW.WW.WW.WW.WW.WW'],
  labeller: ['.OOOOOOOO.', 'OddddddddO', 'OdkkkkWWWO', 'OddddddWWO', 'OOOOOOOOOO'],
  // a clipboard left lying on the copier, its writing up
  clipflat: ['...OgO....', 'OOOOOOOOOO', 'OMWWWWWWMO', 'OOOOOOOOOO'],
  // Chantal's message, enlarged, and a ticket on two legs drawn under it
  ticketman: ['OOOOOOOOOOO', 'OWWWWWWWWWO', 'OWkkkkkkkWO', 'OWWWWWWWWWO', 'OWWOOOOOWWO', 'OWWOYYYOWWO', 'OWWOOOOOWWO', 'OWWWOWOWWWO', 'OWWWOWOWWWO', 'OWWWWWWWWWO', 'OOOOOOOOOOO'],

  // ---------- the stories told on the phone (staging/acts-chats.js) ----------
  // the bowl from the canteen, and the thumb that comes back on the boss's door
  salad: ['...OOO.OOO...', '.OOGGGOGRGOO.', 'OGGnGGGGGnGGO', 'OGRGGnGGGGGnO', 'OOOOOOOOOOOOO', 'OCCCCCCCCCCcO', '.OcCCCCCCCcO.', '..OOOOOOOOO..'],
  greasethumb: ['.yyy.', 'yYyYy', 'yyYyy', 'yYyYy', 'yyYyy', '.yyy.'],
  // Chantal's: a head with two ears for handles, a lid that fits nothing, and what dries it
  clayhead: ['.OOOOOOO.', 'OdddddddO', 'OgkggkggOOO', 'OgkggkggO.O', 'OggggggwOOO', 'OgOggOgwO..', 'OggOOggwO..', '.OggggwO...', '..OOOOO....'],
  claylid: ['...OO...', '..OggO..', 'OOOOOOOO', 'OgggggwO', '.OOOOOO.'],
  hairdryer: ['OOOOOOO.', 'ORRRRRRO', 'ORRRRRRO', 'OOOORROO', '...ORRO.', '...ORRO.', '...OOO..'],
  // the calculator that plays, with all its keys lit
  rgbcalc: ['OOOOOOOOO', 'OLLLLLLLO', 'OkkkkkkkO', 'OPkCkYkGO', 'OkkkkkkkO', 'OCkYkGkPO', 'OOOOOOOOO'],
  // two shoulders, shrugging, and nobody's face
  shrugposter: ['OOOOOOOOOOO', 'OWWWWWWWWWO', 'OWWWOOOWWWO', 'OWWWOSOWWWO', 'OSWWOOOWWSO', 'OBWWWBWWWBO', 'OBBWBBBWBBO', 'OWBBBBBBBWO', 'OWWWBBBWWWO', 'OWWWBBBWWWO', 'OOOOOOOOOOO'],
  // picture 32 of 48, printed: a sleeve at a switch
  photoprint: ['OOOOOOOOOOO', 'OWWWWWWWWWO', 'OWkkkkkkkWO', 'OWkkkkwwkWO', 'OWbbbSwwkWO', 'OWwbwSkkkWO', 'OWkkkkkkkWO', 'OWWWWWWWWWO', 'OOOOOOOOOOO'],
  wrappedbread: ['.OOOOOOOO.', 'OeeWeeeWeO', 'OekkekkkeO', 'OekkeekeeO', 'OeeeeeeeeO', '.OOOOOOOO.'],

  // ---------- the theme weeks (staging/acts-visit.js and its three sisters) ----------
  // brought along: his own chair, her case, his with the chain to the wrist, a bathrobe nobody owns
  foldchair: ['OO.........', 'OnO........', 'OnO........', 'OGO........', 'OnO........', 'OnOOOOOOOO.', 'OOnGnGnGnnO', '.OOOOOOOOO.', '..Od...dO..', '...Od.dO...', '....OdO....', '...Od.dO...', '..Od...dO..', '.OO.....OO.'],
  trolley: ['.OOOO...', '.O..O...', '.O..O...', '.O..O...', '.O..O...', 'OOOOOOOO', 'OrRrrRrO', 'OrRrrRrO', 'OrRrrRrO', 'OrRrrRrO', 'OrRrrRrO', 'OrRrrRrO', 'OOOOOOOO', '.O....O.'],
  cuffcase: ['.gOgO.....', '.O..Og....', '....O.g...', 'OOOOOOOOOO', 'OddddddddO', 'OdYddddYdO', 'OddddddddO', 'OddddddddO', 'OddddddddO', 'OOOOOOOOOO', '.O......O.'],
  bathrobe: ['..OOOOOOOO..', '.OWWBWWBWWO.', 'OWWWBWWBWWWO', 'OBBBBBBBBBBO', 'OWWWBWWBWWWO', '.OOOOOOOOOO.'],
  mugorder: ['..............OOOO.OOOO..', '........OOOO..OWWOOORROO.', 'OOOO.OOOOYYOO.OWWOOORROO.', 'OBBOOOGGOYYOO.OWWOOORROO.', 'OBBOOOGGOYYOO.OWWOOORROO.', 'OOOO.OOOOOOO..OOOO.OOOO..'],
  // two metres long, in company blue, with button eyes: against the draught
  draughtsnake: ['..OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO...', '.ObbBBbbBBbbBBbbBBbbBBbbBBbbBBbbBBbbbWWbbO..', 'ObbBBbbBBbbBBbbBBbbBBbbBBbbBBbbBBbbbbWkbbbO.', 'ObbBBbbBBbbBBbbBBbbBBbbBBbbBBbbBBbbbbbbbbRRR', '.OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO..'],
  // what the auditors must not see
  beachchair: ['...OOOOOOOOOOOOOOOO...', '..OWWBBWWBBWWBBWWBBO..', '.OWWBBWWBBWWBBWWBBWWO.', '.OmMmMmMmMmMmMmMmMmMO.', '.OmOOOOOOOOOOOOOOOOmO.', '.OMOWWBBWWBBWWBBWWOMO.', '.OmOWWBBWWBBWWBBWWOmO.', '.OMOWWBBWWBBWWBBWWOMO.', '.OmOWWBBWWBBWWBBWWOmO.', '.OMOWWBBWWBBWWBBWWOMO.', '.OmOWWBBWWBBWWBBWWOmO.', 'OOOOOOOOOOOOOOOOOOOOOO', 'OWWBBWWBBWWBBWWBBWWBBO', 'OOOOOOOOOOOOOOOOOOOOOO', 'OmMmMmMmMmMmMmMmMmMmMO', 'OMmMmMmMmMmMmMmMmMmMmO', 'OmMmMmMmMmMmMmMmMmMmMO', 'OOOOOOOOOOOOOOOOOOOOOO'],
  powdertub: ['..OOOOO..', '.OkkkkkO.', 'OOOOOOOOO', 'OYYYYYYYO', 'OYWWWWWYO', 'OYWkWkWYO', 'OYWWWWWYO', 'OYYYYYYYO', 'OYYYYYYYO', 'OOOOOOOOO'],
  parentcard: ['OOOOOOOOO', 'OPPPPPPPO', 'OPWWPWWPO', 'OPWWWWWPO', 'OPPWWWPPO', 'OPPPWPPPO', 'OPPPPPPPO', 'OOOOOOOOO'],
  desklamp: ['..OOOO...', '.OGGGGO..', 'OGGGGGGO.', 'OOOOOOOO.', '..YY.Og..', '.....Og..', '.....Og..', '...OOOOO.'],
  // out of the cartons
  cablebox: ['..OO..OO.OO...OO..', '.OkkOOggOkkOOOkkO.', 'OkOOkgOOgkOkkOOOkO', 'OkkOOkkgOOkOOkkOkO', '.OOkkOOOkkOkkOOOO.'],
  clipchain: ['OwwO.OwwO.OwwO.OwwO.OwwO.OwwO.OwwO.O', 'w.OwwO.OwwO.OwwO.OwwO.OwwO.OwwO.OwwO', 'OwwO.OwwO.OwwO.OwwO.OwwO.OwwO.OwwO.O'],
  sneakers: ['...OOO..OOO...', '.OORRO.OORRO..', 'ORRWRROORWRRO.', 'OWWWWWOOWWWWWO', '.OOOOO..OOOOO.'],
  bluetowel: ['.OOOOOOOO.', 'ObbBbbBbbO', 'ObbBbbBbbO', 'ObbBbbBbbO', '.OOOOOOOO.'],
  aquarium: ['OOOOOOOOOOOOOOOOOOOO', 'OCCCCCCCCCCCCCCCCCCO', 'OcccGccccccccccGcccO', 'OcccGGccccccccGGcccO', 'OcccGccccccccccGcccO', 'OeemeeemeeeemeeeemeO', 'OOOOOOOOOOOOOOOOOOOO'],
  catfish: ['....OOOOOO..O', '..OOddddddOOd', '.OdkdddddddO.', 'OWddggggddOOd', '.g.OOOOOOO..O'],
  cushion: ['.OO......OO.', 'OvVOOOOOOVvO', '.OVVVVVVVVO.', '.OVVvVVvVVO.', '.OVVVVVVVVO.', 'OvVOOOOOOVvO', '.OO......OO.'],
  handleless: ['OOOOO', 'OYYYO', 'OYyYO', 'OYYYO', '.OOO.'],
  worksheet: ['OOOOOOOOO', 'OeeeeeeeO', 'OekkkkkeO', 'OeeeeeeeO', 'OekkkeeeO', 'OeeeeeeeO', 'OekkkkkeO', 'OeeeerreO', 'OOOOOOOOO'],
  // what was to be saved
  giantroll: ['.....OOOOOOOOO.....', '..OOOWWWWWWWWWOOO..', '.OWWWWWOOOOOWWWWWO.', 'OWWWWWOmmmmmOWWWWWO', 'OWWWWWWOOOOOWWWWWWO', 'OwWWWWWWWWWWWWWWWwO', 'OwwwWWWWWWWWWWWwwwO', 'OWWwwwwwwwwwwwwwWWO', 'OWWWWWwWWWWWwWWWWWO', 'OWwWWWWWWwWWWWWWwWO', 'OWWWWwWWWWWWWwWWWWO', 'OWWWWWWWWwWWWWWWWWO', 'OWwWWWwWWWWWwWWWwWO', 'OwWWWWWWWWWWWWWOOOO', '.OwwWWWWWWWWWWWOWWWO', '..OOOwwwwwwwwwwOWWWO', '.....OOOOOOOOOOOwwwO', '...............OOOO.'],
  plasticpalm: ['..GG...GG..', '.GnnG.GnnG.', 'Gn..GOG..nG', '..GG.O.GG..', '.Gn..O..nG.', '.G...O...G.', '.....O.....', '...OOOOO...', '...OwwwO...', '...OwwwO...', '....OOO....'],
  raintub: ['.OOOOOOOOOOOO.', 'OBBCCBBBCCBBBO', 'OOOOOOOOOOOOOO', 'OnGnnnnnnnnGnO', 'OnGnnnnnnnnGnO', 'OggggggggggggO', 'OnGnnnnnnnnGnO', 'OnGnnnnnnnnGnO', 'OggggggggggggO', 'OnGnnnnnnnnGnO', '.OOOOOOOOOOOO.'],
  halfcookies: ['.OOO...OOO..', 'OmNmO.OmmNO.', 'OmmNO.ONmmO.', 'OOOOO.OOOOO.', 'OWWWWWWWWWWO', '.OOOOOOOOOO.'],
  finecookies: ['..OOO..OOO..', '.ONNNOONNNO.', '.ONmNOONmNO.', '..OOO..OOO..', 'OWWWWWWWWWWO', '.OOOOOOOOOO.'],
  // for the animal in the basement
  hay: ['....Y...y..Y....', '..Y.yYyYYyY.y...', '.yYYyYYyYyYYYy..', 'YYyYYYyYYYyYyYY.', 'yYYyYyYYyYYYyYyY', 'YyYYYyYyYYyYYyYy'],
};
/** How wide and how tall a picture is. */
export const picSize = p => [Math.max(...PICS[p].map(r => r.length)), PICS[p].length];
