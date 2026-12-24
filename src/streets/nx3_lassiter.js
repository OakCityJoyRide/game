// Lassiter Mill Road and Anderson Drive leftovers: two school campuses, a church on its bank, an office block, condos, and the big houses between.
import { M, W, K, SL, BR, bld, glassy, wins, dr, side, band, only, skirt, flat, xz, OFF, joints, manor, porch, flats, klas, cano, ribbon, pan, pil, mans, hedge, rails, stairs } from './nx3_parts.js';
export const CFG = OFF('Lassiter Mill Road (3)');
const RB = 0x97483a, GG = 0x5e6b68;
const school = (at, h, n, o, D) => bld(at, h, o.c ?? RB, { m: M.brick, rc: 0xe9e9e5, par: .5, hvac: 5, all: [skirt(0x7d3c30), klas(n, { fh: o.fh, st: o.st, f: o.f }), band(-.12, .35, o.t ?? W, .12)], ...o.x }, D);
export const SPOTS = [
  manor([-507, -5395], 2, 0x7f93a0, 0x7d8388, { a: 1.11, f: 0x9a958a }), 
  manor([-627, -4976], 2, BR, 0x6b7074, { a: .08 }), manor([-755, -4661], 1, 0xe7e1d2, SL, { a: -.12, rise: 3.4 }), manor([-728, -4568], 1, 0xd8cfbd, 0x7b7f82, { a: .44, rise: 2.2 }),
  manor([-808, -4552], 1, BR, SL, { a: .61, rise: 3.2 }), manor([-830, -4527], 2, 0xeeeae0, SL, { a: -.97, sh: 0x2f3b34 }), manor([-856, -4498], 2, 0xd9d2c4, 0x55504a, { a: .6, m: M.brick }),
  manor([-889, -4440], 2, 0x8d4a39, 0x6b7074, { a: -1.01, m: M.brick }), manor([-731, -4087], 2, 0xe9e4d8, 0x3a3c40, { a: -.8, sh: 0x2b2e33 }),
  school([-947, -3992], 5.6, 1, { t: 0xd9ceb6, x: { rc: 0x6d625a } }, { F: [cano(.42, .58, 3.1, 3, 0xe9e6dc, { n: 3 }), glassy(.45, .55, 4, { h: 2.7, door: [1, 2], k: 'lobby' })] }),
  school([-941, -3938], 8, 2, { t: 0xd9ceb6, fh: 3.8, x: { rc: 0x9fa3a5 } }),
  school([-883, -3909], 5.6, 0, { t: 0xd9ceb6, x: { par: 0, r: { c: 0x74797c, rise: 4.4, hip: 1, m: M.shingle, over: .7 }, all: [skirt(0x7d3c30), band(-1.4, .8, 0xd9ceb6, .06), only(10, wins(5, .08, .92, { y: -1.35, w: 2.4, h: .7, f: 0x4a4d50 }))] } }),
  school([-859, -3737], 7.4, 2, { fh: 3.5, x: { par: 0, r: { c: GG, rise: 3.4, hip: 1, m: M.shingle, over: .7 } } }),
  school([-908, -3722], 11.4, 3, { fh: 3.6, st: 5.2, x: { hvac: 8, all: [skirt(0x7d3c30), klas(3, { fh: 3.6, st: 5.2 }), band(3.4, .25, W, .1), only(4, mans(2.4, GG, { d: 1.6, m: M.shingle, tc: W }))] } }, { F: [cano(.4, .6, 3.6, 3.2, W, { n: 4, t: .6 })] }),
  school([-942, -3682], 7.4, 2, { fh: 3.5, x: { par: 0, r: { c: GG, rise: 3.6, hip: 1, m: M.shingle, over: .7 } } }),
  bld([638, -3549], 7.4, 0xc9bfa9, { a: -2.59, m: M.concrete, rc: 0x8e9294, par: .5, hvac: 4, all: [skirt(0x9f9684, M.concrete, .3), band(-.5, .9, 0x3f4246, .3), ribbon(.03, .97, 1, 1.7, { f: 0x2b2e33 }), ribbon(.03, .97, 4.5, 1.7, { f: 0x2b2e33 }), joints(5.3, 0xa89f8b)] }, { F: [pan(.44, .56, null, null, 0xb3a78f, { d: .3 }), glassy(.45, .55, 3, { h: 2.7, door: [1], k: 'lobby' })] }),
  flats([532, -3555], undefined, 3, 0xd8cdb6, { rc: 0x7a7e80, up: .3 }), flats([557, -3537], undefined, 3, 0xd8cdb6, { rc: 0x7a7e80, up: .3 }),
  flats([632, -3464], .77, 2, 0xc9bda6, { rc: 0x45484c, up: 2.7 }), flats([687, -3425], .66, 2, 0xc9bda6, { rc: 0x45484c, up: 2.7 }),
  bld([543, -3307], 5.6, 0xf1efe8, { a: -.82, m: M.stucco, r: { c: 0xf4f4f0, rise: 7, m: M.seam, over: 1.2, wc: 0xdfe6e8 }, all: [skirt(0xa4604a, M.brick, .5), only(20, (k, q) => { const n = Math.round(q.L / 4.6); for (let i = 0; i <= n; i++) k.box(q.X(i / n) - .22, q.X(i / n) + .22, q.base, q.top, 0, .5, W); }), only(20, glassy(.04, .96, 14, { h: 4.4, k: 'lobby' }))] }),
  school([477, -3342], 5.6, 1, { c: 0xa97a5c, x: { par: 0, r: { c: 0x6b5340, rise: 2.2, hip: 1, m: M.shingle, over: .8 } } }), school([478, -3308], 5.6, 1, { c: 0xa97a5c, x: { par: 0, r: { c: 0x6b5340, rise: 2.2, hip: 1, m: M.shingle, over: .8 } } }),
  school([554, -3238], 6.6, 1, { c: 0xa97a5c, x: { par: 0, r: { c: 0x6b5340, rise: 2.6, hip: 1, m: M.shingle, over: .8 } } }),
  school([483, -3246], 8.4, 2, { c: 0xb0583c, t: 0x4a4f55, fh: 4, f: 0x33383d, x: { rc: 0xb9bbb8 } }, [[side(515, -3251.5, 12, .75), pan(.04, .96, 4.6, null, 0x4a4f55, { d: .12 }), ribbon(.08, .92, 5, 2.6, { f: 0x2b2e33 })], [side(512.6, -3263.3, 7, -.82), glassy(.1, .9, 4, { h: 3.4, door: [1, 2], k: 'lobby' })]]),
  school([425, -3298], 8.4, 2, { c: 0xb0583c, t: 0x4a4f55, fh: 4, f: 0x33383d, x: { rc: 0xb9bbb8 } }),
  manor([177, -3172], 2, 0xf1eee6, SL, { a: -.74, rise: 3.4, sh: 0x2f3b34 }), manor([-611, -2709], 1, BR, SL, { a: 1.35, rise: 3 }),
];
export const NOPARK = [];
export const CLEAR = [[655, -3570, 7], [622, -3568, 7], [572, -3335, 8], [560, -3345, 8], [528, -3262, 8]];
export const ROWS = [];
export const EXTRAS = [...hedge([[610, -3572], [634, -3585]], .7), ...hedge([[499, -3566], [518, -3578]], 1.3)];
