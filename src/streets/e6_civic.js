// Community centers, park buildings, small churches and offices of the east side: Worthdale, Roberts Park, Tarboro Road, Apollo Heights, Longview Pool, Grace AME Zion and the rest.
import { M, W, K, SL, bld, OFF, side, xz, says, band, only, skirt, glassy, wins, dr, cano, klas, porch, slots, arches, brickSign, board, flagpole, rocks, shrubs, entry, school, fence, joints, H, GRN, CRM } from './e6_parts.js';
export const CFG = OFF('East side parks and halls (e6)');
const BK = 0x95523f, ALL = [skirt(0x7d4536, M.brick)];
export const SPOTS = [
  // Worthdale Community Center: tan metal gym on a brick base beside a low brick wing
  bld([4781, 2948], 7, 0xc9b38c, { m: M.corrugated, rc: 0xd9d5c8, par: .2, hvac: 3, all: [(k, q) => { k.box(q.X(0) - .06, q.X(1) + .06, Math.min(q.g(q.X(0)), q.g(q.X(1))) - .6, q.base + 2.5, 0, .12, 0x7d5542, M.brick); k.box(q.X(0), q.X(1), q.base + 2.5, q.base + 2.62, 0, .16, 0xe8dfc8); }, band(-.3, .4, 0x7d5542, .15), only(20, wins(5, .08, .92, { w: 1.3, h: 1.3, y: 3.6, lvl: 1 }))] }),
  bld([4778, 2971], 3.9, 0x8a5d49, { m: M.brick, rc: 0xe2ddcf, par: .2, hvac: 3, all: [skirt(0x734b3b), band(-.6, .7, 0xe8dfc8, .3), only(8, klas(1, { st: 4, h: 1.5, w: .9 }))] }, [[side(4761.8, 2956, 19, -2.94), entry(.5, 4.2, { h: 2.8, d: 3, c: 0xe8dfc8 }), says('WORTHDALE COMMUNITY CENTER', .5, -.55, 8, .5, { fg: '#4a3428', z: .33 })]]),
  // Roberts Park: brick gym with a white band and lower wings
  bld([1946, 1584], 7, BK, { m: M.brick, rc: 0xd9d8d2, par: .3, hvac: 4, all: [...ALL, band(-1.1, 1.2, 0xeceae0, .25), only(12, wins(4, .08, .92, { w: 1.4, h: 1.5, y: 1 }), 40)] }, [[side(1946.2, 1560.1, 36, -1.54), entry(.5, 5, { d: 3.6, c: 0x3a4048 }), says('ROBERTS PARK', .5, -.95, 7, .8, { fg: '#2f3b48', z: .3 })]]),
  // Tarboro Road Community Center
  bld([1559, 949], 6.2, BK, { m: M.brick, rc: 0xdcdbd5, par: .3, hvac: 4, all: [...ALL, band(-.7, .8, 0xdfd6c2, .22), only(9, klas(1, { st: 4.4, h: 1.8 }))] }, [[side(1573, 962.6, 21, .04), entry(.5, 5, { d: 4, c: 0xdfd6c2 }), says('TARBORO ROAD COMMUNITY CENTER', .5, -.6, 10, .55, { fg: '#3a3028', z: .26 })]]),
  // Apollo Heights clubhouse: brick with tan standing-seam roof
  bld([2809, 2787], 3.6, 0x9a5c48, { m: M.brick, r: { c: 0xb99a74, rise: 3, hip: 0, m: M.seam, over: .9, wc: 0xd9c9a8 }, all: [skirt(0x7d4a3a), only(8, klas(1, { st: 3.8, h: 1.5, w: .9 }))] }, [[side(2810.7, 2783.4, 25, -1.34), dr(.5, 0x2f5a48), dr(.55, 0x2f5a48)]]),
  // Longview Pool
  bld([2824, 442], 3.8, 0xc9c0ae, { m: M.block, r: { c: 0x7f8688, rise: 2, hip: 1, m: M.seam, over: 1 }, all: [skirt(0xa89e8a, M.block), only(8, wins(3, .1, .9, { w: 1.4, h: .7, y: 2.2, lvl: 1 }))] }, [[side(2823.2, 454.1, 32, 1.64), says('LONGVIEW POOL', .5, 3, 5.4, .55, { fg: '#24506e' }), dr(.3, 0x2f6a9a), dr(.7, 0x2f6a9a)]]),
  // gym and office on Luther Road
  bld([4443, 841], 6.6, 0xb9a88e, { m: M.concrete, rc: 0xd4d2ca, par: .2, hvac: 3, all: [joints(4.6, 0xeeeade), band(-.35, .5, 0x6f5a48, .14), skirt(0x8a7a66, M.concrete)] }, [[side(4440.6, 829.3, 38, -1.78), glassy(.42, .58, 4, { h: 2.6, door: [1, 2] }), cano(.4, .6, 2.9, 2.2, 0x6f5a48)]]),
  bld([4355, 860], 6.4, BK, { m: M.brick, r: { c: 0x5a5e62, rise: 2.6, hip: 1, m: M.shingle, over: .7 }, all: [...ALL, only(8, klas(2, { fh: 3.2, st: 3.8, h: 1.5, w: .9 }))] }, [[side(4342.6, 851.5, 19, -1.74), porch(.5, 2, 0x36405a)]]),
  // Grace AME Zion: cream stucco between buttresses, dark roof, pointed windows, small white spire
  bld([2045, 969], 4.6, 0xe9dfc2, { m: M.stucco, a: 0, rc: 0x3f4348, par: 0, hvac: 0, all: [only(9, (k, q) => { const n = Math.round(q.L / 3.6); for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n); k.box(u - .55, u + .55, q.base + 1.1, q.base + 2.5, 0, .05, 0x2f3a42); k.arch(u, q.base + 1.1, 1.1, 2.2, { z: .06, f: 0xf3ead0 }); } for (let i = 0; i <= n; i++) { const u = q.X(i / n), g = q.g(u); k.box(u - .2, u + .2, g - .3, q.top - .7, 0, .45, 0xe9dfc2, M.stucco); k.box(u - .24, u + .24, q.top - .75, q.top - .6, 0, .5, 0xd8cba8); } })],
    extra: (k, e) => { k.at(2044, 969, 0); k.gable(0, e.top - .1, 27, 20, 5, 10, 0x3f4348, 0xe9dfc2, { axis: 0, over: .5, m: M.shingle }); k.at(2055.6, 971, 0); k.gable(0, e.top - .1, 7, 24, 3.4, 12, 0x3f4348, 0xe9dfc2, { axis: 1, over: .4, m: M.shingle }); k.at(2033.5, 975, 0); k.box(-2.6, 2.6, e.base - 1, e.base + 7.6, -2.6, 2.6, 0xe9dfc2, M.stucco); k.box(-2.8, 2.8, e.base + 7.6, e.base + 8, -2.8, 2.8, 0xd8cba8); k.at(2047, 969, 0); k.box(-.9, .9, e.top + 3.5, e.top + 6.6, -.9, .9, W); k.hip(0, e.top + 6.6, 0, 2, 2, 4.2, .15, 0x4a4e54, M.shingle); } },
    [[side(2030.8, 972.4, 6, -3.13), dr(.5, 0x5a2f28)], [side(2057.4, 974.4, 12, .01), porch(.5, 1.6, 0x5a2f28)]]),
  // the angular gray building on North Tarboro Street
  bld([1640, 722], 5.2, 0xc3c8ca, { m: M.lap, rc: 0xd9dbda, par: .3, hvac: 2, all: [skirt(0x9a9c98, M.concrete), only(20, (k, q) => { const a = q.X(0), b = q.X(1), t = q.top; k.poly([[a, t, .05], [b, t, .05], [b, t + 2.8, .05], [a, t + .5, .05]], 0xc3c8ca, M.lap); k.poly([[a, t, -.1], [a, t + .5, -.1], [b, t + 2.8, -.1], [b, t, -.1]], 0xb0b5b7, M.lap); k.bar([a, t + .55, 0], [b, t + 2.85, 0], .12, 0x4a4f55); }), only(20, glassy(.62, .95, 5, { h: 1.7, sill: 1, y: 1 })), only(20, wins(3, .06, .5, { w: 1.4, h: 1.5 }))] }, [[side(1629.4, 716.5, 28, -3.11), dr(.55, 0x39424a), cano(.5, .6, 2.6, 1.6, 0x4a4f55)]]),
];
export const NOPARK = [];
export const CLEAR = [[4752, 2958, 7], [4748, 2948, 6], [1582, 962, 7], [1590, 955, 6], [2810, 2770, 6], [2828, 462, 7], [2020, 985, 6], [2026, 990, 5], [2040, 988, 5], [2812, 466, 6]];
export const ROWS = [];
export const EXTRAS = [flagpole(4754, 2962, 0, 8), rocks(4748, 2952, 4, .8), brickSign(2027.5, 981.5, .8, 'GRACE AME ZION CHURCH', { w: 3, h: 1.4, c: 0xe9dfc2 })];
