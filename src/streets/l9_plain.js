// Public buildings that wore the shuttered window style (18) meant for houses: the same walls with plain windows (12: tall sashes, 14: wide postwar windows).
import { OFF } from './l9_parts.js'; import { SPOTS as hills } from '../hillsborough.js'; import { SCHOOL } from './hayes_signs.js'; import { SPOTS as oberlin } from './oberlin_village.js'; import { SPOTS as morgan } from './morgan_w.js';
export const CFG = OFF('No shutters (l9)');
const plain = (S, x, z, st) => S.filter((s) => s.st === 18 && s.at[0] === x && s.at[1] === z).map((s) => ({ ...s, st }));
export const SPOTS = [...plain(hills, -2383, 335, 12), ...plain(SCHOOL, -625, -672, 14), ...plain(oberlin, -1893, -534, 12), ...plain(morgan, -1262, 1170, 14)]; // Winston Hall, Raleigh Charter High School, Oberlin Baptist Church, the brick block at Morgan and Mayo
