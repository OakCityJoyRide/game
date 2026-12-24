// Apartments left over around the campus: University Towers and its deck, the student blocks by the Hillsborough roundabout, the 2020 buildings on Enterprise and Maiden Lane, the hotel's brick base, the fire station, garden apartments on Varsity and Marcom, townhouse rows on Champion Court.
// Matched to 2019-2026 street photographs where the building shows; Varsity Drive and Ivy Commons stand among pines and go by age and size.
import { M, W, PAL, bldg, bays, deckW, rows, shed, spots as street } from './left_w_parts.js'; import { ward, sf, seq, tx, wins, rollup, put, slabRoof, roof } from './saunders_parts.js';
const RB = [0x9a4e3c, M.brick], DB = [0x6f4436, M.brick], SAL = [0xcf987c, M.brick], CRM = [0xefe9da, M.lap], GRY = [0x8f999f, 0], DGY = [0x5b656c, 0], BLU = [0x4d7396, 0], TAN = [0xc7b08c, M.brick], LIME = 0xd8d2c4, K = 0x2b2f33;
// brick, cream boards with deep balconies, gray panels
const new20 = (n) => bays([{ w: 6, c: DB, st: 2, up: .7, cap: 0x5a3a30 }, { w: 5, c: CRM, bal: 3, b0: 1, z: .7, up: .3, cap: K }, { w: 6, c: DB, st: 2, up: .7, cap: 0x5a3a30 }, { w: 7, c: [0x9fb0b8, M.lap], st: 2, cap: W }, { w: 5, c: CRM, bal: 3, b0: 1, z: .7, up: .3, cap: K }, { w: 7, c: DGY, st: 2, cap: W }], { fh: n, ph: 0 });
const porches = (c, w = 3.2) => (k, q) => { const f = 2.8; for (let i = 0; i < 3; i++) { const y = q.base + i * f; k.box(-w / 2, w / 2, y - .1, y + .1, 0, 1.7, W); k.quad(-w / 2 + .2, w / 2 - .2, y + .15, y + 2.3, .03, 0x2b3238); for (const s of [-1, 1]) k.box(s * (w / 2 - .1) - .1, s * (w / 2 - .1) + .1, y - (i ? 0 : 1.5), y + f, 1.5, 1.7, c); if (i) { k.box(-w / 2, w / 2, y + .95, y + 1.02, 1.6, 1.68, W); for (let u = -w / 2 + .3; u < w / 2; u += .4) k.box(u - .025, u + .025, y + .1, y + .95, 1.62, 1.66, W); } } k.poly([[-w / 2 - .2, q.base + 8.4, 1.9], [w / 2 + .2, q.base + 8.4, 1.9], [w / 2 + .2, q.base + 9.2, 0], [-w / 2 - .2, q.base + 9.2, 0]], 0x55585c, M.shingle); };
// three floors of blue-gray boards round an open stair, white porches in the notches
const marcom = (at, c, N) => ward(at, c, 8.4, { own: 1, st: 12, cw: 2.8, fh: 2.8, m: M.lap, r: { hip: 0, c: 0x5b6065, wc: c, rise: 3, over: .5 }, band: [[2.7, .16, .05, 0xf1efe8], [5.5, .16, .05, 0xf1efe8]] }, N.map((p) => [p, porches(W)]));
const garden = (n) => (k, q) => { for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) * (q.L / n), y = q.g(u) + .1; k.box(u - .95, u + .95, y - 1, q.base + 5.4, 0, .14, W); k.box(u - .55, u + .55, y, y + 2.2, .14, .2, 0x3f5a48); k.glass(u - .6, u + .6, q.base + 3.2, q.base + 4.9, .16, 'win', y); k.gable(u, y + 2.6, 2.4, 1.4, .7, 1.4, 0x565b60, W, { over: .1 }); for (const s of [-1, 1]) k.box(u + s * 1.02 - .06, u + s * 1.02 + .06, y, y + 2.6, 1.2, 1.32, W); k.box(u - 1.2, u + 1.2, y - 1, y, 0, 1.6, 0xb9b3a6, M.concrete); } };
const flag = (k, y) => { k.cyl(0, y - .3, 0, .06, .04, 8, 0xc9cdd0, 6); k.poly([[.05, y + 6.3, 0], [1.75, y + 6.2, .1], [1.75, y + 7.4, .1], [.05, y + 7.5, 0]], 0xb3303a); k.poly([[1.75, y + 6.2, .09], [.05, y + 6.3, -.01], [.05, y + 7.5, -.01], [1.75, y + 7.4, .09]], 0xb3303a); for (const s of [1, -1]) { const p = [[.05, y + 6.9, s * .03], [.8, y + 6.87, s * .03 + .04], [.8, y + 7.46, s * .03 + .04], [.05, y + 7.5, s * .03]]; k.poly(s > 0 ? p : p.reverse(), 0x2f4a80); } };
const S = street('Friendly Drive', [0, 1], [80, 200], [
  // three-storey brick block with shops at the foot of both wings and a gable between
  ward([-3513, 8], 0x9a4e3c, 9.8, { own: 1, st: 13, cw: 2.8, fh: 3.2, corn: LIME }, [
    [[-3497, .6, -1.17], seq(sf({ n: 2, s: 3.4, h: 2.6, door: 1, k: 'food', aw: 0x2f5a48 }), (k, q) => k.gable(0, q.top + .4, q.L * .8, .5, 2.4, .1, 0x55585c, 0x9a4e3c, { over: .15, axis: 1 }))],
    [[-3510.7, -5.8, -1.18], seq(sf({ n: 1, s: 3.6, h: 2.6, door: 0, k: 'cafe', aw: 0x7a2f2a }), (k, q) => k.gable(0, q.top + .4, q.L, .5, 1.8, .1, 0x55585c, 0x9a4e3c, { over: .15, axis: 1 }))]]),
  bldg([-3338.8, 95], 15, [0x3a3d40, M.concrete], deckW(5, 0xc4c2ba), { st: 8, hvac: 0 }), // the deck inside the Stanhope block
  bldg([-3259.1, 172], 15.6, [0x33373b, M.concrete], deckW(5, 0xc9c1b2, { s: 7.8 }), { st: 8, hvac: 0, feats: [[[-3275.8, 163.9, -2.69], (k, q) => { k.box(-4, 4, q.y - .1, q.y + 3.2, .2, .3, 0x1d2023); k.box(-4.3, 4.3, q.y + 3.2, q.y + 4.2, 0, .5, 0x9a4e3c, M.brick); tx('PARKING', { y: 3.75, sz: .7, z: .56 })(k, q); }]] }),
  bldg([-3244.3, 108.6], 16.5, RB, bays([{ w: 6.5, c: RB, st: 2, up: .8, cap: LIME }, { w: 4.6, c: [0x8d969c, M.seam], bal: 3, z: .4 }, { w: 6.5, c: DGY, st: 2 }, { w: 4.6, c: [0x8d969c, M.seam], bal: 3, z: .4 }], { fh: 3.1, base: { h: 4, c: 0x4a4e53, m: 0, glass: 'lobby' } }), { st: 2 }),
  // University Towers: nine storeys of red brick on a pale base, small white-framed windows, a gray metal band at the roof
  bldg([-3168, 180], 28.9, [0x9a4938, M.brick], bays([{ w: 11, c: [0x9a4938, M.brick], st: 13, cw: 2.75, z: .06 }], { fh: 3.05, pad: 1.7, base: { h: 6.6, c: 0xd3c9b4, m: M.concrete, glass: 'lobby' } }), { st: 2, cw: 2.75, fh: 3.05, band: [[-1.5, 1.5, .3, 0x9aa1a5]], feats: [[[-3159.95, 168.25, .24], seq(slabRoof(3, 3.6, 0xe9e5da, { L: 9, posts: 4 }), tx('UNIVERSITY TOWERS', { y: 5.3, sz: .75, fg: '#3a3d42' }))]], more(k, e) { const y = e.top; k.box(-7, 7, y, y + 3.4, -14, -6, 0x9aa1a5, M.seam); } }),
], { sides: ['E', 'W'] });
export const { CFG, SPOTS, ROWS, EXTRAS } = S;
export const ENTER = street('Enterprise Street', [0, 1], [120, 300], [
  bldg([-2148, 150], 10.5, DB, new20(3.4), { st: 2 }),
  bldg([-2140, 200], 9.9, DB, new20(3.2), { st: 2 }),
  bldg([-2099, 262], 10.5, CRM, new20(3.4), { st: 2 }),
  // the hotel's one-storey salmon brick base: garage mouth on Enterprise, service doors on Maiden
  bldg([-2129, 338], 4.8, SAL, (k, q) => { k.box(-q.L / 2, q.L / 2, q.top - .4, q.top + .7, 0, .1, ...SAL); k.box(-q.L / 2, q.L / 2, q.top + .7, q.top + .85, -.2, .16, 0x8f5a46); }, { st: 0, hvac: 0, feats: [
    [[-2159.3, 333, 3.14], (k, q) => { k.box(q.u - 4.2, q.u + 4.2, q.y - .2, q.y + 3, .1, .14, 0x1b1d20); k.box(q.u - 4.6, q.u + 4.6, q.y + 3, q.y + 3.5, 0, .5, 0x9a614b, M.brick); for (const s of [-1.8, 1.6]) k.box(q.u + s - 1.5, q.u + s + 1.5, q.y + .95, q.y + 1.08, .5, .58, 0xf1efe8); tx('PARKING', { y: 3.9, sz: .55 })(k, q); }],
    [[-2098.2, 348, 0], (k, q) => { for (const d of [-9, 6]) { k.box(q.u + d - 1.2, q.u + d + 1.2, q.g(q.u + d), q.g(q.u + d) + 2.7, .1, .15, 0x5c5752); } }]] }),
], { sides: ['E', 'W'] });
export const OBERLIN = street('Oberlin Road', [0, 1], [205, 262], [
  // brick fire station: two truck bays under a white lettered fascia, low office beside
  ward([-2031.6, 233], 0xa2543f, 4.6, { own: 1, st: 0, rc: 0x9b9a96 }, [
    [[-2018.6, 232, -.07], (k, q) => { for (const u of [1.4, 6.6]) { k.box(u - 2.1, u + 2.1, q.y - .1, q.y + 3.5, .02, .06, 0x17191b); k.box(u - 1.5, u + 1.5, q.y + .5, q.y + 2.9, .05, .12, 0xb3252a); k.box(u - 1.3, u + 1.3, q.y + 1.7, q.y + 2.7, .12, .15, 0x33404a); for (const s of [-1.1, 1.1]) k.glow(u + s, q.y + .8, .16, .35, .25, .08, 0xfff0c8); k.box(u - 1.5, u + 1.5, q.y + .4, q.y + .62, .12, .2, 0xd9dcdd); } k.box(-1.2, 9.4, q.y + 3.55, q.y + 4.7, 0, .4, 0xefece2); k.box(-1.3, 9.5, q.top, q.top + .55, -3, .5, 0xa2543f, M.brick); k.sign(4.1, q.y + 4.1, 8.4, .7, { t: 'FIRE STATION FIVE', fg: '#6a6d70', font: 'sans' }, .44); for (const u of [-6.6]) k.win(u, q.y + 1, 3.2, 1.5, { f: 0x6a6257, nx: 3 }); k.win(-3.3, q.y + .9, .9, 1.6, { f: 0x6a6257, nx: 1 }); k.box(-2.4, -1.5, q.y, q.y + 2.2, 0, .1, 0x3a3d42); }],
    [[-2030.9, 223, -1.62], wins({ n: 4, s: 4.6, w: 2, h: 1.3 })], [[-2029.6, 242.8, 1.52], wins({ n: 4, s: 4.6, w: 2, h: 1.3 })]]),
], { sides: ['E', 'W'], EXTRAS: [put(-2014.5, 241, 0, flag, .2)] });
export const MARCOM = street('Marcom Street', [1, 0], [-4150, -4050], [
  marcom([-4121.6, 1220.3], 0x8fa3b2, [[-4121.2, 1213.2, -1.5], [-4121.7, 1227.3, 1.6]]), marcom([-4078.5, 1222.3], 0x9fb0bb, [[-4078.2, 1214.8, -1.5], [-4078.8, 1229.1, 1.6]]),
]);
const T = (g, dc) => ({ c: 'cr', c2: 'cr', p: 1, g, dc });
export const CHAMPION = street('Champion Court', [1, 0], [-3600, -3510], [
  rows([-3568.9, 1228.3], [-3569.4, 1234.4, 1.65], [T(1, 0x33404a), T(0, 0x7a3028), T(0, 0x33404a), T(1, 0x3f5a48), T(0, 0x33404a), T(0, 0x7a3028), T(1, 0x33404a)], { split: 'rb', rc: 'b', rise: 2.4 }),
  rows([-3528.7, 1216.8], [-3529.6, 1222.3, 1.74], [T(0, 0x3f5a48), T(1, 0x33404a), T(0, 0x7a3028), T(1, 0x33404a)], { split: 'rb', rc: 'b', rise: 2.4 }),
]);
const gd = (at, c, n, front, r = 0x565b60) => ward(at, c, 5.9, { own: 1, st: 18, cw: 3, fh: 2.9, r: { hip: 0, c: r, wc: 0xf1efe8, rise: 2.1 } }, [[front, garden(n)]]);
export const VARSITY = street('Varsity Drive', [0, 1], [1340, 1560], [
  gd([-3939.3, 1373.4], 0xa2543f, 4, [-3935, 1371.4, -.44]), gd([-3921.4, 1436.9], 0x9a4e3c, 2, [-3917.8, 1441.5, 1.33], 0x5b4f46), gd([-3877.2, 1539], 0xa86a50, 2, [-3863, 1540, .05]),
  shed([-3885.2, 1357.9], [-3883.5, 1361, 1.1], { c: 'g', rc: 'k', r: 'side', d: 'man', h: 3.3, dc: 0x33404a, x(k, e) { for (const s of [-.43, -.2, .2]) k.win(e.u + s * e.w, e.y + 1, 1.1, 1.3, { f: W, z: e.z }); } }),
  bldg([-3960, 1565], 9, TAN, bays([{ w: 7, c: TAN, st: 2 }, { w: 4.6, c: [0xe6dfcd, M.lap], bal: 3.2, z: .3, b0: 1 }, { w: 7, c: TAN, st: 2 }], { fh: 3 }), { st: 2, cw: 3, fh: 3, par: 0, hvac: 0, more(k, e) { roof(k, e, { c: 0x5b6065, hip: 1, rise: 2.6, over: .7 }); } }),
], { sides: ['E', 'W'] });
