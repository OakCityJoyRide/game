// Calumet Drive, Holston Lane and the flats behind New Bern Avenue: about sixty 1970s apartment houses of red-brown brick with cream window panels and shingled roof skirts, the Pines of Ashton gate with its flags, and the tan brick flats on New Bern Ridge Drive.
import { M, W, K, SL, bld, OFF, board, xz, mans73, duo, hip3, flagpole, shrubs, rocks, H, GRN, CRM, klas, skirt, band, only, wins, dormf, porch, gard, low, dr } from './e6_parts.js';
export const CFG = OFF('Calumet Drive (e6)');
const m2 = (L, o) => L.map((p) => mans73(p, 2, o)), m3 = (L, o) => L.map((p) => mans73(p, 3, o)), WS = 0xe9e5d8, TN = 0xd8ccb0;
export const SPOTS = [
  // three floors: the first houses inside the gate
  ...m3([[5020, 42], [5095, 72], [5134, 104], [5186, 109], [5219, 91], [5261, 93], [5316, 65], [5311, 117]]),
  ...m2([[4942, 118], [4943, 162], [4980, 140], [5019, 148], [5054, 139], [4932, 197], [5047, 183], [5028, 215], [5021, 259], [5046, 310]]),
  ...m2([[5170, 175], [5205, 193], [5157, 215], [5144, 248], [5139, 287], [5105, 317], [5204, 248]], { c: 0x8f5f4a, p: TN }),
  // brick below, pale siding above
  ...[[5314, 213], [5276, 221], [5296, 185], [5296, 243], [5273, 262], [5346, 228], [5228, 286], [5322, 299], [5333, 334], [5371, 307]].map((p) => duo(p, WS)),
  ...[[5230, 340], [5199, 326], [5283, 352], [5249, 383], [5287, 410], [5249, 434], [5372, 359], [5346, 429]].map((p) => duo(p, TN, { b: 0x8d5c48 })),
  ...m2([[5149, 348], [5109, 376], [5129, 405], [5154, 429]], { c: 0xa06e55 }),
  // round the tennis courts
  ...m2([[5371, 82], [5350, 128], [5398, 34], [5446, 19], [5494, 71], [5499, 129], [5476, 181], [5430, 212], [5426, 254], [5467, 266], [5508, 297]], { c: 0x935a46, sh: 0x574438 }),
  ...[[5449, 411], [5464, 362], [5503, 405]].map((p) => duo(p, WS, { b: 0x935a46 })),
  bld([4984, 226], 3.2, 0x86543f, { m: M.brick, r: { c: 0x50545a, rise: 2, hip: 1, m: M.shingle, over: .9 }, all: [skirt(0x754835), only(5, wins(3, .08, .92, { w: 1.6, h: 1.5 }))] }, { F: [porch(.5, 1.8, 0x1f5a46)] }),
  bld([5512, 349], 3.4, 0x935a46, { m: M.brick, r: { c: 0x50545a, rise: 2, hip: 1, m: M.shingle, over: .9 }, all: [skirt(0x6f4133), only(5, wins(3, .08, .92, { w: 1.6, h: 1.5 }))] }, { F: [porch(.5, 1.8, 0x36405a)] }),
  // New Bern Ridge Drive: tan brick, three floors, wide hip roofs, open stairs
  ...[[5302, -210], [5351, -180], [5434, -172], [5357, -243], [5304, -263], [5231, -247], [5183, -245], [5228, -204]].map((p) => hip3(p, 3, 0xbfae94, 0x6d6a62, { bal: 1 })),
  bld([5175, -205], 3.8, 0xbfae94, { m: M.brick, r: { c: 0x6d6a62, rise: 3, hip: 1, m: M.shingle, over: .8 }, all: [skirt(0xa89880), only(5, wins(3, .06, .94, { w: 1.6, h: 1.8 }))] }, { F: [porch(.5, 2.2, 0x36405a)] }),
  // garages of the same brick
  ...[[5252, -168], [5166, -171]].map((p) => bld(p, 2.7, 0xbfae94, { m: M.brick, r: { c: 0x6d6a62, rise: 1.6, hip: 0, m: M.shingle, over: .4, wc: 0xbfae94 }, all: [skirt(0xa89880), only(12, (k, q) => { const n = Math.round(q.L / 3.6); for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n); k.box(u - 1.35, u + 1.35, q.g(u), q.g(u) + 2.2, 0, .06, 0xe9e6dc, M.corrugated); } })] })),
  // child care center on Kelley Austin Drive: brick, long gable with three small dormers
  bld([5093, -266], 4, 0x9a5846, { m: M.brick, a: H, r: { c: 0x4e5257, rise: 3.6, hip: 0, m: M.shingle, over: .6, wc: 0xe9e2d0 }, all: [skirt(0x84483a), band(-.4, .4, W, .2), only(9, klas(1, { st: 4, h: 1.7 })), only(30, dormf(3, 0xe9e2d0, 0x4e5257, { y: .8, z: -1.6 }))] }, { F: [porch(.5, 2.6, 0x36405a)] }),
];
export const NOPARK = [];
export const CLEAR = [[5002, 70, 8], [5014, 72, 7], [4994, 66, 7], [4996, 90, 8], [5006, 94, 7], [4986, 88, 6], [5330, 132, 7], [5318, 150, 6], [5238, 110, 7]];
export const ROWS = [];
export const EXTRAS = [
  board(4996, 87, Math.PI + .1, 'PINES OF ASHTON', 3.6, 1.1, GRN, CRM), board(5004, 68, Math.PI + .1, 'PINES OF ASHTON', 3.6, 1.1, GRN, CRM), flagpole(5010, 70, 0, 9.5), flagpole(4992, 91, 0, 8.6), ...shrubs([[5009, 71], [5022, 77]], 1, 2.2, [0x7f9f3a, 0x3f6f34]), ...shrubs([[4999, 89], [5010, 95]], .9),
  board(5236, 124, Math.PI, 'HUNTERS CHASE', 2.8, .9, GRN, CRM),
];
