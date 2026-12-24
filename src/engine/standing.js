/**
 * How a colleague stands with the player, in seven steps. The team window and
 * the cast of the week's film (engine_film.js) both name them, by key.
 */
// i18n-uses: team.level.accomplice, team.level.allied, team.level.friendly, team.level.neutral
// i18n-uses: team.level.sceptical, team.level.annoyed, team.level.hates
export const LEVELS = [
    { min:   90, key: 'accomplice' },
    { min:   60, key: 'allied' },
    { min:   20, key: 'friendly' },
    { min:  -19, key: 'neutral' },
    { min:  -59, key: 'sceptical' },
    { min:  -89, key: 'annoyed' },
    { min: -100, key: 'hates' },
];
export const levelOf = (rep) => LEVELS.find(l => rep >= l.min) ?? LEVELS[3];
