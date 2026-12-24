// East Franklin Street between Blount and Person, dressed from street photos. Station = x (west to east).
// North wall faces: +u runs west to east. South wall faces: +u runs east to west.
import { M, W, K, w, coping, over, table, floors } from '../street_parts.js'; import { manor, lawnSign } from './person.js';
export const STREET = 'East Franklin Street';
export const CFG = { name: STREET, ax: [1, 0], sides: ['N', 'S'], x0: 384, x1: 496, cov: 50 };
const WB = 0xf1f0ea, picnic = (k, u, y, z, c = 0xa3683f) => { k.box(u - .9, u + .9, y + .7, y + .77, z - .38, z + .38, c, M.plank); for (const s of [-1, 1]) { k.box(u - .9, u + .9, y + .42, y + .48, z + s * .72 - .14, z + s * .72 + .14, c, M.plank); k.box(u + s * .6 - .05, u + s * .6 + .05, y, y + .7, z - .7, z + .7, c); } };
export const SPOTS = [
  // Standard: white painted brick, three words over three big openings
  { at: [445, -50], c: WB, m: M.brick, h: 4.5, rc: 0xb9b8b2, fronts: [{ at: [443.3, -36], flat: 1, bays: [['BEER', 5.2], ['+', 6.4], ['FOOD', 6.5]].map(([t, wd], i) => ({ w: wd, h: 4.7, c: WB, m: M.brick, pier: .5, shop: { h: 2.8, k: i === 1 ? 'bar' : 'food', f: i === 2 ? 0x2b2d31 : 0xf4f3ee, n: 4, door: i === 2 ? [0] : [], bulk: i === 2 ? .1 : .7, bc: WB }, aw: { flat: 1, y: 2.95, d: .7, c: 0x3a3d41 }, cap: coping(0xdddcd5), sign: [over(t, i === 1 ? 1 : 2.6, { y: 3.95, h: .95, fg: '#2b2d31' })], add(k, { um, y }) { if (i < 2) { k.box(um - wd * .36, um + wd * .36, y - .2, y + .62, .9, 1.5, 0x4a4c4f); for (let u = -wd * .3; u <= wd * .3; u += .62) k.cyl(um + u, y + .55, 1.2, .3, .22, .5, 0xa7a84a, 7); } } })) }] },
  // wine shop under a long cream awning, ice cream in gray concrete, clothes under a teal band
  { at: [466, -45], c: 0xa9a8a2, m: M.stucco, h: 4.6, rc: 0xb0afa9, fronts: [{ at: [464.5, -33.7], flat: 1, bays: [
    { w: 10, h: 5, c: 0x8a3d38, m: M.brick, shop: { h: 2.9, k: 'food', f: 0x3a2a24, n: 6, door: [3] }, aw: { y: 2.75, d: 2.4, c: 0xeddca6 }, cap: coping(0x6f302c), sign: [over('WINE AUTHORITIES', 6, { y: 4.4, h: .62, fg: '#f0dfb4' })], add(k, { u0, y, top }) { k.box(u0, u0 + .9, y, top, 0, .12, 0x2f4a3a); k.rail(u0 + 1, u0 + 6, y, 2.6, 2.6, { c: 0xf4f3ee, s: .22 }); } },
    { w: 7.6, h: 4.9, c: 0xb9b8b1, m: M.concrete, pier: 1, shop: { h: 3.1, k: 'cafe', f: 0x26282b, n: 4, door: [1] }, cap: coping(0xa5a49d), sign: [over('TWO ROOSTERS ICE CREAM', 5.6, { y: 4.05, h: .55, fg: '#2b2d31' })], add(k, { um, y }) { for (const u of [-2.6, 0, 2.6]) picnic(k, um + u, y, 4); } },
    { w: 7, h: 4.9, c: 0xb9b8b1, m: M.concrete, pier: .6, shop: { h: 3, k: 'shop', f: 0x26282b, n: 4, door: [2] }, cap: coping(0xa5a49d), add(k, { u0, u1, um, y, top }) { k.box(u0 + .5, u1 - .5, y + 3.15, top - .25, 0, .16, 0x3fb8a8); k.sign(um, y + 3.9, 4.6, .66, w('EDGE OF URGE'), .19); } }] }] },
  // cottages under the crape myrtles
  manor({ at: [421, 9], f: [420.9, .7], b: [-6.3, 6.3, -10.8, -2.4], fl: 1, fh: 3.1, y: .6, c: 0xe6dcc0, tr: 0xfaf7ee, r: 'side', rise: 3.2, rc: 0x7c8186, ch: [[3, -6, 1.6]], dr: -1.6, dc: 0x4a2a22, wn: [[-4.6, 1.2, 4.2]], p: { d: 2.4, post: 'sq', n: 5 }, wk: 4 }),
  manor({ at: [435, 14], f: [436.4, 5], b: [-6.4, 6.4, -18, -2.6], fl: 1, fh: 3.3, y: .8, c: 0xe9e2cf, tr: 0xffffff, rc: 0x5f6468, rise: 3, ch: [[2.6, -8, 1.6]], dr: 1, dc: 0x2d3b34, wn: [[-4, 4.4]], p: { d: 2.6, post: 'rd', n: 4, rise: .8 }, wk: 5 }),
  manor({ at: [450, 12], f: [450.4, 7], b: [-4.6, 4.6, -12, 0], fl: 1, fh: 3.2, y: .8, c: 0x54725f, tr: 0xf2f1ea, rc: 0x555a5e, r: 'front', rise: 3.4, orn: 'tri', ch: [[-1.6, -7, 1.5]], dr: 1.6, dc: 0x7a2f28, wn: [[-1.8]], p: { d: 2.3, post: 'sq', n: 3, rise: .7 }, wk: 5 }),
  manor({ at: [463, 12], f: [463.5, 5.3], b: [-4, 1, -14, 0], fl: 1, fh: 3, y: .5, c: 0xefe6bf, tr: 0xfbfaf4, rc: 0x6d7278, r: 'front', rise: 2.2, orn: 'one', wn: [[[-2.4, .95, 1.8], [-1.4, .95, 1.8], [-.4, .95, 1.8]]], w: [[1, 4, -14, -2.4, { fl: 1, r: 'side', rise: 1.8, wn: [[]] }]], ch: [[1.5, -8, 1.6]], p: { u0: 1, u1: 4, z: -2.4, d: 2.2, post: 'sq', n: 2, rise: .5 }, wk: 3 }),
];
export const ROWS = [[43, 'S', 415, 419, 3, 5], [43, 'S', 427, 432, 3, 5], [43, 'S', 439, 442, 3, 5], [4, 'N', 440, 494, 27, 1.2], [36, 'N', 470, 470, 1, 24], [40, 'N', 478, 478, 1, 4]];
export const EXTRAS = [
  // city farm: split rails along the walk, planted rows behind, tall grass by the drive
  ...Array.from({ length: 9 }, (_, i) => ({ side: 'N', x: 396 + i * 3.6, off: 5, draw(k, y, g) { k.box(-.08, .08, y - .3, y + 1.15, -.08, .08, 0x7a5a3e, M.plank); if (i < 8 && i !== 4) for (const h of [.45, .95]) k.bar([0, y + h, 0], [3.6, g(3.6, 0) + h, 0], .05, 0x8a6a48); } })),
  ...[401, 408, 419, 426].map((x, i) => ({ side: 'N', x, off: 8, draw(k, y, g) { for (let r = 0; r < 5; r++) { const z = -r * 2.6; k.box(-3, 3, g(0, z) - .5, g(0, z) + .16, z - .55, z + .55, 0x6b4a32); for (let u = -2.7; u < 2.8; u += .6) { const h = [.35, .9, .5, 1.3, .4][(r + i) % 5], G = g(u, z); const tall = h > 1; k.cyl(u, G + .1, z, tall ? .06 : .28, tall ? .04 : .12, h, [0x6fa83a, 0x4f8a34, 0x8bbf4a, 0x5d9438, 0x7a4f86][(r + i) % 5], 6); if (tall) { k.ball(u, G + h + .15, z, .2, 0xf2b52a, .8); k.ball(u, G + h * .5, z, .2, 0x5d9438, .7); } } } } })),
  { side: 'N', x: 413.5, off: 4.4, draw(k, y) { lawnSign(k, y, 'RALEIGH\nCITY FARM', '#26282a', '#f4f1e8', 2, 1); } },
  { side: 'N', x: 431, off: 6, draw(k, y, g) { for (let i = 0; i < 9; i++) { const u = (i % 3) * 1.1 - 1.1, z = -((i / 3) | 0) * 1.3; for (const [a, b, h] of [[0, 0, 1.8], [.3, .1, 1.4], [-.25, .25, 1.5], [.05, -.3, 1.3]]) k.cyl(u + a, g(u, z) - .1, z + b, .26, .03, h, a ? 0xc9a862 : 0xdcc486, 5); } } },
];
