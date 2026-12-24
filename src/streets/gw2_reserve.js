// Wade Avenue at Saint Marys Street: The Reserve at Bishops Park in blue-gray clapboard and red brick behind its pierced-brick wall, and the green-roofed condominiums on the ivy bank by Brighthurst Drive.
import { M, W, K } from './capital_parts.js';
import { xz, hedge, cone, strip } from './wfs_parts.js'; import { apt } from './hbw_parts.js'; import { gables, porchy, pierced } from './gw2_parts.js';
export const CFG = { name: 'Wade Avenue', ax: [1, 0], sides: ['N', 'S'], x0: -1165, x1: -890, cov: 11, q: [-800, -560] };
const BLUE = 0x8ea3b2, RBRK = 0x9a4e3e, SL = 0x5a636c, GG = 0x66756a, OLIVE = 0x6e6650;
// brick bays between stretches of clapboard; tall grouped windows trimmed in white
const reserve = (at, h) => porchy(at, h, BLUE, { fl: Math.max(2, Math.round(h / 3)), p: 'wbwvw', bay: 4.6, rc: SL, rise: 2.8, gr: 2.9, gw: 6.6, st: 15, gc: BLUE, f: { ww: 2.4, wh: 1.85 }, pre: [(k, q) => { if (q.L > 7 && q.L < 12) k.box(q.X(0) + .05, q.X(1) - .05, q.base - 2, q.top + .02, 0, .04, RBRK, M.brick); k.box(q.X(0) - .04, q.X(1) + .04, q.base - 2, q.base + .5, 0, .09, RBRK, M.brick); for (const f of [0, 1]) k.box(q.X(f) - .13, q.X(f) + .13, q.base - .5, q.top, 0, .1, W); k.box(q.X(0), q.X(1), q.top - .4, q.top, 0, .14, W); }] });
const ridge = (at, h) => porchy(at, h, 0xc3bda9, { fl: Math.round(h / 3), rc: GG, rise: 2.6, gr: 2.4, gc: 0xe6e2d6, ch: 0xb5ae9a, cs: 26, p: 'wbwb', f: { ww: 1.5 } });
const olive = (at, h) => porchy(at, h, 0xb9a584, { fl: 2, rc: OLIVE, gr: 2, gc: 0xb9a584, p: 'wwbw', f: { ww: 1.4, wh: 1.4 } });
export const SPOTS = [
  reserve([-1090, -580], 9.6), reserve([-1055, -604], 9), reserve([-1141, -578], 9), reserve([-1157, -527], 9), reserve([-1084, -490], 8.4), reserve([-1057, -494], 8.4),
  ridge([-982, -639], 9.8), ridge([-966, -605], 9.8), ridge([-917, -608], 9.8), ridge([-942, -670], 9), ridge([-934, -655], 9), ridge([-909, -662], 9), ridge([-917, -680], 9),
  olive([-887, -558], 6.5), olive([-944, -485], 6.8), olive([-970, -475], 6.8), olive([-988, -500], 6.8),
];
export const CLEAR = [...strip([[-1158, -619], [-1120, -622], [-1098, -631], [-1072, -642]], 6), [-1160, -600, 7], [-1150, -603, 7], [-1108, -606, 6], [-1090, -618, 6], [-1062, -626, 6], [-1174, -560, 5], [-1172, -536, 5]];
export const ROWS = [];
export const EXTRAS = [
  ...pierced([[-1153, -619], [-1120, -622], [-1098, -631], [-1072, -642], [-1050, -652]]), ...pierced([[-1165, -606], [-1168, -585], [-1171, -563]]),
  // corner panel with the name, set across the angle
  xz(-1160, -612.5, 2.5 + Math.PI, (k, y) => { k.box(-3.6, 3.6, y - .8, y + 2.1, -.2, .2, RBRK, M.brick); k.box(-3.75, 3.75, y + 2.1, y + 2.3, -.3, .3, 0xd8d0c0, M.concrete); for (const s of [-1, 1]) { k.box(s * 3.9 - .45, s * 3.9 + .45, y - .8, y + 2.7, -.45, .45, RBRK, M.brick); k.box(s * 3.9 - .58, s * 3.9 + .58, y + 2.7, y + 2.95, -.58, .58, 0xd8d0c0, M.concrete); } for (const s of [1, -1]) k.flat([[-s * 3, y + .7, s * .23], [s * 3, y + .7, s * .23], [s * 3, y + 1.85, s * .23], [-s * 3, y + 1.85, s * .23]], { t: ['THE RESERVE', 'AT BISHOPS PARK'], fg: '#f1ece0', font: 'serif', lit: .4 }, 6, 1.15); }, [[-4, 4, 0]]),
  ...hedge([[-1154, -615], [-1122, -618]], .5), ...hedge([[-1164, -616], [-1158, -618]], .32, [0xd8a03a, 0xc8503a, 0x5a8a3a]),
  ...[[-990, -684], [-982, -687], [-974, -690], [-966, -693], [-958, -696]].map(([x, z], i) => cone(x, z + 1, 4.6 + (i % 3) * .5, 0x3a6b40)),
];
