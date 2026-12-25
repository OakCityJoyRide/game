// More houses a passenger would point at: a concrete tower, a black workshop with a wood picture window, tilted roofs, stilts and struts.
import { H, M, W, K, OFF, WH, RB, CD, GL, CON, WD, SLT } from './u8_parts.js';
export const CFG = OFF('Contemporary houses, more (u8)');
const ORG = 0xb8763f, BLK = 0x26282b, FR = 0x2b2e33, RD = 0x9c2f28, TB = 0xb08a68;
export const SPOTS = [
  // navy ground floor, white boards above, a wood box over the porch
  H([696, -2225.3], 1.49, 6, 0xe9e8e2, { win: [3, 2, { st: 3.4, w: .8, h: 1.7, f: FR }] }, (d) => {
    const N = 0x2f4058; for (const s of [0, 1, -1]) { const f = (e) => e.b(-e.L / 2 - .03, e.L / 2 + .03, -1, 2.9, -.1, .05, N, M.lap); s ? d.side(s, f) : f(d); } d.b(-5, 5, 5.95, 6.2, -10.7, .15, 0x3a3d41); d.b(-2.6, .6, 2.9, 6.7, -1, .4, 0x9b6b42, M.plank); d.g(-1.9, -.1, 3.5, 5, .4, 2);
    d.b(-5, 3, 2.75, 3.15, 0, 1.8, N); d.p([-4.8, -1.2, 2.8], 1.6, 2.75, N, .16); d.gd(-4.6, -1.5, 2.3, .06, 0x3a4350); d.b(-.8, 2.6, 0, 2.7, .05, .1, 0x7a4a2c, M.plank); d.d(1.6, FR, .1, 1, 0x7a4a2c); d.g(3.2, 4.4, .3, 2.5, .05, 1); d.g(3.3, 4.2, 3.5, 5.3, 0, 1); d.g(-4.5, -3.2, 3.5, 5, 0, 2); d.b(-1, 3, -.6, .02, 0, 1.8, CON);
  }),
  // white boards with corner glass over a dark wood ground floor, thin metal porch roof
  H([561.9, -530.1], -1.15, 2.9, 0x5a4334, { m: M.plank, sk: CON, skm: M.concrete }, (d) => {
    d.b(-4.9, 4.9, 2.9, 5.9, -8.3, .15, 0xf0efe9, M.lap); d.ga(-4.9, 4.9, -8.3, .15, 5.88, 1.9, 0xc9cdce, 0xf0efe9, 1, .25, M.seam); d.b(-5.6, 5.6, 2.8, 2.95, -8.6, 1.9, 0xc9cdce); d.p([-5.4, 0, 5.4], 1.75, 2.8, FR); d.g(1.6, 4.8, 3.8, 5.3, .15, 3); d.side(1, (e) => e.g(1, 4, 3.8, 5.3, .22, 3)); d.g(-4, -2.4, 3.8, 5.3, .15, 2); d.g(-4.4, .4, .2, 2.5, 0, 4, FR, 1, 'cafe'); d.d(2, FR, 0, 1.1, FR); d.g(3, 4.4, .2, 2.5, 0, 1); d.st(2, 0, 2.4, CON, 0, 2);
  }),
  // concrete tower house: open floors on the left, a round stair drum on the right, red garage door
  H([348.9, -4280.9], 1.68, 9.2, 0xb1ada3, { m: M.concrete, rc: 0x9d9a92, win: [3, 3, { st: 4, w: 1.6, h: 1.3, f: 0x5d5a55 }] }, (d) => {
    d.b(-6.1, 6.1, 9.1, 10, -10.7, .1, 0xb1ada3, M.concrete); d.b(-5.8, 1, 3.1, 8, .02, .06, 0x3a3734); for (const y of [3, 5.9]) { d.b(-6.4, 1.2, y - .3, y, -.3, 2, 0xb1ada3, M.concrete); d.r(-6.3, 1.1, y, 1.9, 0x5d5a55); d.g(-5.6, .8, y + .1, y + 2.3, .06, 4, 0x5d5a55, 1, 'cafe'); } d.b(-6.4, 1.2, 8.3, 9.4, 0, 2, 0xb1ada3, M.concrete); d.b(-6.4, -5.7, -1, 8.3, 1.3, 2, 0xb1ada3, M.concrete);
    d.k.cyl(3, d.y - 1.5, .3, 1.9, 1.9, 12.2, 0xbdb9ae, 18); d.k.cyl(3, d.y + 10.7, .3, 2, 2, .2, 0x9d9a92, 18); d.g(2.85, 3.15, 4, 8.4, 2.2, 1); d.g(-5.4, .6, .2, 2.3, .06, 4, 0x5d5a55); d.gd(-4.8, -.4, -.7, .02, 0x8e2b34, Math.min(d.gr(-2.6, .5) - d.y, -3)); d.g(5.2, 5.8, 3.4, 5.2); d.g(5.2, 5.8, 6.4, 8.2); d.r(4.9, 6.6, 3, 1.4, 0x8f9699); d.b(4.8, 6.7, 2.8, 3, 0, 1.5, 0xb1ada3, M.concrete);
  }),
  // small white cube house: a deep flat hood, an orange wood wall, yellow-green panel by the door
  H([-199, -2011.6], -2.94, 3.3, 0xf0eee6, { m: M.stucco, win: [3, 1, { st: 3, w: 1.6, h: 1, y: 1.4, f: FR }] }, (d) => {
    d.b(-5, .9, 2.9, 3.6, -6.6, .1, 0xf0eee6, M.stucco); d.b(.9, 6.2, 2.95, 3.35, -6.6, 1.6, 0xf0eee6); d.b(-2.6, 1.8, 3.6, 5.4, -5.6, -1.4, 0xf0eee6, M.stucco); d.b(1.8, 3.4, 3.35, 4.6, -5.2, -1.8, ORG, M.plank); d.g(-.4, 1, 4, 4.8, -1.4, 1); d.g(-4.2, -1.4, 1, 2.3, 0, 3); d.b(.95, 4.9, 0, 2.95, -.02, .04, ORG, M.plank); d.d(1.5, 0xc3d034, .04, .7, FR, 2.5); d.d(2.4, 0x8a3f22, .04, .9, FR, 2.5); d.g(3.2, 4.8, .9, 2.7, .04, 3); d.b(-6, 3, -1.2, .35, 3.6, 3.9, 0xe2dfd6, M.concrete); d.b(-1, 5, -.6, .02, 0, 1.8, CON); d.hd(-5.6, 2.6, 4.1, 5, .7, 0x5b8a45);
  }),
  // 1970s white wedge: the roof climbs from the woods to the street over a boarded deck and a garage
  H([-2488.9, -710.7], -3.08, 2.5, 0xe8e6de, { m: M.lap }, (d) => {
    const lo = Math.min(d.gr(-2, .5) - d.y, -2.4); d.sz(-4.8, 4.8, -23, 0, 2.6, 4.9, { wc: 0xe8e6de, m: M.lap, e: 0xc99a62, r: 0x8f8a82, v: .6, yb: 2.45 }); d.g(-4.4, 2.8, .3, 2.3, 0, 6, FR, 1, 'cafe'); d.g(-4.4, 2.8, 2.7, 4.2, 0, 6); d.b(3.2, 4.95, lo - 1, 5.4, -1, .3, 0xf2f0e8, M.lap); d.b(-5.6, 3.1, -.25, 0, 0, 2.2, 0xc99a62); for (let i = 0; i < 4; i++) d.b(-5.6, 3.1, .02 + i * .24, .2 + i * .24, 2.1, 2.2, 0xf2f0e8); d.p([-5.4, -1, 2.9], 2, -.25, 0xf2f0e8, .1); d.gd(-4.2, 1, -.45, 0, W, lo); d.d(2.2, 0xb5532f, .1, .9); d.k.cyl(-3, d.y + 3, -6, .16, .16, 5, BLK, 8); for (const s of [1, -1]) d.side(s, (e) => { e.w([-6, -2, 2], .9, 1, 1.2, 0, FR); e.g(5, 9, .9, 2.2, 0, 4); });
  }),
  // black ribbed metal with a wood-framed picture window upstairs
  H([-2537.9, -620.1], -2.4, 3.1, BLK, { m: M.corrugated }, (d) => {
    const o = { e: BLK, r: 0x33363a, wc: BLK, m: M.corrugated, v: .7, yb: 3.05 }; d.b(-11.1, -5, 3.05, 4, -11.2, -.02, BLK, M.corrugated); d.su(-11.1, -5, -11.2, -.02, 4, 4.8, { ...o, yb: 3.98 }); d.b(-5, 1.6, 3.05, 6.6, -10.8, .5, ORG, M.plank); d.b(-5.3, 1.9, 6.6, 6.9, -11, .9, ORG); d.g(-4.6, 1.2, 3.5, 6.2, .5, 5, FR, 2, 'lobby'); d.su(1.6, 9, -11.2, .1, 6, 7.8, { ...o, v: 1 }); d.b(9, 11.1, 3.05, 4.4, -10, -.6, 0x3b4046, M.corrugated); d.s(8.9, 11.7, -10.4, .1, 4.4, BLK, .2); d.b(1.3, 1.95, -.5, 6.6, .1, .55, ORG, M.plank); d.b(-5.2, -4.4, -.5, 3.1, .02, .55, ORG, M.plank); d.g(2.6, 5.6, 5, 6, .1, 4); d.b(-4.3, 1.2, 0, 3, .01, .06, 0x59636e); d.d(-3.4, 0x2f3b44, .06, 1.1, ORG); d.d(8, FR, .02, 1.1, FR); d.s(7, 9.2, 0, 1.5, 2.5, ORG, .14);
  }),
  // gray house under one wide gable: wood-lined eaves on black struts, azaleas down the bank
  H([2381.9, -1504.6], -.06, 2.8, 0x9b9f9d, { m: M.lap, win: [3, 1, { st: 3.4, w: .8, h: 1.6, y: .7, f: FR }] }, (d) => {
    d.ga(-9.1, 7.1, -9.3, 0, 2.85, 2.6, 0x6d7378, 0x9b9f9d, 1, 1.9, M.seam); const { k, y } = d; for (const s of [-1, 1]) { const P = [[-1, y + 5.2, 1.86], [-1 + s * 9.9, y + 2.05, 1.86], [-1 + s * 9.9, y + 2.05, .05], [-1, y + 5.2, .05]]; k.poly(s < 0 ? P : P.reverse(), 0xb5713c, M.plank); k.bar([-1 + s * 10, y + 2.12, 1.93], [-1, y + 5.42, 1.93], .12, 0x4d5258); }
    for (const u of [-9.4, -5.4, -1, 3.4, 7.4]) for (const s of [-1, 1]) k.bar([u, Math.max(d.gr(u, 1), y - 1), 1], [u + s * .7, y + 5 - Math.abs(u + s * .7 + 1) * .3, 1.6], .06, BLK); d.b(-8.6, -3, -.6, .8, .6, 1.9, 0xa55f36, M.timber); for (const u of [-7.8, -6.4, 2.4, 3.8]) d.g(u - .3, u + .3, .6, 2.4); d.g(-4.4, 1.4, .8, 2.5, 0, 4); d.g(-2.4, .4, 3, 4.3, 0, 3); d.d(5.6, 0xc7502c, 0, 1.1, FR);
    [[-8, 4, 0xd9447a], [-6.4, 5.6, 0xc72f45], [-4.6, 3.8, 0xe26a9d], [-2.6, 6.4, 0xb82f3e], [0, 4.4, 0xe58ab2], [2, 6.8, 0xc72f45], [6.6, 4.2, 0xd9447a], [8, 6, 0xf0c5d6]].forEach(([u, z, c], i) => k.ball(u, d.gr(u, z) + .35, z, .6 + i % 3 * .14, c, .8));
  }),
  // long red-wood upper bar laid across a charcoal ground floor
  H([-3040.5, -2940.4], 1.08, 3, 0x3f454c, { m: M.batten }, (d) => {
    d.b(-7.6, 9, 3, 6.2, -9.6, -1, 0x8e4527, M.plank); d.s(-7.7, 9.1, -9.7, -.9, 6.2, 0xdcdcd6, .14); d.g(-5.6, 2.2, 3.7, 5.4, -1, 6, FR, 1, 'win'); d.g(6.4, 7.4, 3.7, 5.4, -1); d.b(2.4, 6.2, 3.65, 5.45, -1, -.94, 0x3f454c); d.b(-4.5, 5.9, 2.65, 2.98, -.1, 1.5, 0xd9dcda); d.g(-3.9, 5.2, .1, 2.6, 0, 7, 0x9aa0a3, 1, 'cafe'); d.p([-4.4, 5.8], 1.4, 2.65, 0xd9dcda); d.b(-4.5, 5.9, -.7, .02, 0, 1.9, 0x8a5a38, M.plank); d.d(6.8, 0x8e4527, -1.5, 1, FR);
  }),
  // cedar box floating over a glass ground floor, dark brick garden wall
  H([-3360.3, -580.9], -3.12, 2.9, 0x3c3a39, { m: M.brick }, (d) => {
    const C = 0xb58550; d.b(-6.6, 3.6, 2.9, 6.6, -8.4, .7, C, M.batten); d.s(-6.65, 3.65, -8.5, .75, 6.6, BLK, .12); d.b(-.8, 3.1, 3.5, 6, .7, .74, BLK); d.g(-.5, 2.8, 3.6, 5.9, .74, 2, FR, 1, 'lobby'); d.g(-6.2, -5.3, 3.7, 5.6, .7); d.g(-5.2, 3.9, .1, 2.7, 0, 5, FR, 1, 'cafe'); d.b(3.6, 9.6, 2.7, 3.9, -7, -1.7, C, M.batten); d.b(7.4, 9, 3.9, 4.8, -6, -3, C, M.batten); d.g(4.8, 9, .1, 2.6, -2, 4, FR, 1, 'lobby'); d.b(-9.2, -6.4, -1, 1.7, -.5, -.1, 0x4a4644, M.brick); d.b(-9.2, -8.8, -1, 1.7, -4.9, -.5, 0x4a4644, M.brick); d.b(-6, 6, -.6, .02, 0, 2.2, CON); d.d(-5.7, C, .02, .8, FR);
  }),
  // two white-edged roofs tilting away from each other over an orange wood entry
  H([-2796.9, -2769.7], -3.04, 2.8, 0x6b6e72, { m: M.stucco, win: [3, 1, { st: 4, w: 1.6, h: 1.2, f: FR }] }, (d) => {
    const G = 0x6b6e72, o = { e: WH, r: 0x8a8d8f, wc: G, m: M.stucco, v: .8, t: .34, yb: 2.76 }; d.b(-9.1, -1.2, 2.76, 5.2, -14, -3.75, G, M.stucco); d.su(-9.1, -1.2, -14, -3.75, 7.6, 5.4, { ...o, yb: 5.18 }); d.su(.3, 9.1, -9.4, 0, 2.95, 4.5, o); d.g(-8.4, -7.2, 5.4, 6.9, -3.74, 1); d.b(-5.4, -3.6, 4, 5.1, -3.75, -3.69, ORG, M.plank); d.g(-3.5, -1.6, 4, 5.1, -3.74, 2); d.w([-5.6], 1, .8, .9, -3.7, FR); d.b(-4.2, .4, 0, 2.8, -3.7, -3, ORG, M.plank); d.s(-4.6, .6, -4, -1.6, 2.8, WH, .24); d.g(-2.2, -.2, .1, 2.6, -3, 2, FR, 1, 'lobby'); d.st(-1.2, -2.98, 2.4, ORG, M.plank, .8); d.b(.3, 1.6, 0, 2.75, 0, .06, ORG, M.plank); d.gd(2.6, 8, 2.3, 0, 0x85888b);
  }),
  // gray boards, a wood entry tower with a slot of glass, long roofs sliding down both ways
  H([877.5, -3958.3], 2.21, 2.8, 0xaaaead, { m: M.lap, win: [3, 1, { st: 4, w: 1.4, h: 1.2, f: FR }] }, (d) => {
    const G = 0xaaaead, o = { e: 0x3a3d41, r: 0x4d5258, wc: G, v: .7, yb: 2.76 }; d.su(-13.7, -6.4, -9.9, 0, 3.9, 2.9, o); d.b(-6.4, -2.4, 2.7, 5.8, -9, .4, 0xa8683a, M.batten); d.b(-6.4, -2.4, -.5, 2.7, .02, .4, 0xa8683a, M.batten); d.s(-7, -.4, -9.4, 1.2, 5.8, 0x3a3d41, .22); d.b(-2.4, -.8, -.4, 5.8, -8, .3, 0x33383d); d.g(-2.2, -1, .1, 5.6, .3, 1, FR, 3); d.b(-.8, 13.7, 2.7, 4.8, -9.9, -2.6, G, M.lap); d.su(-.8, 13.7, -9.9, -2.6, 4.9, 6.6, { ...o, yb: 4.78 }); d.g(8.6, 11.6, 5, 5.8, -2.6, 2); d.g(1, 2.4, 3.6, 4.6, -2.6, 1); d.su(3.6, 13.7, -2.6, .02, 4.3, 2.9, o); d.gd(1.2, 3.4, 2.3, 0, 0x4d5258); d.d(-3.4, 0x3a4a4f, .4, 1, FR); d.w([5.4], .8, .5, 1.5, 0, FR, 1, 1); for (let i = 0; i < 6; i++) d.b(4.6, 8.6, -.1 + i * .3, .12 + i * .3, 2.5, 2.6, 0xc99a62); d.p([4.7, 6.6, 8.5], 2.45, 1.7, 0xb88a55);
  }),
  // low gable to the street: a tan brick panel, a glass gable with a red door, a broad tall chimney
  H([-4576.8, 361.8], -1.58, 2.6, TB, { m: M.brick, win: [3, 1, { st: 3.6, w: 1.5, h: 1.2 }] }, (d) => {
    const { k, y } = d; d.ga(-5.7, 5.7, -14.6, 0, 2.62, 1.7, 0x5b5e60, WH, 1, 1, M.shingle); k.bar([-6.7, y + 2.33, 1], [0, y + 4.35, 1], .13, WH); k.bar([6.7, y + 2.33, 1], [0, y + 4.35, 1], .13, WH); d.b(-3.4, .2, -.5, 2.62, 0, .3, TB, M.brick); k.poly([[-3.4, y + 2.62, .3], [.2, y + 2.62, .3], [.2, y + 4.05, .3], [-3.4, y + 3.15, .3]], TB, M.brick); k.poly([[.2, y + 2.62, .3], [.2, y + 2.62, 0], [.2, y + 4.05, 0], [.2, y + 4.05, .3]], TB, M.brick);
    d.g(-5.3, -3.6, .6, 2.4, 0, 2); d.d(2, RD, 0, 1, W, 2.2); d.g(.5, 1.2, .2, 2.3); d.g(2.9, 5.4, .3, 2.3, 0, 3); for (let i = 0; i < 4; i++) { const u = .45 + i * 1.2, a = 4.1 - u * .298, b = 4.1 - (u + 1.05) * .298; k.poly([[u, y + 2.75, .06], [u + 1.05, y + 2.75, .06], [u + 1.05, y + b, .06], [u, y + a, .06]], 0x2f353b); } d.ch(-1.6, -3.4, 5.4, TB, M.brick, 3, .9); d.st(2, 0, 2.2, RB, M.brick, 1); d.hd(-5.6, .7, 1.6, 2.5, .9, 0x4f7d3c); d.hd(3.3, 6, 1.6, 2.5, .9, 0x4f7d3c);
  }),
  // dark gray cube in the grass with a cut-out wood entry
  H([-3381.5, -4348.7], 1.78, 3.9, 0x565b60, { m: M.lap, win: [3, 1, { st: 4, w: 2, h: 1.6, f: 0x35393d }] }, (d) => {
    d.b(-6.5, 6.5, 3.85, 4.1, -15.3, .06, 0x43474b); d.b(2.4, 5.2, 0, 3.2, .01, .05, 0x2b2e31); d.b(4, 5.2, 0, 3.2, .05, .1, 0xa8683a, M.plank); d.d(3.2, 0xa8683a, .05, 1, FR, 2.5); d.g(-5, -2.4, 1, 2.9, 0, 2, 0xd8dad6, 1, 'lobby'); d.b(.6, 3, 4.1, 5.6, -8, -4, 0x565b60, M.lap); d.g(.8, 2.8, 4.4, 5.3, -4, 2); d.b(1.8, 5.6, -.6, .02, .05, 1.8, CON);
  }),
  // tall tan box with a square cut under it for the cars
  H([-3324.6, -4323.4], 2.1, 6.6, 0xc9b894, { m: M.stucco, rc: 0x8d857a, win: [3, 2, { st: 4, w: 1.4, h: 1.4, f: 0x5a4a3c }] }, (d) => {
    d.b(-7.95, 7.95, 6.4, 6.9, -8.1, .15, 0x4d4036); d.b(-7, -2.4, -1, 2.6, .01, .06, 0x2b2622); d.b(-7.1, -2.3, 2.6, 2.85, 0, .2, 0x4d4036); d.g(-6.4, -5, 4, 5.4, 0, 2, 0x5a4a3c); d.g(5, 6.6, 4, 5.4, 0, 2, 0x5a4a3c); d.g(-.6, .4, 3.6, 5.8, 0, 1, 0x5a4a3c, 3); d.g(1.6, 6.8, .3, 2.3, 0, 4, 0x5a4a3c, 1, 'cafe'); d.d(-.6, 0x7a3a2c, .02, 1, 0x4d4036); d.b(1, 7.2, 2.6, 2.75, 0, 1.4, 0x4d4036);
  }),
  // weathered gray upright boards, a chopped roof line, bright red rails and doors
  H([-4049.6, -3489.1], .24, 4.5, 0x7e8179, { m: M.plank, win: [3, 1, { st: 3.4, w: .8, h: 1.5 }] }, (d) => {
    const o = { e: 0x5d5f58, r: 0x6c6f6a, wc: 0x7e8179, m: M.plank, v: .2 }, R = 0xb5342c; d.su(-5.2, 1, -8.8, 0, 5.8, 7.2, { ...o, yb: 4.45 }); d.su(1, 5.2, -6.9, 0, 6.6, 4.6, { ...o, yb: 4.45 }); d.g(1.2, 2.6, 4.9, 5.6, 0, 2, W); d.w([-4.4, -2.6], 3.7, .7, 1.7, 0, W, 1); d.w([-1.2], 1.3, 1, 1.3, 0, W); d.g(1.4, 3.4, 3.2, 4.4, 0, 2, W); d.b(1.3, 3.5, 0, 2.5, 0, .05, 0x5d2a24); d.d(1.9, R, .05, .9, R); d.d(2.9, R, .05, .9, R); d.b(.8, 4.2, -.25, 0, 0, 2, 0x8a8578, M.plank); d.p([.9, 4.1], 1.9, 0, 0x8a8578, .1); d.rr(1.9, 4.2, 0, 1.95, R, 4); d.st(1.4, 2, 1.2, 0x8a8578, M.plank, .2); for (const u of [.8, 2]) d.k.bar([u, d.y + .95, 2], [u, Math.max(d.y - 1.4, d.gr(u, 4.4)) + .9, 4.4], .05, R);
  }),
  // brown boards over brick with a glass-block stair tower under a raised gable
  H([-220, -3228.4], -2.98, 5.9, 0x6a4533, { m: M.lap, win: [3, 2, { st: 3.6, w: 1.6, h: 1.1, y: 1.2, f: 0x3a2c25 }] }, (d) => {
    d.b(-14.35, 14.35, -1.4, 2, -3.2, -2.75, RB, M.brick); d.ga(-14.3, 14.3, -12, -2.8, 5.85, 1.9, 0x5f5148, 0x6a4533, 0, .9); d.b(-6.2, -.8, 0, 6.8, -4, .03, 0x4a4f50, M.batten); d.ga(-6.4, -.6, -5, .6, 6.8, 1, 0x5f5148, 0x4a3327, 1, .5); d.b(-4.9, -2.1, .4, 3.6, .03, .1, 0xcfdcd8); for (let i = 1; i < 7; i++) d.b(-4.9 + i * .4 - .02, -4.9 + i * .4 + .02, .4, 3.6, .1, .12, 0x9fb0ad); for (let i = 1; i < 8; i++) d.b(-4.9, -2.1, .38 + i * .4, .42 + i * .4, .1, .12, 0x9fb0ad); d.g(-5.2, -1.8, 4, 6.2, .03, 3, 0x3a2c25, 1, 'lobby');
    d.w([-12, -8.6, 3.4, 7, 11], 3.7, 1.8, 1.1, -2.8, 0x3a2c25); d.w([-11, 4, 8], .6, 1.8, 1.1, -2.75, 0x3a2c25); d.d(.4, 0x7a3a2c, -2.74, 1.1, 0x3a2c25); d.s(-.6, 2, -2.8, -.8, 2.7, 0x3a2c25, .16); d.s(9.6, 14.8, -2.8, .4, 2.6, 0x5f5148, .2); d.p([9.8, 14.6], .2, 2.6, 0x3a2c25); d.st(.4, -2.7, 2.2, RB, M.brick, 1);
  }),
  // red-stained wood with a lifted roof, a low glass link, and a separate red cottage behind a long pale wall
  H([75.4, -2676.3], .91, 2.7, 0xa2502f, { m: M.plank, win: [3, 1, { st: 3.6, w: 1.6, h: 1.2, f: FR }] }, (d) => {
    const R = 0xa2502f, o = { e: 0x4a4d50, r: 0x6d7073, wc: R, m: M.plank, v: .9, yb: 2.66 }; d.su(-16.3, -8.9, -14.2, 0, 3, 4, o); d.b(-10, -2, 2.66, 4.6, -12, -3, R, M.plank); d.su(-10, -2, -12, -3, 4.7, 6.4, { ...o, yb: 4.58 }); d.g(-9.4, -6.6, 3.5, 4.5, -3, 3); d.g(-5.4, -2.4, 3.3, 5.2, -3, 3, FR, 1, 'lobby'); d.g(-14.6, -10.6, .6, 2.4, 0, 4); d.g(-8, .6, .1, 2.5, -1.7, 8, FR, 1, 'cafe'); d.s(-9, 7.2, -9, -.6, 2.72, 0x4a4d50, .2); d.g(1.2, 7, .1, 2.5, -8.2, 5, FR, 1, 'lobby'); d.ga(7.1, 16.4, -16, -1.7, 2.68, 1.7, 0x6d7073, R, 1, .5); d.w([9.6, 13.6], .9, 1.2, 1.1, -1.7, 0x3a3029); d.d(-9.6, 0x3a4a4f, .02, 1, FR); d.b(-9, 16.6, -1.8, .3, 2.6, 2.95, 0xd9d6cd, M.concrete);
  }),
  // upright brown boards on a brick ground floor, brick-lined carport, red door
  H([3908.6, 857.8], 0, 5.2, 0x7a634c, { m: M.batten, sk: RB, win: [3, 2, { st: 4, w: 1.8, h: 1.2, f: 0x4a3a2e }] }, (d) => {
    d.b(-6.25, 11.55, -1.5, 2.4, -.4, .08, 0x9a5a42, M.brick); d.b(5.4, 10.4, -1.5, 2.2, .08, .12, 0x26211e); d.ga(-11.5, 11.5, -11.3, 0, 5.2, 1.5, 0x5a524b, 0x7a634c, 0, 1.1); d.b(-6.4, 11.7, 2.4, 2.62, -.2, .35, 0x4a3a2e); d.g(-5.8, -3.4, 3, 4.8, 0, 2, 0x4a3a2e, 1, 'cafe'); for (let i = 0; i < 4; i++) d.g(-2.4 + i * .55, -2.1 + i * .55, 3, 4.8, 0, 1, 0x4a3a2e); d.g(1.8, 4, 3.4, 4.7, 0, 2, 0x4a3a2e); d.g(7, 9.6, 3.3, 4.7, 0, 2, 0x4a3a2e); d.d(1.4, RD, .08, 1); d.g(.2, .6, .1, 2.1, .08, 1, W); d.w([-3.6], .9, 1, 1, .08, 0x4a3a2e); d.ch(-3, -5, 7.6); d.b(-6, 5.2, -1.4, .02, .08, 2.4, 0x9a5a48, M.paver);
  }),
  // flat eaves with a gray board garage on one side and tan brick on the other
  H([-1462.1, -375.8], -2.41, 2.7, TB, { m: M.brick, win: [3, 1, { st: 3.4, w: 2, h: 1, y: 1.3 }] }, (d) => {
    d.b(-9.05, -4.45, -.4, 2.7, -7, .04, 0x8b9091, M.batten); d.b(-9.1, -9.0, -.4, 2.7, -16, .04, 0x8b9091, M.batten); d.s(-9.8, -3.8, -17, .9, 2.7, 0xdad9d2, .3); d.s(-4.6, 1, -15.6, -3.6, 2.5, 0xdad9d2, .24); d.s(-.2, 9.8, -17, 1, 2.9, 0xdad9d2, .3); d.b(.55, 8.95, 2.65, 2.92, -16.6, .02, TB, M.brick); d.g(-4.2, -.8, .2, 2.4, -5.1, 4, W, 1, 'lobby'); d.d(-.2, 0x3f5a4e, -5.08, 1); d.w([2], 1.2, .9, 1.2, 0, W, 1); d.g(4, 8, .9, 2.4, 0, 4, W); d.ch(1.8, -6, 4.4, TB); d.k.ball(-1.6, d.gr(-1.6, -1) + .7, -1, 1, 0xa8322c, .8); d.b(-9.1, -4.4, .2, .25, .04, .08, 0x6f7475);
  }),
  // Oakwood's modern house: red boards upstairs, gray below, white tilted roofs, a gray brick pier at the red door
  H([796.6, 311.3], -1.54, 5, 0x8f3a30, { m: M.lap, hvac: 0, win: [2.9, 2, { st: 3.4, w: 1.2, h: 1.4, f: FR }] }, (d) => {
    const G = 0x8c9092, S = 0x57595c, o = { e: WH, r: 0xb9bbb8, wc: 0x8f3a30, v: .9, t: .3, yb: 4.95 }; d.b(-13.25, 4.55, -2.4, 2.6, -.3, .05, G, M.lap); d.b(4.5, 13.25, -2.4, 2.6, -5.3, -4.85, G, M.lap); d.su(-13.2, -4, -9.4, 0, 5, 6.2, o); d.su(-4, 4.5, -9.4, 0, 6.2, 5, o); d.su(4.5, 13.2, -14.2, -4.9, 5, 5.9, o); d.side(-1, (e) => e.b(-2.4, 7.2, -1, 2.6, -.2, .05, G, M.lap));
    d.g(-12.6, -9, .7, 2.3, .05, 4); d.g(-12, -10.4, 3.3, 4.6, 0, 2); d.g(-6.4, -3.4, 4.2, 5, 0, 3); d.s(-3.4, 2, -.4, 2.1, 2.7, WH, .3); d.b(1, 1.7, -1, 2.7, 1.2, 1.9, S, M.brick); d.b(-3.2, -2.5, -1, 2.7, 1.2, 1.9, S, M.brick); d.d(-.6, RD, .06, 1.1, FR); d.g(.3, 1, .1, 2.2, .05); d.g(2.4, 4.1, .5, 2.3, .05, 2); d.g(1, 3.6, 3.3, 4.6, 0, 3); d.gd(5.6, 9.6, 2.3, -4.85, 0x6d7073); d.g(6, 8, 3.3, 4.5, -4.9, 2); d.g(10, 12, 3.3, 4.5, -4.9, 2); d.st(-.6, 0, 3, S, M.brick, 2);
  }),
  // slender three-floor house wedged between the creek and the tracks: concrete panels, a wood bay, a yellow door
  H([-264.4, -728.2], -1.82, 9, 0xb9b6ae, { m: M.concrete, rc: 0x77797a, win: [3, 3, { st: 4, w: 1.2, h: 1.5, f: FR }] }, (d) => {
    for (const y of [3, 6]) d.b(-2.15, 5.45, y - .04, y + .04, -.1, .03, 0x8d8b85); for (const u of [.2, 2.8]) d.b(u - .03, u + .03, 0, 9, -.1, .025, 0x8d8b85); d.b(-2.3, 5.6, 8.95, 9.25, -9.4, .12, 0x3a3d41); d.b(-1.9, 1.8, 3.1, 8.8, .02, .7, 0xa8683a, M.batten); d.g(-1.4, 1.3, 3.7, 5.6, .7, 2); d.g(-1.4, 1.3, 6.5, 8.3, .7, 2); d.d(3.9, 0xe8bf2c, .03, 1.1, FR, 2.4); d.s(3, 5, 0, 1.4, 2.7, FR, .14); d.g(-1.6, 1.6, .4, 2.5, 0, 3); d.g(3.4, 4.7, 3.6, 5.4, .02); d.g(3.4, 4.7, 6.6, 8.4, .02); d.b(-5.4, 5.35, 2.8, 3.1, -9.2, -6.8, 0x3a3d41); d.st(3.9, .02, 1.8, CON, 0, 1);
  }),
];
export const ROWS = [];
export const EXTRAS = [];
export const NOPARK = [];
export const CLEAR = SPOTS.flatMap((s) => s.clr);
