import egon from './egon.js';
import elster from './elster.js';
import gabi from './gabi.js';
import markus from './markus.js';
import chantal from './chantal.js';
import wichtig from './wichtig.js';
import kevin from './kevin.js';
import lena from './lena.js';
import koch from './koch.js';
import torben from './torben.js';
import tobias from './tobias.js';
import clerk1 from './clerk1.js';
import clerk2 from './clerk2.js';
import hrclerk from './hrclerk.js';

// The people of the house who have a life of their own (sim/lives.js), by
// their stage id. A new one is a file in this folder and a line here, its
// words in text/de.js and text/en.js (life.<id>.<name>), and
// tools/bench/lives.test.mjs holds the rest.
export const LIVES = Object.fromEntries([egon, elster, gabi, markus, chantal, wichtig, kevin, lena, koch, torben, tobias, clerk1, clerk2, hrclerk].map(l => [l.id, l]));
