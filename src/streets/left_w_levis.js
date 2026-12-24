// Levister Court, McCauley Street and Old Manly Court: the 2014 homes south of downtown, red brick townhouses with white bay windows, small vinyl houses and the clubhouse with its raised lantern.
// Matched to street photos where they exist; Old Manly Court is picked to match its neighbors. No names, no house numbers.
import { home, street, rows, W, M } from './left_w_parts.js'; import { ward, sf, seq, slabRoof } from './saunders_parts.js'; import { foot } from './village_parts.js';
const club = ward([-46.4, 2576.9], 0xb39c80, 4.4, { own: 1, st: 13, cw: 2.8, fh: 4.4, r: { c: 0x8d979d, m: M.seam, rise: 3.4, over: 1.1 }, extra(k, e) { const [a, b, c, d] = foot(e.W, e.w).rects[0], u = (a + b) / 2, z = (c + d) / 2, y = e.top + 2.1; k.box(u - 4, u + 4, y, y + 2.6, z - 3, z + 3, W); k.box(u - 3.7, u + 3.7, y + 1, y + 2.3, z - 3.05, z + 3.05, 0x3a4b58); k.box(u - 4.05, u + 4.05, y + 1, y + 2.3, z - 2.7, z + 2.7, 0x3a4b58); k.hip(u, y + 2.6, z, 8, 6, 1.7, .8, 0x8d979d, M.seam); } }, [[[-36, 2573, -.36], seq(sf({ n: 5, s: 2.3, h: 2.7, door: 2, k: 'lobby', f: W }), slabRoof(2.8, 3.05, W, { L: 12.5, posts: 5, pc: 0xb39c80 }))]]);
const S = street('Levister Court', [1,0], [-190,-30], [
  home([-166,2661.8], [-164.6,2665.5,1.21,5.3,NaN,1], { s: 'ran', r: 'hip', c: 'rb', rc: 'g', sh: 0, n: 6, p: { a: -.2, b: .25, post: 'sq', d: 1.8 }, dr: .05, ch: '' }),
  home([-144.1,2698.2], [-145.1,2695.6,-1.92,18.4,NaN,1], { s: 'col', r: 'front', c: 'cr', rc: 'g', sh: 1, n: 3, fl: 2, orn: 'vent', p: { a: -.5, b: .1, post: 'sq', d: 1.7 }, dr: -.2, ch: '' }),
  home([-133.5,2683.8], [-134.9,2680.1,-1.94,7.8,NaN,1], { s: 'col', r: 'front', c: 'w', rc: 'k', sh: 1, n: 2, fl: 2, orn: 'vent', p: { a: -.1, b: .5, post: 'sq', d: 1.7 }, dr: .22, ch: '' }),
  club,
]);
export const { CFG, SPOTS, ROWS, EXTRAS } = S;
export const MCCAULEY = street('McCauley Street', [0,1], [2655,2735], [
  rows([-91.1,2713.1], [-95.1,2713,-3.12,10.1], [{ c: 'rb', b: 1, p: 1, g: 1 }, { c: 'rb', p: 1, b: 1, dc: 0x7a3028 }, { c: 'rb', b: 1, p: 1, g: 1 }], { rc: 'g', bb: 1 }),
  rows([-86.9,2668.5], [-90.3,2666.4,-2.58,11.7], [{ c: 'tr', b: 1, p: 1, g: 1 }, { c: 'tr', b: 1, p: 1, dc: 0x2f5a48 }, { c: 'tr', b: 1, p: 1, g: 1 }], { rc: 'g' }),
]);
export const MANLY = street('Old Manly Court', [1,0], [-80,0], [
  rows([-50.7,2724], [-49.5,2720.2,-1.26,6.5], [{ c: 'rb', b: 1, p: 1, g: 1 }, { c: 'rb', b: 1, p: 1, dc: 0x2f5a48 }, { c: 'rb', b: 1, p: 1, g: 1, dc: 0x7a3028 }], { rc: 'k' }),
  rows([-24.5,2731.4], [-23.3,2727.6,-1.27,7.1], [{ c: 'tr', b: 1, p: 1, g: 1, dc: 0x7a3028 }, { c: 'tr', b: 1, p: 1 }, { c: 'tr', b: 1, p: 1, g: 1 }], { rc: 'g', bb: 1 }),
]);
