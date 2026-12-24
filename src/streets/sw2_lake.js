// Lake Dam Road from Avent Ferry to the bridge and the hill above it: The Summit's pale lap flats over red brick on the bank, the four-storey gray-green Lake Park buildings with cream tops and white porches, and the first of the olive and rust ARIUM flats past the bridge.
import { M, W, K, bld, wins, rw } from './capital_parts.js';
import { xz, hedge, cars, rails } from './wfs_parts.js'; import { apt } from './hbw_parts.js'; import { long, band, board, peaks, posts, dots } from './sw2_parts.js';
export const CFG = { name: 'Lake Dam Road', ax: [0, 1], sides: ['W', 'E'], x0: 2690, x1: 3190, cov: 11, q: [-5900, -5700] };
const SH = M.shingle, PI = Math.PI, RED = 0x984c3c, PG = 0xdcdeda, LG = 0x97a294, CT = 0xe9e0c8, TB = 0x9a7d60, RB = 0x9c4334;
// The Summit: red brick ground floor and piers, pale lap above, white porches with dark screens
const summit = (at) => apt(at, 8.4, PG, { m: M.lap, p: 'wbww', bay: 3.4, r: { hip: 0, c: 0x7f8689, rise: 2.8, over: .5, m: SH, wc: PG }, f: { fl: 3, ww: 1.05, wh: 1.5, sc: W, rc: W, bw: 1.6, bd: 1.5, rs: .8 }, pre: [(k, q) => { k.box(q.X(0) - .04, q.X(1) + .04, q.base - 8, q.base + 2.75, 0, .05, RED, M.brick); if (q.L > 9) for (const s of [q.X(0) + .4, q.X(1) - .4]) k.box(s - .45, s + .45, q.base - 8, q.top, 0, .12, RED, M.brick); }], more: [band(2.72, 2.92, W, .09)] });
// Lake Park: three gray-green lap floors, a white belt, a cream board-and-batten top floor; porch stacks stand between lap piers under small white-edged gables
const P4 = 'wbw', lake = (h = 11.6, fl = 4) => (at) => { const t = h * (fl - 1) / fl; return apt(at, h, LG, { m: M.lap, p: P4, bay: 4.3, r: { hip: 0, c: TB, rise: 2.9, over: .6, m: SH, wc: CT }, f: { fl, ww: 1.8, wh: 1.6, sc: W, rc: W, bw: 1.55, bd: 1.35, rs: .8 }, pre: [(k, q) => { k.box(q.X(0) - .05, q.X(1) + .05, q.base + t, q.top, 0, .05, CT, M.batten); for (const u of [q.X(0) + .1, q.X(1) - .1]) k.box(u - .14, u + .14, q.base - 2, q.top, 0, .08, W); }], more: [band(t - .12, t + .16, W, .1), peaks(P4, 4.3, TB, CT, { w: 4.4, pier: LG, d: 1.35, rise: 1.7 })] }); };
// the open stair between each pair: red lap ends, white landings
const breeze = (h, fl) => (at) => bld(at, h, RB, { m: M.lap, hvac: 0, r: { hip: 0, c: 0x8f3f32, rise: 1.6, over: .3, m: SH, wc: RB }, all: [(k, q) => { if (q.L < 3) return; const n = Math.max(1, Math.round(q.L / 6)); for (let i = 0; i < n; i++) { const m = q.X((i + .5) / n), s = Math.min(1.8, q.L / n / 2 - .3); for (let f = 0; f < fl; f++) { const y = q.base + f * h / fl; k.box(m - s, m + s, y + .1, y + h / fl - .5, 0, .05, 0x3a322d); k.box(m - s - .1, m + s + .1, y - .1, y + .1, 0, .4, W); if (f) k.rail(m - s, m + s, y, .28, .36, { s: .8, h: 1, c: W }); } } }] });
export const ariums = (at, i = 0, o = {}) => { const OL = [0x747460, 0x7d7763, 0x6c7162][i % 3], TC = [0xb0603c, 0xa05a40, 0xb56a44][i % 3]; return apt(at, 5.9, OL, { m: M.lap, p: 'wbbw', bay: 4, r: { hip: 0, c: 0x7c7f7e, rise: 2.5, over: .5, m: SH, wc: TC }, f: { fl: 2, ww: 1.6, wh: 1.5, f: 0xe6dcbc, sc: 0xe0d6b6, rc: 0x3a3632, bw: 1.75, bd: 1.6, post: 0xe6dcbc, solid: OL, sm: M.lap }, pre: [(k, q) => { if (q.L < 5) { k.box(q.X(0), q.X(1), q.base - 3, q.top, 0, .03, TC, M.lap); return; } if (q.L < 11) { k.box(q.X(0), q.X(.5), q.base - 3, q.top, 0, .03, 0x8d6a54, M.brick); return; } k.box(q.X(.26), q.X(.74), q.base - 3, q.top, 0, .03, TC, M.lap); }], more: [(k, q) => { for (const u of [q.X(0) + .1, q.X(1) - .1]) k.box(u - .1, u + .1, q.base - 1.5, q.top, 0, .08, 0xe6dcbc); if (q.L < 11) return; k.box(-.75, .75, q.base - 1.5, q.top + 3.6, 0, .6, OL, M.lap); k.box(-.85, .85, q.top + 3.6, q.top + 3.8, -.1, .7, 0xe6dcbc); k.box(-.3, .3, q.top + 3.8, q.top + 4.2, .1, .5, 0x4a4744); }], ...o }); };
export const SPOTS = [
  ...[[-5840, 2658], [-5740, 2643], [-5798, 2771], [-5775, 2816], [-5730, 2843], [-5640, 2863], [-5553, 2849], [-5530, 2899], [-5532, 2769], [-5558, 2707]].map(summit),
  ...[[-5719, 2732], [-5666, 2766]].map((p) => apt(p, 5.6, 0xb5a68c, { m: M.lap, p: 'wbdw', r: { hip: 0, c: 0x7d766c, rise: 2.2, over: .5, m: SH, wc: 0xb5a68c }, f: { fl: 2, dc: 0x4a5a5a } })),
  ...[[-5705, 2949], [-5733, 2949], [-5665, 2952], [-5636, 2955], [-5602, 2964], [-5575, 2973], [-5723, 3055], [-5695, 3056], [-5661, 3058], [-5633, 3062], [-5562, 3096], [-5553, 3123]].map(lake()),
  ...[[-5485, 3009], [-5512, 3018], [-5406, 3105], [-5433, 3115], [-5470, 3128], [-5497, 3137]].map(lake(8.8, 3)),
  ...[[-5719, 2948], [-5650, 2952], [-5588, 2968], [-5709, 3055], [-5647, 3060], [-5558, 3109]].map(breeze(11, 4)), ...[[-5498, 3014], [-5420, 3110], [-5484, 3132]].map(breeze(8.3, 3)),
  ...[[-5716, 3203], [-5725, 3244], [-5623, 3229], [-5607, 3273], [-5556, 3296], [-5726, 3308], [-5657, 3311], [-5544, 3359]].map((p, i) => ariums(p, i)),
];
export const CLEAR = [...dots([[-5834, 2776], [-5812, 2774]], 8, 7), ...dots([[-5815, 2812], [-5790, 2816]], 8, 7), ...dots([[-5765, 2946], [-5748, 2949]], 7, 9), ...dots([[-5748, 2975], [-5738, 2985]], 7, 7), ...dots([[-5745, 3048], [-5738, 3066]], 7, 9), ...dots([[-5752, 3204], [-5736, 3206]], 8, 6), ...dots([[-5757, 3240], [-5740, 3246]], 8, 7), ...dots([[-5758, 3300], [-5744, 3308]], 8, 7)];
export const NOPARK = [];
export const ROWS = [];
const rd = (x, z, h, ...A) => xz(x, z, h - PI / 2, ...A);
export const EXTRAS = [
  rd(-5838, 2731, 1.12, board('THE SUMMIT', 0x24508f, '#ffffff', { w: 3, h: 1.2, up: .6 }), 1.6),
  rd(-5745, 2977, 1.39, board('LAKE PARK', 0xf6f4ec, '#b03228', { w: 3.6, h: 1.3, up: .5 }), 1.9),
  ...hedge([[-5742.5, 2992], [-5739.5, 3016], [-5738, 3036]], .55, [0x4a7c36, 0x417230]),
  // white three-rail fences by the lot at both ends of the dam
  ...posts([[-5764, 2930], [-5754.5, 2962]], 1.25, W), ...posts([[-5744, 3040], [-5743.5, 3078]], 1.25, W),
  // pool in the middle of the ring
  xz(-5668, 3003, .1, (k, y) => { k.box(-9, 9, y - .8, y + .06, -6, 6, 0xd8d2c2, M.concrete); k.box(-6.6, 6.6, y + .06, y + .09, -3.4, 3.4, 0x4fb8d8); for (const s of [-1, 1]) { k.rail(-9, 9, y + .05, s * 6 - .02, s * 6 + .02, { s: .6, h: 1.2, c: K }); for (let i = 0; i < 5; i++) k.box(-6 + i * 2.8, -5.3 + i * 2.8, y + .3, y + .42, Math.min(s * 4, s * 5.4), Math.max(s * 4, s * 5.4), W); } }, 8),
  // sand volleyball court
  xz(-5626, 3008, .15, (k, y) => { k.box(-8, 8, y - .6, y + .05, -4.5, 4.5, 0xe2cf9f); for (const s of [-1, 1]) k.box(-.06, .06, y - .3, y + 2.5, s * 4.3 - .06, s * 4.3 + .06, 0x55595d); for (const v of [1.5, 2, 2.4]) k.bar([0, y + v, -4.3], [0, y + v, 4.3], .02, W); }, 1),
  ...cars([[-5730, 2976], [-5690, 2979]], 1.6, { gap: .3 }), ...cars([[-5716, 3034], [-5680, 3036]], -1.5, { gap: .3 }),
];
