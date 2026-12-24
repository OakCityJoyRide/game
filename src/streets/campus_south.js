// The long southern loop of Main Campus Drive past the hotel, the alumni center and the golf course. Few street photographs show these buildings: their materials follow the architects'
// written descriptions and the shapes are our own. Station = x (metres going east).
import { M, W, K, RB, DRB, STONE, WHT, PALE, GRY, DGR, GLS, RED, CONC, E_, S_, W_, N_, skin, pitched, service, bsign, wayf, gatewall, flags, lamps } from './centennial_parts.js';
export const CFG = { name: 'Main Campus Drive', ax: [1, 0], sides: ['N', 'S'], x0: -3900, x1: -3150, cov: 20, q: [3040, 3330] };
const SL = 0x59616a, CR = 0xeadfc6;
// ---- hotel: brick and pale stone, tall room windows, glass at the ground floor, bronze entrance canopy
const hotel = (f) => { const T = f.h, fh = 3.3, n = Math.max(1, Math.round(f.L / 4.4)); f.q(f.a, f.e, Math.min(f.lo - .5, -1), 4.6, CR, .05, M.stone); f.row(n, Math.max(.5, f.hi + .3), 2.8, 3, { bar: 1, f: DGR, c: GLS }); f.q(f.a, f.e, T - 3.4, T, CR, .05, M.stone); for (let j = 0; j < 4; j++) f.row(n, 5.4 + j * fh, 2, 2.3, { bar: 1, f: DGR, c: 0x4a7f99 }); f.band(4.5, .3, .25, STONE); f.band(T - 3.5, .25, .2, STONE); f.band(T, .35, .7, DGR); if (f.lo < -4) f.row(n, -3.6, 2, 2.3, { bar: 1, f: DGR, c: 0x4a7f99 }); };
const hotelin = (f) => { hotel(f); const g = f.g(0); f.glass(-6, 6, g, f.h + 1.8, { z: .9, cw: 2, fh: 3.3, c: 0x7d6a55 }); f.lobby(-4, 4, g, 3.6, { z: 1, f: DGR }); f.canopy(-9, 9, g + 4, 8, { c: 0x7d6a55, t: .6, post: 4, pc: STONE }); f.text('STATEVIEW', 0, f.h + .7, 7, 1.1, { font: 'serif' }, 1); };
// ---- alumni center: fieldstone foot, brick, tall windows, slate hipped roof with a lantern
const alum = (f) => { const T = f.h, n = Math.max(1, Math.round(f.L / 4)); f.q(f.a, f.e, Math.min(f.lo - .5, -1), 3.6, 0xb5a88f, .06, M.stone); f.row(n, 1, 1.9, 2.2, { bar: 1, tr: .6, f: CR, c: 0x3f6678 }); f.row(n, 5, 1.9, 3.4, { bar: 1, tr: .7, f: CR, c: 0x3f6678 }); f.band(T - .5, .6, .6, CR); };
const alumin = (f) => { alum(f); const g = f.g(0), k = f.k, y = f.b; f.box(-5, 5, g - 1, 8.4, -.3, 2.6, 0xb5a88f, M.stone); f.glass(-3.4, 3.4, g, 7.8, { z: 2.7, cw: 1.7, fh: 2.6, c: CR }); f.lobby(-1.8, 1.8, g, 3, { z: 2.8, f: 0x6a4a34 }); k.gable(0, y + 8.4, 11, 6, 3.6, 3, SL, 0xb5a88f, { over: .5 }); f.text('PARK ALUMNI CENTER', 0, 8.9, 7, .7, { font: 'serif' }, 3.05); };
// ---- clubhouse: two brick storeys, deep porches, gray hip
const club = (f) => { const T = f.h, n = Math.max(1, Math.round(f.L / 3.4)); f.row(n, 1, 1.5, 2, { bar: 1, tr: .5, f: WHT, c: 0x3f6678 }); f.row(n, 4.8, 1.5, 1.7, { bar: 1, tr: .5, f: WHT, c: 0x3f6678 }); if (f.L > 9.5) { const g = f.ga; f.box(f.a + .4, f.e - .4, 3.8, 4.1, -.2, 2.6, WHT); f.posts(3, .2, g - 1, 3.8, 2.3, WHT); f.box(f.a + .4, f.e - .4, 4.9, 4.98, 2.4, 2.5, WHT); } f.band(T - .3, .4, .5, WHT); };
const house = (f) => { const n = Math.max(1, Math.round(f.L / 3.6)); f.row(n, 1, 1.3, 2, { bar: 1, tr: .5, f: WHT, c: 0x3f6678 }); f.row(n, 4.5, 1.3, 1.8, { bar: 1, tr: .5, f: WHT, c: 0x3f6678 }); f.band(f.h - .3, .4, .4, WHT); };
export const SPOTS = [
  skin([-3451, 2867], { h: 21, st: 14, cw: 4.4, fh: 3.3, pc: CR, face: hotel, walls: [[[-3420, 2863, S_], hotelin]] }),
  skin([-3573, 3022], { h: 9.6, par: 0, hvac: 0, st: 0, face: alum, walls: [[[-3558, 3038, S_], alumin]], roof(k, b, t, F) { pitched(k, F, t, 7.4, SL, { over: .4, s: .82 }); k.box(-2, 2, t + 5.6, t + 9, -2, 2, WHT); k.hip(0, t + 9, 0, 4, 4, 2.2, .4, SL, M.seam); } }),
  skin([-3365, 3318], { h: 7.4, par: 0, hvac: 0, st: 0, face: club, roof(k, b, t, F) { pitched(k, F, t, 5.4, SL, { s: .68 }); k.box(-1.3, 1.3, t + 4, t + 6.6, -1.3, 1.3, WHT); k.hip(0, t + 6.6, 0, 2.6, 2.6, 1.5, .3, SL, M.seam); } }),
  skin([-3856, 3109], { h: 7.2, par: 0, hvac: 0, st: 0, face: house, roof(k, b, t, F) { pitched(k, F, t, 4.6, SL, { s: .74 }); } }),
  service([-3423, 2869], { c: CR, m: M.stone, h: 5, pc: DGR }), service([-3554, 3043], { c: 0xb5a88f, m: M.stone, h: 6, pc: CR }), service([-3379, 3343], { h: 5, pc: WHT }),
  skin([-3714, 3363], { c: 0xc3bda9, m: M.seam, h: 6.2, st: 0, par: .2, hvac: 0, face(f) { if (f.L < 40) return; const n = 7; for (let i = 0; i < n; i++) { const u = f.a + f.L * (i + .5) / n, g = f.g(u); if (g < 2) f.q(u - 2, u + 2, g, Math.min(5, g + 4), 0xe9ebe8, .06); } }, roof(k, b, t, F) { pitched(k, F, t, 2.4, 0x4f6b57, { gable: 1, wc: 0xc3bda9, m: M.seam }); } }),
];
export const ROWS = [lamps('N', -3890, -3160, 58), lamps('S', -3862, -3160, 58), [43, 'N', -3336, -3318, 4.4, 9], [43, 'S', -3410, -3390, 4.4, 8]];
const S = (side, x, t, o = {}) => ({ side, x, off: o.off ?? 3.4, draw: bsign(t, o) });
export const EXTRAS = [
  { side: 'N', x: -3322, off: 7, solid: [[-4.6, 4.6, 0]], draw: gatewall('PARK ALUMNI CENTER', { w: 9, c: 0xb5a88f }) }, { side: 'N', x: -3200, off: 7, solid: [[-4, 4, 0]], draw: gatewall('STATEVIEW HOTEL', { w: 8 }) }, { side: 'S', x: -3430, off: 7, solid: [[-5, 5, 0]], draw: gatewall('LONNIE POOLE GOLF COURSE', { w: 10, c: 0xb5a88f }) },
  S('S', -3560, ['Golf Course', 'Clubhouse']), S('N', -3580, ['Lake Raleigh', 'Alumni Center']), { side: 'N', x: -3260, off: 3, draw: wayf(['Alumni', 'Center', 'Golf', 'Course']) },
];
