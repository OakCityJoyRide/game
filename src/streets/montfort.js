// Two of Raleigh's oldest houses. Montfort Hall (1858), William Boylan's red-brick Italianate villa behind its iron fence at the top of Boylan Heights, now a small hotel; and the Joel Lane Museum House (about 1769) with its steep gambrel roof, garden and picket fence.
import { M, W } from '../street_parts.js'; import { mass, porch, pane, gab, chim, hedge, walk, marker, lawnSign } from './person.js'; import { home } from './boylan_parts.js';
const RB = 0x9c5442, CREAM = 0xe9dfc2, BARN = 0x7c3630, SHK = 0x6b5443, OLD = 0x8a4a3a, LAP = M.lap;
const montfort = { at: [-1004, 1488], own: 1, yard: 0, h: 0, hvac: 0, fronts: [{ at: [-992, 1487.9, .04], flat: 1, bays: [] }], add(k, e) {
  const y = e.base + .75, o = { c: RB, m: M.brick, fc: 0xb9ab97, fm: M.stone, st: 18, fh: 3.9, tr: W, rc: 0x5a6064, rm: M.seam, ov: .95, bk: 1, hd: 1, ar: 1, gc: RB }, w = (u, h = 2.3) => [u, 1.05, h, 1];
  mass(k, y, [-10.6, 8, -25.2, -13.5], { ...o, hh: 6.9, rise: 1.5, bk: 0 });
  const R = mass(k, y, [-8.6, 8.5, -14.5, -2.2], { ...o, rise: 1.7, wn: [[w(-6.9, 2.6), w(-4.9, 2.6), w(4.9, 2.6), w(6.9, 2.6)], [w(-6.9), w(-4.9), w(4.9), w(6.9)]] });
  const P = mass(k, y, [-3.7, 3.7, -7, 0], { ...o, r: 'front', rise: 1.7, wn: [[], []], orn: 0 });
  // front pavilion: triple arched window over the door, round window in the gable, stone belt
  for (const [u, wd, h] of [[-1.25, .85, 2.1], [0, 1.15, 2.7], [1.25, .85, 2.1]]) pane(k, [0, 0], [1, 0], u, y + 4.75, wd, h, { a: 1, t: W, b: .14 }); for (const s of [-1, 1]) pane(k, [0, 0], [1, 0], s * 2.75, y + .7, .95, 2.4, { a: 1, t: W });
  k.box(-3.78, 3.78, y + 3.95, y + 4.2, -.05, .12, W); const ry = P.y1 + .85; for (const [r, z, c] of [[.62, .06, W], [.46, .09, 0x2b333a]]) k.poly(Array.from({ length: 12 }, (_, i) => [Math.cos(i * .5236) * r, ry + Math.sin(i * .5236) * r, z]), c); for (const a of [0, 1]) k.box(a ? -.03 : -.46, a ? .03 : .46, a ? ry - .46 : ry - .03, a ? ry + .46 : ry + .03, .09, .11, W);
  k.box(-1.05, 1.05, y, y + 3.05, -.02, .07, W); for (const s of [-1, 1]) { k.box(s * .42 - .38, s * .42 + .38, y + .04, y + 2.3, .07, .13, 0x4a2c20); k.glass(s * .42 - .22, s * .42 + .22, y + 1, y + 2.1, .14, 'win', y); } k.glass(-.85, .85, y + 2.42, y + 2.92, .1, 'lobby', y);
  for (const u of [-8.6, 8.5]) k.box(u - .16, u + .16, y, R.y1, -2.36, -2.1, 0xb9ab97, M.stone);
  // cupola over the rotunda, chimneys
  const cy = R.y1 + 1.5; k.box(-1.9, 1.9, cy - .4, cy + 1.5, -10.3, -6.5, W); for (const u of [-1.1, 0, 1.1]) pane(k, [0, -6.5], [1, 0], u, cy + .3, .6, .95, { a: 1, t: W }); for (const s of [0, 1]) for (const v of [-1.1, 0, 1.1]) pane(k, [s ? 1.9 : -1.9, -8.4], [0, s ? -1 : 1], v, cy + .3, .6, .95, { a: 1, t: W }); k.box(-2.3, 2.3, cy + 1.5, cy + 1.68, -10.7, -6.1, W); k.hip(0, cy + 1.68, -8.4, 4.4, 4.4, .8, .1, 0x5a6064, M.seam);
  for (const [u, z] of [[-6.6, -6], [6.5, -6], [-6.6, -11.5], [6.5, -11.5], [-7.6, -20], [5, -20]]) chim(k, u, z, y + 7, z < -15 ? y + 10.6 : R.y1 + 2.6, OLD, 1);
  // the deep white porch added around 1900
  porch(k, e, y, [-8.6, 8.5, -14.5, -2.2], { d: 5, n: 7, post: 'rd', h: 3.2, rise: .5, step: 0, sw: 3.2, g: [0, 4.2, 1.1, 0], hr: 0x24272c }, { fh: 3.9, tr: W, rc: 0x5a6064, rm: M.seam, fc: 0xb9ab97, fm: M.stone, wk: 34, ww: 2.2, wc: 0xb0604c, wm: M.paver, c: RB });
  for (const s of [-1, 1]) { hedge(k, s * 5.5 - 2.9, s * 5.5 + 2.9, e.g(s * 5, 4), 4.6, .95, 1); for (const z of [9, 19]) { k.cyl(s * 2.4, e.g(s * 2.4, z) - .3, z, .07, .05, 2.7, 0x1d1f22, 6); k.glow(s * 2.4, e.g(s * 2.4, z) + 2.45, z, .3, .45, .3, 0xffe2a4); k.box(s * 2.4 - .22, s * 2.4 + .22, e.g(s * 2.4, z) + 2.9, e.g(s * 2.4, z) + 3, z - .22, z + .22, 0x1d1f22); } }
} };
const lane = { at: [-977.5, 1240], own: 1, yard: 0, h: 0, hvac: 0, fronts: [{ at: [-977.7, 1243.1, 1.61], flat: 1, bays: [] }], add(k, e) {
  const y = e.base + .55, U = 5.45, D = 8.4, yE = y + 2.75, yK = yE + 2.75, yR = yK + 1.05, T = CREAM, f = .32, zk = 1.75;
  mass(k, y, [-U, U, -D, 0], { c: BARN, m: LAP, fl: 1, fh: 2.7, hh: 2.4, st: 13, r: 'flat', ov: .02, tr: T, fc: 0x9a8f80, fm: M.stone, wn: [[]] });
  // gambrel: steep shingled slopes front and back, a shallow cap above, clapboard ends
  const q = (P, c, m) => k.poly(P, c, m); for (const s of [0, 1]) { const Z = (z) => s ? -D - z : z, F = (P) => q(s ? P.reverse() : P, SHK, M.shake); F([[-U - f, yE - .15, Z(.4)], [U + f, yE - .15, Z(.4)], [U + f, yK, Z(-zk)], [-U - f, yK, Z(-zk)]]); F([[-U - f, yK, Z(-zk)], [U + f, yK, Z(-zk)], [U + f, yR, -D / 2], [-U - f, yR, -D / 2]]); k.box(-U - f, U + f, yE - .32, yE - .12, s ? -D - .42 : .1, s ? -D - .1 : .42, T); }
  for (const s of [-1, 1]) { const u = s * U, P = [[u, yE - .3, .05], [u, yE, 0], [u, yK, -zk], [u, yR - .02, -D / 2], [u, yK, -D + zk], [u, yE, -D], [u, yE - .3, -D]]; q(s > 0 ? P.reverse().map((p) => p) : P, BARN, LAP); const x = s * (U + f); for (const [a, b] of [[[yE - .15, .4], [yK, -zk]], [[yK, -zk], [yR, -D / 2]], [[yR, -D / 2], [yK, -D + zk]], [[yK, -D + zk], [yE - .15, -D - .4]]]) k.bar([x, a[0] - .08, a[1]], [x, b[0] - .08, b[1]], .09, T);
    // big stepped brick chimney on each end
    const c = s * (U + .5), z = -D / 2; k.box(c - .5, c + .5, y - 1.5, y + 3.2, z - 1.25, z + 1.25, OLD, M.oldBrick); k.box(c - .5, c + .5, y + 3.2, y + 4, z - .95, z + .95, OLD, M.oldBrick); k.box(c - .46, c + .46, y + 4, yR + 1.25, z - .6, z + .6, OLD, M.oldBrick); k.box(c - .56, c + .56, yR + .85, yR + 1.08, z - .7, z + .7, 0x74392c, M.oldBrick); for (const v of [-2.9, 2.9]) pane(k, [u, -D / 2], [0, -s], v, y + .8, .8, 1.35, { t: T }); }
  // shuttered windows, door, three dormers
  const O = [0, 0], A = [1, 0]; for (const u of [-3.9, 3.9]) pane(k, O, A, u, y + .75, 1, 1.5, { t: T, s: T }); for (const s of [0, 1]) for (const u of [-3.4, 0, 3.4]) { const z = s ? -D + .75 : -.75, v = (p) => s ? 2 * z - p : p, y2 = yE + .55; k.box(u - .68, u + .68, y2, y2 + 1.35, Math.min(z, v(z - 1.6)), Math.max(z, v(z - 1.6)), BARN, LAP); if (!s) { pane(k, [0, z], A, u, y2 + .15, .72, 1.05, { t: T }); k.gable(u, y2 + 1.35, 1.45, 1.7, .6, z, SHK, BARN, { over: .16, m: M.shake }); } else k.gable(u, y2 + 1.35, 1.45, 1.7, .6, z + 1.7, SHK, BARN, { over: .16, m: M.shake }); }
  k.box(-.72, .72, y, y + 2.55, -.02, .07, T); k.box(-.5, .5, y + .04, y + 2.05, .07, .12, T); k.quad(-.42, .42, y + .15, y + 1, .125, 0xd8ccab); k.quad(-.42, .42, y + 1.12, y + 1.95, .125, 0xd8ccab); k.glass(-.5, .5, y + 2.12, y + 2.45, .1, 'win', y);
  // pedimented portico on four slim posts, back stoop to match
  porch(k, e, y, [-U, U, -D, 0], { u0: -2, u1: 2, d: 2.2, n: 3, post: 'sq', h: 2.35, rise: .1, g: [0, 4.1, 1.15, 0], step: 0, sw: 1.7, t: T, rail: 0, gc: T }, { fh: 2.7, tr: T, rc: SHK, rm: M.shake, fc: 0x9a8f80, fm: M.stone, wk: 6.4, ww: 1.8, wc: 0xa85c48, wm: M.paver, c: BARN });
  // boxwood by the walk
  for (const s of [-1, 1]) for (const u of [2.6, 4.2]) k.ball(s * u, e.g(s * u, 2) + .3, 1.6, .55, 0x3f6638, .85);
} };
export const SPOTS = [montfort,
  { at: [-976.4, 1212.3], own: 1, ...home([-976.5, 1214.5], [-976.7, 1216.4, 1.62, 1.2], { s: 'cape', c: 'w', rc: 'b', d: '', sh: 0, n: 2, e: 'flat', ch: 'R', cc: 'rb' }) },
  lane, home([-967.2, 1227.5], [-967.3, 1230.2, 1.62, 2], { s: 'ran', c: 'jl', rc: 'b', sh: 0, n: 1, e: 'none', ch: '' })];
