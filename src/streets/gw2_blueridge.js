// Blue Ridge Road at Trinity Road: the state highway yard with its striped block shops, plum sawtooth roofs and yellow trucks, the low brick veterinary annex across its field, and the three-story flats with white porches along Trinity Road.
import { M, W, K, bld, pan, fascia, rw, roll, truck, GAL } from './capital_parts.js';
import { xz, side, hedge, rails, cars, strip } from './wfs_parts.js'; import { apt, trim } from './hbw_parts.js'; import { gables } from './gw2_parts.js';
export const CFG = { name: 'Blue Ridge Road', ax: [0, -1], sides: ['E', 'W'], x0: 950, x1: 1130, cov: 13, q: [-6200, -6000] };
const BLK = 0xb09a84, STR = 0x9a8470, PLUM = 0x7c4456, STUC = 0xc3bcb0, YEL = 0xf0b428, OLV = 0x6f6f5c, CRM = 0xeee8d6, GRF = 0x66706c;
// striped split-face block
const block = (k, q) => { for (const y of [1.1, 2.6, 4.1]) k.box(q.X(0), q.X(1), q.base + y, q.base + y + .4, 0, .04, STR, M.block); k.box(q.X(0) - .05, q.X(1) + .05, q.top - .1, q.top + .4, 0, .12, 0x8d7866); };
// plum monitors standing up through the roof: x0..x1, z0..z1 on the map, high side to the north
const saw = (L) => (k, e) => { k.at(0, 0, 0); for (const [x0, x1, z0, z1] of L) { const y = e.top, h = 2.6; k.poly([[x0, y + .2, z1], [x1, y + .2, z1], [x1, y + h, z0], [x0, y + h, z0]], PLUM, M.seam); k.poly([[x1, y, z0], [x0, y, z0], [x0, y + h, z0], [x1, y + h, z0]], 0x9fb4bc); k.poly([[x1, y, z1], [x1, y, z0], [x1, y + h, z0]], BLK, M.block); k.poly([[x0, y, z0], [x0, y, z1], [x0, y + h, z0]], BLK, M.block); } };
// flats: olive ends, cream fronts, two-tier white porches, a peak at every other pair of homes
const triple = (at, h = 10.4) => apt(at, h, OLV, { m: M.lap, p: 'wbbw', bay: 3.7, r: { hip: 0, c: GRF, rise: 2.8, over: .5, m: M.shingle, wc: OLV }, f: { fl: 3, ww: 1.8, wh: 1.7, sc: W, rc: 0x2f3336, post: W, bw: 1.75, bd: 1.7, rs: .45 }, pre: [(k, q) => { if (q.L > 7.9) { pan(0, 1, 3, null, CRM, { d: .04, m: M.lap })(k, q); trim(0, 1, -.35, 0, W, .12)(k, q); } }], more: [gables(14, 7, 2.6, GRF, OLV, { min: 13 })] });
export const SPOTS = [
  // main shop: gabled stucco portal toward the road
  bld([-6162, -1018], 7.6, BLK, { a: .08, m: M.block, hvac: 0, par: .4, rc: 0xb5ab9b, wide: 60, all: [block, rw(7, { w: 1.8, h: .9, y: -1.9, f: 0x5b5048 })], extra: saw([[-6157, -6148, -1040, -1033], [-6157, -6148, -1027, -1020], [-6157, -6148, -1013.5, -1007], [-6157, -6148, -1003, -996]]) }, [[side(-6146.6, -1018.6, 50.9, .08), (k, q) => { for (const f of [.27, .72]) { const u = q.X(f), y = q.g(u), t = q.top + .6; k.box(u - 4, u + 4, y - 1, t, 0, .7, STUC, M.stucco); k.poly([[u - 4.4, t, .7], [u + 4.4, t, .7], [u, t + 3, .7]], STUC, M.stucco); k.poly([[u - 2.4, t + .35, .74], [u + 2.4, t + .35, .74], [u, t + 2, .74]], 0x9a7452); for (const s of [-1, 1]) k.bar([u + s * 4.6, t - .1, .75], [u, t + 3.15, .75], .16, 0x9d968a); } }], [side(-6171.5, -1031.5, 28.6, -3.06), roll(5, .03, .97, { w: 1.9, h: 4.2, c: 0xb9aea0 })]]),
  // truck shed at the back of the yard
  bld([-6168, -1088], 7, BLK, { a: .08, m: M.block, hvac: 0, par: .4, rc: 0xb5ab9b, wide: 40, all: [block], extra: saw([[-6179, -6172, -1097, -1080], [-6169, -6162, -1097, -1080]]) }, [[side(-6169.4, -1078.8, 54.6, 1.65), roll(8, .03, .97, { w: 2.2, h: 4.4, c: 0xc3b9aa })], [side(-6141.4, -1086.3, 19.4, .08), rw(5, { w: 1.6, h: 1, y: -2, f: 0x5b5048 })]]),
  // salt barn: one slope white, one dark
  bld([-6245, -1104], 5.6, 0xd6d4cc, { a: .07, m: M.seam, hvac: 0, r: { hip: 0, c: 0xe9e9e6, rise: 3.4, over: .4, m: M.seam, wc: 0xd6d4cc } }, [[side(-6230.9, -1102.8, 19.6, .07), (k, q) => k.box(q.X(.1), q.X(.9), q.g(0) - .3, q.top - .5, 0, .08, 0x2b2927)]]),
  bld([-6248, -951], 4.6, BLK, { a: 1.65, m: M.block, hvac: 1, par: .4, rc: 0xb0a591, all: [block, rw(5, { w: 1.7, h: 1.1, y: 1.4, f: 0x5b5048 })] }),
  // vet school annex: one low story of red brick, white window bands under a white edge
  bld([-6013, -1079], 3.5, 0xa24d3c, { a: -3.06, hvac: 1, par: .1, rc: 0x8f9194, all: [(k, q) => { if (q.L < 9) return; const n = Math.round(q.L / 8); for (let i = 0; i < n; i++) { const a = q.X((i + .16) / n), b = q.X((i + .84) / n); k.box(a, b, q.base + .9, q.base + 2.7, 0, .06, W); for (let u = a + .15; u < b - 1; u += 1.35) k.glass(u, u + 1.15, q.base + 1.35, q.base + 2.6, .08, 'win', q.base); } }, fascia(.45, 0xf1f0ea, { d: .7, w: .7 })] }),
  triple([-6282, -1042]), triple([-6332, -1033]), triple([-6332, -1089]), triple([-6344, -977]), triple([-6390, -1020]), triple([-6385, -1104]), triple([-6453, -989]), triple([-6437, -1035]), triple([-6416, -985]), triple([-6383, -981]),
];
export const CLEAR = [...strip([[-6128, -1005], [-6130, -1040]], 8), [-6136, -1022, 7], ...strip([[-6360, -957], [-6312, -954]], 8), ...strip([[-6088, -1100], [-6086, -1060]], 8), [-6060, -1080, 10], [-6040, -1080, 10]];
export const ROWS = [];
const guide = (L) => (k, y) => { for (const s of [-1.3, 1.3]) k.box(s - .06, s + .06, y - .5, y + 3.6, -.06, .06, 0x8f8a80); k.box(-1.9, 1.9, y + 2.2, y + 3.7, -.04, .04, GAL); for (const s of [1, -1]) k.flat([[-s * 1.86, y + 2.24, s * .06], [s * 1.86, y + 2.24, s * .06], [s * 1.86, y + 3.66, s * .06], [-s * 1.86, y + 3.66, s * .06]], { t: L, fg: '#ffffff', bg: '#0b7a4a', font: 'sans', lit: .5 }, 3.7, 1.4); };
export const EXTRAS = [
  xz(-6124.5, -1003, 0, guide(['Division of Highways', 'Maintenance Yard']), .4),
  ...cars([[-6139, -1034], [-6137, -1000]], 1.65, { gap: .2 }), ...cars([[-6140, -1072], [-6138, -1050]], 1.65, { gap: .35 }),
  // the yellow fleet, nose to tail in the yard
  ...[[-6186, -1040], [-6192, -1040.5], [-6198, -1041], [-6204, -1041.5], [-6186, -1050], [-6192, -1050.5], [-6198, -1051], [-6212, -1022], [-6212, -1030]].map(([x, z], i) => xz(x, z, 1.65, truck(i % 4 === 3 ? W : YEL, { L: 6.2, cab: YEL, stripe: 0x3a3d40 }), 1.3)),
  // junipers on the bank in front of the shed
  ...hedge([[-6129, -1112], [-6126, -1070]], .75, [0x5a7f3c, 0x6b8a48, 0x4f7238]),
  ...rails([[-6133, -1102], [-6133, -1116]], 2.1, 0x9aa0a2),
];
