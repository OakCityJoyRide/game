// Ridge Road leftovers: the brick church with its tall gray spire, the low brick school round a lawn, the stone-gabled house, townhouse rows and brick flats under big oaks.
import { M, W, K, SL, BR, bld, glassy, wins, dr, side, band, only, skirt, flat, OFF, manor, flats, porch, cano, pan, low, klas, stairs, xz } from './nx3_parts.js';
export const CFG = OFF('Ridge Road (2)');
const WB = 0xf0ede4, DK = 0x55595e;
// two-story townhouse row under dark shingles, alternate colors and small stoops
const town = (at, c) => bld(at, 5.8, c, { m: M.lap, r: { c: 0x4a4b4e, rise: 2.8, hip: 1, m: M.shingle, over: .5 }, all: [skirt(0x8b5a48), only(4, flat(2.85, 2, { st: 3.2, w: 1.1, h: 1.45, sh: 0x37424a })), only(12, (k, q) => { const n = Math.max(1, Math.round(q.L / 7)); for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n); k.box(u - .55, u + .55, q.base, q.base + 2.2, .06, .14, 0x5a2f28); k.box(u - 1, u + 1, q.base + 2.5, q.base + 2.7, 0, 1.1, W); } })] });
const modern = (at) => bld(at, 5.4, 0xf0eee8, { m: M.stucco, rc: 0xf1f1ed, par: .3, hvac: 2, all: [skirt(0x8b8780, M.block), band(-.3, .45, 0x4a3b30, .5), only(5, wins(3, .06, .94, { w: 2.2, h: 1.9, y: .6, f: 0x2b2e33 }))] }, { F: [dr(.5, 0x8a5a34)] });
export const SPOTS = [
  manor([-3216, -4522], 1, 0xd9d5c8, 0x9a9ea0, { rise: 2.4 }), town([-3028, -4321], 0xcfc8b6), town([-3068, -4320], 0xb9bdb8), town([-3068, -4241], 0xcfc8b6), town([-3115, -4206], 0xa9a08c),
  manor([-3427, -4005], 1, WB, 0x7a7d80, { rise: 3.2 }), modern([-3474, -3594]),
  // white siding wings, long dormer, tall stone gable by the door
  bld([-3485, -3407], 3.2, WB, { m: M.lap, r: { c: 0x5a5a5c, rise: 4.4, hip: 1, m: M.shingle, over: .5 }, all: [skirt(0xb09c80, M.block), only(5, wins(3, .1, .9, { w: 1.5, h: 1.5, y: .7 })), only(9, (k, q) => { const u = q.X(.3); k.gable(u, q.base + .2, 6.4, 3.4, 7.2, -.7, 0x5a5a5c, 0xb8a283, { over: .3 }); k.box(u - .7, u + .7, q.base, q.base + 2.5, .9, 1, 0x3a2a22); if (q.L > 15) for (const f of [.62, .82]) { const v = q.X(f); k.box(v - 1.6, v + 1.6, q.top + .9, q.top + 2.7, -2.6, -.7, WB); k.glass(v - 1.3, v + 1.3, q.top + 1.2, q.top + 2.4, -.67, 'win', q.top); } })] }),
  manor([-3330, -3206], 1, BR, 0x7a7d80, { rise: 3, hip: 0 }), manor([-3429, -3105], 2, 0x8d4a39, DK, { m: M.brick }), manor([-3491, -3052], 1, BR, DK, { rise: 3 }), modern([-3647, -3236]),
  // brick church: white belfry and a tall gray spire over the street end
  bld([-3689, -3120], 6.6, 0x9a5340, { m: M.brick, r: { c: 0x74787b, rise: 5.6, m: M.shingle, over: .4, wc: 0x9a5340 }, all: [skirt(0x7d3f31), band(-.2, .3, W, .14), only(20, (k, q) => { const n = Math.round(q.L / 4.6); for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n); k.box(u - .75, u + .75, q.base + 1, q.base + 4.9, 0, .08, W); k.glass(u - .6, u + .6, q.base + 1.1, q.base + 4.8, .1, 'win', q.base); } })], extra: (k, e) => { k.at(-3684, -3092, 0); const y = e.base; k.box(-2.4, 2.4, y - 1, y + 12, -2.4, 2.4, 0x9a5340, M.brick); k.box(-2.6, 2.6, y + 12, y + 12.5, -2.6, 2.6, W); k.box(-1.8, 1.8, y + 12.5, y + 16, -1.8, 1.8, W); for (const a of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) { k.at(-3684, -3092, a); k.quad(-.7, .7, y + 13, y + 15.4, 1.83, 0x4a4e53); } k.at(-3684, -3092, 0); k.cyl(0, y + 16, 0, 2.2, .06, 13, 0x6b7074, 8); } }),
  bld([-3752, -3085], 6, 0x9a5340, { m: M.brick, r: { c: 0x5f6a64, rise: 3, hip: 1, m: M.shingle, over: .5 }, all: [skirt(0x7d3f31), klas(2, { fh: 3, st: 4.2, h: 1.5, y: .8 }), only(30, dr(.5, W, { aw: W }))] }),
  manor([-3752, -2556], 1, 0xdfd3ba, 0xb09a78, { m: M.stucco, rise: 2.8 }), manor([-3776, -2570], 2, WB, SL, { sh: 0x2b2e33, rise: 4 }),
  bld([-3849, -2619], 4.4, 0xa0533e, { m: M.brick, r: { c: 0xc3c7c7, rise: 3.4, hip: 1, m: M.seam, over: .6 }, all: [skirt(0x7d3f31), band(-.3, .4, W, .16), klas(1, { st: 3.8, h: 1.8, y: .9 }), only(33, (k, q) => { const u = q.X(.5), y = q.top; for (const v of [-3, -1, 1, 3]) k.box(u + v - .16, u + v + .16, q.g(u) - .3, y, 1.9, 2.2, W); k.box(u - 3.5, u + 3.5, y - .5, y, 0, 2.4, W); k.gable(u, y, 7, 4.6, 2, .1, 0xc3c7c7, W, { over: .2 }); k.box(u - .9, u + .9, q.base, q.base + 2.5, 0, .1, 0x2f3b34); })] }),
  town([-3815, -2459], 0xb9b2a0),
  flats([-4271, -1727], undefined, 2, 0x7d4536, { m: M.brick, rc: 0x5b5a58 }), flats([-4333, -1730], undefined, 3, 0x7d4536, { m: M.brick, rc: 0x5b5a58 }),
];
export const NOPARK = [];
export const CLEAR = [[-3440, -3405, 10], [-3455, -3398, 9], [-3680, -3080, 9], [-3672, -3068, 8], [-3885, -2600, 9], [-3880, -2585, 8], [-4232, -1727, 9]];
export const ROWS = [];
export const EXTRAS = [];
