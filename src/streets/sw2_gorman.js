// Gorman Street over the railroad: the cream storage rows with dark green doors behind their iron fence, the white shop building, guardrails above the pines, and down in the hollow off Sullivan Drive the university's metal shops and brick office wings.
import { M, W, K, GAL, bld, wins, rw, roll, cano, dr, glassy } from './capital_parts.js';
import { xz, hedge, rails, cars } from './wfs_parts.js'; import { guard } from './saunders_parts.js'; import { long, only, band, board, dots } from './sw2_parts.js';
export const CFG = { name: 'Gorman Street', ax: [0, 1], sides: ['W', 'E'], x0: -300, x1: 70, cov: 11, q: [-4160, -4010] };
const PI = Math.PI, CB = 0xe4dcc4, DG = 0x24503c, SEAM = M.seam;
const store = (at, h = 3.1, o = {}) => bld(at, h, CB, { m: M.block, hvac: 0, par: .25, rc: 0xb4b9ba, all: [long(9, 90, (k, q) => roll(Math.round(q.L / 3.3), .01, .99, { c: DG, w: 1.35, h: 2.3, f: 0xcfc6ac })(k, q)), (k, q) => k.box(q.X(0) - .1, q.X(1) + .1, q.top - .35, q.top + .28, 0, .14, 0xf2ecda)], ...o });
// long metal shops: silver roof, a row of wide doors on both sides
const shop = (at, h, rc, c = 0xc3c6c2) => bld(at, h, c, { m: M.corrugated, hvac: 0, r: { hip: 0, c: rc, rise: 1.5, over: .4, m: SEAM, wc: c }, all: [long(16, 90, (k, q) => { roll(Math.round(q.L / 4.6), .02, .98, { c: [0xeceae2, 0xdfe2e0], w: 1.75, h: 3, f: 0x4c5a60 })(k, q); k.box(q.X(0), q.X(1), q.top - .35, q.top - .1, 0, .12, 0x4c5a60); }), long(5, 16, dr(.5, 0x4c5a60))] });
const wing = (at, a, c = 0x9a5340) => bld(at, 3.7, c, { a, hvac: 0, r: { hip: 0, c: 0xdfe3e4, rise: 1.7, over: .7, m: SEAM, wc: c }, all: [long(6, 60, rw(3.1, { w: 1.4, h: 1.5, y: 1, f: 0xe4ded0 })), band(-.3, .5, 0xc8bca4, .06)] }, { F: [cano(.42, .58, 2.7, 1.9, 0x4c5a60, { n: 2, t: .2, pc: 0x4c5a60 }), dr(.5, 0x33443c)] });
export const SPOTS = [
  store([-4072, -284]), store([-4063, -264]), store([-4096, -259]), store([-4088, -293], 3.3), store([-4108, -305], 5.2),
  bld([-4149, -243], 4.9, 0xeceae4, { a: -.94, m: M.stucco, rc: 0xf4f4f0, all: [long(8, 60, rw(5, { w: 1.6, h: 1.2, y: 2.4 })), band(-.3, .9, 0x8f9698, .07)] }, { F: [roll(2, .08, .5, { c: 0xdfe2e0, w: 1.7, h: 3 }), glassy(.6, .85, 3, { door: 1, h: 2.5 })] }),
  shop([-4031, -40], 4.4, 0xa9aeb0), shop([-4014, -28], 4.4, 0xb8a9a6), shop([-3997, -15], 4.4, 0xe2e6e8), shop([-3982, -5], 4.4, 0xe2e6e8),
  // the big shop: brick foot, metal walls, a strip of roof lights
  bld([-4039, 15], 5.6, 0x9a5340, { a: 2.55, hvac: 0, r: { hip: 0, c: 0xb7a6a4, rise: 2.3, over: .5, m: SEAM, wc: 0xc3c6c2 }, all: [(k, q) => k.box(q.X(0) - .03, q.X(1) + .03, q.base + 2.6, q.top, 0, .06, 0xc3c6c2, M.corrugated), long(14, 90, rw(4.4, { w: 2, h: 1.2, y: 3.4, lvl: 1, f: 0x4c5a60 }), roll(4, .2, .8, { c: 0xdfe2e0, w: 1.6, h: 2.5, f: 0x4c5a60 }))] }, { F: [dr(.1, 0x4c5a60)] }),
  wing([-4009, 19], 2.2), wing([-4028, 46], 2.2),
];
export const CLEAR = [...dots([[-4046, -288], [-4062, -286]], 7, 6), ...dots([[-4052, -262], [-4056, -268]], 6, 5), ...dots([[-4072, 66], [-4050, 52]], 9, 7)];
export const NOPARK = [];
export const ROWS = [];
const L = (P, d) => P.map(([x, z]) => [x + d * .975, z + d * .22]);
export const EXTRAS = [
  ...rails([[-4047.5, -285], [-4051.5, -268], [-4056, -250]], 1.8, K, { s: .32 }), ...hedge([[-4044.5, -297], [-4052, -301]], .6),
  xz(-4043, -304, .24, board(['AMPLE STORAGE', 'CENTER'], 0xf0ead6, '#24503c', { w: 3, h: 1.3, base: [.6, CB, M.block], font: 'sans', rows: [1.2, 1] }), 1.7),
  // billboard on one steel post behind the fence, bare painted panels
  xz(-4056, -272, .3, (k, y) => { k.cyl(0, y - 1, 0, .4, .36, 8.6, 0x6d7a80, 10); k.box(-4.6, 4.6, y + 7.2, y + 7.5, -.7, .7, 0x5a6468); for (const s of [1, -1]) { k.box(-4.4, 4.4, y + 7.5, y + 10.4, Math.min(s * .3, s * .5), Math.max(s * .3, s * .5), 0xe9e6dc); for (const [i, c] of [0xd8a23c, 0x4a8a8a, 0xb8503c].entries()) k.box(-4.2 + i * 2.85, -1.5 + i * 2.85, y + 7.7, y + 10.2, Math.min(s * .5, s * .54), Math.max(s * .5, s * .54), c); } }, .6),
  // galvanized transmission pole at the drive
  xz(-4048.5, -299, .22, (k, y) => { k.cyl(0, y - 1, 0, .62, .3, 27, 0xb9c0c2, 12); for (const [h, s] of [[15, 1], [18.5, -1], [22, 1], [15, -1], [18.5, 1], [22, -1]]) { k.bar([0, y + h, 0], [s * 2.9, y + h + .7, 0], .1, 0xb9c0c2); k.cyl(s * 2.8, y + h - .9, 0, .1, .1, 1.5, 0x6a5a50, 6); } }, .8),
  ...guard(L([[-4048, -262], [-4055.3, -230], [-4066.5, -180], [-4070, -165]], -3.4)), ...guard(L([[-4037, -245], [-4040.5, -230], [-4051.7, -180], [-4055, -165]], 3.4)),
  ...guard([[-4066.8, -110], [-4075, -60], [-4085.8, -20], [-4098, 4]]), ...guard([[-4083.4, -110], [-4098, -60], [-4110.5, -20], [-4122, 4]]),
  ...cars([[-3976, 26], [-3994, 50]], 2.2, { gap: .3 }), ...cars([[-3990, -34], [-3974, -23]], -.95, { gap: .3, big: .2 }),
];
