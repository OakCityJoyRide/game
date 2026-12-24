// East South Street east of Chavis Park, and single homes left on the longer roads around it. Homes with a street photo are matched to it; the rest follow the city's record of year, size and wall. No names, no house numbers.
import { home, street } from './house_parts.js';
import { door2, gdoor } from './left_sparts.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = street('East South Street', [1,0], [800,910], [
  home([822,2032], [824, 2022, -1.51, 3.3, 824.2, 1], { s: 'cft', fl: 2, orn: 0, n: 2, pr: 0, p: { a: -.5, b: .5, post: 'sq', rail: 0 }, pitch: .95, c: 'Sgb', rc: 'd', t: 0x2b2e33, sh: 0, ch: '', dc: 0x8a5a34, y: 's', sb: 1, sun: 0 }),
  home([832,2028], [832, 2020, -1.55, 1], { s: 'col', fl: 2, n: 3, g: [[-.24, .44, 0, .5]], p: { a: -.02, b: .5, post: 'sq', rail: 0 }, c: 'Swb', rc: 'k', t: 0x2b2e33, sh: 0, ch: '', dc: 0xa8322a, sb: 1, sun: 0 }),
  home([842,2029], [842, 2020, -1.54, 1.1], { s: 'cft', c: 'Ssg', rc: 'g', orn: 'one', n: 2, pr: 0, p: { a: -.5, b: .5, post: 'sq' }, ch: 'C.1', pitch: .85, dc: 0x8a2f2a }),
  home([852,2024], [852, 2019, -1.57, 0.4], { s: 'sq', c: 'tn', rc: 'k', d: 'h1', p: { a: -.5, b: .5, post: 'rd' }, ch: 'C.2', yd: 0 }),
  home([862,2031], [862, 2019, -1.57, 0], { s: 'cft', c: 'Sbg', rc: 'g', orn: 'pair', n: 2, p: { a: -.5, b: .5, post: 'brick' }, ch: 'C.3' }),
  home([873,2032], [873, 2019, -1.55, 0], { s: 'cft', c: 'gg', rc: 'g', orn: 'one', n: 2, p: { a: -.5, b: .5, post: 'brick' }, ch: 'C.3' }),
  home([885,2025], [885, 2017, -1.53, 0], { s: 'cft', c: 'Smi', rc: 'k', orn: 0, n: 2, pr: 0, p: { a: -.5, b: .5, post: 'tn', br: 'corner' }, ch: 'C.1', pitch: .85, dc: 0xd8a83a }),
  home([848,1989], [848, 1995, 1.68, 9], { s: 'col', fl: 1.5, n: 3, sh: 0, c: 'tb', rc: 'b', p: { a: -.02, b: .5, post: 'sq' }, ch: '', pitch: .72, dc: 0xf0eee6, g: [[-.26, .44, 'one', .5]], c2: 'Slm' }),
]);
export const EAST = street('South East Street', [0,1], [2050,2100], [
  home([729,2071], [722, 2071, -3.12, 53.1], { s: 'sq', c: 'w', rc: 'g', p: { a: -.5, b: .5, post: 'sq' }, ch: 'C.2', d: '', yd: 0 }),
]);
export const GARNER = street('Garner Road', [0,1], [2440,2580], [
  home([782,2538], [776, 2538, 3.12, 7.8], { s: 'ran', r: 'side', c: 'bb', rc: 'b', n: 4, sh: 0, e: 'hood', ch: '', pitch: .5 }),
  home([782,2552], [772, 2552, 3.13, 3.9], { s: 'ran', c: 'tb', rc: 'b', n: 4, sh: 0, e: 'hood', ch: '', yd: 0 }),
  home([736,2469], [742, 2468, -0.09, 23.2, 2469.6, 1.05], { s: 'cape', c: 'Spk', rc: 'Stb', d: '', n: 5, sh: 0, p: { a: -.5, b: .1, post: 'sq' }, ch: 'R', pitch: .5, y: 's' }),
]);
export const ROCK = street('Rock Quarry Road', [0,1], [2040,2320], [
  home([1663,2066], [1668, 2066, 0.09, 18.2], { s: 'cape', c: 'cr', rc: 'm', d: '', r: 'front', n: 2, sh: 0, e: 'none', ch: '', yd: 0, fy: .1, dr: .36, x: gdoor(-.2, 2.6) }),
  home([1922,2300], [1926, 2294, -1.02, 19.5], { s: 'ran', r: 'side', c: 'bb', rc: 'k', n: 3, sh: 0, e: 'hood', ch: '', pitch: .5 }),
]);
export const LENOIR = street('East Lenoir Street', [1,0], [1440,1490], [
  home([1463,1962], [1464, 1954, -1.53, 11.2], { s: 'ran', c: 'Slb', rc: 'k', n: 4, sh: 1, e: 'fan', dr: -.4, dc: 0xe3bf3a, ch: '', x: door2(.4, 0xe3bf3a, { hood: 0 }) }),
]);
export const BART = street('Bart Street', [1,0], [1790,1840], [
  home([1816,2109], [1812, 2107, -2.65, 9.1, 1798, 0.64], { s: 'ran', r: 'side', c: 'rb', rc: 'g', n: 4, e: 'flat', bl: 0, ch: 'R', y: 's', pitch: .5 }),
]);
export const LEWIS = street('Joe Lewis Avenue', [0,1], [2100,2150], [
  home([1844,2125], [1846, 2122, -0.79, 22.8], { s: 'cape', c: 'gg', rc: 'k', d: '', n: 5, sh: 0, p: { a: -.5, b: .1, post: 'sq' }, ch: 'C.2', pitch: .5 }),
]);
export const HAMMOND = street('Hammond Road', [0,1], [3050,3100], [
  home([301,3078], [305, 3076, -0.34, 31.8], { s: 'ran', r: 'side', c: 'rb', rc: 'k', n: 6, e: 'flat', bl: 0, ch: 'C.2', pitch: .5 }),
]);
export const WILM = street('South Wilmington Street', [0,1], [2540,2590], [
  home([138,2568], [134, 2568, -3.03, 15.3], { s: 'cape', c: 'tp', rc: 'm', d: '', r: 'front', n: 2, sh: 0, e: 'none', ch: '', yd: 0, fy: .1, dr: .36, x: gdoor(-.2, 2.6) }),
]);
