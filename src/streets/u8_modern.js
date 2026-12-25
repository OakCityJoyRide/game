// Mid-century modern houses by the School of Design architects, on the Register or well known: glass bars, butterfly and shed roofs, brick bases.
import { H, M, W, K, OFF, WH, RB, CD, GL, CON, WD, SLT } from './u8_parts.js';
export const CFG = OFF('Modern houses (u8)');
const BRN = 0x5d4334, PAN = 0xe9e5da, RED = 0x9c2f28;
export const SPOTS = [
  // Matsumoto House, 1954: white panels in a dark frame, floating over a block base, screened porches at both ends
  H([-3060.5, -2863.4], -2.2, 2.3, 0xb3ab9c, { m: M.block }, (d) => {
    d.b(-8.3, 8.3, 2.25, 2.6, -10.6, .8, K); d.b(-8.1, 8.1, 2.6, 5.2, -10.4, .6, PAN); d.s(-9, 9, -11, 1.5, 5.2, K, .34, 0xd8d6ce);
    for (let i = 0; i <= 8; i++) d.b(-8.18 + i * 2.03, -8.02 + i * 2.03, 2.6, 5.2, .6, .74, K);
    d.g(-7.9, -4.2, 2.7, 5.1, .6, 6, K, 2, 'cafe'); d.g(4.2, 7.9, 2.7, 5.1, .6, 6, K, 2); d.g(-1.9, 1.9, 2.9, 5, .6, 2); d.w([-3, 3], 4.1, 1.7, .9, .6, GL, 2, 1); d.d(-.2, RED, 0, 1, K); d.g(1.2, 4, .3, 2, 0, 3);
    for (const s of [1, -1]) d.side(s, (e) => { for (let i = -2; i < 3; i++) e.b(i * 2.2 - .08, i * 2.2 + .08, 2.6, 5.2, .7, .84, K); e.g(-3.9, -.6, 2.8, 5, .7, 3); e.w([2.2], 3.9, 1.6, 1.1, .7, GL); });
  }),
  // Welles House: brown brick, tall white-framed panes, sheds rising to a clerestory, red door
  H([-3748.5, -2202.3], -1, 2.9, 0x86604a, { m: M.brick, win: [3, 1, { st: 4, w: 2, h: 1.3 }] }, (d) => {
    d.sz(-1, 14, -11, 0, 2.95, 4.6, { wc: 0x9a6440, m: M.timber, v: 1 }); d.sz(-14, -1, -11, 0, 2.95, 3.6, { wc: 0x9a6440, m: M.timber, v: .9 });
    d.g(1.4, 9.6, .15, 2.7, 0, 5, W, 1, 'cafe'); d.g(1.4, 9.6, 2.95, 4.2, 0, 5, W); d.d(.4, RED, .02); d.g(-1.3, -.5, .1, 2.2, 0, 1, W); d.g(-8.4, -3, 1, 2.6, 0, 4, W); d.w([-11.2], 1, 2, 1.6, 0, W); d.ch(-3.4, -5, 5.2, 0x86604a); d.st(.2, .05, 3, RB, M.brick); d.hd(-12, -3, .5, 1.4, .7); d.side(1, (e) => { e.g(-3.6, 1, .9, 2.7, -.1, 4, W); });
  }),
  // Stahl House: one long low gable on slim posts with a deep eave over a glass wall
  H([-2098.8, -3605.2], .7, 2.8, 0x8b8177, { m: M.plank }, (d) => {
    d.ga(-11.9, 11.9, -12.6, 1.2, 2.85, 1.5, 0xc9cbc6, 0x6b5240, 0, .9, M.gravel); d.p([-11, -8.3, -5.5, -2.7, 0, 2.7, 5.5, 8.3, 11], 1.2, 2.8, 0x5f4a3a); d.b(-12, 12, 2.55, 2.85, 1.1, 1.3, 0x5f4a3a);
    d.g(-8.2, 2.6, .1, 2.5, 0, 8, 0x5f4a3a, 1, 'cafe'); d.g(5.4, 11.2, .1, 2.5, 0, 4, 0x5f4a3a); d.d(4, 0x3b4a48, 0, 1.1, 0x5f4a3a); d.ch(-4, -6, 5.2, 0xb8aa93, M.stone, 2.2, 1); d.b(-12, 12, -.5, .02, 0, 2, CON);
  }),
  // Kare House: white vertical boards over red brick, dark beam ends under a broad white roof, garage below
  H([-3465.1, -3722.5], -3.08, 4.9, 0xece9df, { m: M.batten, sk: RB, win: [3, 1, { y: 2.9, st: 3.4, w: 1.9, h: 1.4, f: W }] }, (d) => {
    d.b(-9.34, 9.36, -1, 2.2, -.3, .1, RB, M.brick); d.s(-10.4, 10.4, -11.4, 1.3, 4.95, WH, .34); d.s(-10.4, 5, -19.6, -11.4, 4.95, WH, .34); for (let i = 0; i < 8; i++) d.b(-9.1 + i * 2.6, -8.86 + i * 2.6, 4.55, 4.93, -.1, 1.2, 0x33302e);
    d.g(-8.6, -2.2, 2.6, 4.5, 0, 6, W, 1, 'cafe'); d.w([.2, 3.2], 2.9, 1.6, 1.5, 0, W); d.w([7.4], 2.9, 2.4, 1.5, 0, W, 3); d.gd(5.6, 8.6, 2, .1); d.d(1.6, 0x33302e, .1, 1, W, 2); d.w([-6, -3], .9, 1.2, .8, .1);
  }),
  // Kamphoefner House: two low wings of brick and redwood under tilted roofs, clerestory strip, brick planter wall at the walk
  H([-1816.8, -3797.6], -2.47, 2.6, RB, { m: M.brick, win: [3, 1, { y: 1.7, st: 2.4, w: 2, h: .6, f: 0x7d3f2c }] }, (d) => {
    const R = 0x7d3f2c; d.su(-13.1, -5.7, -22.2, 0, 3.9, 2.7, { e: R, r: 0xc7c5bc, wc: R, m: M.lap, v: .9 }); d.su(.7, 13, -24, -15.1, 2.7, 3.6, { e: R, r: 0xc7c5bc, wc: R, v: .8 }); d.su(.7, 7.9, -15.1, -3.6, 2.7, 3.9, { e: R, r: 0xc7c5bc, wc: R, v: .8 }); d.s(-6, 1, -22, -14.3, 2.62, R, .25, 0xc7c5bc);
    d.b(-13.12, -5.68, 1.5, 2.62, .01, .06, R, M.lap); d.g(-12, -9.2, 2.9, 3.4, 0, 4, 0x4c2a20); d.g(1.6, 7, .9, 2.3, -3.58, 4, 0x4c2a20, 1, 'cafe'); d.g(-4.6, -.4, .1, 2.3, -15.1, 4, 0x4c2a20); d.d(-5, CD, -15.1, .9, 0x4c2a20);
    d.b(-5.2, -4.8, -1, .75, -9, 3.4, RB, M.brick); d.b(-4.8, -.6, -1, .75, 3, 3.4, RB, M.brick); d.b(-1, -.6, -1, .75, -9, 3, RB, M.brick); d.b(-4.8, -1, -.6, .55, -9, 3, 0x6c5642, 0, 0x4c7a3a); d.hd(-4.4, -1.4, -8, 2, 1, 0x5b8a45);
  }),
  // Fadum House: brick walls, orange cedar, window band under a roof with a green edge that climbs toward the street
  H([-1840.5, -3786.7], -2.38, 3, RB, { m: M.brick, win: [3, 1, { y: 1.9, st: 2.2, w: 1.9, h: .85, f: CD }] }, (d) => {
    const G = 0x4c7d62, o = { e: G, r: 0x7c8580, wc: CD, m: M.plank, v: 1.2, t: .3 }; d.sz(-4.4, 4.4, -21.5, -4, 3, 5.2, o); d.su(-4.4, .8, -4, 0, 4.4, 3.3, { ...o, v: .8 });
    d.g(-4, 4, 3.2, 4.7, -3.98, 7, CD); d.g(-3.9, .4, 2.2, 3.15, 0, 4, CD); d.b(-1.6, -.2, 0, 3, 0, .08, 0xd08a3c, M.plank); d.d(2.4, 0xd08a3c, -4, 1.3, CD, 2.6); d.b(.8, 4.4, -.5, 0, -4, 1.4, 0x9a5a40, M.brick); d.rr(.8, 4.6, 0, 1.3, CD, 4); d.p([4.5, 2.6], 1.3, 1, CD); d.hd(-4.2, -2, .4, 1.4, .9);
  }),
  // Small House: a long glass box in a thin white frame, set over a red brick base
  H([-2276.4, -2968.4], .15, 2.1, RB, { m: M.brick }, (d) => {
    d.b(-9.4, 9.6, 2.1, 2.45, -19.3, .7, WH); d.b(-9, 9.2, 2.45, 5, -18.9, .1, PAN); d.s(-9.8, 10, -19.8, 1.1, 5, WH, .32, 0xe6e5df); d.g(-3.6, 9.1, 2.5, 4.95, .55, 10, WH, 3); d.b(-3.8, 9.2, 2.45, 5, .1, .5, PAN); d.g(-8.4, -5, 3, 4.6, .1, 3, W);
    d.b(-9.5, -6.2, -1, .5, -.5, .4, RB, M.brick); d.d(2, 0x5a2e24, 0, 1.8, W, 1.9); d.g(-4.5, -1, .5, 1.7, 0, 3, W); for (const s of [1, -1]) d.side(s, (e) => e.g(-7.5, 7.5, 2.8, 4.7, .3, 9, WH, 2));
  }),
  // Ritcher House: a long low roof with a white edge over brick piers, wood panels and full-height glass
  H([-3352.2, -1725.1], -1.6, 2.7, 0x9a5a45, { m: M.brick, win: [3, 1, { y: 1.4, st: 3, w: 2, h: .9 }] }, (d) => {
    d.s(-14.6, 14.4, -11.4, 2.2, 2.72, WH, .32); d.b(-2, 6, 3.04, 3.7, -7.5, -2.5, 0x6d4a34, M.plank); d.g(-1.8, 5.8, 3.14, 3.6, -2.5, 6); d.s(-2.6, 6.6, -8, -1.9, 3.7, WH, .24); d.b(-11.6, -5.8, 0, 2.7, -.02, .07, 0x7a5238, M.plank); d.g(-5, 1.4, .1, 2.55, 0, 5, 0x3a3029, 1, 'cafe'); d.g(3.6, 9, .1, 2.55, 0, 4, 0x3a3029); d.d(2.5, 0xb5532f, .02, 1.1, 0x3a3029); d.w([-10, -7.4], 1.5, 1.8, .9, .07, W, 2, 1); d.p([-13.4, -8.8, -4.2, .4, 5, 9.6, 13.4], 1.9, 2.7, WH, .06); d.b(-14, 13.8, -.5, .02, 0, 2, CON);
  }),
  // Richards House: dark red boards over tan stone, flat roofs stacked at three heights with pale edges
  H([-2420.5, -2033.9], .81, 2.8, 0xb79f7d, { m: M.stone, win: [3, 1, { st: 3.2, w: 2, h: 1.2, f: 0x5a2a26 }] }, (d) => {
    const R = 0x5e2826, E = 0xe4dcc8; d.b(-11.4, 4.6, 2.75, 5.5, -18.2, -8, R, M.lap); d.s(-12.4, 5.6, -19.2, -6.9, 5.5, E, .3); d.s(-12.2, 8.4, -16, -3.6, 2.78, E, .28); d.b(2.6, 11.4, 1.1, 3.4, -10.5, .03, R, M.batten); d.s(1.5, 12.4, -11.4, 1.3, 3.4, E, .32); d.g(-10.4, 3.6, 3.5, 4.8, -8, 10, R); d.g(6.4, 11, 1.5, 3.1, .03, 4, R, 1, 'cafe'); d.g(-1.4, 2.2, 1.6, 2.6, -5, 3, R); d.g(-5.4, -2, 1.6, 2.6, -5.1, 3, R); d.d(-8.6, 0x3f5a4e, -8.3, 1.1, R); d.p([-11.6, -6.4], -3.9, 2.75, E, .09); d.b(-12, -6, -.4, .02, -8.3, -3.7, CON); d.hd(3, 11, .3, 1.5, 1, 0x35552e);
  }),
  // Aretakis House: a flat white roof reaching out over the carport, dark boards behind
  H([-1953.1, -4423.7], 2.26, 2.7, 0x4f3d33, { m: M.batten, win: [3, 1, { st: 3, w: 2, h: 1.3, f: 0x2c2622 }] }, (d) => {
    d.s(-11.6, 11.6, -16.4, -3.6, 2.7, WH, .4); d.s(-11.6, -3.4, -3.6, 1.2, 2.7, WH, .4); d.g(-4.4, 3.8, .1, 2.55, -4.7, 6, 0x2c2622, 1, 'cafe'); d.d(5, 0x5fa6a0, -4.7, 1.1, W); d.g(6.4, 10, 1.1, 2.4, -4.7, 3, 0x2c2622); d.b(-10.3, -4.8, -.1, 2.68, -.02, .05, 0x201d1b); d.b(-10.6, -10, -.5, 2.7, -.1, .5, RB, M.brick); d.b(-5, -4.4, -.5, 2.7, -.1, .5, RB, M.brick); d.b(-3.4, 4.6, -.5, .02, -4.7, -2.6, CON); d.p([-3.6, 11.2], -3.8, 2.7, WH);
  }),
  // Wachovia contemporary ranch: gray lap, corner windows that wrap the wall, low hip, brick planters by the steps, yellow-green door
  H([-1323.4, -559.6], .23, 3, 0x9aa6a6, { sk: RB, win: [3, 1, { y: 1, st: 3.2, w: 2, h: 1.4 }] }, (d) => {
    d.hi(-8.9, 1.8, -13.2, 0, 3.02, 1.5, 0x77716a, .9); d.hi(1.8, 8.9, -11.3, -3.5, 3.0, 1.2, 0x77716a, .9); d.g(-8.7, -4.9, .9, 2.8, 0, 3, W, 3); d.g(-3, 1.5, 1.7, 2.6, 0, 4, W); d.side(-1, (e) => e.g(2.6, 6.4, .9, 2.8, 0, 3, W, 3)); d.d(3.1, 0xb9c23a, -3.5, 1); d.gd(5, 8.5, 2.3, -3.5, 0xdfe6e6); d.st(3.2, -3.4, 2.2, 0x8a979b, 0, 1.6); d.b(.95, 1.8, -1, .7, .1, 2.6, RB, M.brick, 0x5b8a45); d.b(4.4, 4.9, -1, .7, -3.4, 1, RB, M.brick, 0x5b8a45); d.ch(-1.2, -6, 5.5, RB); d.hd(-8.6, .6, .5, 1.3, .7, 0x4f5f2e);
  }),
  // Deitrick's own second house, 1960s: white boards and battens, four blue metal caps on a flat roof, red double door, a brick walk between tall hedges
  H([-1324.7, -1593.5], -3.11, 3.3, 0xe8ece9, { m: M.batten, sk: 0x8a6a58, win: [3, 1, { st: 3.4, w: 1.1, h: 1.8, y: .7 }] }, (d) => {
    d.b(-9.55, 9.55, 0, 3.32, -5.2, -.02, 0xe8ece9, M.batten); d.s(-10.4, 10.4, -17.9, .9, 3.32, 0x8e9690, .3, 0xc9c9c2); for (const [u, z] of [[-6.2, -4.6], [6.2, -4.6], [-6.2, -13.4], [6.2, -13.4]]) { d.b(u - 2.6, u + 2.6, 3.62, 3.9, z - 2.6, z + 2.6, 0xe8ece9); d.hi(u - 2.6, u + 2.6, z - 2.6, z + 2.6, 3.9, 1.5, 0x5f93bd, .35, M.seam); d.b(u - .4, u + .4, 5.1, 5.55, z - .4, z + .4, 0x5f93bd); }
    d.b(-1.7, 1.7, 0, 3.3, -.02, .03, 0xb9beb8); d.d(0, 0xa8402f, .04, 1.9, W, 2.4); d.b(-.03, .03, .05, 2.4, .15, .17, W); for (const s of [-1, 1]) { d.w([s * 3.8, s * 7.2], .9, 1.1, 1.7, 0, W, 2, 1); d.c(s * 1.45, .55, -.1, .5, .25, 0x35506a); d.k.ball(s * 1.45, d.y + 1.5, .55, .42, 0x4f8a3e); d.c(s * 1.45, .55, .5, 1.2, .05, 0x6b4a32); d.hd(Math.min(s * 2.2, s * 4.4), Math.max(s * 2.2, s * 4.4), 9.6, 10.8, 1.3); } d.st(0, .05, 2.6, 0x9a5a48, M.brick, .8);
    for (let i = 0; i < 6; i++) { const z = 1 + i * 1.7, g = Math.max(d.gr(0, z), d.gr(0, z + 1.7), d.gr(-1.2, z + .8), d.gr(1.2, z + .8)) - d.y; d.b(-1.2, 1.2, g - .5, g + .07, z, z + 1.7, 0x9a5a48, M.paver); }
  }),
  // Harris house and office: a long narrow white-roofed box with a studio on top
  H([-1895.5, 682.6], .01, 3, 0xd9d3c6, { m: M.stucco, win: [3, 1, { st: 3, w: 1.8, h: 1.5, f: GL }] }, (d) => {
    d.s(-4.2, 4.2, -29, .8, 3, WH, .35); d.b(-3.3, 3.3, 3.3, 5.9, -20, -3, 0x6e5340, M.plank); d.s(-4, 4, -20.8, -1.4, 5.9, WH, .34); d.g(-3.1, 3.1, 3.5, 5.7, -3, 5, GL, 1, 'lobby'); d.r(-3.5, 3.5, 3.35, .4, WH); d.g(-3.1, 1, .1, 2.8, 0, 4, GL, 1, 'lobby'); d.d(2.2, 0xc7502c, 0, 1.1, GL); d.p([-3.9, 3.9], .5, 3, WH); d.side(1, (e) => { e.g(-9, 4, 4, 5.4, -.38, 10, GL); }); d.side(-1, (e) => e.g(-4, 9, 4, 5.4, -.38, 10, GL));
  }),
  // Drew House: flat white roof floating over a strip of windows, stone wall by the door
  H([-1406.8, -4110.4], 1.99, 2.7, 0x8c6f56, { m: M.plank, win: [3, 1, { st: 3, w: 2.2, h: 1.2, f: 0x3a3029 }] }, (d) => {
    d.b(-9.7, 9.7, 2.65, 3.1, -7.5, -.05, GL); d.g(-9.4, 9.4, 2.72, 3.05, -.05, 12, 0x3a3029); d.s(-10.9, 10.9, -8.6, 1.6, 3.1, WH, .34); d.s(-10.6, 4.2, -19.4, -8.6, 2.72, WH, .3); d.b(-6.4, -2.4, -.6, 2.7, -.1, .3, 0xb2a48c, M.stone); d.d(-1.4, 0x2f5a62, 0, 1.1, 0x3a3029); d.g(.2, 6.6, .1, 2.5, 0, 5, 0x3a3029, 1, 'cafe'); d.w([-8], 1.1, 2.2, 1.2, 0, GL); d.b(-3, 7, -.5, .02, 0, 1.7, CON);
  }),
];
export const ROWS = [];
export const EXTRAS = [];
export const NOPARK = [];
export const CLEAR = SPOTS.flatMap((s) => s.clr);