export const ROWS = [[41, 'W', 1495.5, 1526, 2, 4.4, {}], [41, 'W', 1476, 1487, 2, 4.4, {}], [46, 'W', 1497, 1512, 2.1, 6, {}]];
// formal herb garden east of the Lane house: four boxwood squares around a sundial
const bed = (k, u, z, g, c) => { const y = g(u, z), s = 1.7; for (const v of [-1, 1]) { k.box(u - s, u + s, y - .3, y + .5, z + v * s - .2, z + v * s + .2, 0x3f6638); k.box(u + v * s - .2, u + v * s + .2, y - .3, y + .5, z - s, z + s, 0x3f6638); } k.box(u - s + .2, u + s - .2, y - .3, y + .1, z - s + .2, z + s - .2, 0x5b4334); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) k.ball(u + i * .95, y + .34, z + j * .95, .3, c[(i + j + 4) % c.length], .9); };
export const EXTRAS = [
  ...[1493.6, 1489.6].map((x, i) => ({ side: 'W', x: x - (i ? 1.6 : 0), off: 4.4, solid: .5, draw(k, y) { k.box(-.38, .38, y - .6, y + 2, -.38, .38, RB, M.brick); k.box(-.48, .48, y + 2, y + 2.16, -.48, .48, 0xd8cdb4, M.stone); k.ball(0, y + 2.42, 0, .27, 0xd8cdb4); } })),
  { side: 'W', x: 1497.5, off: 2.6, solid: .4, draw(k, y) { marker(k, y, ['MONTFORT HALL', 'BUILT 1858']); } },
  { side: 'W', x: 1485, off: 3, solid: [[-.9, .9, 0]], draw(k, y) { lawnSign(k, y, ['HEIGHTS HOUSE', 'HOTEL'], '#23352f', '#f3ead2', 2, .95); } },
];
// around the Joel Lane lot
export const JOEL = { CFG: { name: 'West Hargett Street', ax: [1, 0], x0: -1002, x1: -944, cov: 0 }, SPOTS: [], ROWS: [[15, 'N', -993, -980.4, 2.4, 3.6, {}], [15, 'N', -975, -957, 2.4, 3.6, {}], [43, 'N', -992, -983, 2.2, 5.4, {}]], EXTRAS: [
  { xz: [-960.5, 1238, 0], draw(k, y, g) { for (const [u, z, c] of [[-2.7, -2.7, [0xe2c04a, 0xd8d3e8]], [2.7, -2.7, [0xb06a9a, 0xe8e2d0]], [-2.7, 2.7, [0xc94f45, 0xe9d98a]], [2.7, 2.7, [0x8a7fc0, 0xe2c04a]]]) bed(k, u, z, g, c); k.cyl(0, y - .3, 0, .3, .2, 1.2, 0xcfc8b8, 8); k.cyl(0, y + .9, 0, .36, .36, .08, 0xb8b0a0, 10); k.bar([0, y + .98, -.2], [0, y + 1.3, .2], .025, 0x7a6a3a); } },
  { xz: [-956.5, 1251, -.5], solid: [[-.9, .9, 0]], draw(k, y) { lawnSign(k, y, ['JOEL LANE', 'MUSEUM HOUSE'], '#efe6cc', '#5f2a24', 2, 1); } },
  { side: 'N', x: -981, off: 2.6, solid: .4, draw(k, y) { marker(k, y, ['JOEL LANE HOUSE', 'ABOUT 1769']); } } ] };
export const JOELM = { CFG: { name: 'Saint Marys Street', ax: [0, 1], sides: ['E', 'W'], x0: 1215, x1: 1254, cov: 0 }, SPOTS: [], ROWS: [[15, 'W', 1220, 1235, 2.4, 3.6, {}], [15, 'W', 1240, 1250, 2.4, 3.6, {}]], EXTRAS: [] };
// opens the view up the front walk to Montfort Hall, and the Lane house's front yard
export const CLEAR = [[-989, 1478, 7], [-990, 1499, 6], [-986, 1488, 8], [-974, 1489, 9], [-961, 1490, 8], [-951, 1491, 6], [-979, 1250, 5]];
export const CFG = { name: 'South Boylan Avenue', ax: [0, 1], sides: ['E', 'W'], x0: 1440, x1: 1545, cov: 0 };
