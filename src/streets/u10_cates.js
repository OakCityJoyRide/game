// Cates Avenue west, from photographs: the health center's brick volumes and glass corner, the power plant with its glazed engine hall, stacks, storage tanks and cooling towers, Witherspoon Student Center.
import { M, W, bld, low, skirt, OFF, xz, ed, win, rib, patch, lines, ups, cap, vol, onw, mech, nil, BK, GM, WR, FD, LG } from './u10_parts.js';
export const CFG = OFF('Cates Avenue west (u10)'), ROWS = [];
const A = .428, HS = ed(-3180, 626, -3231, 604), HW = ed(-3231, 604, -3215, 567), HN = ed(-3181, 572, -3136, 592), SL = 0xbfc6c9;
// two floors of glass strips between pale metal bands
const strips = (a, b, o = {}) => (k, q) => { patch(a, b, 0, 8.6, o.c ?? 0xe4e6e4, 0, .02)(k, q); rib(a, b, .9, 2.2, { st: 1.5, z: .04 })(k, q); rib(a, b, 4.7, 2.6, { st: 1.5, r: 2, z: .04 })(k, q); };
const health = bld([-3184, 598], 9, BK, { a: 0, rc: WR, par: .4, pc: SL, blank: 1, hvac: 0, all: [cap(SL, .55)], extra(k, e) {
  vol(k, e, onw(HS, .55, 15, 15, .9), -1, 13.2, BK, M.brick, { par: .5, pc: SL, pd: .6, f: [[patch(.3, .98, 0, 7.4, LG), rib(.32, .72, .5, 2.6), rib(.32, .96, 4.4, 2.8, { r: 2 })], [], [], [rib(.55, .95, .5, 2.6), rib(.55, .95, 4.4, 2.8, { r: 2 })]] });
  vol(k, e, onw(HS, .76, 4.4, 10, 1.4), -1, 13.8, BK, M.brick, { par: .5, pc: SL, pd: .6 });
  vol(k, e, onw(HS, .4, 2.6, 2.6, 1.6), -1, 8.4, GM, 0, { top: GM, f: [[lines([2, 4, 6], 0x7e868a)], [lines([2, 4, 6], 0x7e868a)], [], [lines([2, 4, 6], 0x7e868a)]] });
  // glass corner behind a white steel frame on Cates
  const c = [-3202.5, 568, A, 13, 11], fr = (k, q) => { rib(0, 1, .4, 9.2, { st: 2.2, r: 5, k: 'retail', f: 0x4c5458 })(k, q); for (let i = 0; i <= 4; i++) k.box(q.X(i / 4) - .12, q.X(i / 4) + .12, low(q) - .5, q.top + .6, .7, .94, W); for (const y of [.35, 3.4, 6.6, 10.2]) k.box(q.X(0) - .1, q.X(1) + .1, q.base + y, q.base + y + .22, .7, .94, W); };
  vol(k, e, c, -1, 9.8, 0x59646a, 0, { par: .3, pc: SL, f: [0, [rib(.1, .9, .4, 9, { st: 2.4, r: 5 })], [fr], [fr]] }); k.at(-3197, 569.5, 0); k.cyl(0, e.top - .5, 0, 3.6, 3.6, 1.9, WR, 18); mech(k, e, A, [[-3207, 586, 3.2, 3.2, 2.2, WR], [-3202, 588, 3.2, 3.2, 2.2, WR], [-3166, 583, 8, 2, 1.1], [-3160, 597, 2, 2, .9]]);
} }, [
  [HS, strips(0, .36), skirt(0x8e6a5a, M.brick, .2), rib(.9, .985, .6, 7, { r: 4 }), win(2, 3.9, 2.6, 1.2, 1.3, 1.1, { a: .8, b: .9 })], [HW, strips(.06, .94), ups(6.2, SL, .14, .12)],
  [HN, ups(3.7, 0xcdbfb4, .06), lines([3.6], 0xcdbfb4, .06), win(1, 4, 3.7, 1.9, 2.1, 5, { f: 0xe6e6e2, m: 1 }), win(1, 4, 3.7, 1, .8, 1.1, { m: 1, f: FD, skip: (i) => i % 4 === 1 }), (k, q) => { for (const f of [.17, .5, .83]) { k.box(q.X(f) - .25, q.X(f) + .25, q.top - .2, q.top + 1.3, .1, .3, W); k.box(q.X(f) - .1, q.X(f) + .1, q.top, q.top + 1.1, .3, .34, 0x9aa3a8); } }],
  [ed(-3136, 592, -3147, 618), ups(3.8, 0xcdbfb4, .06), win(1, 4, 5.4, 1.9, 2.1, 5, { f: 0xe6e6e2, m: 1 })], [ed(-3147, 618, -3171, 607), win(2, 4, 4.2, 1.6, 1.9, 1, { f: 0xe6e6e2 })], [ed(-3171, 607, -3180, 626), win(2, 4, 4.2, 1.6, 1.9, 1, { f: 0xe6e6e2 })],
]);
// ---- power plant
const PW = ed(-3154, 672, -3137, 635), PS = ed(-3139, 679, -3154, 672), PN = ed(-3137, 635, -3122, 642), PE = ed(-3122, 642, -3139, 679), PL = 0xd4d8d8;
const roll = (a, b, h, c = 0x8f979b) => (k, q) => { const g = Math.max(low(q), q.base - .3); k.box(q.X(a) - .15, q.X(b) + .15, g - .3, g + h + .15, 0, .06, 0x5d6468); k.box(q.X(a), q.X(b), g - .3, g + h, .06, .1, c, M.corrugated); };
const louv = (a, b, y0, y1) => (k, q) => { patch(a, b, y0, y1, 0x9aa2a6, M.corrugated, .05)(k, q); };
const metal = (a, b, y0) => (k, q) => { k.box(q.X(a), q.X(b), q.base + y0, q.top + .3, 0, .14, PL); for (let y = y0 + 1.5; y < q.h - .4; y += 1.5) k.quad(q.X(a), q.X(b), q.base + y, q.base + y + .05, .15, 0xb1b7b8); };
const engine = (a, b, y0, h) => (k, q) => { k.box(q.X(a) - .15, q.X(b) + .15, q.base + y0 - .15, q.base + y0 + h + .15, .1, .22, 0x6b7478); rib(a, b, y0, h, { st: 1.7, r: 4, z: .23, f: 0x6b7478 })(k, q); k.quad(q.X(a) + .3, q.X(b) - .3, q.base + y0 + h * .3, q.base + y0 + h * .42, .27, 0xb8bdb2); k.quad(q.X((a + b) / 2) - .5, q.X((a + b) / 2) + .5, q.base + y0 + .2, q.base + y0 + h - .4, .275, 0xc2c6ba); };
const plant = bld([-3138, 657], 14.7, BK, { a: 0, rc: 0xcfc6b2, par: .9, pc: GM, blank: 1, hvac: 0, all: [cap(GM, 1.3, .2)], extra(k, e) {
  for (const z of [-4, 1]) { k.at(-3141 + z * .42, 665 - z * .9, A); k.cyl(0, e.top - 1, 0, 1.25, 1.15, 13.5, 0x7c3a2f, 16); k.cyl(0, e.top + 12.4, 0, 1.35, 1.35, .5, 0x5c2b24, 16); }
  mech(k, e, A, [[-3143, 648, 4, 9, 2.4, 0xdedfd9], [-3136, 652, 3, 7, 1.8, 0xc9b58f], [-3148, 660, 3, 10, 2, 0xb8bdbe], [-3134, 664, 4, 5, 3, 0xe5e6e2]]);
} }, [
  [PW, (k, q) => { const u0 = q.X(0), u1 = q.X(.5), y = q.base + 8.6; k.poly([[u0, y, 1.3], [u1, y, 1.3], [u1, y + 1.7, .05], [u0, y + 1.7, .05]], 0xd8dad6, M.seam); k.box(u0, u1, y - .15, y, 0, 1.3, 0xb9bebf); }, (k, q) => { for (const f of [.08, .18, .28, .38]) { const u = q.X(f); k.quad(u - .35, u + .35, q.base + 3.4, q.base + 7.6, .03, FD); k.glass(u - .25, u + .25, q.base + 3.5, q.base + 7.5, .06, 'win', q.base); } }, metal(.52, 1, 4.2), engine(.72, .97, 5, 7), louv(.55, .7, .4, 3.4), roll(.74, .84, 3.4), roll(.87, .97, 3.4)],
  [PS, metal(0, 1, 4.2), engine(.06, .5, 5, 7), roll(.1, .4, 3.4), louv(.6, .9, .4, 3.4)], [PN, metal(0, .45, 9.4), louv(.1, .4, 5, 8), roll(.6, .85, 3.2)], [PE, louv(.05, .25, 9, 12)],
]);
const chill = bld([-3107, 661], 12.4, BK, { a: 0, rc: WR, par: .5, pc: GM, blank: 1, hvac: 0, all: [cap(GM, .8, .18), (k, q) => { k.box(q.X(0), q.X(1), q.base + 5.2, q.top - .4, 0, .1, PL); for (let i = 1, n = Math.round(q.L / 3.4); i < n; i++) k.quad(q.X(i / n) - .03, q.X(i / n) + .03, q.base + 5.2, q.top - .4, .11, 0xb1b7b8); }] }, [
  [ed(-3122, 646, -3085, 662), rib(.05, .95, 6.4, 1.8, { st: 2, z: .13 }), roll(.08, .18, 3.6), roll(.24, .34, 3.6), louv(.42, .6, .6, 3.6), roll(.7, .8, 3.6)], [ed(-3092, 677, -3129, 660), rib(.05, .95, 6.4, 1.8, { st: 2, z: .13 }), roll(.1, .2, 3.6), louv(.3, .5, .6, 3.6), louv(.6, .8, .6, 3.6)], [ed(-3085, 662, -3092, 677), rib(.2, .8, 6.4, 4, { st: 1.6, r: 3, z: .13 }), roll(.35, .65, 3.6)],
]);
const tank = (k, y, x, z, r, h) => { k.at(x, z, .4); k.cyl(0, y - .6, 0, r, r, h + .6, 0xb9b9b1, 26); for (const v of [.3, .55, .8, 1]) k.cyl(0, y + h * v - .1, 0, r + .06, r + .06, .16, 0x9fa09a, 26); k.cyl(0, y + h, 0, r, .4, .5, 0xc7c6bb, 26); for (let i = 0; i < 14; i++) { const a = i * .13 - 2.6, R = r + .5, v = h * i / 14; k.box(Math.cos(a) * R - .5, Math.cos(a) * R + .5, y + v, y + v + .12, Math.sin(a) * R - .5, Math.sin(a) * R + .5, 0x7d8488); } };
const cool = (k, e) => { const y = e.base; k.at(-3118.7, 685.2, A); k.box(-9.6, 9.6, y - .6, y + 4.6, -4.2, 4.2, 0xa9a89c, M.corrugated); k.box(-9.8, 9.8, y + 4.6, y + 5, -4.4, 4.4, 0xc9c8bd); for (const u of [-4.8, 4.8]) { k.cyl(u, y + 5, 0, 3.7, 3.4, 1.9, 0xd6d5cc, 20); k.cyl(u, y + 6.5, 0, 3, 3, .42, 0x3f4447, 20); for (let i = 0; i < 4; i++) k.bar([u, y + 7, 0], [u + Math.cos(i * 1.571 + .4) * 2.8, y + 7, Math.sin(i * 1.571 + .4) * 2.8], .16, 0xd9d9d2); } };
// steel and glass canopy at the health center's door; the plant's switch boxes
const canopy = (k, e) => { const y = e.base, c = 0x9db8b6; k.at(-3215.3, 615.1, A); k.box(-6, 6, y + 3.5, y + 3.62, -4.6, 5, 0xa9d0cb); for (const z of [-4.6, 0, 4.8]) k.box(-6.2, 6.2, y + 3.62, y + 3.85, z - .1, z + .1, c); for (let i = 0; i <= 5; i++) k.box(-6 + i * 2.4 - .07, -6 + i * 2.4 + .07, y + 3.62, y + 3.8, -4.6, 5, c); for (const u of [-5.4, 0, 5.4]) for (const z of [0, 4.6]) k.cyl(u, y - .8, z, .1, .1, 4.4, SL, 8); };
const gear = (x, z) => (k, e) => { const y = e.base; k.at(x, z, A); k.box(-3, -.4, y, y + 2.2, -1.2, 1.2, 0x7f8b84); k.box(.2, 2.6, y, y + 1.7, -1.4, 1.2, 0x8f9699); for (const u of [-4, 0, 4]) k.box(u - .06, u + .06, y - .5, y + 2, 2.9, 3.02, 0x4a4f53); for (const v of [.6, 1.3, 1.95]) k.box(-4, 4, y + v, y + v + .06, 2.93, 2.99, 0x4a4f53); };
// ---- Witherspoon: rough gray block with buttresses below, rose brick bands above, two steep brick gables with skylights running back from the lawn
const RS = 0xb48b7c, BL = 0xa79d92, WW = ed(-3143, 562, -3120, 512), WS = ed(-3117, 573, -3143, 562);
const peak = (k, e, f) => { const [x, z, a] = onw(WW, f, 1, 1, .6); k.at(x, z, a); const t = e.top + .2; k.box(-4.2, 4.2, e.base - 1, t, -18, 0, RS, M.brick); k.gable(0, t, 8.6, 18, 6, 0, 0x3f4a50, RS, { over: .15, m: M.brick }); k.poly([[-2.4, t - 6.5, .06], [2.4, t - 6.5, .06], [2.4, t + 1.6, .06], [0, t + 4.4, .06], [-2.4, t + 1.6, .06]], 0x2e3a42); for (const u of [-.8, .8]) k.box(u - .06, u + .06, t - 6.5, t + 2.6, .06, .12, 0x59646a); for (let y = -5; y < 2; y += 1.7) k.box(-2.4, 2.4, t + y, t + y + .08, .06, .12, 0x59646a); };
const upper = (k, q) => { k.box(q.X(0), q.X(1), q.base + 7.4, q.top + .3, 0, .22, RS, M.brick); for (const y of [7.4, 11]) k.box(q.X(0), q.X(1), q.base + y - .12, q.base + y + .14, .22, .3, 0xc9b3a6); if (q.L > 9) rib(.05, .95, 8.4, 1.7, { st: 1.6, z: .24 })(k, q); };
const spoon = bld([-3121, 543], 12.2, BL, { m: M.block, a: 0, rc: 0x3c4144, par: .4, pc: RS, blank: 1, hvac: 0, all: [upper], extra(k, e) { peak(k, e, .34); peak(k, e, .68); mech(k, e, A, [[-3112, 545, 9, 14, 2.2, 0x4a4f53], [-3116, 528, 7, 6, 1.4, 0x8f9699]]); } }, [
  [WW, ...[[.02, .24], [.43, .58], [.77, .97]].map(([a, b]) => rib(a, b, .6, 6.2, { st: 1.8, r: 3, z: .05 })), (k, q) => { for (const f of [.01, .12, .245, .43, .5, .585, .77, .87, .985]) k.box(q.X(f) - .45, q.X(f) + .45, low(q) - .6, q.base + 7.4, 0, .9, BL, M.block); }],
  [WS, lines([2.4, 4.9], 0x8b8278, .08), rib(.04, .34, .6, 6.2, { st: 1.8, r: 3, z: .05 }), (k, q) => { for (const f of [.02, .36]) k.box(q.X(f) - .45, q.X(f) + .45, low(q) - .6, q.base + 7.4, 0, .9, BL, M.block); k.box(q.X(.76), q.X(.88), low(q) - .4, q.base + 3, 0, .08, 0x6d7478, M.corrugated); }],
  [ed(-3099, 533, -3117, 573), lines([2.4, 4.9], 0x8b8278, .08), win(1, 4, 6, 1.6, 1.6, 4.6, { f: FD })], [ed(-3120, 512, -3102, 520), rib(.1, .9, .6, 6.2, { st: 1.8, r: 3, z: .05 })],
]);
export const SPOTS = [health, plant, chill, spoon, nil([-3130.1, 618.8], (k, e) => { tank(k, e.base, -3128, 612.8, 5.9, 8.5); tank(k, e.base, -3133, 624.8, 5.9, 8.5); }, 0x8d8f8c, 0), nil([-3118.7, 685.2], cool, 0x8d8f8c, 0), nil([-3215.3, 615.1], canopy, 0xb9b4a8, 0), nil([-3155.7, 656.7], gear(-3155.7, 656.7), 0x8d8f8c, 0), nil([-3114.6, 627.5], gear(-3114.6, 627.5), 0x8d8f8c, 0), nil([-3139.7, 551.9]), nil([-3127.2, 523.5])];
export const EXTRAS = [
  // perforated brick screen and iron fence at the plant's northwest corner
  xz(-3143, 634, -1.13, (k, y) => { for (let i = 0; i < 9; i++) k.box(-5 + i * 1.2, -4.4 + i * 1.2, y - .5, y + 3.2, -.16, .16, BK, M.brick); for (const v of [0, 1.1, 2.2, 3]) k.box(-5, 5.2, y + v - (v ? 0 : .5), y + v + .4, -.18, .18, BK, M.brick); k.box(-5.1, 5.3, y + 3.4, y + 3.55, -.25, .25, 0xd6cfbf); }, [[-5, 5.2, 0]]),
];
// the walled pale yard south of the plant
export const PAINT = [['#c9c3b4', [[-3155.5, 673], [-3074.5, 710], [-3088, 738], [-3166, 699.5]], 0]];
