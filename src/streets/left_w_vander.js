// Vanderbilt Avenue, Pogue, Gardner, Hope and Garden Place: brick colonials, a Tudor, bungalows and small apartments north of the campus.
// Homes with a street photo are matched to it; Hope Street's west end and the two newest are picked by year and size. No names, no house numbers.
import { home, street, W, M } from './left_w_parts.js'; import { pane } from './person.js';
const curved = (k, e) => k.awn(e.dr - 1.4, e.dr + 1.4, e.y + 2.45, { c: 0x2b2f33, dome: 1, d: 1.4, h: .8 });
const screen = (k, e) => { const u0 = e.U(.02), u1 = e.U(.5); for (let i = 0; i < 4; i++) k.quad(u0 + (u1 - u0) * i / 4 + .12, u0 + (u1 - u0) * (i + 1) / 4 - .12, e.y + .1, e.y + 2.4, e.zf + 1.92, 0x3a4248); };
const S = street('Vanderbilt Avenue', [1,0], [-2835,-2565], [
  home([-2817.5,31.3], [-2818.7,35.1,1.86,17.8,NaN,1], { s: 'col', c: 'rb', c2: 'w', rc: 'g', n: 4, sh: 0, e: 'ped', ch: 'L', y: 's' }),
  home([-2800.7,35], [-2801.8,38.8,1.85,18.3,NaN,1], { s: 'col', c: 'w', rc: 'k', n: 5, sh: 1, e: 'pil', ch: 'R', cc: 'rb', y: 'h' }),
  home([-2692.1,112.7], [-2691,108.8,-1.3,10.8,NaN,1], { s: 'col', r: 'front', c: 'ch', c2: 'w', rc: 'd', n: 3, fl: 3, fh: 2.9, sh: 0, orn: 'one', p: { post: 'sq' }, dr: .1, ch: '' }),
  home([-2608.7,134.6], [-2607.7,130.8,-1.3,10.5,NaN,1], { s: 'geo', c: 'rb', rc: 'g', n: 3, sh: 0xece2c6, e: 'ped', ch: 'L', y: 's' }),
  home([-2588.3,141.5], [-2587.3,137.6,-1.33,11.7,NaN,1], { s: 'col', c: 'w', rc: 'g', n: 4, sh: 1, e: 'hood', dr: -.3, ch: 'R', cc: 'rb', y: 's' }),
  home([-2586.9,97.6], [-2587.9,101.5,1.83,11.8,NaN,1], { s: 'tud', fl: 2, c: 'db', rc: 'b', n: 4, ch: 'F.26', y: 'b' }),
]);
export const { CFG, SPOTS, ROWS, EXTRAS } = S;
export const HOPE = street('Hope Street', [1,0], [-2285,-2170], [
  home([-2265,222], [-2265,226,1.57,1.2,NaN,1], { s: 'sq', c: 'w', rc: 'g', n: 3, p: { post: 'sq' }, d: 'h1', ch: 'C.2', cc: 'rb' }),
  home([-2243.8,223.1], [-2243.8,227.1,1.58,1.9,NaN,1], { s: 'col', c: 'tr', rc: 'k', n: 4, sh: 1, e: 'pil', ch: 'R' }),
  home([-2231.7,225.7], [-2231.8,229.7,1.58,1,NaN,1], { s: 'bun', c: 'gg', rc: 'b', n: 2, p: { eng: 1, post: 'brick' }, d: 'g1', ch: 'L', cc: 'rb' }),
  home([-2216.2,223.1], [-2216.2,227.1,1.57,5.4,NaN,1], { s: 'sq', c: 'lv', rc: 'k', n: 3, pr: 0, sh: 1, d: '', g: [[-.2, .42, 'vent', .3]], p: undefined, e: 'none', dr: .22, ch: 'C.1', cc: 'rb', x: curved }),
  home([-2190.5,230.8], [-2190.4,234.8,1.56,1,NaN,1], { s: 'vic', r: 'hip', c: 'y', rc: 'k', n: 4, g: [[-.27, .36, 'one', .8]], p: { a: 0, b: .5, post: 'sq', d: 2 }, dr: -.02, ch: 'C.2', cc: 'rb', x: screen }),
]);
export const GARDEN = street('Garden Place', [1,0], [-2260,-2195], [
  home([-2240.8,123.7], [-2240.9,127.7,1.58,12.3,NaN,1], { s: 'col', r: 'side', c: 'cr', rc: 'k', n: 6, sh: 1, e: 'hood', ch: '' }),
  home([-2214.7,165.8], [-2214.7,161.8,-1.58,10.4,NaN,1], { s: 'ran', c: 'rb', rc: 'g', n: 4, sh: 0, e: 'hood', dr: .1, ch: 'C-.2' }),
]);
export const POGUE = street('Pogue Street', [0,1], [110,155], [
  home([-2641.6,129.5], [-2645.4,128.5,-2.89,9.5,NaN,1], { s: 'col', c: 'tn', rc: 'k', n: 5, sh: 0, g: [[-.26, .3, 'tri', .5], [.26, .3, 'tri', .5]], p: { a: -.12, b: .12, post: 'brick', pb: 'st', d: 1.8 }, dr: 0, ch: '', y: 's' }),
]);
export const GARDNER = street('Gardner Street', [0,1], [20,60], [
  home([-2781.5,39.5], [-2777.6,40.5,0.27,6.7,NaN,1], { s: 'col', r: 'front', c: 'w', rc: 'g', n: 2, sh: 0, orn: 'vent', e: 'hood', ch: 'R', cc: 'rb' }),
]);
