// Townhouse courts and garden flats north of Five Points and along Mills Street: Highpark Lane, Fallon Grove, Draper View, Bellair, West Oak, Anderson Flats, Highland Gardens, Penley Circle, Ledbetter Court and Sidford Alley.
import { M, W, OFF, bld, side, only, skirt, flat, gard, rowt, hs, band, bays, dormf, low, SH, DK } from './n6_parts.js';
export const CFG = OFF('Highpark to Bellair rows (n6)');
const B = 0x94503e, D = 0x7d4336, T = 0xb08a66, S = 0x8f9a86, G = 0x9aa0a0, C = 0xe4dcc8, N = 0x56636e, b = M.brick, l = M.lap, st = M.stone, R = 0x8d8270;
const hi = (at, w, N) => rowt(at, w, N, 3, [[B, b], [0x8a4a3a, b]], { g: 1, rc: R, gc: C, gm: l, dc: [0x25282b, 0x6a2f28, 0x2f3b34], f: D });
const fg = [[0xb9b09c, l], [0x8d979a, l], [C, l], [0x7c8574, l]], dv = [[D, b], [G, l], [0xe9e5da, l], [N, l]], hg = [[B, b], [0xb59a7e, b], [0x8a8f86, l]];
export const SPOTS = [
  // Highpark Lane: three-floor brick rows, a pale gable over each house
  hi([878, -2057], [871, -2057, 18, 3.13], 3), hi([881, -2025], [874, -2025, 35, 3.13], 5), hi([877, -2079], [870, -2079, 18, 3.13], 3), hi([877, -2101], [870, -2101, 18, 3.13], 3), hi([852, -2114], [852, -2108, 23, 1.56], 4), hi([828, -2114], [828, -2108, 12, 1.56], 2),
  // Fallon Grove Way: gabled rows with garages
  rowt([782, -2518], [791, -2514, 37, .45], 5, 2, fg, { g: 1, gar: 1, rc: 0x6b6a68, gc: 0xc9c2b2, gm: M.batten, f: 0x9a9184 }), rowt([801, -2556], [810, -2552, 37, .44], 5, 2, [fg[2], fg[1], fg[0], fg[3]], { g: 1, gar: 1, rc: 0x87857f, gc: 0xc9c2b2, gm: M.batten, f: 0x9a9184 }), rowt([821, -2507], [810, -2512, 19, -2.69], 3, 2, [fg[3], fg[2], fg[0]], { g: 1, gar: 1, rc: 0x5f625e }),
  // Draper View Loop: tight new rows facing each other
  rowt([472, -1476], [463, -1482, 19, -1.56], 3, 3, dv, { back: [482, -1481, 18, -1.45], g: 2, rc: 0x626d71, dc: [0x25282b, 0x8a2f28, 0x3f6a8c] }), rowt([474, -1496], [474, -1490, 39, 1.61], 7, 3, [dv[2], dv[0], dv[3], dv[1]], { g: 2, rc: 0x565f66, dc: [0x3f6a8c, 0x25282b, 0x8a2f28] }),
  // Bellair: three floors, tan and sage
  rowt([1514, -2557], [1521, -2556, 30, .15], 5, 3, [[0xc4b496, l], [0x9aa08a, l], [T, b]], { g: 2, rc: 0x787f7c, f: 0x8f5a45 }), rowt([1539, -2580], [1538, -2573, 34, 1.71], 5, 3, [[0x9aa08a, l], [T, b], [0xc4b496, l]], { g: 2, rc: 0x677271, f: 0x8f5a45 }),
  // Ledbetter Court, Reaves Drive, Penley Circle, Blenheim Drive
  rowt([775, -2137], [776, -2130, 23, 1.52], 4, 2, [[N, l], [C, l]], { g: 2, rc: 0x5f6a74 }), hs([139, -2136], 'S', 0xf0ede4, 0x4a555a, 2, [151, -2132, 11, -.07], { wf: DK }),
  rowt([-18, -4518], [-21, -4511, 32, 1.51], 5, 2, [[0xe4dcc8, l], [D, b], [0x8f9a92, l], [B, b], [0xc9bfa8, l]], { g: 2, rc: 0x676a65, rise: 4, dc: [0x25282b, 0x6a2f28] }), rowt([-2929, -4337], [-2922, -4340, 14, .04], 2, 2, [[0x8a7a64, l], [B, b]], { rc: 0x545a63, rise: 2.4 }),
  // Highland Gardens: stepped brick rows of the eighties
  rowt([-3737, -2450], [-3729, -2461, 19, -1.65], 3, 2, hg, { rc: 0x545f54, rise: 3.6, dc: [0x2f3b34, 0x7a2f28] }), rowt([-3793, -2405], [-3777, -2416, 14, -1.82], 2, 3, hg, { rc: 0x59636a, rise: 3.6, back: [-3788, -2393, 17, 1.33] }), rowt([-3767, -2496], [-3768, -2489, 36, .95], 5, 2, hg, { g: 2, rc: 0x676f77, rise: 3.6, dc: [0x2f3b34, 0x7a2f28, 0x25282b] }),
  // garden flats: West Oak off Ruark Court, Anderson Flats, the court on Reaves Drive, hipped blocks on East Drewry Lane
  gard([1062, -2467], 2, 0xc9bda4, 0x5a625f, { hip: 0, f: D, up: .5 }), gard([1104, -2525], 3, 0xc9bda4, 0x7c8281, { hip: 0, f: D, up: .5 }), gard([734, -3395], 3, 0xb5aa94, 0x3f4a50, { hip: 0, f: B, up: 1 }), gard([794, -3385], 3, 0xb5aa94, 0x3e4b4e, { hip: 0, f: B, up: 1 }), gard([68, -2101], 2, 0x8f5a45, 0x4a5449, { m: b, hip: 0, rise: 1.8 }), gard([508, -3574], 3, 0xcfc4ae, 0x72766f, { f: B, up: 2.6, rise: 4 }),
  // Sidford Alley: new three-floor houses close together
  hs([-1217, -2401], 'S', 0xe9e5da, 0x4a4e53, 3, [-1227, -2399, 7, -3.13], { m: l, ch: 0, wf: DK }), hs([-1217, -2420], 'S', 0x7f8c8a, 0x4a4e53, 3, [-1226, -2419, 14, -3.13], { m: l, ch: 0, g: 0xe9e5da }),
  // long white bungalow with a new rear wing
  hs([289, -1497], 'S', 0xeceae4, 0xd8d8d2, 2, [305, -1507, 11, -.57], { m: l, rise: 2.4, g: 0xeceae4 }),
];
export const NOPARK = [];
export const CLEAR = [[797, -2511, 5], [816, -2549, 5], [866, -2057, 5], [866, -2079, 5], [866, -2101, 5], [1530, -2555, 7], [1540, -2564, 7], [776, -2124, 5], [-21, -4504, 5], [-3762, -2480, 7], [-3728, -2470, 7], [-3775, -2424, 6], [1062, -2455, 7], [1094, -2512, 7]];
export const ROWS = [];
export const EXTRAS = [];
