// Writes tools/bench/out/cases.json: the Node log of each case, for tools/bench/compare.html.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const DEMO = { path_kevin_hack_help: 0, path_elevator_tech: 0, path_leak_bucket: 0, path_plant_coffee: 0, path_fire_rain: 0, path_fridge_wifi: 1, path_printer_lie: 1, path_dog_secret: 1, path_karton_kult: 2, path_mold_civ: 2, path_spill_warn: 2, path_overheat_dyson: 2, path_gossip_caught: 2, path_revolte_hammer: 3, path_elster_audit: 3 };
const flagArg = Object.entries(DEMO).map(([f, w]) => `${f}:${w + 1}`).join(',');
const cases = [];
for (const seed of [1, 2, 3]) cases.push({ page: 'monday', hash: `#seed=${seed}`, day: 0, seed, flags: '' });
for (const day of [1, 2, 3, 4]) for (const seed of [1, 2]) cases.push({ page: 'week', hash: `#d=${day}&s=1&seed=${seed}`, day, seed, flags: flagArg });
for (const c of cases) c.log = JSON.parse(execFileSync('node', ['tools/bench/day.mjs', String(c.day), String(c.seed), c.flags], { encoding: 'utf8' }));
writeFileSync('tools/bench/out/cases.json', JSON.stringify(cases));
console.log(cases.length, 'cases,', cases.reduce((n, c) => n + c.log.length, 0), 'log lines');
