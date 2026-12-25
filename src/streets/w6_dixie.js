// Houses on Dixie Trail, Ruffin Street and Mayview Road: gray cape with a white front chimney, painted cottage under a red metal roof, brick capes, new gabled houses. Matched to street photos.
import { OFF } from './nx5_parts.js'; import { hm } from './w6_parts.js';
export const CFG = OFF('Dixie Trail and Ruffin Street (w6)');
export const SPOTS = [
  hm([-3370, -751], [-3370.1, -748.5, 1.59, 18.5], { s: 'cape', c: 'g', rc: 'k', d: 'g1', dx: -.3, n: 3, sh: 0, dr: .02, g: [[.33, .32, 'oval', .7]], p: { a: -.4, b: .15, post: 'sq', g: [.3, .34, 1.3, 'one'] }, ch: 'F-.12', cc: 'gb', lp: 1 }),
  hm([-3402, -753], [-3402.4, -748.2, 1.58, 17.9], { s: 'cape', c: 'db', rc: 'b', d: 'g2', e: 'pil', sh: 0, ch: '', fen: 'b' }),
  hm([-3300, -707], [-3300.2, -709.4, -1.64, 8.7], { s: 'cape', c: 'wb', rc: 'k', d: 's.4', sh: 0, e: 'hood', ch: 'L' }),
  hm([-3293, -857], [-3293.2, -852.0, 1.60, 2.5], { s: 'bun', c: 'db', rc: 'b', d: '', p: { a: -.5, b: .1, post: 'sq' }, ch: 'L', cc: 'wb' }),
  hm([-3293, -684], [-3288.5, -685.5, -0.21, 11.9], { s: 'tud', c: 'db', rc: 'k', fl: 1, g: [[-.2, .42, 'half', 1.1]], ch: 'F.2' }),
  hm([-3258, -1105], [-3258.3, -1098.9, 1.68, 4.1], { s: 'cape', c: 'w', rc: 'g', d: '', n: 3, e: 'hood', ch: '' }),
  hm([-3469, -752], [-3468.9, -743.5, 1.58, 12.2], { s: 'ran', c: 'rb', rc: 'b', sh: 0x3f4f44, pitch: .45, ch: 'C.25', lp: 1 }),
  hm([-3436, -754], [-3436.6, -744.1, 1.59, 13.3], { s: 'cft', c: 'cr', c2: 'sl', rc: 'k', fl: 2, sh: 0, orn: 'truss', p: { post: 'sq' }, ch: '', fen: 'b' }),
  hm([-3452, -754], [-3451.8, -744.5, 1.60, 13.4], { s: 'cft', c: 'tp', c2: 'gs', rc: 'g', fl: 2, sh: 0, orn: 'truss', p: { post: 'sq' }, ch: '' }),
  hm([-3339, -881], [-3334.8, -881.7, -0.03, 8.0], { s: 'ran', c: 'tp', rc: 'b', r: 'side', n: 3, sh: 1, dr: 0, e: 'arch', ch: '' }),
  hm([-3342, -898], [-3336.2, -898.4, -0.00, 11.3], { s: 'ran', c: 'wb', rc: 'w6r', n: 3, sh: 1, pitch: .4, ch: 'R', cc: 'wb' }),
  hm([-3420, -756], [-3420.2, -746.5, 1.60, 15.9], { s: 'col', c: 'sl', rc: 'k', n: 4, sh: 1, e: 'hood', g: [[-.28, .34, 'one', .8]], ch: '' }),
  hm([-3352, -680], [-3355.3, -679.8, -3.11, 20.8], { s: 'col', c: 'rb', rc: 'g', n: 3, sh: 0, e: 'hood', ch: 'C.2' }),
  hm([-3502, -758], [-3502.1, -757.6, 1.62, 25.9], { s: 'cape', c: 'rb', rc: 'k', d: 'g2', e: 'pil', ch: 'R' }),
  hm([-3259, -742], [-3263.0, -740.4, 2.90, 9.5], { s: 'sq', c: 'w', rc: 'g', p: { post: 'sq' }, d: '', ch: 'C.2' }),
  hm([-3267, -1032], [-3272.8, -1032.3, -3.03, 10.1], { s: 'cape', c: 'rb', rc: 'v', d: '', n: 3, sh: 0, p: { a: -.5, b: 0, post: 'sq' }, ch: '' }),
  hm([-3250, -1123], [-3254.3, -1123.7, -2.98, 12.6], { s: 'cape', c: 'g', rc: 'l', d: '', n: 3, p: { a: 0, b: .5, post: 'sq' }, ch: 'L', cc: 'rb' }),
  hm([-3267, -1015], [-3268.9, -1015.0, -3.05, 16.7], { s: 'ran', c: 'st', rc: 'o', r: 'side', n: 3, sh: 0x7a2f28, ch: '' }),
  hm([-3286, -927], [-3290.1, -927.5, -3.04, 11.2], { s: 'col', c: 'w', rc: 'g', fl: 1.5, n: 3, sh: 1, g: [[.25, .4, 'one', .8]], p: { a: -.5, b: 0, post: 'sq' }, ch: 'L', cc: 'rb' }),
  hm([-3319, -771], [-3308.4, -771.4, -0.00, 9.1], { s: 'bun', c: 'w', rc: 'g', d: 'g1', ch: 'L', fen: 'p' }),
  hm([-3272, -978], [-3272.9, -973.9, 1.78, 8.4], { s: 'cape', c: 'wb', rc: 'g', d: 'g2', e: 'pil', sh: 1, ch: 'F-.3', cc: 'wb' }),
  hm([-3359, -632], [-3363.6, -632.0, 3.13, 14.3], { s: 'cape', c: 'sl', rc: 'g', d: '', n: 3, sh: 0, g: [[.26, .4, 'vent', .6]], e: 'hood', ch: '' }),
  hm([-3263, -1051], [-3268.9, -1051.2, -3.02, 10.7], { s: 'cape', c: 'gb', rc: 'k', d: 'g2', sh: 0, e: 'hood', ch: 'R', cc: 'rb' }),
  hm([-3332, -829], [-3331.6, -834.5, -1.59, 6.1], { s: 'cape', c: 'w', rc: 'g', d: '', n: 4, sh: 1, e: 'pil', ch: 'R' }),
];
export const NOPARK = [];
export const CLEAR = [];
export const ROWS = [];
export const EXTRAS = [];
