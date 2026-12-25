// Mission Valley, Western Boulevard, Ridgewood, Lake Boone and Blue Ridge, Avent Ferry at Gorman, the arena corner, second pass: lot lights, brick corners, patios, corrals, order boards, the Lake Boone shop row. Drawn by eye from aerials and street photographs, 2019-2026.
import { hedge, rails } from './wfs_parts.js'; import { M, K } from '../street_parts.js'; import { table, umbrellas, lights } from '../street_parts.js';
 import { FE, FS, FW, FN, OFF, put, bricks, lot, corral, menu } from './w7_parts.js';
import { off, lofty, prism, pt } from './lbt_parts.js'; import { face, diner, block } from './corridor_parts.js'; 
// Lake Boone shops, seen across the lot: tan stucco over brown brick piers, cream sign panels, a few burgundy awnings
const TAN = 0xcbb998, PIER = 0x94735a, SW = 2.39, seen = (x, z, a, wd, t, o = {}) => face([x, z, a], wd, o.h ?? 5, o.c ?? TAN, { ...diner(wd, o.h ?? 5, o.c ?? TAN, t, { k: o.k ?? 'retail', f: K, n: Math.max(2, Math.round(wd / 2)), door: [1], sy: o.sy ?? 4.1, sz: o.sz ?? .7, bg: o.bg, fg: o.fg ?? '#2b2d31', font: o.font, aw: o.aw }), m: o.m ?? M.stucco, add(q, b) { if (!o.bg && !o.m) q.box(b.u0 + .9, b.u1 - .9, b.y + 3.45, b.y + 4.75, 0, .05, 0xeee7d6); for (const u of [b.u0 + .4, b.u1 - .4]) q.box(u - .4, u + .4, b.y - .8, b.top + .15, 0, .3, PIER, M.brick); } }), tan = (at, h, F) => block(at, undefined, h, TAN, F, { m: M.stucco });
export const CFG = OFF('West side shopping centers (w7)');
export const SPOTS = [
  // brick clinic on Gateway Access Point, even window bands; the bank's cream drive-up roof on posts by Enterprise Street
  off([-4981, -2708], 0x9a5a44, 12.9, 3, [], { st: 4, ln: 0xd9c8a8 }),
  lofty((k, b) => { const P = pt('-2139.6,97.4 -2128.4,97.4 -2128.4,112.6 -2139.6,112.6'); prism(k, P, b + 2.9, b + 4.4, { c: 0xe9e1cb, m: M.stucco, rc: 0xdedbd0, under: 0xf0ece0 }); k.B.frame(0, 0, 0); for (const x of [-2138.4, -2129.6]) for (const z of [99, 105, 111]) k.box(x - .25, x + .25, b - .8, b + 2.9, z - .25, z + .25, 0xe2d9c2); for (const z of [101.5, 108.5]) { k.box(-2134.4, -2133.6, b - .3, b + .12, z - 2.4, z + 2.4, 0xc9c4b8); k.box(-2134.3, -2133.7, b, b + 1.6, z - .5, z + .5, 0x7d858a); } }, [-2134, 105]),
  // the tan office block above Edwards Mill Road: long bands of gray glass
  off([-7969, -960], 0xcbb79c, 17.5, 4, [], { st: 4, m: M.stucco, ln: 0xe6dcc8 }),
  tan([-4723, -2987], 5, [seen(-4743.4, -2991.8, -2.9, 11, 'SUSHI THAI', { aw: 0x8a2a34, k: 'food', bg: '#f4f1e8' })]),
  tan([-4714, -3009], 5, []), tan([-4723, -3022], 5.1, []), tan([-4732, -3009], 5.6, [{ at: [-4734, -3008.6, 2.92], flat: 1, bays: [diner(9.5, 5.8, 0x9a7458, "CHUBBY'S TACOS", { m: M.brick, k: 'food', f: K, n: 4, door: [2], sy: 4.5, sz: .95, fg: '#f4e2b0', font: 'fat' }), diner(9.5, 5.8, 0x9a7458, 'BURN BOOT CAMP', { m: M.brick, k: 'retail', f: K, n: 4, door: [1], sy: 4.5, sz: .9, bg: '#2a7fc4' })] }]),
  tan([-4729, -3027], 5, [seen(-4737.6, -3019.5, SW, 4.4, 'GREAT CLIPS', { sz: .5 })]), tan([-4732, -3031], 5, [seen(-4740.8, -3022.9, SW, 4.9, 'NAIL SPA', { sz: .55 })]),
  tan([-4738, -3033], 5.1, [seen(-4749.7, -3022.2, SW, 6.2, 'MATHNASIUM', { fg: '#c8302c' })]), tan([-4743, -3038], 5.4, [seen(-4754.5, -3027.1, SW, 7.5, "RANDY'S PIZZA", { c: 0x9a7458, m: M.brick, k: 'food', aw: 0x8a2a34, bg: '#f4f1e8', fg: '#a8242c', h: 5.4 })]),
  tan([-4748, -3043], 5, [seen(-4759.6, -3032.6, SW, 7.6, 'UNLEASHED', { fg: '#2a6f9a' })]),
  tan([-4758, -3057], 5.4, [{ at: [-4771, -3044.7, SW], flat: 1, bays: [diner(9, 6.8, PIER, 'ACE HARDWARE', { m: M.brick, k: 'market', f: K, n: 3, door: [1], sy: 5.3, sz: 1.1, bg: '#f4f1e8', fg: '#d8241c', font: 'fat' }), diner(8, 5.2, TAN, '', { k: 'market', f: K, n: 3, door: [], sy: 4.1, sz: .6, fg: '#2b2d31', pc: PIER }), diner(8.7, 5.2, TAN, '', { k: 'market', f: K, n: 3, door: [], pc: PIER })] }]),
  tan([-4778, -3065], 5.2, [seen(-4784.6, -3059, SW, 13.6, 'VILLAGE DELI & GRILL', { k: 'food', sz: .95, font: 'serif' }), seen(-4782.2, -3070.2, -2.3, 19, 'VILLAGE DELI & GRILL', { k: 'food', sz: .95, font: 'serif' })]), tan([-4763, -3077], 4.8, [seen(-4770.3, -3077.6, -2.3, 8.7, 'CLEANERS', { sz: .8 })]),
];
export const EXTRAS = [
  // ---- Mission Valley
  ...[[-3228, 1118, .5], [-3205, 1128, .5], [-3222, 1210.5, .1], [-3190, 1208.5, .1], [-3218, 1240, 0], [-3218, 1290, 0], [-3236.5, 1330, FS], [-3203, 1322, FS], [-3224, 1354, FS], [-3203, 1364, FS], [-3264.6, 1331, FS], [-3265, 1350, FS], [-3281, 1290, .6], [-3292, 1228, .5]].map((q) => lot(...q)),
  bricks(-3259, -3251, 1312, 1322),
  put(-3245, 1272, FN, (k, y, T) => { for (let i = 0; i < 6; i++) { const u = -7 + i * 2.8, z = 1.6 + (i & 1) * 2.4; table(k, u, T(u, z), z, 0x6a4a38); } for (const u of [-8, 8]) k.box(u - .07, u + .07, y - .4, y + 3.2, 5.4, 5.54, 0x4a4038); lights(k, -8, 8, y + 3.1, 5.4, 14); k.rail(-8, 8, y, 5.4, 5.45, { h: .95, s: .3 }); }, [[-8, 8, 5.4]]),
  // ---- Western Boulevard: the Food Lion lot
  ...[[-4835, 454, 0], [-4794.6, 456, 0], [-4777, 455, 0], [-4754.4, 456, 0], [-4738, 455, 0], [-4714.4, 456, 0], [-4680, 480, FS], [-4835, 494, 0], [-4794.6, 500, 0], [-4754.4, 502, 0], [-4714.4, 502, 0], [-4717, 533, FS]].map((q) => lot(...q)), corral(-4777, 472, FS, 0x24508c), corral(-4738, 472, FS, 0x24508c),
  // ---- Ridgewood: green banners on the lot lights, the taco terrace with its turf lawn, clipped cedars and black fence below it, tables by the grocery doors
  ...[[-4184, -1352], [-4142, -1351], [-4103, -1351], [-4203, -1326], [-4160, -1313], [-4120, -1305.5], [-4040, -1306], [-4020.5, -1306]].map(([x, z], i) => lot(x, z, 0, { ban: i < 6 ? 0x2f5a44 : 0 })), corral(-4175, -1346, FS, 0x24503f), corral(-4135, -1344, FS, 0x24503f),
  bricks(-4036.4, -4020, -1351, -1335.5, { c: 0x4f9a3f, m: M.stucco, skew: 6 }),
  ...[[-4032, -1340], [-4027, -1340], [-4032, -1345], [-4027, -1345]].map(([x, z]) => put(x, z, FS, (k, y) => { k.box(-.95, .95, y + .7, y + .78, -.4, .4, 0x8a6a48); for (const s of [-1, 1]) { k.box(-.95, .95, y + .4, y + .46, s * .72 - .14, s * .72 + .14, 0x8a6a48); k.box(s * .7 - .05, s * .7 + .05, y - .3, y + .7, -.6, .6, 0x2b2d31); } }, [[-.95, .95, 0]])),
  put(-4028, -1335.2, FS, (k, y) => { for (const u of [-7.5, 0, 7.5]) k.box(u - .06, u + .06, y - .6, y + 3.6, -.06, .06, 0x2b2d31); lights(k, -7.5, 7.5, y + 3.5, 0, 14); k.rail(-7.5, 7.5, y, -.03, .03, { h: 1, s: .3 }); }, [[-7.5, 7.5, 0]]),
  ...hedge([[-4051, -1323.6], [-4025, -1323.6]], .75, [0x3f6a35, 0x4a7638]), ...rails([[-4051, -1322], [-4025, -1322]], 1.3),
  put(-4203, -1361.6, FS, (k, y, T) => { for (let i = 0; i < 5; i++) table(k, -6 + i * 3, T(-6 + i * 3, 0), 0, 0x3a4a42); }),
  // ---- Avent Ferry at Gorman: the grocery's own lot and the long one below it
  ...[[-5217, 2574], [-5197.5, 2562.5], [-5181, 2557], [-5209, 2594], [-5190, 2587.5], [-5171, 2579], [-5199, 2620.5], [-5179, 2611], [-5162, 2606]].map(([x, z]) => lot(x, z, 1.17)), ...[[-5068, 2570], [-5038, 2582], [-4998, 2562]].map(([x, z]) => lot(x, z, 1.17)),
  corral(-5180, 2600, 1.17 + FS, 0x24508c),
  put(-5085, 2524, 0, (k, y) => { k.box(-.55, .55, y - .2, y + 1.3, -.35, .35, 0xb8262c); k.box(-.55, .55, y + 1.3, y + 1.36, -.4, .4, 0x8a1c22); }, .6),
  // order boards in their planted islands, red umbrellas at the burger stand, the credit union's cash machines and blue sign
  menu(-4361.5, 526, FW), menu(-7846.5, -920.8, FE, 0x3a3432, { one: 1, s: 1.6 }),
  put(-4795, 571, FE, (k, y, T) => { for (let i = 0; i < 5; i++) { const u = -8 + i * 4; umbrellas(k, u - 1.3, u + 1.3, T(u, 0), (i & 1) * 1.1 - .5, 0xc8282c); } }),
  put(-5950.6, -2583, FE, (k, y) => { for (const u of [-1.3, 1.3]) { k.box(u - 1, u + 1, y - .3, y + 2.7, -.7, 0, 0xe4e6e6); k.box(u - .8, u + .8, y + 1.9, y + 2.5, 0, .05, 0x24508c); k.quad(u - .45, u + .45, y + .95, y + 1.7, .02, 0x22303c); k.glow(u, y + 1.35, .04, .5, .4, .02, 0x9fd0f0); } }, 1.4),
  put(-5947.4, -2589, FE, (k, y) => { k.box(-1.6, 1.6, y - .3, y + 1.2, -.12, .12, 0x24508c); for (const s of [1, -1]) k.flat([[-s * 1.4, y + .3, s * .14], [s * 1.4, y + .3, s * .14], [s * 1.4, y + 1.05, s * .14], [-s * 1.4, y + 1.05, s * .14]], { t: 'SECU', fg: '#ffffff', bg: '#24508c', font: 'sans' }, 2.8, .75); }, 1),
  ...hedge([[-7873, -967], [-7868, -940], [-7862, -915]], .6, [0x4a7a38, 0x426f33]),
];
export const CLEAR = [];
export const NOPARK = [[-4777, 472, 4], [-4738, 472, 4], [-4175, -1346, 4], [-4135, -1344, 4], [-5180, 2600, 4]];
export const ROWS = [];
