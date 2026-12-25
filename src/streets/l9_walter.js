// The Sir Walter on Fayetteville Street: the ground floor under the arched windows. Granite piers with dark shopfronts between them, a carved belt above, and the wide marquee with its row of bulbs over the door. By eye from street photographs.
import { OFF } from './l9_parts.js';
export const CFG = OFF('Sir Walter street front (l9)');
const GR = 0xc3bfb6, ST = 0xdfd6c3, DK = 0x25282b, FR = 0x3a3733, L = 16.4, P = 4.215, Z = .55;
const draw = (k, y0) => { const y = y0, top = 4.35;
  k.box(-L, L, y - .8, y + top, 0, .2, DK); k.box(-L - .02, L + .02, y - .8, y + .5, .1, Z + .06, 0xa9a59c);
  const U = [-L]; for (let i = 1; i < 7; i++) U.push((i - 3.5) * P); U.push(L); // piers stand between the arches above
  U.forEach((u, i) => { const a = i ? i === 7 ? u - .9 : u - .5 : u, b = i ? i === 7 ? u : u + .5 : u + .9; k.box(a, b, y - .8, y + top - .7, .1, Z, GR); });
  k.box(-L, L, y + top - .75, y + top, .1, Z, GR); k.box(-L - .1, L + .1, y + top, y + top + .3, 0, Z + .15, ST); k.box(-L - .3, L + .3, y + top + .3, y + top + .55, 0, Z + .42, ST); for (let u = -L + .3; u < L; u += .62) k.quad(u, u + .3, y + top + .06, y + top + .25, Z + .17, 0xb9ae98);
  for (let i = 0; i < 7; i++) { const a = U[i] + (i ? .5 : .9), b = U[i + 1] - (i === 6 ? .9 : .5), w = b - a, door = i === 3, lo = door ? .02 : .52;
    k.glass(a, b, y + lo, y + 3.6, .24, i === 2 ? 'bar' : 'lobby', y - .1); k.box(a, b, y + 2.72, y + 2.84, .22, .36, FR); for (const t of door ? [0, .22, .5, .78, 1] : [0, .33, .67, 1]) { const u = a + .05 + (w - .1) * t; k.box(u - .05, u + .05, y + lo, y + 3.6, .22, .36, FR); } if (door) for (const s of [-1, 1]) k.box((a + b) / 2 + s * .16 - .03, (a + b) / 2 + s * .16 + .03, y + .9, y + 1.6, .36, .42, 0xc8a24c); else { k.box(a, b, y + .5, y + .6, .2, .4, FR); } }
  k.box(-P / 2 - .5, P / 2 + .5, y - .8, y + .03, .1, Z + .1, 0x8f8b83);
  // marquee
  const m = 4.6, z1 = 4.2, v = 3.3; k.box(-m, m, y + v, y + v + .75, Z, z1, 0x2c2a29, 0, 0x4a4846); k.box(-m - .08, m + .08, y + v + .68, y + v + .84, Z, z1 + .08, 0x6d5a3a); k.box(-m - .08, m + .08, y + v - .04, y + v + .06, Z, z1 + .08, 0x6d5a3a);
  k.B.style = 31; k.B.mat = 0; for (let u = -m + .25; u < m; u += .5) k.quad(u - .08, u + .08, y + v + .1, y + v + .26, z1 + .03, 0xffdf9a, 0, 31); k.B.style = 0; for (const s of [-1, 1]) k.bar([s * 3.8, y + v + .8, z1 - .3], [s * 3.8, y + 6.9, .1], .04, DK);
  k.sign(0, y + v + .46, 5.2, .42, { t: 'THE SIR WALTER', fg: '#f3e6c4', font: 'serif' }, z1 + .04); };
export const SPOTS = [];
export const EXTRAS = [{ xz: [42.65, 1622.3, -Math.PI / 2 + .0335], keep: 1, draw }];
export const CLEAR = [[48, 1608, 4.5], [48, 1621, 4.5], [48, 1627.5, 4.5], [48, 1634, 4.5]]; // two huge oaks stood in front of the door; the photographs show slim street trees
