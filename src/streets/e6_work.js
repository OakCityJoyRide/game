// Offices, workshops and day cares of the east side: the state's Century Center off Birch Ridge Drive, highway garages by the Beltline, clinics on Falstaff and Swinburne, a church hall on Woodmeadow Parkway, the bank block at the King Boulevard shops, and the old white farmhouse on King William Road.
import { M, W, K, SL, bld, OFF, side, band, only, skirt, wins, glassy, dr, cano, klas, porch, docks, joints, board, shrubs, rocks, says, face, flagpole, fence, H, GRN, CRM } from './e6_parts.js';
export const CFG = OFF('East side offices (e6)');
const BK = 0x95523f;
// long low office made from a warehouse: pale panels, dark glass band, doorways under flat canopies
const cent = (at, D) => bld(at, 7.6, 0xddd6c4, { m: M.concrete, rc: 0xf3f3ef, par: .4, hvac: 14, all: [joints(7.6, 0xc6bfad), band(-.5, .6, 0x5d6f7c, .12), only(20, (k, q) => { const n = Math.round(q.L / 7.6); for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n), y = q.base + 1; k.glass(u - 3, u + 3, y, y + 2, .06, 'office', y - 1); for (const s of [-1, 1]) k.box(u + s * 1 - .04, u + s * 1 + .04, y, y + 2, .06, .1, 0x3a4048); if (i % 5 === 2) { const g = q.g(u); k.box(u - 1.6, u + 1.6, g, g + 2.7, 0, .12, 0x3a4048); k.glass(u - 1.4, u + 1.4, g + .1, g + 2.5, .14, 'lobby', g); k.box(u - 2.6, u + 2.6, g + 3, g + 3.35, 0, 2.6, 0x5d6f7c); for (const s of [-2.2, 2.2]) k.box(u + s - .15, u + s + .15, q.g(u + s, 2.4) - .4, g + 3, 2.1, 2.4, 0xddd6c4); } } })] }, D);
const clinic = (at, h, c, o = {}, D) => bld(at, h, c, { m: o.m ?? M.brick, rc: 0xeeeeea, par: .4, hvac: 4, all: [skirt(o.f ?? 0x7d4a3a, M.brick), band(-.45, .55, o.e ?? 0xded6c4, .22), only(8, klas(1, { st: 4, h: 1.6, w: 1.2 }))] }, D);
export const SPOTS = [
  cent([5496, 2787], [[side(5498, 2805.6, 232, 1.45), docks(8, .06, .3, 0xc9c2b2)]]), cent([5473, 2881]), cent([5577, 2869]),
  // state highway garages: gray metal roof, a door for every truck
  bld([2808, 3416], 7, 0xc4bda9, { m: M.corrugated, r: { c: 0x9aa2a6, rise: 2.6, hip: 0, m: M.seam, over: .5, wc: 0xc4bda9 }, all: [skirt(0x8a8478, M.block, .8), only(40, docks(10, .03, .97, 0xe4dfd0))] }),
  bld([2714, 3396], 6.4, 0xc4bda9, { m: M.corrugated, r: { c: 0x9aa2a6, rise: 2, hip: 0, m: M.seam, over: .5, wc: 0xc4bda9 }, all: [skirt(0x8a8478, M.block, .8), only(40, docks(8, .04, .96, 0xe4dfd0))] }),
  bld([2610, 3347], 5, 0xb7ae9a, { m: M.block, r: { c: 0x8f979b, rise: 1.8, hip: 0, m: M.seam, over: .5, wc: 0xb7ae9a }, all: [skirt(0x8a8478, M.block), only(14, docks(5, .06, .94, 0x55707f))] }),
  // clinics and offices round Falstaff Road and Swinburne Street
  bld([5294, 797], 6, 0xd9b77a, { m: M.stucco, rc: 0xf0f0ec, par: .5, hvac: 5, all: [skirt(0xa88a68, M.stone, 1), band(-.5, .7, 0x9a9d9c, .3), only(8, klas(1, { st: 3.6, h: 1.8, w: 1.1, y: 1.3 }))] }, [[side(5249.3, 783.1, 18, -3.1), glassy(.3, .7, 4, { h: 3, door: [1] }), cano(.25, .75, 3.3, 2.8, 0x9a9d9c)]]),
  clinic([4961, 949], 3.9, BK), clinic([5356, 1011], 5, 0xa8644e), clinic([5423, 1025], 5, 0x8a4f3e, { e: 0xb8765a }, [[side(5422.9, 1046.5, 34, 1.56), glassy(.4, .6, 4, { h: 2.8, door: [1, 2] }), cano(.36, .64, 3.1, 3, 0xded6c4, { n: 2 })]]),
  bld([5282, 996], 3.6, 0xa8644e, { m: M.brick, r: { c: 0x6f7376, rise: 3, hip: 1, m: M.shingle, over: .9 }, all: [skirt(0x86503f, M.brick), only(7, klas(1, { st: 3.8, h: 1.5, w: .9 }))] }),
  bld([2193, 2503], 4, 0xa56a52, { m: M.brick, r: { c: 0xa5876a, rise: 3.6, hip: 1, m: M.shingle, over: .9 }, all: [skirt(0x86503f, M.brick), only(7, klas(1, { st: 3.8, h: 1.6, w: .9 }))] }, [[side(2186.7, 2483.2, 19, -1.92), porch(.5, 2, 0x36405a)]]),
  // church hall
  bld([5033, 3916], 6, 0xd8ccb2, { m: M.stucco, r: { c: 0xe8e9e6, rise: 2.6, hip: 0, m: M.seam, over: .5, wc: 0xd8ccb2 }, all: [skirt(0x94614e, M.brick, 1), only(9, klas(1, { st: 4.4, h: 2, w: .9 }))] }, [[side(5034.3, 3897.8, 23, -1.84), glassy(.35, .65, 4, { h: 2.8, door: [1, 2] }), cano(.3, .7, 3.1, 3, 0xd8ccb2, { n: 2 })]]),
  // small shops with a bank at the end
  bld([2462, 2300], 5, 0xb9856a, { m: M.brick, rc: 0xf1f1ed, par: .5, hvac: 4, all: [skirt(0x94614e, M.brick), band(-1.2, 1.4, 0xe6dcc6, .3)] }, [[side(2452.7, 2297.2, 48, -3.12), glassy(.03, .22, 4, { h: 2.8, door: [1] }), glassy(.27, .47, 4, { h: 2.8, door: [2] }), glassy(.52, .72, 4, { h: 2.8, door: [1] }), glassy(.77, .97, 4, { h: 2.8, door: [2] }), cano(0, 1, 3.05, 1.8, 0xe6dcc6), says('TRUIST', .12, -.55, 4, .75, { fg: '#4a2f6a', z: .34 })]]),
  // Enloe ball field stand
  bld([3161, 505], 3.8, 0xc9c0ae, { m: M.block, r: { c: 0x3f5a48, rise: 1.8, hip: 1, m: M.seam, over: 1.1 }, all: [skirt(0x3f5a48, M.block, 1)] }, [[side(3159.2, 495, 15, -1.55), (k, q) => { const y = q.g(0); k.box(-3.4, 3.4, y + 1, y + 1.15, 0, .6, 0xe6e2d6); k.box(-3.2, 3.2, y + 1.15, y + 2.4, 0, .08, 0x25292c); }, says('EAGLE CONCESSIONS', .5, 2.8, 5.4, .45, { fg: '#24402f' })]]),
  // white farmhouse on the hill, two joined halves under a dark roof
  bld([4301, 1224], 3.4, 0xeceae0, { m: M.lap, r: { c: 0x3f4348, rise: 3.2, hip: 0, m: M.shingle, over: .5, wc: 0xeceae0 }, all: [skirt(0x94614e, M.brick), only(5, wins(3, .1, .9, { w: 1, h: 1.6, y: .8 }))] }, [[side(4297, 1215.8, 26, -1.12), porch(.5, 2.4, 0x2f3b34)]]),
  bld([1613, 1820], 3.6, BK, { m: M.brick, rc: 0xd9d9d4, all: [skirt(0x7d4536, M.brick), band(-.3, .4, 0xe6e1d3, .2), only(8, klas(1, { st: 4, h: 1.5, w: .9 }))] }),
];
export const NOPARK = [];
export const CLEAR = [];
export const ROWS = [];
export const EXTRAS = [...fence([[4348, 1204], [4348, 1248]], { h: 1.2, c: 0xf2f0e8 }), rocks(5243, 829, 3, .9)];
