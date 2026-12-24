// White Oak Road: the cream farmhouse with its long porch, and the big brick, white and slate-roofed houses back under the oaks.
import { M, W, K, SL, BR, bld, flat, only, skirt, xz, OFF, manor, wall, hedge, dr, glassy } from './nx3_parts.js';
export const CFG = OFF('White Oak Road');
const CR = 0xefe6cf, WB = 0xeceae2;
// porch along a whole wall: posts, rail and its own low roof
const veranda = (c) => (k, q) => { if (q.L < 6) return; const u0 = q.X(0) - 1.2, u1 = q.X(1) + 1.2, y = q.base + .1, n = Math.round(q.L / 2.6), g = Math.min(q.g(u0, 2.4), q.g(u1, 2.4), y) - .4; k.box(u0, u1, g, y, 0, 2.5, 0xa9907c, M.brick); k.poly([[u0, y + 2.8, 2.8], [u1, y + 2.8, 2.8], [u1, y + 3.5, .05], [u0, y + 3.5, .05]], c, M.shingle); k.box(u0, u1, y + 2.55, y + 2.8, 2.2, 2.6, W); for (let i = 0; i <= n; i++) { const u = u0 + .2 + (u1 - u0 - .4) * i / n; k.box(u - .1, u + .1, y, y + 2.6, 2.25, 2.45, W); } k.box(u0, u1, y + .8, y + .88, 2.3, 2.4, W); };
export const SPOTS = [
  bld([-952, -3627], 6.4, CR, { a: -.17, m: M.lap, r: { c: 0x6d7378, rise: 3.6, hip: 1, m: M.shingle, over: .7 }, all: [skirt(0x8f5a45), only(4, flat(3.1, 2, { st: 3.4, w: 1.1, h: 1.7, y: .75 })), veranda(0x6d7378), only(14, (k, q) => { for (const f of [.3, .7]) { const u = q.X(f), y = q.top + .5; k.box(u - .9, u + .9, y, y + 1.6, -2.6, -.9, CR); k.glass(u - .55, u + .55, y + .3, y + 1.35, -.87, 'win', y); k.gable(u, y + 1.6, 2.2, 2.4, .9, -.7, 0x6d7378, CR, { over: .15 }); } })], extra: (k, e) => { for (const [x, z] of [[-956, -3631], [-947, -3624]]) { k.at(x, z, .17); k.box(-.55, .55, e.top, e.top + 5, -.45, .45, 0x9a4f3b, M.brick); } } }),
  manor([-819, -3659], 1, BR, 0x565c61, {}), manor([-809, -3687], 1, BR, 0x565c61, {}),
  manor([-707, -3435], 2, WB, SL, { sh: 0x2b2e33, rise: 4.4 }), manor([-290, -3221], 2, BR, 0x5b5f63, {}), manor([-203, -3196], 2, 0x8d4a39, SL, { m: M.brick }),
  manor([-305, -3183], 2, 0xd9d0bd, 0x5b5f63, { sh: 0x3f4a44 }),
  bld([-227, -3103], 6.2, BR, { a: -2.95, m: M.brick, r: { c: 0x6b6a62, rise: 4.2, m: M.shingle, over: .4, wc: 0xf4f2ea }, all: [skirt(0x8b4535), only(4.6, flat(3, 2, { st: 3.3, w: 1.1, h: 1.6, y: .8 })), only(18, dr(.5, 0x2f3b34, { aw: 0 }))] }),
  manor([-356, -3032], 2, WB, SL, { sh: 0x2f3b34 }), manor([-390, -2920], 2, BR, 0x5b5f63, {}),
  bld([-301, -2863], 4.2, 0xf1efe8, { m: M.stucco, rc: 0xc9cbc8, par: .5, hvac: 0, all: [skirt(0x8f8b82, M.concrete)] }, { F: [glassy(.08, .4, 4, { h: 3, k: 'lobby' }), dr(.5, 0x4a3326), glassy(.6, .94, 4, { h: 3, k: 'lobby' })], B: [glassy(.1, .9, 8, { h: 3, k: 'lobby' })] }),
  manor([-316, -2598], 2, 0xb9b4a6, SL, { m: M.brick }), manor([-439, -2576], 2, 0x8d4a39, 0x6b7074, { m: M.brick, rise: 3.6 }), manor([-362, -2518], 2, WB, 0x5b5f63, { sh: 0x2b2e33 }),
  manor([-545, -2420], 1, BR, SL, {}), manor([-401, -2430], 1, 0xe4ddcc, SL, {}), manor([-324, -2273], 1, BR, 0x6b7074, {}), manor([-198, -2302], 2, 0xd3c9b4, SL, { sh: 0x5a2f28 }),
];
export const NOPARK = [];
export const CLEAR = [[-930, -3619, 9], [-936, -3634, 8], [-246, -3122, 7], [-254, -3132, 6]];
export const ROWS = [];
export const EXTRAS = [...wall([[-268, -3127], [-256, -3143], [-243, -3160]], .9, 0xa07565)];
