export const WW = 900, WH = 190;

// winter: dark until eight, dark again from four
export function phase(time) { return time < 470 ? 'night' : time < 500 ? 'evening' : time < 950 ? 'day' : time < 1010 ? 'evening' : 'night'; }
