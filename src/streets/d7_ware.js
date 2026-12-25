// Warehouse District, second pass: the old supply company's painted sign on the Dillon, loading door on Harrington Street. By eye from 2019-2026 street photographs.
import { OFF, M, xz } from './d7_parts.js';
export const CFG = OFF('Warehouse District'), ROWS = [], SPOTS = [];
export const EXTRAS = [
  // painted wall sign over the Dillon's corner windows
  xz(-477.1, 1403.4, .04 - Math.PI / 2, (k, y) => { k.box(-12, 12, y + 8.75, y + 11, -.3, .12, 0x59663f); k.box(-12, 12, y + 8.68, y + 8.76, -.3, .2, 0x3d472c); k.box(-12, 12, y + 11, y + 11.08, -.3, .2, 0x3d472c); k.sign(0, y + 10.35, 21, 1.15, { t: 'DILLON SUPPLY CO.', fg: '#e6c04a', font: 'caps' }, .15); k.sign(0, y + 9.25, 19, .7, { t: 'STEEL AND PIPE PRODUCTS', fg: '#efeadb', font: 'caps' }, .15); for (let u = -10; u < 11; u += 4) { k.bar([u, y + 11.1, .1], [u, y + 11.6, 1.1], .03, 0x24272a); k.box(u - .14, u + .14, y + 11.4, y + 11.55, 1, 1.35, 0x24272a); } }),
  // sliding steel door in the long buff wall
  xz(-460.2, 1455, .04 + Math.PI / 2, (k, y) => { k.box(-1.9, 1.9, y - .2, y + 3, 0, .16, 0xa9aeb0, M.corrugated); k.box(-3.8, 2.2, y + 3.05, y + 3.2, 0, .2, 0x8a5a4c); k.box(-.03, .03, y, y + 3, .16, .19, 0x7d8386); for (const u of [7.5, 9.6]) k.win(u, y + 2.2, 1.2, 1, { nx: 2, f: 0x6e6256 }); }),
];
