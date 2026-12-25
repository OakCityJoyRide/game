// Schools and the big church of the east side: Powell Elementary on Marlborough Road, Poe Elementary on Peyton Street, Bugg Elementary on Cooper Road, and Fellowship Raleigh at the bend of Lord Berkley Road.
import { M, W, K, SL, bld, OFF, side, xz, board, says, only, band, skirt, slots, glassy, wins, dr, cano, porch, school, entry, flagpole, brickSign, shrubs, dress, mass, klas, H, RB, DKB, GRN, CRM } from './e6_parts.js';
export const CFG = OFF('East side schools (e6)');
export const SPOTS = [
  // Powell: long flat-roofed brick wings, gym block toward the road, canopy at the bus loop
  school([3329, -593], 4.3, 0x86463a, { e: 0xd9d4c6, st: 5.4, w: .3, p: 0x8f9b8e }, [
    [side(3286.6, -559.4, 28, 2.66), entry(.62, 5.4, { c: 0xe6e1d3, d: 4.5 }), says('POWELL ELEMENTARY SCHOOL', .25, 3.35, 9, .8, { fg: '#fff8ea' })],
    [side(3268, -581.5, 20, 2.66), says('POWELL', .5, 2.9, 5, 1, { fg: '#fff8ea' })],
  ]),
  // Poe: 1960 classroom rows under wide pale eaves, glass between brick ends, dark green entry canopy
  school([3118, 1803], 3.9, 0x9a5542, { e: 0xeceae2, st: 4.2, w: .42, wh: 1.8, p: 0x3f7f7a }, [
    [side(3064.2, 1811.8, 23, -2.78), entry(.5, 5, { c: 0x2f5a48, pc: 0x2f5a48, d: 5 }), says('POE ELEMENTARY SCHOOL', .5, -.05, 9, .7, { fg: '#2f3b34', z: .33 })],
    [side(3090, 1769.3, 75, -2.77), dr(.3, 0x2f5a7a), dr(.7, 0x2f5a7a)], [side(3126.2, 1841.3, 63, .36), dr(.4, 0x2f5a7a)],
  ]),
  bld([3092, 1894], 6.4, 0x9a5542, { m: M.brick, r: { c: 0x7f9a94, rise: 1.6, hip: 0, m: M.seam, over: .4, wc: 0x9a5542 }, all: [skirt(DKB), band(3.4, .3, 0xeceae2, .08), only(9, wins(4, .06, .94, { w: 2, h: 1, y: 4.2, lvl: 1 }))] }, [[side(3082.1, 1890.2, 25, -2.78), dr(.45, 0x2f5a7a), dr(.52, 0x2f5a7a), cano(.38, .6, 2.8, 2, 0x2f5a48)]]),
  // Bugg: pale block and brick, flat roofs stepping up the hill, white covered walk along the drive
  school([4860, 2692], 4.4, 0xa9624c, { e: 0xf0ede2, st: 4.8, p: 0xc98a3a, wh: 1.6 }, [
    [side(4811.3, 2718.6, 55, -2.99), cano(.02, .98, 3, 3.2, 0xeeece4, { n: 9, pc: 0xeeece4 }), dr(.5, 0x2f4f7d)],
    [side(4820.4, 2650.3, 21, -2.99), says('BUGG ELEMENTARY SCHOOL', .5, 3.3, 9, .8, { fg: '#fff8ea' })],
    [side(4815.3, 2683.1, 16, -2.99), entry(.5, 4.2, { d: 5, h: 3.2, c: 0xeeece4 })],
  ]),
  // Fellowship Raleigh: two-story brick hall with tall white window strips, classroom wing, broad chimney
  bld([2745, 687], 7.4, 0xa05340, { m: M.brick, rc: 0xe6e6e2, par: .3, hvac: 3, all: [skirt(0x8a4636), band(-.3, .5, W, .25), only(14, slots(4.6, 1, 4.9, 1.1, W)), only(8, wins(2, .1, .9, { w: 1.6, h: 1.4 }), 14)], extra: (k, e) => { k.at(2738, 680, 0); k.box(-1, 1, e.top, e.top + 1.6, -.6, .6, 0x8a4636, M.brick); } }),
];
export const NOPARK = [];
export const CLEAR = [[3262, -544, 8], [3258, -532, 7], [3254, -548, 6], [3252, -560, 7], [3270, -556, 7], [3276, -548, 7], [3258, -572, 7], [3262, -590, 7], [3270, -606, 7], [3045, 1822, 8], [3052, 1810, 8], [3056, 1832, 7], [3040, 1836, 7], [3078, 1752, 7], [3070, 1770, 7], [4800, 2690, 8], [4796, 2706, 7], [4804, 2674, 7], [4806, 2650, 7], [4794, 2664, 7], [2772, 700, 8], [2766, 716, 8], [2780, 712, 7], [2778, 690, 7]];
export const ROWS = [];
export const EXTRAS = [
  flagpole(3274, -546, 0, 9), brickSign(3258.5, -540, 2.66 - H, 'POWELL ELEMENTARY SCHOOL', { w: 6, h: 1.6 }), flagpole(3052, 1818, 0, 9), brickSign(3041, 1806, -2.78 - H, 'POE ELEMENTARY SCHOOL', { w: 5.4, h: 1.5 }),
  flagpole(4801, 2680, 0, 9), brickSign(4794.5, 2655, -2.99 - H, 'BUGG ELEMENTARY SCHOOL', { w: 6, h: 1.6 }), ...shrubs([[2768, 706], [2756, 712]], .8),
];
