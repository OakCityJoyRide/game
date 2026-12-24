// Single leftovers farther out: the rail yard offices, the book store by the circle and its neighbors, a covered walk at the college.
// Homes seen in a street photo are matched to it; the rest follow the measured roof shape, the year and the size on record. No names, no house numbers.
import { home, street } from './house_parts.js'; import { shed } from './left_n_parts.js'; import { SP_DEPOT, SP_YARD, SP_READER, SP_WALK } from './left_n_special.js';
export const { CFG, SPOTS, ROWS, EXTRAS } = street('Old Williamson Road', [0,1], [-660,-560], [
  shed([62,-628], [63.7,-630.1, -1], 'w', 'g', { dc: 0x5b4636 }),
  SP_DEPOT,
  shed([55,-596], [54,-596, -2.79], 'w', 'g', { r: 'side', d: 'p', dc: 0x2f3a46 }),
]);
export const YARD = street('US 70;NC 50', [0,1], [-640,-570], [
  SP_YARD,
]);
export const HILLSBORO = street('Hillsborough Street', [1,0], [-3610,-3530], [
  home([-3577,-39], [-3572, -48, -0.94, 12.2, -3558, 0.57], { s: 'bun', c: 'tn', rc: 'b', d: '', p: { post: 'pr', pb: 'st', g: [0, .6, 1.4, 'truss'] }, y: 'r' }),
  home([-3566,-31], [-3561, -38, -0.92, 12.3, -3549, 0.76], { s: 'col', c: 'tb', rc: 'g', n: 3, sh: 0, e: 'arch', ch: 'L', y: 'r', rise: 2.2 }),
]);
export const ROSEMARY = street('Rosemary Street', [0,1], [-40,30], [
  SP_READER,
]);
export const COLLEGE = street('Meredith College Street', [1,0], [-4450,-4380], [
  SP_WALK,
]);
