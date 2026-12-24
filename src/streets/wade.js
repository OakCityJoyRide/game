// Two Wade Avenue corners people steer by: the honey-colored stone credit union with its dark metal bands at Oberlin Road, and the brick offices with the wide flat eaves up the hill.
import { M, W, bld, pan, fascia, wins, cano, says, dr, ribbon, rw, at, guide } from './capital_parts.js';
export const CFG = { name: 'Wade Avenue', ax: [1, 0], sides: ['N', 'S'], x0: -1462, x1: -1452, cov: 3 };
const HONEY = 0xb9a888, UMBER = 0x3d3631, BRK = 0xa3634a, LIMEST = 0xd8cdb6;
const long = (min, f) => (k, q) => { if (q.L > min) f(k, q); };
const secu = [(k, q) => { if (q.L > 6) { ribbon(.05, .95, 4.3, 2.1, { f: UMBER })(k, q); pan(.02, .98, 3.1, 4.1, UMBER, { d: .5 })(k, q); const n = Math.floor(q.L / .8); for (let i = 1; i < n; i++) { const u = q.u0 + q.L * i / n; k.box(u - .07, u + .07, q.g(0) + 3.15, q.g(0) + 4.05, .5, .58, 0x57504a); } } }, long(7, wins(3, .1, .9, { w: 1.8, h: 1.7, y: .7, f: UMBER })), fascia(.7, UMBER, { d: .7 })];
const office = [fascia(.35, 0xe9e6dc, { d: 1.7, w: 1.6, up: .7 }), fascia(.75, LIMEST, { d: .22, up: .2 }), ...[1.2, 4.5, 7.8].flatMap((y) => [rw(5.4, { w: 3.3, h: 1.9, y, f: LIMEST, lvl: 1 }), rw(5.4, { w: 1.1, h: 1.9, y, f: LIMEST, lvl: 1 })])];
// the big green sign that sorts drivers for the Beltline ramps
export const BELT = { CFG: { name: 'Wade Avenue', ax: [1, 0], sides: ['N', 'S'], x0: -4080, x1: -3960, cov: 2 }, SPOTS: [], EXTRAS: [at('N', -4012, 5.2, guide(['440  EAST   1  NORTH', 'Wake Forest', 'EXIT 1/2 MILE', '440  WEST   1  SOUTH', 'Sanford', 'LEFT EXIT'], 4.6, 5.4))] };
export const SPOTS = [
  bld([-1457, -889], 7.6, HONEY, { m: M.stone, a: 1.9, wide: 30, all: secu, rc: 0x55504a }, { F: says("STATE EMPLOYEES' CREDIT UNION", .5, 2.55, 11, .7, { fg: '#2f2a26', z: .2 }) }),
  bld([-1718, -1101], 13, BRK, { a: .95, wide: 30, all: office, rc: 0xb9b4a8 }),
  bld([-1683, -1072], 5, 0xe4e2da, { m: M.concrete, a: 1.1, wide: 16, all: [long(5, ribbon(.06, .94, 1, 2.4, { f: 0x3a3d42 })), fascia(1.2, 0xeeece4, { d: .9, w: .8 })] }, { F: dr(.5, 0x3a3d42) }),
];
