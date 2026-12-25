// Contemporary houses that stand out on old streets: one-way sheds, black boxes over carports, glass living rooms, a concrete tower.
import { H, M, W, K, OFF, WH, RB, CD, GL, CON, WD, SLT } from './u8_parts.js';
export const CFG = OFF('Contemporary houses (u8)');
const ORG = 0xb8763f, BLK = 0x26282b, FR = 0x2b2e33;
// three houses in a row: white end wall three floors up over a carport, orange boards down the sides, one long roof on slim poles
const row = (at) => H(at, Math.PI, 2.5, CON, { m: M.concrete }, (d) => {
  d.b(-4.15, 4.15, 2.5, 6.9, -19.7, -2.4, ORG, M.plank); d.sz(-4.15, 4.15, -19.7, -2.4, 7, 8.5, { yb: 6.88, wc: ORG, m: M.plank, e: BLK, r: 0x3a3d41, v: .6 }); d.b(-4.25, 4.25, 2.5, 8.6, -2.4, .02, WH, M.stucco); d.pl(.4, 4.6, -4, 2.2, (u, z) => 9.1 + z * .1, { e: ORG, r: BLK, v: .1 });
  d.b(-3.8, 3.8, -.3, 2.2, .02, .06, 0x33302d); d.gd(-3.4, .4, 2.1, .06, ORG); d.d(2.6, ORG, .06, 1, FR, 2); d.p([.5, 4.5], 2.1, 9.2, BLK, .06); d.b(4.25, 4.5, 2.5, 9.1, -2.6, 2.1, ORG, M.plank);
  for (const y of [2.7, 5.6]) { d.g(-3, 1.6, y + .15, y + 2.4, .02, 4, FR); d.b(-3.2, 4.2, y - .18, y, 0, 2, BLK); d.rr(-3.2, 4.2, y, 2, BLK, 5); d.p([-3.2], 2, y + .95, BLK, .04); }
  for (const s of [1, -1]) d.side(s, (e) => { for (const t of [-6, -3, 0, 3, 6]) { e.g(t - .9, t + .9, 5.5, 6.6, -.02, 2, FR); e.g(t - 1.2, t + 1.2, 2.7, 4.8, -.02, 2, FR); } });
});
export const SPOTS = [
  row([-2119.5, -771.1]), row([-2119.4, -757.1]), row([-2119.3, -743.2]),
  // the end house of the same row: white slab with slit windows, dark metal along the street
  H([-2118.9, -784.8], -1.59, 2.5, CON, { m: M.concrete }, (d) => {
    d.b(-7.6, 5.2, 2.5, 6.6, -8.3, .02, 0x3b3f44, M.corrugated); d.b(5.2, 7.8, 0, 8.4, -8.45, .2, WH, M.stucco); d.su(-7.6, 5.2, -8.3, .02, 6.7, 8, { yb: 6.58, wc: 0x3b3f44, m: M.corrugated, e: BLK, r: 0x3a3d41 }); d.g(-6.6, -4.4, 3.2, 4.4, .02, 2); d.g(-2.8, -.6, 5.2, 6.3, .02, 2); d.g(1.6, 3.8, 3.2, 4.4, .02, 2); d.g(6.1, 6.5, 3, 4.6, .2); d.g(6.1, 6.5, 5.6, 7.2, .2); d.w([-5, -1, 3], 1, 1.8, .9, 0, FR, 2, 1);
    d.side(1, (e) => { e.g(-2.4, 1.8, 2.9, 5, .06, 4); e.g(-2.4, 1.8, 5.7, 7.8, .06, 4); });
  }),
  // olive boards and battens: a tall one-way shed, a second wing up on posts, a porch with wood steps
  H([-2166.1, -670.3], .02, 2.7, 0x55584a, { m: M.batten }, (d) => {
    const O = 0x8c8b66, P = 0xb3b78a, G = 0x5d6a4e; d.b(-4.95, .4, 0, 4.4, -21.2, .04, O, M.batten); d.su(-4.95, .4, -21.2, .04, 7.4, 4.5, { yb: 4.38, wc: O, m: M.batten, e: 0xcfd2cc, r: 0xb9bdb8, v: .3 }); d.b(.4, 5.2, 2.7, 5.4, -16.3, -1.4, P, M.lap); d.su(.4, 5.2, -16.3, -1.4, 5.5, 6.9, { yb: 5.38, wc: P, m: M.lap, e: G, r: 0x8f948d, v: .7 });
    d.p([.8, 5], -1.7, 2.7, G, .1); d.g(-3.4, -1.4, .9, 2.4, .04, 3, W, 2); d.w([-3.8, -2.6, -1.4], 4.6, .7, 1.1, .04, W, 1); d.g(1, 2.2, 3.5, 4.6, -1.4, 1, 0x3d4238); d.d(3.4, 0x6b4a32, -1.4, .9, G, 2.2); d.g(4.2, 5, 3.5, 4.6, -1.4, 1, 0x3d4238); d.b(2.6, 4.2, 2.7, 4.85, -1.41, -1.36, P, M.lap); d.d(3.4, 0x8a5a38, -1.35, .01);
    d.side(-1, (e) => { e.sz(-5, 6.6, -.1, 2.4, 3, 2.4, { e: G, r: 0xcfd2cc, v: .1 }); e.p([-4.8, .8, 6.4], 2.2, 2.4, G); e.d(3.6, 0x7a3a2c, .06, 1, W); e.w([-1, 1.2], 1, 1.1, 1.2, .06); e.b(2, 6.6, -.7, 0, 0, 2.3, 0x8a6a4a, M.plank); }); d.st(-6, -2.6, 2, 0x8a6a4a, M.plank, .2);
  }),
  // white block with a steep red metal roof that runs almost to the ground on timber struts
  H([-2169, -695.5], -.04, 1.1, WH, { m: M.brick }, (d) => {
    d.b(-10.1, 1.9, 0, 3.4, -20.6, -.1, 0xefece2, M.brick); d.s(-10.7, 2, -21.2, .6, 3.4, 0x8c2f28, .28); d.pl(2, 10, -12.1, 0, (u) => 6.6 - (u - 2) * .68, { e: 0x7d2822, r: 0xa8352c, wc: 0xefece2, m: M.brick, yb: 1.05, v: .7, rm: M.seam }); d.b(2, 2.05, 3.4, 6.55, -12, -.1, 0xefece2);
    for (const u of [3, 5, 7]) d.k.bar([u, d.y + .3, .7], [u + .1, d.y + 6.4 - (u - 2) * .68, .65], .08, CD); d.g(2.6, 5.4, .4, 2.6, .02, 4, FR, 1, 'lobby'); d.d(6.6, 0x9c2f28, .02, 1, W, 2.1); d.g(2.6, 3.8, 3.2, 4.8, .02, 1, FR); d.w([-8, -5.6, -3.2], 1, 1.3, 1.5, -.1, 0x3a4048); d.d(-.8, 0x4f7a74, -.1, 1.1); d.b(-1.9, .3, 2.5, 2.65, -.1, 1, 0x8c2f28);
  }),
  // butterfly roof on metal-clad walls
  H([-1479.5, -610.5], -2.93, 3, 0x8d979c, { m: M.corrugated, win: [3, 1, { st: 3.6, w: 2.2, h: 1.1, y: 1.5, f: FR }] }, (d) => {
    const o = { e: 0xd8d9d4, r: 0x7f878b, wc: 0x8d979c, m: M.corrugated, v: .9, t: .26 }; d.su(-10.5, -3.9, -9.9, 0, 5.6, 3.1, o); d.su(-3.9, 5.2, -9.9, -1.9, 3.1, 5.4, o); d.sz(-3.9, 10.5, -17.7, -9.9, 4.6, 3.1, o); d.g(-10, -6.6, 3.2, 4.1, 0, 3); d.g(-10, -5, .5, 2.7, 0, 5, FR, 1, 'cafe'); d.g(.6, 4.8, 3.2, 4, -1.88, 3); d.g(1.2, 4.8, .1, 2.6, -1.88, 4, FR, 1, 'cafe'); d.d(-.4, 0xd2782f, -1.88, 1.1, FR); d.d(-2.8, 0x5c4330, .02, .01); d.b(-4.6, .4, 0, 3, .02, .08, 0x9b6b42, M.plank); d.s(-1.6, 1.4, -2, .9, 2.72, FR, .18); d.b(-2.2, 5, -.6, .02, -1.9, 1, CON);
  }),
  // white house with a tall glass living room under a tilted roof, a low glass link and an upper room lined in wood
  H([-1316, -588.1], .29, 3, WH, { m: M.stucco, win: [3, 1, { st: 4, w: 2, h: 1.6, f: 0x8f9699 }] }, (d) => {
    const S = 0x9aa0a3; d.su(5.7, 11.2, -9, 0, 6.6, 5.4, { e: WH, r: 0xdcdcd6, wc: WH, m: M.stucco, v: 0 }); d.pl(5.2, 11.3, -9, 0, (u) => 6.62 - (u - 5.7) * .218, { e: 0xc79a62, r: 0xdcdcd6, v: 1.3, t: .3 }); d.g(5.9, 10.8, .1, 2.6, 0, 3, S, 1, 'lobby'); d.g(5.9, 10.8, 2.75, 5.2, 0, 3, S, 1, 'lobby'); d.b(10.9, 11.4, -.5, 5.5, -9, 1.1, WH, M.stucco);
    d.b(-11.2, -5.8, 3, 5.6, -11, -2.4, WH, M.stucco); d.su(-11.4, -5.2, -11, -1.8, 5.6, 6.2, { e: WH, r: 0xdcdcd6, v: .5 }); d.b(-9, -5.7, 3.1, 5.6, -2.42, -2.34, ORG, M.plank); d.g(-8.4, -5.9, 3.2, 5.5, -2.34, 2, S); d.side(-1, (e) => e.g(1, 5, 3.8, 5, .02, 3, S)); d.rr(-11.1, -5.8, 3, -1.75, S, 4); d.s(-5.8, 5.6, -12.3, .2, 3, WH, .32, 0xdcdcd6); d.g(-5.4, 5.4, .1, 2.85, -1.7, 9, S, 1, 'lobby'); d.d(-1, ORG, -1.68, 1.2, S); d.g(-10.6, -7, 1, 2.6, -1.7, 3, S); d.st(-1, -1.6, 3, CON, 0, 2.4); d.hd(-10.8, -3.4, .4, 1.6, 1, 0x4a7a3a);
  }),
  // 1942 house of white square panels: a plain cube with corner windows
  H([-3937.8, -176.4], .6, 6.6, 0xd9d8d0, { m: M.block, rc: 0x8f8d86 }, (d) => {
    d.b(-5.3, 5.3, 6.5, 6.75, -9.2, .06, 0xc9c8c0); for (const y of [1, 4.1]) { d.g(-5.2, -3, y, y + 1.5, 0, 2, 0x4a4540, 3); d.side(-1, (e) => { e.g(2.3, 4.5, y, y + 1.5, .02, 2, 0x4a4540, 3); e.w([-2], y + .3, 1.1, 1.1, .02, 0x4a4540, 2, 2); }); d.w([2.6], y, 1.8, 1.5, 0, 0x4a4540, 2, 3); d.w([-.6], y + 1.8 * (y > 2 ? .3 : 0), .8, .8, 0, 0x4a4540); }
    d.d(.6, 0x5d4a3c, .02, 1, 0x8f8d86); d.b(-.4, 1.6, 2.4, 2.55, 0, 1.2, 0xc9c8c0); d.st(.6, 0, 2, CON, 0, 1); d.r(-.4, 1.6, 0, .98, 0x4a4540); d.hd(-4.6, -1.4, .5, 1.6, 1.5, 0x35552e);
  }),
  // three dark floors of upright boards that lean back at the corner, white concrete cut at an angle below
  H([-1288.5, 627.1], 1.6, 9.4, 0x46403b, { m: M.plank, rc: 0xe2e2dc }, (d) => {
    const { k, y } = d; k.poly([[-7.75, y - 1.5, .06], [-1.6, y - 1.5, .06], [-1.6, y + .1, .06], [-4, y + 2.7, .06], [-7.75, y + 2.7, .06]], 0xe6e5de, M.concrete); d.b(-7.75, 7.75, 9.3, 9.55, -14.5, .1, 0x35312e);
    d.g(-7, -3.9, 3.6, 4.9, .02, 5); for (const u of [-2.6, -1.4]) d.g(u - .28, u + .28, 3.4, 5.4, .02); d.g(-7, -4.6, 7, 8.2, .02, 4); for (const u of [-3.2, -2, -.8, .4]) d.g(u - .28, u + .28, 6.6, 8.9, .02); d.g(3.4, 5.4, 6.6, 8.6, .02, 2); d.g(1.8, 7, 3.9, 5.9, .02, 5, FR, 1, 'lobby'); d.b(1.6, 7.6, 2.7, 3.7, 0, 1.6, 0xe6e5de, M.concrete); d.b(1.7, 7.7, -.4, 2.7, .02, .06, 0x33302d); d.g(2, 5.4, .1, 2.5, .06, 4, FR, 1, 'lobby'); d.d(6.4, 0x6f4a30, .06, 1.1, FR); d.st(4.6, .1, 5, CON, 0, 1.6);
    d.side(1, (e) => { for (const v of [.8, 3.8, 6.8]) e.w([-5, -1, 3], v, 1.8, 1.4, .02, FR); }); d.side(-1, (e) => { for (const v of [3.8, 6.8]) e.w([-3, 1, 5], v, 1.8, 1.4, .02, FR); });
  }),
  // dark cedar on two floors over a long glass ground floor
  H([-1563.4, 576.4], .49, 6.6, 0x6b4835, { m: M.plank, rc: 0x9b9b96, win: [3, 2, { st: 3.8, w: 1.4, h: 1.6, f: FR }] }, (d) => {
    d.b(-9.1, 9.1, 6.5, 7, -12.7, -2.3, 0x4d3324, M.plank); d.g(-7.6, 7.4, .1, 2.5, -2.4, 11, FR, 1, 'cafe'); d.d(-8.2, 0xd08a3c, -2.38, .9, FR); d.g(-7.8, -4, 3.6, 5.7, -2.4, 4); d.g(1, 3, 3.6, 5.9, -2.38, 2); d.g(6, 6.8, 3.4, 6, -2.38); d.b(-9.4, 9.4, 2.7, 2.9, -2.4, -1.2, FR); d.b(-1.2, 2.7, -.4, 2.7, -2.2, 0, RB, M.brick); d.s(-1.5, 3, -2.3, .4, 2.7, FR, .2); d.d(.8, 0x3f5a4e, .02, 1, FR, 2.1); d.st(.8, .1, 2.6, RB, M.brick, .6); d.b(-9, 9, -.8, .02, -2.4, -.9, CON);
  }),
  // concrete house whose roofs are two tilted solar decks with a stair ramp between them, slatted wood at the side
  H([-1554.9, 554.8], .51, 3.2, 0xb8b4aa, { m: M.concrete, win: [3, 1, { st: 3.6, w: 1.8, h: 1.3, f: FR }] }, (d) => {
    const o = { e: ORG, r: 0x2f3a4c, wc: 0xb8b4aa, m: M.concrete, yb: 3.15, v: .7, t: .2 }; d.sz(-6.7, -.9, -11, 0, 3.3, 6.6, o); d.sz(1.2, 6.7, -13, 0, 3.3, 5.2, o); d.pl(-.8, 1.1, -13, 0, (u, z) => 5.7 + z * .18, { e: 0xb8b4aa, r: WD, v: 0, wc: 0x8e8a80, m: M.concrete }); d.g(-6.3, -1.3, 3.5, 5.9, 0, 4, FR, 1, 'lobby'); d.g(-6.3, -1.8, .3, 2.7, 0, 4); d.d(.2, 0xc7502c, .02, 1.1, FR); d.g(1.6, 6.3, 3.4, 4.6, 0, 4); for (let i = 0; i < 11; i++) d.b(1.5, 6.8, .1 + i * .28, .24 + i * .28, .06, .12, ORG); d.st(.2, .05, 2, CON, 0, 1); d.rr(-6.7, -.9, 3.2, .3, FR, 3, .8);
  }),
  // black ribbed box floating over a carport, wood by the door
  H([1305.9, -183.3], .04, 2.7, 0x2f3236, { m: M.batten }, (d) => {
    d.b(-8.2, 8, 2.7, 6.3, -11.2, .7, BLK, M.corrugated); d.s(-8.25, 8.05, -11.3, .8, 6.3, 0x1d1f21, .16); d.g(-1.2, -.4, 3.4, 5.6, .7, 1); d.g(2, 5.4, 3.4, 5.7, .7, 3, FR, 2); d.b(-7.9, -3.6, -.3, 2.66, -2.08, -2.02, 0x17181a); d.b(-7.9, -6, 0, 2.6, -2.02, -1.96, 0x9b4f30, M.plank); d.b(-3.6, 2.1, -.3, 2.66, .01, .06, 0x17181a); d.b(-3.4, -.4, 0, 2.5, .06, .1, 0x232528, M.corrugated); d.b(.1, 1.1, 0, 2.5, .06, .12, 0xb87333, M.plank); d.g(1.2, 2, .1, 2.5, .06, 1, FR, 1, 'lobby'); d.g(3, 7.4, .1, 2.5, -2.08, 4, FR, 1, 'lobby'); d.b(8, 8.6, 0, 6.4, -9, -2, 0x35393e, M.corrugated); d.p([-7.9], .4, 2.7, BLK, .12); d.b(-.3, 3, -.5, .02, .1, 1.6, 0x3a3d41); d.side(-1, (e) => e.w([-3, 2], 3.7, 2, 1.4, .3, FR)); d.side(1, (e) => e.g(-2, 1, 1, 5.6, .75, 2, FR, 3));
  }),
  // white cube with a gray stone pier, orange wood panel upstairs and a deep white band over the porch
  H([1740.6, -223], .11, 6.4, 0xe4e3dd, { m: M.stucco, win: [3.1, 2, { st: 4.4, w: 1, h: 1.5, f: FR }] }, (d) => {
    const G = 0x6c6f73; d.s(-5.7, 5.7, -16.1, .15, 6.4, 0x3a3d41, .22); d.b(-5.5, -4.3, -.4, 7, -1, .5, G, M.stone); d.b(-4.2, 3.4, 3.4, 6.1, 0, .06, 0xa0552f, M.plank); d.g(.2, 2.8, 3.9, 5.7, .06, 2); d.g(-3, -2.1, 3.9, 5.5, .06, 1); d.b(-5.6, 5.6, 2.75, 3.3, 0, 1.7, WH); d.b(4.4, 5.4, -.4, 2.75, .5, 1.5, G, M.stone); d.b(-5.4, -4.4, -.4, 2.75, .5, 1.5, G, M.stone); d.b(-4.2, -.6, 0, 2.7, 0, .05, 0xa0552f, M.plank); d.d(-2.4, 0x7a3f24, .05, 1.6, FR, 2.3); d.g(.4, 4, .3, 2.5, .02, 3, FR, 1, 'cafe'); d.b(-5.5, 5.5, -.8, .03, 0, 1.7, CON); d.g(4.1, 4.9, 3.8, 5.6, .02, 1);
  }),
];
export const ROWS = [];
export const EXTRAS = [];
export const NOPARK = [];
export const CLEAR = SPOTS.flatMap((s) => s.clr);
