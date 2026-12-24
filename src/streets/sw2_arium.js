// Lake Dam Road up the hill to the Beltline: ARIUM Lake Johnson's olive and rust lap flats with tall chimneys and screened porches on the east, the slate blue flats of Remington Place behind the pines on the west, split-rail fences, and the two entrance signs.
import { M, W, K, bld, rw, cano, dr, wires } from './capital_parts.js';
import { xz, hedge, rails } from './wfs_parts.js'; import { apt } from './hbw_parts.js'; import { long, band, board, posts, dots } from './sw2_parts.js'; import { ariums } from './sw2_lake.js';
export const CFG = { name: 'Lake Dam Road', ax: [0, 1], sides: ['W', 'E'], x0: 3190, x1: 4290, cov: 11, q: [-6080, -5740] };
const SH = M.shingle, PI = Math.PI, BLU = 0x4c6484, BL2 = 0x5a7090, GY = 0xa3a9ac, BRN = 0x5b4030;
// Remington Place: slate blue lap, a light belt between floors, white corners, dark decks, one long slope of gray shingles
const rem = (at, i = 0) => apt(at, 5.9, i % 5 === 4 ? GY : i & 1 ? BL2 : BLU, { m: M.lap, p: 'wbdbw', bay: 3.6, r: { hip: 0, c: 0x74787c, rise: 3, over: .4, m: SH, wc: i % 5 === 4 ? GY : i & 1 ? BL2 : BLU }, f: { fl: 2, ww: 1.4, wh: 1.4, sc: 0x4a4038, rc: 0x2f3338, bw: 1.6, bd: 1.7, rs: .8, dc: 0x2f3b4a }, more: [band(2.75, 3, 0xdfe3e4, .06), (k, q) => { for (const u of [q.X(0) + .08, q.X(1) - .08]) k.box(u - .09, u + .09, q.base - 1.5, q.top, 0, .07, W); }] });
export const SPOTS = [
  ...[[-5641, 3374], [-5580, 3398], [-5720, 3403], [-5746, 3449], [-5688, 3450], [-5652, 3508], [-5699, 3511], [-5609, 3516], [-5808, 3500], [-5820, 3546], [-5837, 3600], [-5807, 3647], [-5794, 3697], [-5835, 3722], [-5836, 3807], [-5713, 3645], [-5701, 3707], [-5659, 3745], [-5718, 3769], [-5742, 3806], [-5666, 3822], [-5711, 3868], [-5773, 3877], [-5753, 3936], [-5830, 3972], [-5755, 3985], [-5871, 3999], [-5789, 4034], [-5902, 4053], [-5914, 4107]].map((p, i) => ariums(p, i)),
  // the club by the pool
  bld([-5683, 3645], 4.2, 0x7d7763, { a: PI / 2, m: M.lap, hvac: 0, r: { hip: 1, c: 0x7c7f7e, rise: 3, over: .9, m: SH }, all: [band(-1.5, .9, 0xb3a68f, .1, M.stone), long(4, 99, rw(3, { w: 1.7, h: 1.9, y: 1, f: 0xe6dcbc, lvl: 1 }))] }, { F: [cano(.2, .8, 2.9, 2.6, 0xe6dcbc, { n: 4, pc: 0xe6dcbc })] }),
  ...[[-5910, 3792], [-5949, 3841], [-5909, 3872], [-5996, 3925], [-5919, 3935], [-5958, 3981], [-6023, 3983], [-6085, 4009], [-5999, 4032], [-6161, 4035], [-6089, 4069], [-6143, 4086]].map(rem),
];
export const CLEAR = [...dots([[-5806, 3400], [-5802, 3418], [-5782, 3428]], 7, 7), ...dots([[-5852, 3490], [-5828, 3502]], 8, 7), ...dots([[-5862, 3590], [-5850, 3604]], 8, 7), ...dots([[-5862, 3700], [-5852, 3722]], 8, 7), ...dots([[-5880, 3790], [-5900, 3794]], 8, 8), ...dots([[-5884, 3866], [-5894, 3870]], 7, 8), ...dots([[-5866, 3946], [-5846, 3966]], 8, 6), ...dots([[-5890, 3930], [-5902, 3936]], 7, 7), ...dots([[-5950, 4034], [-5972, 4032]], 8, 7), ...dots([[-5932, 4058], [-5922, 4058]], 7, 6), ...dots([[-5862, 3800], [-5850, 3806]], 7, 7)];
export const NOPARK = [];
export const ROWS = [];
const rd = (x, z, h, ...A) => xz(x, z, h - PI / 2, ...A);
export const EXTRAS = [
  rd(-5803, 3426, 2.02, board(['ARIUM', 'LAKE JOHNSON'], 0x3a4a5c, '#f0ede2', { w: 3.6, h: 1.5, base: [.8, 0xb3a68f, M.stone], rows: [1.7, 1], font: 'sans' }), 2.1), ...hedge([[-5806, 3431], [-5801, 3432.5], [-5797, 3433]], .4),
  // brown brick wall with the oval board of the flats across the way
  rd(-5950.5, 4041, 2.08, (k, y) => { k.box(-2.9, 2.9, y - .8, y + 1.9, -.3, .3, 0x6a4c40, M.brick); for (const s of [-1, 1]) { k.box(s * 3.2 - .42, s * 3.2 + .42, y - .8, y + 2.2, -.42, .42, 0x6a4c40, M.brick); k.box(s * 3.2 - .52, s * 3.2 + .52, y + 2.2, y + 2.36, -.52, .52, 0xd8d0c0); } for (const s of [1, -1]) { const E = (rx, ry, z) => { const g = Array.from({ length: 20 }, (_, i) => [Math.cos(i * .31416) * rx, y + 1.05 + Math.sin(i * .31416) * ry, s * z]); return s > 0 ? g : g.reverse(); }; k.poly(E(1.85, .78, .32), 0xe9e4d6); k.poly(E(1.72, .67, .34), 0x5a4a44); k.flat([[-s * 1.35, y + .68, s * .36], [s * 1.35, y + .68, s * .36], [s * 1.35, y + 1.42, s * .36], [-s * 1.35, y + 1.42, s * .36]], { t: ['REMINGTON', 'PLACE'], fg: '#f4f0e4', bg: '#5a4a44', font: 'serif' }, 2.7, .74); } }, 3.6),
  rd(-5880.5, 3601, 1.56, board(['MAGNOLIA', 'COTTAGE'], 0x2f6a78, '#f4f0e0', { w: 1.6, h: .9, up: .7 }), 1),
  // dark brown split rails along the east shoulder
  ...posts([[-5861.5, 3556], [-5862.5, 3580]], 1.1, BRN, 2), ...posts([[-5862, 3630], [-5862, 3680]], 1.1, BRN, 2), ...posts([[-5921, 4028], [-5930, 4044]], 1.1, BRN, 2),
  ...wires([[-5858, 3528], [-5863, 3568], [-5863, 3612], [-5863, 3655], [-5862, 3700], [-5861, 3745], [-5860, 3790]].map(([x, z]) => [x + 1.5, z])),
  // pool by the club
  xz(-5664, 3668, .1, (k, y) => { k.box(-8.5, 8.5, y - .8, y + .06, -5.5, 5.5, 0xd8d2c2, M.concrete); k.box(-6, 6, y + .06, y + .09, -3, 3, 0x4fb8d8); for (const s of [-1, 1]) k.rail(-8.5, 8.5, y + .05, s * 5.5 - .02, s * 5.5 + .02, { s: .6, h: 1.2, c: K }); }, 7),
];
