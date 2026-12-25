// Newer and bigger buildings east of the center: Address King Charles, Milner Commons, the cinema at Longview, the county health center and its deck, the care homes on Michael J. Smith Lane, and the shopping strips on New Bern Avenue.
import { M, W, K, SL, bld, OFF, side, xz, says, band, only, skirt, glassy, wins, dr, cano, mods, deck, slots, face, brickSign, board, flat, joints, awn, docks, shrubs, klas, porch, H, CRM } from './e6_parts.js';
export const CFG = OFF('East side big buildings (e6)');
const GA = 0x9aa49a, WD = 0x917256, DG = 0x4b4f55, LG = 0xdfe1dd, ST = 0xb4a894;
// white roof edge that tips up and out over an end bay, on brackets
const tip = (a, b) => (k, q) => { const u = q.X(a), v = q.X(b), y = q.top; k.poly([[u, y + .5, 0], [v, y + .5, 0], [v, y + 1.6, 1.7], [u, y + 1.6, 1.7]].reverse(), W); k.poly([[u, y + .5, 0], [v, y + .5, 0], [v, y + 1.6, 1.7], [u, y + 1.6, 1.7]], W); k.box(u, v, y + 1.5, y + 1.75, 1.6, 1.75, W); for (const s of [.12, .5, .88]) k.bar([u + (v - u) * s, y - .7, .1], [u + (v - u) * s, y + 1.45, 1.55], .09, 0x6a6d70); };
const KC = [[W, M.lap, 'w'], [GA, M.lap, 'b'], [W, M.lap, 'd'], [WD, M.lap, 'w', .5], [0x8b9296, M.lap, 'b'], [W, M.lap, 'w']];
const stone = (k, q) => k.box(q.X(0) - .1, q.X(1) + .1, Math.min(q.g(q.X(0)), q.g(q.X(1))) - .6, q.base + 1.1, 0, .14, ST, M.stone);
// long store front: brick piers, glass, a plain panel for each shop
const front = (o = {}) => (k, q) => { const n = Math.max(2, Math.round(q.L / (o.st ?? 8))); k.box(q.X(0), q.X(1), q.top - 1.9, q.top + .3, 0, .5, o.c ?? 0xe4dccb, o.m ?? M.stucco); k.box(q.X(0), q.X(1), q.base + 3.1, q.base + 3.3, 0, 2.3, o.c2 ?? 0xcfc6b2); for (let i = 0; i <= n; i++) { const u = q.X(.004 + .992 * i / n), g = q.g(u, 2); k.box(u - .25, u + .25, g - .3, q.base + 3.1, 1.8, 2.25, o.p ?? 0xb9a68c); } for (let i = 0; i < n; i++) { const a = i / n + .015, b = (i + 1) / n - .015; if (o.skip?.includes(i)) continue; glassy(a, b, 4, { h: 2.7, k: 'retail', door: [i % 2 + 1] })(k, q); if (o.pan !== 0) k.box(q.X(a) + 1, q.X(b) - 1, q.top - 1.45, q.top - .45, .5, .58, (o.pans ?? [0x8f3f35, 0x2f5a7a, 0x3f6a4a, 0x5a4a6a, 0xb07a2a])[i % 5]); } };
const care = (at, h, o = {}) => bld(at, h, 0xd9c8a4, { m: M.stucco, rc: 0xf0efe9, par: .5, hvac: 4, all: [skirt(0x7f5a44, M.brick), band(-.35, .55, 0x8a6a50, .18), (k, q) => { k.box(q.X(0) - .04, q.X(1) + .04, q.base, q.base + 1, 0, .07, 0x8a6048, M.brick); }, only(8, klas(o.n ?? 1, { st: 4.2, fh: 3.4, h: 1.7, w: 1 }))] }, o.D);
// planets and stars painted on the cinema's dark panels
const sky = (k, a, b, y, i) => { for (const [f, h, r, c] of [[[.12, 1.5, .62, 0xe8d79a], [.9, 1.1, .8, 0x7a3f52]], [[.1, 1.4, .5, 0xc8644a], [.93, 1.5, .6, 0x5f9ab0]], [[.08, 1.2, .75, 0x6f8f5a], [.94, 1.3, .5, 0xe0b050]], [[.2, 1.2, .8, 0x5f86b0], [.7, 1.4, .55, 0xe8d79a]]][i]) k.poly(Array.from({ length: 14 }, (_, j) => [a + (b - a) * f + Math.cos(j * .4488) * r, y + h + Math.sin(j * .4488) * r, .77]), c); for (let j = 0; j < 9; j++) { const u = a + (b - a) * ((j * .37 + i * .13) % 1), v = y + .3 + (j * .61 % 1) * 1.7; k.quad(u - .06, u + .06, v, v + .12, .765, 0xf4efd8); } };
export const SPOTS = [
  // Address King Charles: four floors in an L, white and gray-green bays over a stone base
  bld([2829, -465], 13, LG, { m: M.lap, rc: 0xe4e6e6, par: .3, hvac: 8, all: [only(20, mods(KC, { st: 4.6 })), stone] }, [
    [side(2806.3, -457.1, 100, 2.5), tip(.85, .985), tip(.015, .12)], [side(2858.9, -433.6, 57, .94), tip(.02, .2), tip(.8, .98)], [side(2819.2, -483.6, 70, -.6), tip(.02, .13), cano(.5, .62, 3, 2, 0x4b4f55)], [side(2873.2, -461.9, 29, -.63), tip(.05, .95)], [side(2787.9, -504.9, 27, -2.16), tip(.05, .95)]]),
  // Milner Commons: charcoal siding toward the lot, pale siding and wood tones along Kennedy Street
  bld([2830, 1303], 13, DG, { m: M.lap, rc: 0xf0f0ec, par: .6, hvac: 8, all: [stone] }, [
    [side(2828.4, 1302.1, 47, -2.72), mods([[DG, M.lap, 'w'], [DG, M.lap, 'd'], [WD, M.lap, 'w', .3], [DG, M.lap, 'w']], { st: 4.4 })],
    [side(2796.1, 1322.2, 46, -1.51), mods([[DG, M.lap, 'w'], [WD, M.lap, 'd', .3], [DG, M.lap, 'w'], [DG, M.lap, 'd']], { st: 4.4 }), glassy(.4, .58, 5, { h: 3, door: [2] }), cano(.38, .6, 3.2, 2.6, 0x2b2e33), says('MILNER COMMONS', .49, 3.5, 6, .7, { fg: '#f4f1e8' })],
    [side(2847.8, 1284.4, 21, -1.21), mods([[LG, M.lap, 'b'], [LG, M.lap, 'w'], [LG, M.lap, 'w'], [WD, M.lap, 'w', .3]], { st: 5 })],
    [side(2843.9, 1316.3, 63, .45), mods([[LG, M.lap, 'w'], [WD, M.lap, 'w', .5], [LG, M.lap, 'd'], [WD, M.lap, 'b', .4], [WD, M.lap, 'w', .5]], { st: 4.6 })],
    [side(2801.1, 1342.8, 59, 1.63), mods([[LG, M.lap, 'w'], [LG, M.lap, 'b'], [WD, M.lap, 'w', .5], [LG, M.lap, 'd']], { st: 4.6 })],
    [side(2772.6, 1331, 20, -3.07), mods([[LG, M.lap, 'w'], [WD, M.lap, 'b', .3], [LG, M.lap, 'w']], { st: 5 })]]),
  // Alamo Drafthouse at Longview: low pale arcade at the east end, brick hall with a rust-red metal cap stepping up to the west
  bld([3182, 1283], 6.4, 0x8d5546, { m: M.brick, rc: 0xf1f1ee, par: .3, hvac: 10, all: [skirt(0x74463a)] }, [[side(3181.3, 1254.1, 138, -1.63), (k, q) => {
    const R = 0x9c4a38, a = q.X(0), b = q.X(.36), e = q.X(1), y = q.base; k.box(a, b, y + 3.4, y + 5.3, 0, 2.6, 0xd6d3c8); k.box(a, b, y + 5.3, y + 5.75, -.1, 2.8, R, M.seam); k.box(a, b, y + 3.3, y + 3.4, 0, 2.6, 0x8d8a80);
    for (let i = 0; i <= 9; i++) { const u = a + (b - a) * i / 9; k.box(u - .22, u + .22, q.g(u, 2.4) - .3, y + 3.4, 2.1, 2.55, 0x8d5546, M.brick); }
    for (let i = 0; i < 4; i++) { const u = b + (e - b) * i / 4, v = b + (e - b) * (i + 1) / 4, t = [6.6, 7.4, 7.9, 7.2][i]; k.box(u, v, y, y + t, 0, .6, 0x8d5546, M.brick); k.box(u - .1, v + .1, y + t, y + t + .7, -.2, .95, R, M.seam); k.box(u + .8, v - .8, y + 3.6, y + 5.9, .6, .75, 0x26303c); sky(k, u + .8, v - .8, y + 3.6, i); }
  }, glassy(.02, .34, 18, { h: 2.9, k: 'retail', door: [2, 7, 12] }), (k, q) => { for (const f of [.45, .62, .76, .9]) { const u = q.X(f), y = q.base; k.box(u - 3.2, u + 3.2, y, y + 3.1, .6, .7, 0x23262a); for (let i = 0; i < 5; i++) k.glass(u - 3.1 + i * 1.25, u - 1.95 + i * 1.25, y + .1, y + 2.6, .72, 'lobby', y); } },
  (k, q) => { const a = q.X(-.004), b = q.X(.062), y = q.base; k.box(a, b, y + 3.1, y + 5.9, 0, 3, 0x9a7048, M.plank); k.box(a - .15, b + .15, y + 5.9, y + 6.5, -.1, 3.25, 0x9c4a38, M.seam); k.box(b, b + 1, q.g(b, 2) - .5, y + 7.1, 0, 3.1, 0x7d4a3e, M.brick); k.box(a, a + .7, q.g(a, 2) - .5, y + 3.1, 2.3, 3, 0x7d4a3e, M.brick); k.flat([[a + .8, y + 3.9, 3.05], [b - .4, y + 3.9, 3.05], [b - .4, y + 5.4, 3.05], [a + .8, y + 5.4, 3.05]], { t: ['OAK HEART', 'VETERINARY HOSPITAL'], bg: '#2f6a5a', fg: '#f4f1e8', rows: [1.6, .8] }, b - a - 1.2, 1.5); },
  (k, q) => { const u = q.X(.76), y = q.base + 4.1; k.flat([[u - 5, y, .8], [u + 5, y, .8], [u + 5, y + 1.4, .8], [u - 5, y + 1.4, .8]], { t: 'CINEMA', bg: '#26303c', fg: '#e9f0f2' }, 10, 1.4); },
  (k, q) => { const u = q.X(.45), y = q.base + 4.2; k.flat([[u - 6, y, .8], [u + 6, y, .8], [u + 6, y + 1.2, .8], [u - 6, y + 1.2, .8]], { t: 'ALAMO DRAFTHOUSE', bg: '#26303c', fg: '#f3e2b0' }, 12, 1.2); }]]),
  // As Salaam Islamic Center: small pale frame hall under a tan roof
  bld([2939, 1325], 3.4, 0xe6ddc8, { m: M.lap, r: { c: 0xb07a52, rise: 2.8, hip: 0, m: M.shingle, over: .6, wc: 0xe6ddc8 }, all: [skirt(0x8a5a48), only(5, wins(3, .1, .9, { w: 1, h: 1.5 }))] }, [[side(2949.5, 1323.9, 16, -.4), porch(.5, 1.8, 0x2f5a48), says('AS SALAAM ISLAMIC CENTER', .5, .2, 7, .6, { fg: '#2f5a48' })]]),
  // Wake County Human Services: tall red brick block, white-framed bands of glass, set among pines
  bld([4917, 1185], 21, 0x9a5341, { m: M.brick, rc: 0xcfccc2, par: 1, hvac: 7, all: [band(-.9, .9, 0xd9cfba, .15), only(10, (k, q) => { for (let j = 0; j < 5; j++) { const y = q.base + 1.1 + j * 4; k.box(q.X(.05), q.X(.95), y - .3, y - .05, 0, .16, 0xd9cfba); k.glass(q.X(.06), q.X(.94), y, y + 1.9, .06, 'office', y - .9); const n = Math.round(q.L / 3); for (let i = 0; i <= n; i++) { const u = q.X(.06 + .88 * i / n); k.box(u - .3, u + .3, y - .05, y + 1.95, .04, .16, 0x9a5341, M.brick); } } })] },
    [[side(4942.9, 1167, 49, -.04), cano(.42, .62, 3.4, 4, 0xe4dfd0), says('HUMAN SERVICES CENTER', .52, 3.7, 10, .8, { fg: '#fff8ea' })]]),
  bld([4829, 1095], 7.4, 0xd6d0c0, { m: M.concrete, par: .8, hvac: 0, rc: 0x2f4058, all: [deck(.4, 3.4, { c: 0xddd6c6, bay: 9, bc: 0xa3705a, bm: M.brick })] }),
  // care homes
  care([5481, 1235], 4.2), care([5483, 1174], 4.6), care([5470, 1278], 8, { n: 2, D: [[side(5454.8, 1264.8, 49, -1.59), cano(.4, .6, 3.2, 4, 0xe9e2d0, { n: 3 })]] }), care([5532, 1147], 4.4),
  // three-story flats in an L on Michael J. Smith Lane, 2023
  bld([5370, 1112], 9.6, 0xd9d6cc, { m: M.lap, r: { c: 0x4a4e54, rise: 3, hip: 0, m: M.shingle, over: .6, wc: 0xd9d6cc }, all: [only(17, mods([[0xd9d6cc, M.lap, 'd'], [0x5e7482, M.lap, 'b'], [0xd9d6cc, M.lap, 'w'], [0x9a6a54, M.brick, 'w', .4]], { st: 4.6 })), skirt(0x9a6a54, M.brick, 1)] }),
  // New Bern Avenue plazas
  bld([5210, -850], 6, 0xc9b89a, { m: M.brick, rc: 0xeeeeea, par: .3, hvac: 14, all: [skirt(0x8a6a58)] }, [
    ...[[5345.9, -828.5, 18, .06], [5325.2, -839, 43, -1.5], [5297.2, -883.4, 34, -1.49], [5225.2, -849.8, 36, -1.49], [5184, -850.1, 46, -1.49], [5125.6, -854.2, 49, -1.69], [5082.1, -872.1, 28, -1.69]].map(([x, z, L, a]) => [side(x, z, L, a), front({ c: 0xe9dfca, p: 0xb0886a })])]),
  bld([5467, -921], 6.6, 0xd9cdb2, { m: M.stucco, rc: 0xf0f0ec, par: .3, hvac: 12, all: [skirt(0x8f8674)] }, [
    [side(5465.4, -841.9, 45, 2.68), front({ c: 0x3a5f9a, m: M.seam, pan: 0 })], [side(5459.4, -890.1, 24, 2.66), front({ c: 0x3a5f9a, m: M.seam, pan: 0 })], [side(5454.9, -913.5, 21, 2.66), front({ c: 0xefe8d8 })], [side(5421.4, -927.2, 24, 2.66), front({ c: 0xefe8d8 })], [side(5418.5, -982.2, 42, 2.66), front({ c: 0x3a5f9a, m: M.seam, pan: 0 })], [side(5482.5, -934.5, 194, -.48), docks(12, .03, .97, 0xb9b4a6)]]),
  bld([5449, -1082], 7.4, 0xe4d9c0, { m: M.stucco, rc: 0xf0f0ec, par: .3, hvac: 10, all: [skirt(0x8f8674), band(-.4, .5, 0xcdbf9f, .15)] }, [
    [side(5413.2, -1057.3, 53, 2.66), front({ st: 18, c: 0xefe6d2, pans: [0xb0306a, 0xefe6d2, 0xefe6d2] }), says('DISCOUNTS', .17, -.95, 9, .8, { fg: '#ffffff', z: .62 })], [side(5391.7, -1085.8, 17, 2.66), front({ c: 0xefe6d2 })], [side(5502.2, -1092.1, 35, -.48), docks(3, .1, .7, 0xb9b4a6)]]),
];
export const NOPARK = [];
export const CLEAR = [[3180, 1240, 7], [2866, -428, 6], [2850, -424, 6], [2874, -436, 6], [2836, -436, 6], [2878, -448, 6], [2795, 1300, 5], [2840, 1282, 5]];
export const ROWS = [];
export const EXTRAS = [];
