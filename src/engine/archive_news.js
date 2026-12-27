/**
 * What the archive holds, and what of it is new since the player last looked
 * (8.1). Everything counts in grades: a find has one, an achievement one per
 * difficulty - so the second star of a badge long looked at is news again.
 *
 * `archive.viewed` is a map id -> the grade seen, merged between two machines
 * by its maximum like knowledgeRead.
 */
export const GRADES = { easy: 1, normal: 2, hard: 3 };

/** The grade of an achievement; from before grades were kept it counts as easy. */
export const gradeOf = (archive, id) => GRADES[archive.achievementDiffs?.[id]] ?? 1;

/** Everything in the archive with its grade. */
export function holdings(archive) {
    const all = {};
    for (const id of archive?.items ?? []) all[id] = 1;
    for (const id of archive?.achievements ?? []) all[id] = gradeOf(archive, id);
    return all;
}

/** The ids nobody has looked at yet, or not at this grade. */
export const newsIn = (archive) => Object.entries(holdings(archive))
    .filter(([id, grade]) => grade > (archive.viewed?.[id] ?? 0)).map(([id]) => id);

/**
 * An archive from before 8.1 knows no `viewed`: all it holds is old, or a
 * career of years would open with fifty things marked as new.
 */
export const viewedOf = (archive) => archive?.viewed ?? holdings(archive);
