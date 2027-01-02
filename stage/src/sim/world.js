export const WW = 900, WH = 190;

// When it dawns, when it is day, when dusk begins and when it is dark: in
// winter dark until eight and again from four. The recorded days are always
// that; the game goes by the month (src/embed.js setMonth), or the calendar on
// the wall said June and the town had its lights on at four.
const WINTER = [470, 500, 950, 1010], BETWEEN = [430, 465, 1030, 1075], SUMMER = [380, 420, 1110, 1170];
const SUN = { hours: WINTER };
export function setSun(month = null) { SUN.hours = !month || month > 10 || month === 1 ? WINTER : month === 2 || month === 10 ? BETWEEN : SUMMER; }
/** When it is day, when dusk begins and when it is dark, this month. */
export const sunHours = () => { const [dawn, day, dusk, night] = SUN.hours; return { dawn, day, dusk, night }; };
export function phase(time) { const [dawn, day, dusk, night] = SUN.hours; return time < dawn ? 'night' : time < day ? 'evening' : time < dusk ? 'day' : time < night ? 'evening' : 'night'; }
