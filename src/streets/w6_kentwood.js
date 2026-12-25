// Houses round Kentwood Park: white and gray eighties colonials, brown wood houses behind split rails, the long yellow one. Matched to street photos where there are any.
import { OFF } from './nx5_parts.js'; import { hm } from './w6_parts.js';
export const CFG = OFF('Kentwood and Hunters Creek (w6)');
export const SPOTS = [
  hm([-4939, 1778], [-4942.0, 1782.8, 2.16, 15.3], { s: 'col', c: 'w', rc: 'g', n: 4, sh: 1, pitch: .45, e: 'ped', ch: '' }),
  hm([-4957, 1763], [-4959.6, 1768.2, 1.94, 19.8], { s: 'col', c: 'w', rc: 'g', n: 4, sh: 1, pitch: .45, e: 'ped', ch: 'L', cc: 'g' }),
  hm([-4979, 1759], [-4980.6, 1763.3, 1.90, 17.3], { s: 'col', c: 'gg', rc: 'l', n: 4, sh: 1, pitch: .4, e: 'none', bw: [.1], ch: 'R', cc: 'w' }),
  hm([-4999, 1751], [-5001.4, 1757.6, 1.90, 16.2], { s: 'col', c: 'w', rc: 'g', n: 3, sh: 0, pitch: 1, g: [[.24, .4, 'one', .8]], e: 'hood', ch: '' }),
  hm([-5089, 1735], [-5087.1, 1739.2, 1.24, 26.0], { s: 'cape', c: 'tp', rc: 'b', d: 'g2', n: 4, sh: 0, e: 'hood', ch: '' }),
  hm([-5039, 1732], [-5039.7, 1736.9, 1.69, 25.9], { s: 'col', c: 'g', rc: 'k', n: 3, sh: 0, g: [[-.25, .4, 'one', .8]], e: 'hood', ch: '' }),
  hm([-5019, 1741], [-5020.4, 1747.5, 1.83, 19.8], { s: 'col', c: 'gs', rc: 'g', n: 4, sh: 0, e: 'hood', ch: 'L' }),
  hm([-5037, 1798], [-5036.0, 1792.5, -1.42, 14.8], { s: 'cape', c: 'w6v', rc: 'g', d: 's.5', n: 4, sh: 0, e: 'hood', ch: '' }),
  hm([-5148, 1791], [-5145.4, 1791.2, 0.61, 15.5], { s: 'cape', c: 'w6v', rc: 'g', d: '', n: 4, sh: 0, g: [[.25, .4, 'one', .6]], e: 'hood', ch: '' }),
  hm([-5111, 1754], [-5115.8, 1757.6, 2.43, 11.2], { s: 'col', c: 'tp', rc: 'b', n: 4, sh: 0, e: 'hood', ch: '' }),
  hm([-5417, 1464], [-5413.9, 1463.8, -3.11, 23.6], { s: 'ran', c: 'w', rc: 'l', r: 'side', n: 4, sh: 1, fy: 1.6, p: { a: 0, b: .5, post: 'sq', rail: 1 }, ch: '' }),
  hm([-5235, 1476], [-5240.1, 1475.6, 3.13, 17.8], { s: 'ran', c: 'br', rc: 'o', r: 'front', n: 2, sh: 0, t: 0x6e5440, pitch: .8, p: { post: 'sq', rail: 0 }, ch: 'R', cc: 'db', fen: 'r' }),
  hm([-5386, 1406], [-5388.0, 1410.8, 1.64, 15.2], { s: 'col', c: 'w6y', rc: 'b', n: 5, sh: 1, pitch: .4, e: 'hood', ch: 'L', cc: 'w', fen: 'w' }),
  hm([-5358, 1402], [-5358.4, 1402.9, 1.69, 24.6], { s: 'col', c: 'cr', rc: 'b', n: 4, sh: 0, e: 'hood', ch: '' }),
  hm([-5280, 1275], [-5284.0, 1277.6, 2.55, 16.6], { s: 'ran', c: 'rb', rc: 'g', r: 'side', n: 5, sh: 1, p: { a: -.4, b: 0, post: 'rd', rail: 0, g: [0, .9, 1.1, 0] }, ch: '' }),
  hm([-5054, 1418], [-5054.3, 1419.7, 1.61, 25.3], { s: 'ran', c: 'bs', rc: 'b', r: 'side', n: 4, sh: 0, t: 0x6e5440, p: { a: 0, b: .5, post: 'sq' }, ch: 'L' }),
  hm([-5084, 1418], [-5084.7, 1423.0, 1.61, 20.2], { s: 'ran', c: 'sl', rc: 'g', r: 'side', n: 4, sh: 0, e: 'hood', ch: '' }),
  hm([-5108, 1416], [-5108.0, 1417.4, 1.61, 24.7], { s: 'ran', c: 'br', rc: 'b', r: 'side', n: 4, sh: 0, t: 0xb8a68a, ch: 'R' }),
  hm([-5250, 1403], [-5255.8, 1403.7, 3.01, 13.1], { s: 'cape', c: 'ts', rc: 'b', d: 's.4', n: 4, sh: 0, e: 'hood', ch: '' }),
  hm([-5229, 1544], [-5233.5, 1544.0, -3.06, 22.4], { s: 'cape', c: 'w6o', rc: 'b', d: 'g2', n: 4, sh: 0, t: 0xeadfc6, p: { eng: 1, post: 'sq' }, ch: 'R' }),
  hm([-5229, 1511], [-5231.6, 1511.3, -3.11, 23.9], { s: 'ran', c: 'tp', rc: 'g', r: 'side', n: 4, sh: 0, ch: '' }),
  hm([-5347, 1470], [-5346.7, 1465.5, -1.50, 21.7], { s: 'ran', c: 'br', rc: 'b', r: 'side', n: 4, sh: 0, ch: 'L' }),
  hm([-4897, 1358], [-4897.1, 1358.0, -1.53, 15.0], { s: 'cft', c: 'w', rc: 'k', fl: 2, sh: 0, orn: 0, p: { post: 'sq' }, ch: '' }),
  hm([-5298, 1248], [-5302.0, 1250.4, 2.54, 17.4], { s: 'ran', c: 'rb', rc: 'b', r: 'side', n: 4, sh: 0, ch: 'C.2' }),
];
export const NOPARK = [];
export const CLEAR = [];
export const ROWS = [];
export const EXTRAS = [];
