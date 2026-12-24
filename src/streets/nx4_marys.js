// Saint Marys Street leftovers: the big pale houses behind brick piers at the north end, the new slate-roofed houses, the old tan hospital blocks by Wade Avenue, garden flats and the small shops at Peace Street.
import { M, W, K, SL, BR, bld, glassy, wins, dr, says, side, band, only, skirt, flat, OFF, manor, flats, porch, cano, ribbon, pan, low, wall, rails, xz } from './nx3_parts.js';
export const CFG = OFF('Saint Marys Street (3)');
const WB = 0xf0ede4, TN = 0xbdb3a2;
// tan hospital block: rows of paired windows, pale floor bands, blank stair bay
const ward = (at, h, n) => bld(at, h, TN, { m: M.brick, rc: 0xb9b5aa, par: .8, hvac: 12, all: [skirt(0x9a917f, M.concrete), band(-.2, .5, 0xe2d8c2, .16), only(7, (k, q) => { for (let j = 1; j < n; j++) k.box(q.X(0), q.X(1), q.base + j * 3.5 - .1, q.base + j * 3.5 + .15, 0, .08, 0xe2d8c2); }), only(5, flat(3.5, n, { st: 5.2, w: 2, h: 1.7, f: 0x8d8f8a }))] }, h > 15 ? [[side(-1271, -762.7, 47, 1.49), cano(.38, .62, 3.4, 4, W, { n: 3, t: .5 }), glassy(.4, .6, 5, { h: 3, door: [2], k: 'lobby' })]] : {});
// new two-story house with stacked front gables and black-framed windows
const newer = (at, c) => bld(at, 6.2, c, { m: M.lap, r: { c: 0x3f4247, rise: 3.2, hip: 1, m: M.shingle, over: .5 }, all: [skirt(0x8b8780, M.block), only(4, flat(3.05, 2, { st: 3.2, w: 1.1, h: 1.6, y: .75, f: 0x2b2e33 })), only(12, (k, q) => { const u = q.X(.25); k.box(u - 2, u + 2, low(q) - .4, q.top + .4, 0, .6, c, M.lap); k.gable(u, q.top + .4, 4.4, 2.8, 2.1, -.6, 0x3f4247, c, { over: .3 }); for (const y of [.8, 3.85]) { k.box(u - 1.1, u + 1.1, q.base + y - .1, q.base + y + 1.7, .6, .66, 0x2b2e33); k.glass(u - 1, u + 1, q.base + y, q.base + y + 1.6, .68, 'win', q.base + y - .6); } })] }, { F: [porch(.65)] });
export const SPOTS = [
  manor([-891, -3440], 1, WB, 0x74797d, { rise: 3.4 }), bld([-901, -3391], 7, 0xe9e2d0, { m: M.stucco, r: { c: SL, rise: 4.6, hip: 1, m: M.shingle, over: .4 }, all: [skirt(0xcfc6b0, M.block, .3), band(3.3, .25, 0xf6f1e4, .12), only(3.4, flat(3.4, 2, { st: 3, w: 1.2, h: 1.9, y: .8 })), (k, q) => { if (q.L < 1.7 || q.L >= 3.4) return; for (const y of [.8, 4.2]) { k.box(-.6, .6, q.base + y - .1, q.base + y + 2, 0, .06, W); k.glass(-.5, .5, q.base + y, q.base + y + 1.9, .08, 'win', q.base + y - .6); } }] }, { F: [porch(.5, 1.5, 0x3a2a22)] }), manor([-972, -3256], 1, BR, 0x8b7a66, { rise: 3.6 }),
  newer([-1175, -2381], 0xf0efea), newer([-1175, -2361], 0xc9ccca), newer([-1218, -2382], 0xe6e0d0), newer([-1225, -2362], 0xf0efea), newer([-1236, -2346], 0x8d949a),
  manor([-1344, -1846], 3, BR, 0x74797d, { m: M.brick, rise: 3.4, sh: 0x2f3b34 }), manor([-1342, -1823], 3, BR, 0x857668, { m: M.brick, rise: 3.4, sh: 0x2f3b34 }),
  manor([-1377, -1693], 1, BR, 0x8a8d8f, { rise: 2 }), manor([-1301, -1474], 2, 0x8d4a39, 0x74797d, { m: M.brick, rise: 4, hip: 0 }),
  ward([-1284, -873], 10.5, 3), ward([-1224, -846], 17.6, 5),
  flats([-1079, -416], undefined, 3, BR, { m: M.brick, rc: 0x7b857e, hip: 1 }),
  // fuel stop shop: blue lower wall, red sign band
  bld([-961, 180], 4.4, 0xf0f0ec, { m: M.stucco, rc: 0xe6e6e2, par: .4, hvac: 2, all: [skirt(0x3f6f9c, M.stucco, 1, .06), band(-1.1, .95, 0xc4282c, .14)] }, [[side(-963.2, 189.4, 14, 3.03), glassy(.08, .7, 5, { h: 2.6, door: [2], k: 'food', f: 0xdfe3e4 }), says('EXXON', .4, -.98, 3, .72, { fg: '#ffffff', z: .16 })]]),
  bld([-969, 205], 3.6, 0x8f5140, { m: M.brick, r: { c: 0x3f3c3a, rise: 1.4, hip: 1, m: M.shingle, over: 1.2 }, all: [skirt(0x6d3a30), only(11, wins(4, .08, .92, { w: 1.4, h: 1.3 })), only(23, dr(.5, W, { aw: 0 }))] }),
];
export const NOPARK = [];
export const CLEAR = [[-920, -3395, 9], [-930, -3380, 8], [-976, 192, 6], [-1250, -750, 8]];
export const ROWS = [];
export const EXTRAS = [];
