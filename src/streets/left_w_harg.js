// West Hargett Street below Saint Marys: four narrow homes on the hill, the garages behind them, and the garages of the garden apartments on West Morgan and Tryon Hill.
// None of these shows in a street photo: they go by year, size and height. No names, no house numbers.
import { home, street, shed } from './left_w_parts.js';
const S = street('West Hargett Street', [1,0], [-1260,-1130], [
  home([-1172.7,1167.3], [-1172.8,1171.3,1.6,3.9,NaN,1], { s: 'cft', r: 'front', c: 'w', rc: 'l', orn: 'vent', fy: 1.2, p: { post: 'tn' }, dr: .2, ch: 'C.2', cc: 'rb' }),
  home([-1158.3,1163.3], [-1158.1,1167.3,1.52,7.2,NaN,1], { s: 'col', r: 'front', c: 'sl', rc: 'k', sh: 0, n: 2, fl: 2, fy: 1.2, orn: 'tri', p: { post: 'sq' }, dr: -.2, ch: '' }),
  home([-1151.4,1165.9], [-1151.5,1169.9,1.6,4.3,NaN,1], { s: 'cft', r: 'front', c: 'cr', rc: 'm', orn: 'one', fy: 1.2, p: { post: 'sq' }, dr: .2, ch: 'C.1', cc: 'rb' }),
  home([-1142.9,1167.8], [-1143.1,1171.8,1.61,2.1,NaN,1], { s: 'cft', r: 'front', c: 'gg', rc: 'k', orn: 'vent', fy: 1.2, p: { post: 'tn' }, dr: -.2, ch: 'C-.2', cc: 'rb' }),
  shed([-1248.3,1214.7], [-1246.8,1211.5,-1.14,26], { c: 'gb', rc: 'l', d: 'roll', dn: 3 }),
  shed([-1247.7,1207.2], [-1246,1203.5,-1.13,20.1], { c: 'gb', rc: 'l', d: 'roll', dn: 2 }),
  shed([-1240.1,1205.9], [-1238.3,1202.3,-1.12,16.3], { c: 'gb', rc: 'l', d: 'roll', dn: 2, dc: 0x5a6a62 }),
  shed([-1164.9,1056.7], [-1165.1,1060.7,1.62,4], { c: 'rb', rc: 'g', d: 'roll', dn: 4, r: 'side' }),
]);
export const { CFG, SPOTS, ROWS, EXTRAS } = S;
export const TRYON = street('Tryon Hill Drive', [1,0], [-1390,-1335], [
  shed([-1372.9,981], [-1374,984.9,1.85,24.3], { c: 'tp', rc: 'k', d: 'roll', dn: 3, h: 3, up: 1 }),
  shed([-1360.2,984.1], [-1361.3,988,1.84,25.1], { c: 'w', rc: 'g', d: 'roll', dn: 2, h: 3.2, up: 1 }),
  shed([-1352.5,972.9], [-1353.7,976.8,1.86,26], { c: 'rb', rc: 'g', d: 'barn' }),
]);
