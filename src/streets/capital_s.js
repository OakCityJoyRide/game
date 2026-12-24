// Capital Boulevard, south leg: from the old arched bridge past Peace Street, the storage buildings and the Wade Avenue ramps to the bend by the rental cars.
import { M, W, K, BR, sg, w, bld, pan, fascia, glassy, wins, roll, awn, cano, says, mans, pil, dr, ribbon, front, sight, verge, at, pyl, mono, bill, guide, canti, gantry, rail, link, retain, cobra, wires, feather, pennants, truck, parked, fuel, put, CON, GAL, WHT, CRM, TANB, BRN, RBR, DBR, GRY, BLU, REDP, YEL, ORG, GRN } from './capital_parts.js';
export const CFG = { name: 'Capital Boulevard', ax: [0, 1], sides: ['E', 'W'], x0: -765, x1: 540, cov: 42 };
const UR = 0xd8431f, SLATE = 0x3a4046, TANM = 0xc4ae88;
const harl = (a, b, y0, y1, n) => (k, q) => { const u0 = q.X(a), s = (q.X(b) - u0) / n, h = (y1 - y0) / 2, m = q.base + (y0 + y1) / 2; for (let i = 0; i < n; i++) { const u = u0 + s * (i + .5); k.poly([[u - s * .46, m, .07], [u, m - h * .92, .07], [u + s * .46, m, .07], [u, m + h * .92, .07]], i & 1 ? 0xb99a6a : 0x8f7a58); } };
// upstairs windows that show the red storage doors behind the glass
const lockers = (n, a, b, y, h = 2.2) => (k, q) => { for (let i = 0; i < n; i++) { const s = (q.X(b) - q.X(a)) / n, u = q.X(a) + s * (i + .5), d = s * .36, Y = q.base + y; k.box(u - d - .1, u + d + .1, Y - .1, Y + h + .1, 0, .06, SLATE); k.box(u - d, u + d, Y, Y + h, .06, .08, 0x2f3a42); for (const e of [-.5, .5]) k.box(u + e * d - d * .38, u + e * d + d * .38, Y, Y + h * .82, .08, .1, 0xb8301f, M.corrugated); } };
export const OPEN = [[-151, -271]];
export const SPOTS = [
  bld([-202, 525], 12.2, 0xc7ae8f, { m: M.stucco, hvac: 0 }, { F: [pan(0, 1, null, 3.5, 0x33363a, { d: .06 }), pil(4, 0xc7ae8f, { up: -8.6, d: .5 }), glassy(.1, .9, 6, { y: .5, h: 3 })], R: [pan(0, 1, null, 3.5, 0x33363a, { d: .06 }), pil(4, 0xc7ae8f, { up: -8.6, d: .5 })], L: [pan(0, 1, null, 3.5, 0x33363a, { d: .06 }), pil(4, 0xc7ae8f, { up: -8.6, d: .5 })] }),
  bld([-164, 529], 13.5, WHT, { st: 7, cw: 3.4, fh: 3.4, m: M.concrete, band: [[-.6, .8, .3, WHT]] }),
  bld([-221, 373], 3.8, TANB, { m: M.stucco }, { F: [glassy(.52, .98, 5, { door: 2 }), awn(.5, 1, 2.7, 0xd0482a), wins(2, .06, .46), fascia(.5, CRM)], R: [glassy(.6, 1, 3), awn(.55, 1, 2.7, 0xd0482a)] }),
  bld([-194, 376], 6, GRY, { m: M.corrugated, r: { c: 0x5d6468, rise: 1.4 } }, { F: roll(3, .05, .95), R: wins(3, .1, .9) }),
  bld([-190, 492], 4.2, RBR, {}, { F: [dr(.5), wins(1, .05, .3)] }),
  // Cotton Mill: a cream mill with walls of small-paned windows under a wide flat eave
  bld([-160, 58], 16.2, 0xeadfc0, { m: M.oldBrick, st: 19, cw: 3.3, fh: 4, par: 0, hvac: 1, band: [[-.35, .5, 1, 0xd8cda8], [-.9, .3, .3, 0xd8cda8], [-15.9, .7, .1, 0xb9ae90]] }, { F: [pan(.3, .52, null, null, 0xe2d5b2, { d: 1.2, up: 2.4, m: M.oldBrick }), says('COTTON MILL', .41, -1.4, 7.4, 1, { fg: '#5a4a34', font: 'serif', z: 1.24 }), wins(2, .32, .5, { y: 5, h: 2.4, w: 1.4, lvl: 1 })] }),
  // CubeSmart
  bld([-166, -45], 8.4, 0xb9bfc2, { m: M.corrugated, band: [[0, 1.3, .1, 0x9a4a38, M.brick]] }, { F: [pan(.5, .72, 1.3, null, 0xc22a26, { d: .16, m: M.corrugated }), pan(.02, .2, null, null, 0x3a4248, { d: 1, up: 2 }), ribbon(.04, .18, 1, 6.4, { n: 4, f: 0x8b9094 }), cano(-.02, .24, 9.6, 2.2, 0x2f353a), says('CubeSmart', .4, -1.4, 7, 1.3, { fg: '#c22a26' }), says('self storage', .84, -1.4, 5.4, .8, { fg: '#c22a26' }), wins(3, .74, .98, { y: 4.4, lvl: 1, w: 1.8, h: 2 })], R: [pan(.06, .2, 1.3, null, 0xc22a26, { d: .16, m: M.corrugated }), pan(.8, .94, 1.3, null, 0xc22a26, { d: .16, m: M.corrugated }), says('CubeSmart', .5, -1.4, 9, 1.6, { fg: '#c22a26' }), says('climate controlled', .5, 3, 8, .8, { fg: '#c22a26' }), wins(4, .24, .76, { y: 4, lvl: 1, w: 2, h: 1.7 })], L: [pan(.4, .56, 1.3, null, 0xc22a26, { d: .16, m: M.corrugated }), says('CubeSmart', .2, -1.4, 7, 1.3, { fg: '#c22a26' }), roll(4, .58, .98, { c: 0xc22a26 })] }),
  // U-Haul: glass showroom under a rolling orange fascia, then three floors of storage
  bld([-174, -140], 5.4, WHT, { m: M.stucco }, { F: [glassy(.1, .9, 3, { door: 1 }), fascia(.8, UR)], R: wins(1, .3, .7), L: wins(1, .3, .7) }),
  bld([-154, -168], 9.4, 0xe2d6bc, { m: M.stucco }, { F: [glassy(.04, .96, 6, { h: 4.4, door: 2 }), fascia(2.6, UR, { d: .7, up: .7 }), says('U-HAUL', .5, -1.1, 9, 1.7, { fg: '#16181a', font: 'fat', z: .76 })], R: [glassy(.05, .95, 6, { h: 4.4, door: 3 }), fascia(2.6, UR, { d: .7, up: .7 }), says('SELF-STORAGE', .5, -1.1, 13, 1.6, { fg: '#16181a', font: 'fat', z: .76 })], L: [roll(5, .3, .98, { c: 0xb8301f }), fascia(1.4, UR, { d: .3 })] }),
  bld([-146, -211], 11.3, 0xe6dabd, { m: M.stucco, band: [[-.5, .7, .3, UR], [3.7, .25, .12, 0xb99a6a]] }, { F: [roll(4, .04, .96, { c: 0xb8301f }), lockers(3, .04, .96, 4.4), lockers(3, .04, .96, 7.6)], R: [roll(9, .03, .97, { c: 0xb8301f }), harl(.02, .98, 7, 10.4, 16), lockers(8, .04, .96, 4.3), says('SELF-STORAGE', .5, -.4, 13, 1.1, { fg: '#16181a', font: 'fat', z: .34 })], L: [roll(5, .04, .96, { c: 0xb8301f }), harl(.02, .98, 7, 10.4, 9), lockers(5, .04, .96, 4.3), says('climate controlled', .5, -1.6, 9, .8, { fg: '#5a3a24', z: .14 })] }),
  fuel([-151, -271], { h: 4.9, t: 1.1, stripes: [[.12, .42, 0xc8242a]], sign: ['SPEEDWAY', '#c8242a', 6, { font: 'sans' }], pump: 0xc8242a }),
  bld([-128, -263], 4.8, 0xd9c8a4, { m: M.brick }, { F: [glassy(.08, .92, 6, { door: 3, k: 'market' }), fascia(1.1, WHT), pan(0, 1, -.5, -.2, 0xc8242a, { d: .42 }), says('SPEEDWAY', .5, -.02, 5, .6, { fg: '#c8242a', z: .46 })], R: [fascia(1.1, WHT), pan(0, 1, -.5, -.2, 0xc8242a, { d: .42 })], L: [fascia(1.1, WHT), pan(0, 1, -.5, -.2, 0xc8242a, { d: .42 })] }),
  bld([-114.5, -325.5], 4.4, 0xb9a688, { m: M.brick, r: { c: 0x5d5850, rise: 1.6, hip: 1, m: M.shingle } }, { R: [wins(4, .05, .95), dr(.5)], L: wins(4, .05, .95) }),
  bld([-114, -396], 5.6, TANM, { m: M.corrugated, r: { c: 0x8a8272, rise: 1.8 } }, { F: [pan(0, 1, null, 1.1, RBR, { d: .1, m: M.brick }), roll(3, .1, .9, { c: 0xa99a78 })], R: [pan(0, 1, null, 1.1, RBR, { d: .1, m: M.brick }), wins(6, .05, .95, { y: 2.2, w: 1.6, h: 1.1 })], L: [pan(0, 1, null, 1.1, RBR, { d: .1, m: M.brick }), roll(3, .2, .8, { c: 0xa99a78 })] }),
  // the little car lots on the southbound side
  bld([-290, -130], 5, WHT, { m: M.stucco }, { F: [glassy(.1, .5, 4, { door: 2 }), roll(2, .58, .95), fascia(.5, 0x6d7579)], R: wins(3, .1, .9) }),
  bld([-181, -441], 3.6, WHT, { m: M.stucco }, { F: [glassy(.08, .92, 5, { door: 2 }), cano(-.08, 1.08, 2.95, 3.4, WHT, { n: 3, t: .5 }), says('AUTO SALES', .5, -.35, 5, .6, { fg: '#b8322c', z: .4 })], R: wins(2, .1, .9), L: wins(2, .1, .9) }),
  bld([-179.5, -493], 5, TANB, { m: M.concrete }, { F: [roll(1, .1, .9, { c: 0xd8d2c2 }), fascia(.5, REDP)], R: [wins(1, .2, .8), says('USED CARS', .5, 3.7, 4.6, .8, { bg: '#b8322c' })] }),
  bld([-178, -509], 4.4, 0xcdbb95, { m: M.concrete }, { F: [glassy(.1, .9, 4, { door: 1 }), fascia(.5, REDP)], R: [roll(2, .1, .9), says('TIRES', .5, 3.7, 3, .6, { fg: '#b8322c' })], L: wins(3, .1, .9) }),
  bld([-183, -514], 3.4, 0xb8a47c, { m: M.concrete, hvac: 0 }, { F: roll(1, .1, .9) }),
  // old streamlined filling station
  bld([-164, -535], 4.4, WHT, { m: M.stucco, hvac: 0, band: [[-.9, .16, .08, BLU], [-1.25, .16, .08, BLU]] }, { F: [glassy(.08, .92, 4, { door: 1, f: 0xaab1b6 }), cano(-.05, 1.05, 3, 4.6, WHT, { n: 2, t: .5 }), says('MOTORS', .5, -.3, 4.4, .6, { fg: '#2f62a8' })], R: [roll(3, .05, .95, { c: 0x3a7ac0 })], L: [wins(2, .1, .9), dr(.5, 0x3a7ac0)] }),
  bld([-156, -579], 5.2, RBR, { band: [[-1.2, 1.5, .4, 0x2a7ac8, M.seam]] }, { F: [roll(5, .3, .98, { c: WHT, gl: 1 }), glassy(.04, .26, 3, { door: 1 }), says('AUTO CENTER', .5, -.35, 8, .9, { z: .46 })], R: [roll(2, .1, .9), says('AUTO', .5, -.35, 3.6, .8, { z: .46 })], L: [glassy(.1, .9, 4), says('AUTO', .5, -.35, 3.6, .8, { z: .46 })] }),
  bld([-140, -604], 3.4, WHT, { m: M.stucco, hvac: 0 }, { F: [wins(2, .1, .7), dr(.85, 0x2a7ac8)] }), bld([-136, -604], 3.5, 0xdfe3e4, { m: M.stucco, hvac: 0 }, { F: [wins(2, .1, .7), dr(.85, 0x2a7ac8), fascia(.4, 0x2a7ac8)] }),
  bld([-129, -836], 7, WHT, { m: M.corrugated, r: { c: 0xb5babb, rise: 2.4 } }, { F: roll(5, .1, .95, { c: 0xc9cfcf, y: .8 }), R: wins(8, .05, .95, { y: 3.6 }), L: roll(4, .1, .9, { y: .8, c: 0xc9cfcf }) }),
  // rental-car sales, and the long gray sheds above it
  bld([-9, -650], 4.6, WHT, { m: M.concrete, hvac: 0 }, { F: [roll(4, .05, .95, { c: 0xd9d6cc, f: 0xe0b020 }), fascia(.7, YEL)], R: [wins(2, .1, .9), fascia(.7, YEL)], L: fascia(.7, YEL) }),
  bld([9, -669], 3.8, WHT, { m: M.stucco }, { F: [glassy(.05, .95, 6, { door: 3 }), fascia(.9, YEL), says('HERTZ CAR SALES', .5, -.05, 8.4, .75, { fg: '#16181a', z: .4 })], R: [fascia(.9, YEL), glassy(.15, .85, 2)], L: fascia(.9, YEL) }),
  bld([10, -683], 3, WHT, { m: M.stucco, hvac: 0 }, { F: [dr(.5), fascia(.5, YEL)] }),
  bld([60, -744], 7.4, 0xa9afb0, { m: M.corrugated, r: { c: 0x83898b, rise: 3 } }, { F: [roll(3, .55, .95, { c: 0x8d9497 }), wins(5, .03, .5, { y: 3.2 }), pan(0, 1, null, 1, CON, { m: M.concrete })], L: wins(5, .05, .95, { y: 3.2 }), R: wins(5, .05, .95, { y: 3.2 }) }),
  bld([70, -720.5], 4.4, 0xb5babb, { m: M.corrugated, r: { c: 0x8d9497, rise: 1.4 } }, { F: roll(9, .03, .97, { c: 0x6f8a9a }) }),
  bld([42, -769], 4.1, TANB, { m: M.concrete }, { F: [roll(3, .3, .97), dr(.12), fascia(.4, DBR)], R: wins(1, .2, .8) }),
];
export const CLEAR = [...sight(SPOTS.filter((s) => s.at[1] < 500)), ...verge('S', -395, -150), ...verge('S', -145, 40), ...verge('S', 285, 330), ...verge('N', 45, 160)];
const lot = (side, x0, x1, off, st = 3.1, ph = 0) => [[9, side, x0, x1, st * 2, off, { ph }], [8, side, x0 + st, x1, st * 2, off, { ph }]];
export const ROWS = [...lot('W', -585, -556, 6), ...lot('W', -530, -490, 6), ...lot('W', -462, -430, 6), ...lot('E', -690, -655, 9)];
// the railroad's arched concrete pier, stained with a century of rain, right at the curb under the tracks
const piers = (n, wd, top) => (k, _, T) => { const y = T(0, -4), L = n * wd, C0 = 0xb3aa9b, C1 = 0x8f877b, r = wd * .33, sp = top - r - 1.3; k.box(-L / 2 - .5, L / 2 + .5, y - .6, y + .95, -.75, .95, 0xc3bcae, M.concrete); k.box(-L / 2 - .5, L / 2 + .5, y + top - .9, y + top, -.75, .75, C0, M.concrete);
  for (let i = 0; i <= n; i++) k.box(-L / 2 + i * wd - (wd / 2 - r), -L / 2 + i * wd + (wd / 2 - r), y + .9, y + top - .85, -.62, .62, i & 1 ? C0 : 0xa89f91, M.concrete);
  for (let i = 0; i < n; i++) { const u = -L / 2 + (i + .5) * wd; for (let q = 0; q < 8; q++) { const a = q / 8 * Math.PI, b = (q + 1) / 8 * Math.PI, p = [u - Math.cos(a) * r, y + sp + Math.sin(a) * r], c = [u - Math.cos(b) * r, y + sp + Math.sin(b) * r], hi = y + top - .85; for (const s of [1, -1]) { const g = [[p[0], p[1], s * .6], [c[0], c[1], s * .6], [c[0], hi, s * .6], [p[0], hi, s * .6]]; k.poly(s > 0 ? g : g.reverse(), C0, M.concrete); } k.poly([[p[0], p[1], -.6], [c[0], c[1], -.6], [c[0], c[1], .6], [p[0], p[1], .6]], C1, M.concrete); } } };
