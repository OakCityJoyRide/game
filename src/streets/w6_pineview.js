// Brick ranches and seventies houses off Athens Drive, Kaplan and Merwin: low gables with white panels, deep porches, the saltbox with its tall chimney. Matched to street photos where there are any.
import { OFF } from './nx5_parts.js'; import { hm } from './w6_parts.js';
export const CFG = OFF('Pineview Hills, Hunters Creek West and Bryn Mawr (w6)');
export const SPOTS = [
  hm([-5895, 2012], [-5895.0, 2007.5, -1.54, 17.2], { s: 'ran', c: 'db', rc: 'g', r: 'side', n: 5, pitch: .4, sh: 0, dr: -.05, dc: 0x7a2f28, ch: 'C-.1' }),
  hm([-5635, 2356], [-5635.1, 2363.2, 1.45, 14.3], { s: 'ran', c: 'rb', rc: 'g', r: 'side', n: 4, sh: 0x3f4f44, p: { a: -.1, b: .3, post: 'sq', rail: 0 }, ch: 'L' }),
  hm([-5885, 2370], [-5889.0, 2371.2, 2.79, 16.5], { s: 'ran', c: 'cr', rc: 'k', r: 'side', n: 4, sh: 0, ch: '' }),
  hm([-5694, 2340], [-5697.3, 2343.2, 2.37, 16.4], { s: 'ran', c: 'ob', rc: 'b', r: 'side', n: 4, sh: 0, p: { a: -.3, b: .15, post: 'rd', rail: 0, g: [0, .9, 1.2, 0] }, ch: '', fen: 'w' }),
  hm([-5487, 1968], [-5489.1, 1967.8, 1.98, 24.3], { s: 'ran', c: 'w', rc: 'g', r: 'front', n: 3, sh: 1, pitch: .4, orn: 0, e: 'none', ch: '' }),
  hm([-5902, 1865], [-5897.0, 1865.2, 0.05, 17.1], { s: 'ran', c: 'rb', rc: 'g', r: 'side', n: 4, sh: 0, ch: 'C.2' }),
  hm([-5994, 2008], [-5994.4, 2003.0, -1.54, 16.9], { s: 'ran', c: 'rb', rc: 'b', r: 'side', n: 4, sh: 1, ch: 'C.2' }),
  hm([-5969, 2010], [-5969.4, 2005.4, -1.54, 18.2], { s: 'ran', c: 'g', rc: 'k', r: 'side', n: 4, sh: 0, ch: '' }),
  hm([-5806, 2216], [-5806.1, 2222.9, 2.10, 22.9], { s: 'ran', c: 'db', rc: 'l', r: 'side', n: 4, sh: 0, p: { a: -.35, b: .25, post: 'sq', rail: 0, eng: 1 }, ch: '' }),
  hm([-5920, 2323], [-5922.8, 2325.8, 2.33, 19.8], { s: 'ran', c: 'rb', rc: 'k', r: 'side', n: 4, sh: 0, ch: 'C.1', fen: 'h' }),
  hm([-5489, 1877], [-5487.6, 1869.8, -1.25, 13.6], { s: 'cape', c: 'gs', rc: 'g', d: '', n: 4, sh: 0, e: 'hood', ch: 'R', cc: 'rb', fen: 'r' }),
  hm([-5700, 1825], [-5697.4, 1821.5, -1.04, 14.8], { s: 'ran', c: 'g', rc: 'l', r: 'side', n: 4, sh: 0, ch: '', fen: 'h' }),
  hm([-5748, 2274], [-5745.1, 2277.6, 0.85, 13.5], { s: 'col', c: 'ob', rc: 'b', n: 4, sh: 0, pitch: .4, bw: [-.28], e: 'hood', ch: 'L' }),
  hm([-5445, 1919], [-5449.1, 1917.8, -2.70, 19.6], { s: 'ran', c: 'tp', rc: 'g', r: 'side', n: 4, sh: 0, pitch: .8, p: { eng: 1, post: 'sq', rail: 0 }, ch: '' }),
  hm([-5615, 1854], [-5614.3, 1849.0, -1.39, 13.2], { s: 'col', c: 'tn', rc: 'g', n: 4, sh: 0x4a4e53, p: { a: 0, b: .5, post: 'sq' }, ch: 'L', cc: 'db' }),
  hm([-5465, 1945], [-5468.1, 1942.6, -2.37, 20.0], { s: 'ran', c: 'w', rc: 'g', r: 'front', n: 3, sh: 0, pitch: .45, orn: 0, ch: '' }),
  hm([-5633, 2056], [-5637.6, 2055.7, -1.05, 25.1], { s: 'dut', c: 'db', rc: 'b', n: 4, sh: 0, e: 'hood', ch: 'R' }),
  hm([-5901, 1892], [-5896.4, 1892.0, 0.03, 15.2], { s: 'col', c: 'rb', c2: 'sl', rc: 'g', n: 4, sh: 0, pitch: .35, e: 'hood', ch: '' }),
  hm([-5553, 2047], [-5559.6, 2044.7, -2.60, 20.0], { s: 'ran', c: 'ob', rc: 'b', r: 'side', n: 5, sh: 1, ch: 'C.1' }),
  hm([-5671, 1979], [-5672.8, 1982.8, 1.90, 16.0], { s: 'ran', c: 'y', rc: 'g', r: 'side', n: 4, sh: 0, g: [[.28, .34, 'vent', .6]], ch: '' }),
  hm([-5698, 1971], [-5699.0, 1975.6, 1.77, 17.3], { s: 'ran', c: 'ob', rc: 'g', r: 'side', n: 4, sh: 1, g: [[-.28, .34, 'vent', .8]], gg: 'w', ch: '' }),
  hm([-5867, 2014], [-5867.0, 2009.2, -1.60, 17.8], { s: 'ran', c: 'db', rc: 'g', r: 'side', n: 4, sh: 0, e: 'hood', ch: '' }),
  hm([-5942, 2013], [-5941.6, 2006.3, -1.57, 18.0], { s: 'ran', c: 'rb', rc: 'l', r: 'side', n: 5, sh: 0, ch: 'L' }),
  hm([-5833, 2208], [-5835.6, 2212.0, 2.05, 18.8], { s: 'ran', c: 'st', rc: 'g', r: 'side', n: 4, sh: 0, ch: 'R' }),
];
export const NOPARK = [];
export const CLEAR = [];
export const ROWS = [];
export const EXTRAS = [];
