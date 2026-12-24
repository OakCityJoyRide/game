// Jones Franklin Road from Centerview Drive to the Beltline: the clipped hedge at the corner, taupe three-storey apartments under big brown hip roofs with their long carports, the clubhouse and pool, then brick ranches in the pines, a board fence, and the brick office with the green pyramid on its roof.
import { M, W, K, bld, pan, glassy, wins, rw, cano, dr, wires } from './capital_parts.js';
import { xz, hedge, boards, cars, lamp } from './wfs_parts.js'; import { apt } from './hbw_parts.js'; import { long, band, board, dots } from './sw2_parts.js';
export const CFG = { name: 'Jones Franklin Road', ax: [0, 1], sides: ['W', 'E'], x0: 2946, x1: 3440, cov: 12, q: [-8090, -7850] };
const PI = Math.PI, SH = M.shingle, TP = 0xa3927e, TD = 0x82725f, RF = 0x7a6a5a, CR = 0xf0ebe0, BR = 0x94503e;
// taupe flats: brick foot, darker bays standing forward under their own gables with grouped white windows, porch stacks on white posts between
const view = (at, a, h = 8.7) => apt(at, h, TP, { m: M.lap, p: 'wbvbw', bay: 4.2, r: { hip: 1, c: RF, rise: 3.6, over: .7, m: SH }, f: { fl: 3, ww: 1.5, wh: 1.5, sc: CR, rc: W, post: W, bw: 1.8, bd: 1.6, rs: .8 }, pre: [(k, q) => k.box(q.X(0) - .03, q.X(1) + .03, q.base - 2, q.base + 2.7, 0, .05, 0x8c6a58, M.brick)], more: [(k, q) => { k.box(q.X(0), q.X(1), q.base + 2.7, q.base + 2.9, 0, .1, CR); if (q.L < 12) return; const n = q.L > 45 ? 3 : q.L > 26 ? 2 : 1; for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n), s = 2.9; k.box(u - s, u + s, q.base - 2, q.top, 0, 1, TD, M.lap); k.box(u - s - .03, u + s + .03, q.base - 2, q.base + 2.7, 0, 1.05, 0x8c6a58, M.brick); k.gable(u, q.top, s * 2, 3.5, 2, 1.1, RF, TD, { over: .4, m: SH }); for (let f = 0; f < 3; f++) { const y = q.base + .85 + f * h / 3; k.box(u - 1.75, u + 1.75, y - .1, y + 1.7, 1.02, 1.1, W); for (const v of [-1.13, 0, 1.13]) k.glass(u + v - .5, u + v + .5, y, y + 1.6, 1.12, 'win', y); } } }] });
const shed = (at, a) => bld(at, 2.9, TP, { a, m: M.lap, hvac: 0, r: { hip: 0, c: RF, rise: 1.6, over: .4, m: SH, wc: TD }, all: [long(12, 40, (k, q) => { const n = Math.round(q.L / 3.4); for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n); k.box(u - 1.35, u + 1.35, q.base - .2, q.base + 2.3, 0, .06, W); k.box(u - 1.2, u + 1.2, q.base - .2, q.base + 2.15, .06, .1, 0xe4dfd2); } })] });
const ranch = (at, a, c = BR, h = 3.2, o = {}) => apt(at, h, c, { box: a, p: 'wdwv', r: { hip: 0, c: 0x5f5a55, rise: 2, over: .7, m: SH, wc: 0xe8e4da }, f: { fl: 1, sh: 0x33443c, dc: 0x5a2f26 }, ...o });
export const SPOTS = [
  view([-8053, 2830]), view([-7965, 2853]), view([-7875, 2861]), view([-7900, 2903]), view([-8008, 2877]), view([-8092, 2885], 0, 9), view([-8073, 2980], 0, 9), view([-7950, 3000]), view([-8012, 3034]), view([-7969, 3073]), view([-8039, 3074]), view([-8104, 3059], 0, 9), view([-8063, 3130]), view([-7988, 3131]), view([-8123, 3140]),
  shed([-7915, 2853], 1.8), shed([-7957, 2914], 1.6), shed([-8046, 2998], 0), shed([-8033, 3000], 0), shed([-8063, 3053], .4), shed([-7914, 2995], 0), shed([-7940, 3080], 2.8), shed([-7954, 3118], 3),
  { at: [-7922, 3026], own: 1, h: 0, par: 0, hvac: 0, fronts: [], add(k, e) { const g = e.W.terrain(-7922, 3026); k.at(-7919.4, 3027, 1.22); for (let i = 0; i < 4; i++) for (const z of [-2.2, 2.2]) k.box(-7.8 + i * 5.2 - .1, -7.8 + i * 5.2 + .1, g - 1, g + 2.6, z - .1, z + .1, W); k.box(-8.4, 8.4, g + 2.6, g + 2.95, -3, 3, 0xf2f2ee); } },
  { at: [-7997, 2843], own: 1, h: 0, par: 0, hvac: 0, fronts: [], add(k, e) { const g = e.W.terrain(-7997, 2843); k.at(-7997, 2843, -2.02 + PI / 2); for (const u of [-3.3, 3.3]) for (const z of [-2.4, 2.4]) k.box(u - .14, u + .14, g - 1, g + 3, z - .14, z + .14, W); k.hip(0, g + 3, 0, 7.6, 5.8, 1.9, .5, RF, SH); } },
  // clubhouse: the same brown roof low over a brick foot, tall glass toward the pool
  bld([-7992, 2990], 4.3, TP, { a: .9, m: M.lap, hvac: 0, r: { hip: 1, c: RF, rise: 3.4, over: .9, m: SH }, all: [band(-1.5, 1, 0x8c6a58, .06, M.brick), long(4, 99, rw(3.4, { w: 1.5, h: 1.9, y: 1.1, lvl: 1 }))] }, { F: [cano(.2, .8, 3, 2.6, CR, { n: 4 })] }),
  ranch([-7887, 3153], 2.8), ranch([-7851, 3253], 2.7, 0xb5a78e, 5.4, { m: M.lap, f: { fl: 2, dc: 0x4a5a5a } }), ranch([-7881, 3282], .3, 0x8f9a98, 5.4, { m: M.lap, f: { fl: 2, dc: 0x5a2f26 } }), ranch([-7894, 3331], -2.85, 0xe4e0d4, 3.1, { m: M.lap }), ranch([-7941, 3319], -2.88, 0xeeebe2, 3.6, { m: M.lap }), ranch([-7854, 3334], .28, 0xa9906f, 4.6, { m: M.lap }),
  // brick office behind the pines: cream columns and porch, green window frames, green glass ridge at the south end
  bld([-7969, 3402], 4.1, BR, { a: PI, hvac: 1, rc: 0xe8e8e2, all: [(k, q) => k.box(q.X(0) - .1, q.X(1) + .1, q.top - .5, q.top + .4, 0, .25, 0xe6dcc4), long(4, 99, rw(3.6, { w: 1.5, h: 1.7, y: .9, f: 0x2f6a50 }))], extra(k, e) { k.at(-7972, 3416, .25); k.hip(0, e.top + .35, 0, 8.6, 8.6, 3.2, .1, 0x3f8f6a, M.seam); } }, { F: [cano(.36, .64, 2.8, 2.4, 0xe6dcc4, { n: 4, pc: 0xf0e8d6, t: .8 }), dr(.5, 0x2f6a50)] }),
  // brick clinic building on the west side
  bld([-8070, 3390], 3.4, 0x9a5b48, { a: 0, hvac: 0, r: { hip: 1, c: 0x5b5752, rise: 2.2, over: .8, m: SH }, all: [long(4, 99, rw(3.4, { w: 1.2, h: 1.4, y: 1 }))] }, { F: [cano(.4, .6, 2.6, 2, W, { n: 2 }), dr(.5, 0x33443c)] }),
];
export const CLEAR = [...dots([[-7876, 2950], [-7886, 2972]], 7, 6), ...dots([[-7893, 2990], [-7935, 2998]], 9, 7), ...dots([[-7912, 3050], [-7950, 3066]], 9, 8), ...dots([[-7936, 3115], [-7975, 3128]], 9, 7), ...dots([[-7918, 3160], [-7900, 3164]], 8, 7), ...dots([[-7990, 3392], [-7976, 3404]], 7, 8), ...dots([[-8012, 3385], [-8056, 3389]], 9, 6)];
export const NOPARK = [];
export const ROWS = [];
export const EXTRAS = [
  // CENTERVIEW: dark curved wall let into a tall clipped hedge, white flowers in front
  xz(-7886, 2958, -2.09, (k, y) => { for (let i = -3; i <= 3; i++) { const z = -Math.abs(i) * Math.abs(i) * .09; k.box(i * 1.1 - .58, i * 1.1 + .58, y - .8, y + 1.75, z - .2, z + .2, 0x3c4146, M.concrete); for (let j = 0; j < 3; j++) k.ball(i * 1.1 + j * .36 - .36, y + .16, z + .75, .2, j & 1 ? 0xf6f4ee : 0x4f8a3a); } k.sign(0, y + 1.05, 4.6, .62, { t: 'CENTERVIEW', fg: '#f2efe6', font: 'sans' }, .24); }, 3.6),
  ...hedge([[-7894.5, 2953], [-7890, 2963], [-7882, 2969]], 1, [0x3f7a34, 0x47833a]),
  ...cars([[-7922, 2994], [-7931, 3024]], .15, { gap: .3 }), ...cars([[-7949, 3078], [-7960, 3104]], .3, { gap: .3 }),
  // pool behind a dark rail
  xz(-7975, 3019, .4, (k, y) => { k.box(-6.5, 6.5, y - .6, y + .06, -4.5, 4.5, 0xd8d2c2, M.concrete); k.box(-4.8, 4.8, y + .06, y + .09, -2.6, 2.6, 0x4fb8d8); for (const s of [-1, 1]) { k.rail(-6.5, 6.5, y + .05, s * 4.5 - .02, s * 4.5 + .02, { s: .6, h: 1.2, c: K }); for (let i = 0; i < 4; i++) k.box(-4.4 + i * 2.6, -3.7 + i * 2.6, y + .3, y + .42, Math.min(s * 3, s * 4.2), Math.max(s * 3, s * 4.2), W); } }, 6),
  ...boards([[-7951.5, 3240], [-7962.5, 3274], [-7971.5, 3308]], 1.9, 0x8d8579),
  ...wires([[-7884, 2952], [-7899, 2992], [-7915, 3040], [-7931, 3090], [-7947, 3138], [-7959, 3186], [-7975, 3236], [-7989, 3284], [-8003, 3330], [-8016, 3376], [-8026, 3416]].map(([x, z]) => [x, z])),
  lamp(-7930, 3010, 1.8), lamp(-7955, 3092, 1.8),
];