export const EXTRAS = [
  { xz: [-226.1, 492.6, Math.atan2(-.976, -.217)], draw: piers(5, 4.2, 8.9), solid: [[-11, 11, 0]] },
  // green signs
  at('E', 430, 3, guide(['Peace St  ↗'], 3.4, 1.3)), at('E', 268, 3.4, guide(['70  50  Wade Ave', 'RDU Airport', 'RTP   NEXT EXIT'], 5.2, 3)), at('W', 26, 3.2, guide(['Peace St  →'], 3.6, 1.3)),
  at('E', -92, 2.6, canti(9.5, [[5.6, 6.2, 3.6, ['70  50', 'Wade Ave', 'RDU Airport  RTP'], { exit: 'EXIT  ↓  ONLY' }]])),
  at('W', 448, 2.4, canti(7.6, [[4.6, 5.2, 2.1, ['BE PREPARED TO STOP', 'WHEN FLASHING'], { bg: '#f0b428' }]], 6.6)),
  at('E', -350, 3, gantry(19.4, [[5, 6, 3.6, ['70  50', 'Wade Ave', 'RDU Airport  RTP'], { exit: 'EXIT  ↗  ONLY' }], [12.6, 5.4, 2.8, ['LEFT', 'Fairview Rd', 'EXIT 1/4 MILE']]])), { side: 'E', x: -350, off: -16.4, solid: .5, draw() {} },
  at('E', -446, 2.6, guide(['EXIT', '↗'], 1.8, 1.8)), at('W', -672, 2.4, guide(['↖ LEFT', 'Fairview Rd'], 3.6, 1.9)),
  // shop signs
  at('E', -6, 5, mono(['CubeSmart', 'self storage'], '#c22a26', '#fff', { w: 4.2, h: 1.9, bc: 0x2b2e33, bm: 0 })),
  at('E', -118, 7, pyl(11, 6, [['U-HAUL', '#f4f1e8', '#16181a', 2, { font: 'fat' }], ['SELF-STORAGE', '#d8431f', '#fff', 1.1], [['TRUCKS $19.95', 'BEST SERVICE'], '#f7f5ec', '#1d1f22', 1.8, { font: 'cond' }]], { c: 0x1d1f22 })),
  at('E', -302, 5, pyl(5.2, 3, [['SPEEDWAY', '#f4f1e8', '#c8242a', .9], [['REG  2.89', 'DIESEL 3.49'], '#c8242a', '#fff', 1.6, { font: 'cond' }]], { base: 1.4, bc: 0xb8a98c, bm: M.stone })),
  at('W', -500, 4.4, pyl(7, 3, [['CARS', '#b8322c', '#fff', 1.2, { font: 'fat' }], ['EASY TERMS', '#f2c230', '#1d1f22', .7]], { posts: 1 })), at('W', -548, 4.4, pyl(6, 3.2, [['MOTORS', '#2f62a8', '#fff', 1.3]], { posts: 1, c: WHT })),
  at('E', -688, 4.6, pyl(7.5, 4, [['Hertz', '#f2c230', '#16181a', 1.5, { font: 'fat' }], ['CAR SALES', '#16181a', '#f2c230', .8]], { posts: 2, c: 0x2b2e33 })),
  at('E', -742, 7, mono(['OAK CITY', 'PLOW & SEED'], '#f4f1e8', '#2f5a34', { w: 4.4, h: 1.9, bc: 0x6a5038, bm: M.timber })),
  ...[-466, -484, -527, -555, -586].map((x, i) => at('W', x, 3.6, feather([0xf0b428, REDP, 0xf0b428, 0x2a7ac8, 0x2a7ac8][i], ['CARS', 'SALE', 'CARS', 'WE BUY', 'AUTO'][i], i % 2 || i > 2 ? '#fff' : '#1d1f22'), 0)), ...[-660, -672, -699].map((x) => at('E', x, 3.6, feather(YEL, 'SALE', '#16181a'), 0)),
  at('W', -508, 8, pennants(3), 0), at('W', -570, 8, pennants(4), 0),
  // barriers, fences and lamps
  ...rail('W', -108, 66, 1.2), ...rail('W', 92, 134, 1.2), ...rail('E', 30, 138, 1.2), ...rail('E', 210, 262, 1.2), ...rail('W', 205, 288, 1.2), ...rail('E', -545, -470, 1.2), ...rail('W', -765, -700, 1.2),
  ...link('W', 346, 400, 3.2, { iron: 1, h: 1.6, c: 0x1c1e21 }), ...link('E', 300, 366, 3.4, { c: 0x2b2e33 }), ...link('W', -400, -128, 4.4, { h: 2 }),
  ...retain('E', 484, 520, 3, 1.1, { c: 0xb3aa9b }), ...retain('E', -420, -376, 5.5, 1.1, { c: RBR, m: M.brick }),
  ...Array.from({ length: 10 }, (_, i) => at('E', 120 - i * 46, -12.8, cobra(1), .3)),
  ...parked([[-190, -170, -1.35], [-187, -183, -1.35], [-183, -198, -1.35]], truck(WHT, { stripe: UR, t: 'U-HAUL', fg: '#16181a' })),
  at('E', -322, 7, mono(['BUSINESS PARK'], '#d8cfba', '#3a3d42', { w: 4, h: 1.3, bc: 0xb8a98c, bm: M.stone })),
];
