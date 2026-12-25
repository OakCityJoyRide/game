// Warehouses and yards of Caraleigh and the south side: ribbed metal boxes, loading doors with trailers, workshops joined wall to wall, and the fenced yards behind.
import { OFF, M, W, bld, ware, shed, docks, docked, only, band, side, skirt, roll, glassy, wins, cano, dr, joints, pil, truck, xz, cars, tin, klas, low, says } from './c6_parts.js';
export const CFG = OFF('South warehouses'), ROWS = [];
const CH = 0x3b3f45, GY = 0xa3a8aa, CREAM = 0xddd6c0, BB = 0x7a4a38;
const met = (at, h, c, o = {}, D) => ware(at, h, c, { m: M.corrugated, j: o.j ?? 0x6e7377, e: o.e ?? 0xc9cccb, jt: 7.5, ...o }, D);
const lot = (x, z, a, n, dx, dz, cs) => Array.from({ length: n }, (_, i) => xz(x + dx * i, z + dz * i, a + ((i * 7) % 5 - 2) * .02, truck(cs[i % cs.length], i % 4 === 3 ? { trailer: 1, L: 12 } : {}), [[-3.2, 3.2, 0]]));
export const SPOTS = [
  met([703, 3950], 7.5, GY, { hvac: 0 }, [[side(705.2, 3973.8, 121.8, 1.55), docks(8, .08, .62), roll(2, .7, .84, { w: 2.2, h: 4 })], [side(765.7, 3949.6, 46.1, -.02), wins(3, .08, .3, { y: 1.3 }), dr(.36, 0x2f3b34), roll(1, .7, .84, { w: 2.2, h: 4 })]]),
  met([170, 3530], 7, 0xe6e6e0, { j: 0xb9bcb8, e: 0x2f5a86 }, [[side(192.5, 3542.1, 84.8, -.19), docks(9, .08, .7), wins(3, .78, .92, { y: 1.2 }), dr(.95, 0x2f4a6a)], [side(165.1, 3531.2, 53.4, 2.95), docks(5, .1, .9)]]),
  met([-674, 3472], 7, CH, { j: 0x2b2e33, e: 0x4b5057 }, [[side(-657.1, 3470.4, 69.5, -.01), docks(6, .06, .7), glassy(.8, .94, 4, { door: [1], k: 'lobby' }), cano(.79, .95, 3.2, 1.5, 0x23262a)], [side(-691, 3472, 81.6, 3.13), glassy(.1, .16, 2, { door: [0], k: 'lobby' }), glassy(.42, .48, 2, { door: [0], k: 'lobby' }), glassy(.74, .8, 2, { door: [0], k: 'lobby' })]]),
  met([-611, 3461], 7, CH, { j: 0x2b2e33, e: 0x4b5057 }, [[side(-624.5, 3460.9, 85.1, 3.14), docks(3, .3, .6), glassy(.7, .8, 4, { door: [1], k: 'lobby' }), glassy(.1, .2, 4, { door: [1], k: 'lobby' })], [side(-596.9, 3456.3, 61.7, 0), docks(5, .1, .8)]]),
  // joined workshops on South Bloodworth: cream metal front between brown-brick ends, ramp and rail, stepped brick party wall
  bld([573, 3020], 4.2, CREAM, { m: M.corrugated, rc: 0xeceeea, par: .3, pc: 0x8fb0b4, hvac: 6, all: [skirt(0xb9b3a2, M.concrete, .3), band(-.25, .4, 0x8fb0b4, .12), joints(6, 0xb9b096)], extra(k, e) { for (const [z, w, c] of [[2991, 45, 0xe9e2cc], [3040, 48, BB], [3057, 56, BB]]) { k.at(573, z, .03); for (let i = 0; i < 5; i++) k.box(-w / 2 + i * w * .1, w / 2 - i * w * .1, e.base + 2, e.base + 4.6 + i * .5, -.2, .2, c, M.brick); } k.at(e.w.x, e.w.z, e.w.a); } }, [[side(551.2, 2987.3, 36.4, -3.12), (k, q) => { for (const f of [[0, .13], [.88, 1]]) k.box(q.X(f[0]), q.X(f[1]), low(q) - .6, q.top - .2, 0, .06, BB, M.brick); k.box(q.X(.2), q.X(.8), low(q) - .5, q.base + .1, 0, 1.8, 0xc9c1a8, M.concrete); k.rail(q.X(.2), q.X(.8), q.base + .1, 0, 1.7, { h: 1, s: 1.4, c: 0x8f9498 }); }, dr(.3, 0x4a3a30), dr(.45, 0x4a3a30), glassy(.62, .72, 3, {})], [side(573.4, 2969.7, 43.6, -1.54), glassy(.06, .3, 5, { h: 3 }), glassy(.4, .5, 2, { door: [1] }), roll(1, .7, .84, { w: 1.8 })], [side(552.9, 3051.6, 9.9, -3.12), roll(1, .2, .8, { w: 1.9 })], [side(556.3, 3018.3, 25.3, -3.12), roll(3, .1, .9, { w: 1.8, c: 0x3f5a46 })]]),
  // Saints Avenue: long blank brown-brick side, metal end with tall doors
  bld([567, 3227], 5.8, 0x4f3a32, { m: M.brick, rc: 0xb9bdbf, par: .3, pc: 0x6b7075, hvac: 0, all: [band(-.3, .5, 0x6b7075, .12)] }, [[side(541.5, 3219, 15.4, -3.12), (k, q) => k.box(q.X(0), q.X(1), low(q) - .5, q.top, 0, .05, 0xb9b8ae, M.corrugated), roll(3, .06, .94, { w: 1.9, h: 4, c: 0xece9de })], [side(567.6, 3212, 51.8, -1.54), pil(3, 0x5b443a, { w: .5 }), cano(.68, .82, 3, 1.2, 0x2b2e33), dr(.75, 0x2b2e33), wins(2, .84, .96, { w: 1.4 })], [side(574.4, 3241.4, 36.6, 1.6), roll(5, .1, .9, { w: 1.8, h: 3.8, c: 0xdcdcd4 })]]),
  met([-527, 3700], 6, 0xd6d8d3, { j: 0xaeb2b0, e: 0x5b6b7a }, [[side(-505.3, 3663.3, 23, 1.57), roll(3, .1, .9, { w: 2, h: 4 })], [side(-516.6, 3700.2, 73.8, 0), docks(7, .08, .9)], [side(-509.6, 3646.3, 15.6, -1.57), glassy(.3, .7, 4, { door: [1], k: 'lobby' })], [side(-538.8, 3661.6, 33.9, 3.12), docks(3, .15, .85)]]),
  met([-939, 3541], 7.3, 0xb3b7b6, { hvac: 2 }, [[side(-939, 3517.9, 18.3, -1.59), wins(2, .1, .9, { y: 4.2, w: 1.4, h: 1.6 })], [side(-938.4, 3564.4, 18.3, 1.55), roll(1, .1, .45, { w: 2, h: 4 }), glassy(.6, .85, 3, { door: [1] })], [side(-929.5, 3541.1, 46.5, -.02), roll(3, .2, .8, { w: 2, h: 4 })]]),
  ware([-919, 3555], 4.5, 0xe6e2d6, { m: M.block }, [[side(-918.5, 3569.8, 14.9, 1.56), glassy(.12, .55, 4, { door: [2] }), roll(1, .65, .92, { w: 1.6, h: 2.9 })], [side(-911, 3554.6, 30.2, 0), roll(3, .15, .85, { w: 1.7, h: 3 })]]),
  // Hubert Street rental yard: open brick office and long storage sheds
  bld([-1036, 3629], 4.1, 0x9a5a44, { m: M.brick, rc: 0x8f8474, par: .3, hvac: 2, all: [only(10, klas(1, { y: 1, h: 1.6, st: 4.4 })), band(-.4, .5, 0xe0dac8, .2)] }, [[side(-1036.5, 3620.6, 37.7, -1.57), dr(.5, 0x2f4a6a)]]),
  shed([-1048, 3597], 3.2, 0xdcdad0, 0xc9ccca, { all: [only(20, roll(9, .02, .98, { w: 1.4, h: 2.4, c: [0x2f5a86, 0x2f5a86, 0xb4452f] }))] }),
  shed([-1075, 3598], 5.4, 0xc9cbc6, 0xe6e8e4, { all: [only(12, roll(2, .15, .85, { w: 1.9, h: 3.8 }))] }),
  shed([-968, 3860], 6, 0xb9c0c2, 0xc3c8ca, { all: [only(20, roll(3, .1, .9, { w: 2.2, h: 4.2 }))] }),
  shed([-971, 3747], 6, 0xa9afb1, 0xc3c8ca, { all: [only(20, roll(2, .1, .7, { w: 2.2, h: 4.2 }))] }),
  shed([-301, 3864], 5.8, 0xe9e9e4, 0xf1f2ef, { all: [only(18, roll(2, .15, .85, { w: 2, h: 4 }))] }),
  shed([-485, 2983], 3, 0xd9d3c2, 0x54585c, { all: [only(9, roll(2, .1, .6, { w: 1.4, h: 2.4 })), only(9, wins(2, .65, .95))] }),
];
export const EXTRAS = [
  ...docked(192.5, 3542.1, -.19, [-20, -8, 9], 9), ...docked(-657.1, 3470.4, -.01, [-18, 4], 9), ...docked(-624.5, 3460.9, 3.14, [2], 9), ...docked(-516.6, 3700.2, 0, [-14, 12], 9),
  ...lot(212, 3490, -.19, 9, 1.4, 7.6, [0xe9e9e4, 0xd8a43a, 0xf2efe6, 0x2f5a86]), ...lot(140, 3518, -.19, 7, 2.4, 9.4, [0xf2efe6, 0xe9e9e4, 0xb4452f]),
];
