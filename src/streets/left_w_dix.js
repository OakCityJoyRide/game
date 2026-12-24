// What was left around the Dix grounds and the farmers market: the old prison offices by Western Boulevard, staff cottages on Richardson Drive, the fuel canopy on Goode Street, the wholesale row and the metal works on Mercury Street.
// The white cottage, the brick enclosure, the fuel canopy, the wholesale row and the metal works show in street photographs. The prison buildings (1922) do not and go by age, size and height.
import { M, W, spots as street, shed, bldg, deckW, few, sdoor, every, cap, roll, own, at } from './left_w_parts.js'; import { seq, slabRoof, roof, coat } from './saunders_parts.js';
const PB = [0x8a4838, M.brick], sash = (fl, fh, bars) => (k, q) => { for (let f = 0; f < fl; f++) every(3, (k, u) => { const y = q.base + .9 + f * fh; if (q.g(u) > y + .3) return; k.win(u, y, 1.15, 1.9, { f: 0xe8e2d2, nx: 2, ny: 4, sill: 0xcfc6b2, lintel: 0xcfc6b2 }); if (bars) for (let i = -2; i < 3; i++) k.box(u + i * .22 - .02, u + i * .22 + .02, y, y + 1.9, .14, .18, 0x3a3d40); })(k, q); };
const stoop = (k, q) => { const y = q.base; k.box(-1.4, 1.4, q.g(0) - 1, y + .1, 0, 1.6, 0xb9b3a6, M.concrete); for (let i = 0; i < 4; i++) k.box(-1.2, 1.2, q.g(0) - 1, y - i * .17, 1.6 + i * .32, 1.92 + i * .32, 0xb9b3a6, M.concrete); k.box(-.75, .75, y + .1, y + 2.5, 0, .12, W); k.box(-.6, .6, y + .1, y + 2.35, .1, .16, 0x3f4a44); k.gable(0, y + 2.9, 2.8, 1.6, .8, 1.6, 0x5b6065, W, { axis: 1, over: .1 }); for (const s of [-1.2, 1.2]) k.box(s - .08, s + .08, y + .1, y + 2.9, 1.35, 1.5, W); };
const hipped = (c, rise) => (k, e) => roof(k, e, { c, hip: 1, rise, over: .5 });
// fuel island: a white square canopy on posts, two tanks and a pump
const fuelC = { at: [-1730.1, 2705.2], own: 1, h: 0, par: 0, hvac: 0, yard: 0, fronts: [{ at: at(-1730.4, 2712.05, 92), flat: 1, bays: [] }], add(k, e) { const y = e.base; k.box(-3.9, 3.9, y - 1, y + .1, -10.4, 0, 0xb9b3a6, M.concrete); k.box(-4, 4, y + 4.1, y + 4.9, -10.6, .2, 0xf1f1ec); k.box(-4.05, 4.05, y + 4.35, y + 4.5, -10.65, .25, 0x3f6fa6); for (const u of [-3, 3]) for (const z of [-1, -9.2]) k.box(u - .12, u + .12, y, y + 4.1, z - .12, z + .12, 0xeceae4); for (const z of [-3.4, -6.8]) { k.box(-.45, .45, y + .1, y + 1.75, z - .3, z + .3, 0xf1f1ec); k.box(-.35, .35, y + 1.1, y + 1.55, z - .32, z + .32, 0x2b3238); } for (const u of [-3.2]) { k.box(u - .1, u + 1.1, y + .1, y + 1.7, -9.4, -5.8, 0xe4e6e3); k.box(u - .1, u + 1.1, y + .1, y + .5, -9.4, -5.8, 0x6b7278); } for (const u of [-3.6, 3.6]) k.cyl(u, y - .2, -.4, .12, .12, 1.2, 0xe9cf35, 8); } };
const metal = (c, st = 0x3f5f6a) => (k, q) => { every(7, (k, u, q, i) => { const y = q.g(u) + .05; if (q.top - y < 3.4) return; if (i % 3 === 1) { k.box(u - 2, u + 2, y - .1, y + 3.4, 0, .1, c); for (let j = 1; j < 6; j++) k.box(u - 2, u + 2, y + j * .56, y + j * .56 + .04, .1, .12, 0x8b9094); } else k.win(u, y + 1.4, 1.8, 1, { f: 0x5a6066, nx: 2 }); })(k, q); k.box(-q.L / 2, q.L / 2, q.top - .4, q.top + .3, 0, .16, st, M.seam); };
const S = street('Western Boulevard', [1,0], [-1690,-1610], [
  bldg([-1682.5, 1373.7], 8.6, PB, sash(2, 4), { st: 0, par: 0, hvac: 0, min: 3, more: hipped(0x5b6065, 2.6), feats: [[at(-1689.3, 1368.7, -144), stoop]] }),
  bldg([-1668, 1405.3], 10.6, PB, (k, q) => { sash(3, 3.4, 1)(k, q); k.box(-q.L / 2, q.L / 2, q.top - .9, q.top - .5, 0, .2, 0xcfc6b2, M.concrete); k.box(-q.L / 2, q.L / 2, q.top + .4, q.top + .65, -.35, .16, 0xcfc6b2, M.concrete); }, { st: 0, min: 4, feats: [[at(-1674.1, 1399.9, -147), stoop]] }),
  bldg([-1675.7, 1491.5], 4.4, PB, sash(1, 4, 1), { st: 0, par: 0, hvac: 0, min: 3, more: hipped(0x5b6065, 2.2), feats: [[at(-1682.6, 1491.5, 156), stoop]] }),
  shed([-1615.8,1548.3], [-1616.4,1552.3,1.71,4], { c: 'rb', r: 'side', rc: 'g', d: 'man', dx: .1, h: 3.6, rise: 2, dc: 0x3f4a44 }),
  bldg([-1388.7, 1251.9], 8, PB, (k, q) => { k.box(-q.L / 2 - .3, q.L / 2 + .3, q.top - 3, q.top - 2.7, 0, .7, 0xb9b3a6, M.concrete); k.rail(-q.L / 2 - .3, q.L / 2 + .3, q.top - 2.7, .6, .68, { c: 0x4a4e52 }); k.box(-q.L / 2, q.L / 2, q.top - 2.7, q.top, 0, .08, 0xd6d9d4); k.glass(-q.L / 2 + .3, q.L / 2 - .3, q.top - 1.9, q.top - .4, .1, 'office', q.base); }, { st: 0, par: 0, hvac: 0, min: 3, more: hipped(0x4d5257, 1.4), feats: [[at(-1387.55, 1249.4, -67), sdoor(0)]] }),
]);
export const { CFG, SPOTS, ROWS, EXTRAS } = S;
export const RICH = street('Richardson Drive', [0,1], [2000,2050], [
  shed([-1603.6,2010.2], [-1600,2008.4,-0.46,11], { c: 'w', r: 'side', rc: 'g', d: 'man', h: 3.2, rise: 2.2, dc: 0x33404a }),
  shed([-1592.1,2034.7], [-1588.5,2033,-0.44,14.8], { c: 'w', r: 'side', rc: 'g', d: 'man', dx: .1, h: 3.2, rise: 2.2, dc: 0x3f5a48 }),
  shed([-1599.7,2117], [-1602.9,2118.7,2.67,23], { c: 'rb', r: 'side', rc: 'g', d: 'roll', dn: 2, h: 2.7 }),
  shed([-1516.9,2509], [-1513.3,2507.3,-0.45,10.2], { c: 'rb', r: 'flat', rc: 'l', d: 'barn', h: 2.9, dc: 0x4a4e52, t: 0x7a4034 }),
  fuelC,
]);
export const MARKET = street('Farmers Market Drive', [1,0], [-2245,-1990], [
  shed([-2106.9,2778], [-2110.5,2779.7,2.71,26], { c: 'gb', r: 'side', rc: 'm', d: 'roll', dn: 2, h: 4.6, dc: 0x5f6b72, gl: 0 }),
  shed([-2239.7,2958.3], [-2236.1,2956.6,-0.44,26], { c: 'tn', r: 'lean', rc: 'm', d: 'roll', dn: 4, h: 2.7, dc: 0x8f979b, gl: 0 }),
  bldg([-2011.9, 2904.3], 4, [0xb3aa98, 0], (k, q) => { every(6, (k, u, q, i) => { const y = q.g(u) + .05; if (i % 2) { k.box(u - 1.6, u + 1.6, y - .1, y + 2.9, 0, .08, 0xe6e4dc); for (let j = 1; j < 5; j++) k.box(u - 1.6, u + 1.6, y + j * .56, y + j * .56 + .04, .08, .1, 0xa9adad); } else { k.glass(u - 1.7, u + 1.7, y + .7, y + 2.5, .06, 'market', y); k.box(u - 1.8, u + 1.8, y + .58, y + .7, 0, .12, 0x4a4e52); } })(k, q); k.box(-q.L / 2 - .2, q.L / 2 + .2, q.top - .7, q.top + .5, 0, .6, 0x9a5236, M.seam); }, { st: 0, min: 6 }),
]);
export const MERCURY = street('Mercury Street', [1,0], [-1650,-1550], [
  bldg([-1603.3, 3132.2], 6.1, [0xdfe1dc, M.seam], metal(0xb9bfc2), { st: 0, min: 6, feats: [[at(-1637.15, 3131.3, -172), seq((k, q) => k.box(-10, 10, q.y - 1, q.y + 3.4, 0, .12, 0x96503f, M.brick), few(4, 4, { }), (k, q) => { k.box(-1, 1, q.y, q.y + 2.6, .12, .22, 0x33383c); k.glass(-.9, .9, q.y + .05, q.y + 2.5, .24, 'lobby', q.y); }, slabRoof(1.6, 3.2, 0x3f5f6a, { L: 20 }))]] }),
  bldg([-1577.2, 3092.7], 4.8, [0xc9c4b2, M.seam], metal(0x8f979b, 0x7a4a3f), { st: 0, min: 6 }),
]);
export const SAUND = street('South Saunders Street', [0,1], [2380,3300], [
  shed([-862.5,3289.3], [-860.5,3289.3,-0.02,13.2], { c: 'w', r: 'hip', rc: 'k', d: 'man', h: 3.4, rise: 2.2, dc: 0x33404a }),
  bldg([-748.5, 2410.8], 17, [0x3a3d40, M.concrete], deckW(5, 0xc4c2ba), { st: 8, hvac: 0 }),
]);
export const RALEE = street('South Saunders Street', [0,1], [1780,1860], [
  bldg([-658.1, 1801.2], 7.2, [0x9a4e3c, M.brick], (k, q) => { every(4.4, (k, u, q, i) => { const y = Math.max(q.base, q.g(u)); if (q.top - y < 4) return; k.win(u, q.top - 2.7, 2.6, 1.7, { f: 0x4a4e52, nx: 4, ny: 3 }); if (i % 4 === 1) { k.box(u - 1.5, u + 1.5, y - .1, y + 3, 0, .1, 0xb9bfc2); for (let j = 1; j < 5; j++) k.box(u - 1.5, u + 1.5, y + j * .58, y + j * .58 + .03, .1, .12, 0x8b9094); } else k.win(u, y + .9, 1.6, 1.6, { f: 0x4a4e52, nx: 3 }); })(k, q); cap(0xcfc6b2, .3)(k, q); }, { st: 0, min: 5 }),
]);
export const SHED = street('Sullivan Drive', [1,0], [0,0], [
  shed([-630, 1787], [-626.8, 1787, .03, 6], { c: 'gb', r: 'flat', rc: 'l', d: 'roll', dn: 1, h: 2.7, dc: 0x5a6066, gl: 0 }),
  shed([-3483, 638], [-3483, 634.6, -1.1, 6], { c: 'g', r: 'front', rc: 'k', d: 'barn', h: 2.6 }),
]);
export const LEN = street('West Lenoir Street', [1,0], [-620,-580], [
  own([-599.5, 1843.3], 0xeadfbe, 5, { m: M.stucco, rc: 0x9b9a96 }, [[at(-603.65, 1854.85, 92), seq((k, q) => { k.box(-q.L / 2, q.L / 2, q.top - .3, q.top + .7, -.2, .2, 0x4a3a30); k.box(-2.6, 2.6, q.top - .5, q.top + 1.3, .2, .34, 0xe9b52e); k.sign(0, q.top + .4, 4.4, .8, { t: 'RESTAURANT', fg: '#4a2a1c', font: 'slab' }, .37); }, every(3.4, (k, u, q, i) => { const y = q.g(u) + .05; if (i === 2) { k.box(u - .7, u + .7, y, y + 2.4, 0, .1, 0x4a3a30); k.glass(u - .5, u + .5, y + .3, y + 2.2, .12, 'food', y); } else { k.box(u - 1.2, u + 1.2, y + .7, y + 2.7, 0, .1, 0x4a3a30); k.glass(u - 1.05, u + 1.05, y + .85, y + 2.55, .12, 'food', y); } k.awn(u - 1.3, u + 1.3, y + 2.75, { c: 0x4a3a30, d: .9, h: .6 }); }))], [at(-586.75, 1842.85, 2), few(2, 3.4, { f: 0x4a3a30 })], [at(-612, 1844.45, -177), few(4, 4.4, { f: 0x4a3a30 })], [at(-594, 1837.5, -88), seq(few(1, 3), sdoor(3))]]),
]);
export const METHOD = street('Method Road', [0,1], [545,560], [
  shed([-4834.6,553.1], [-4838.6,553.4,3.09,21.8], { c: 'rb', r: 'side', rc: 'g', d: 'man', dx: .1, h: 3.2, dc: 0x33404a }),
]);
export const KINSEY = street('Kinsey Street', [1,0], [-845,-825], [
  bldg([-835, 1462.3], 8.8, [0x96503f, M.brick], (k, q) => { for (let f = 0; f < 2; f++) every(4.2, (k, u, q, i) => { const y = q.base + 1 + f * 4; if (q.g(u) > y + .3 || (!f && i === 1)) return; k.win(u, y, 2, 2, { f: 0x4a4e52, nx: 4, ny: 4, sill: 0xcfc6b2 }); })(k, q); cap(0x7a4034, .3)(k, q); }, { st: 0, min: 5, feats: [[at(-839.94, 1462.56, 177), seq(roll(-6.3, 3, 3.2, 0x5f6b72))]] }),
]);
