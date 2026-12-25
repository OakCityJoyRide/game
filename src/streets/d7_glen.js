// Glenwood South and North West Street, second pass: the cream parking wing north of West at North. By eye from 2018-2026 street photographs.
import { OFF, M, xz } from './d7_parts.js';
export const CFG = OFF('Glenwood South'), ROWS = [], SPOTS = [];
const CR = 0xe2dcc8, DK = 0x2b2e32, RED = 0xc2404a;
export const EXTRAS = [
  // parking wing: shop glass and red cloths at the corner, open decks behind
  xz(-473.4, 512.3, .04, (k, y, T) => { const t = T(-32, 10) + 12.6, Y = t - 6.2; k.box(-31.9, 31.9, y - 7, t, -10.8, 11.6, CR, M.block, 0x9b9890); for (const v of [-10.8, 11.2]) k.box(-32, 32, t, t + .9, v - .1, v + .3, CR); for (const u of [-31.9, 31.5]) k.box(u - .1, u + .4, t, t + .9, -10.6, 11.2, CR);
    const face = (u0, v0, a, L, n, shop, g) => { const c = Math.cos(.04), s = Math.sin(.04); k.at(-473.4 + u0 * c - v0 * s, 512.3 + u0 * s + v0 * c, .04 + a); for (let i = 0; i <= n; i++) { const u = -L / 2 + L * i / n; k.box(u - .5, u + .5, y - 6, t + .5, 0, .35, 0xe9e4d2); k.box(u - .16, u + .16, Y + .4, Y + 5, .35, .4, 0xa3402f); }
      for (let i = 0; i < n; i++) { const u = -L / 2 + L * (i + .5) / n, e = L / n / 2 - .75, b = Math.max(g(u - e), g(u + e)) + .1; if (shop(i)) { k.glass(u - e, u + e, b + .3, b + 3.2, .06, 'cafe', b); k.box(u - e, u + e, b, b + .3, 0, .12, 0xf0ebda); k.box(u - e, u + e, b + 3.2, b + 4, 0, .12, 0xf0ebda); if (Y - b > 4.6) k.quad(u - e, u + e, b + 4, Y + .3, .06, 0x6f98b4, 0, 29); for (const f of [-.33, .33]) k.box(u + f * e - .05, u + f * e + .05, b, Y + .3, .06, .14, 0x5a6a70); for (const f of [-.5, .5]) { const m = u + f * e, w = e * .46, p = [[m - w, Y, 1.9], [m + w, Y, 1.9], [m + w, Y + 5, .1], [m - w, Y + 5, .1]]; k.poly(p, RED); k.poly(p.slice().reverse(), RED); } }
        else { for (const v of [.2, 3.3]) { k.box(u - e, u + e, Y + v, Y + v + 1.7, 0, .05, 0x16181a); for (const h of [.5, .95]) k.box(u - e, u + e, Y + v + h, Y + v + h + .06, .05, .1, 0x8a8f90); } if (i % 3 === 1 && Y - b > 3) k.box(u - 2, u + 2, b, b + 2.9, 0, .06, 0x8d9294, M.corrugated); else if (i % 3 === 2 && Y - b > 3) k.box(u - .55, u + .55, b, b + 2.2, 0, .06, DK); } } };
    face(-31.9, .4, Math.PI / 2, 22, 3, () => 1, (u) => T(-32.4, u + .4)); face(0, -10.8, Math.PI, 63.8, 8, (i) => i === 7, (u) => T(-u, -11.2)); face(31.9, .4, -Math.PI / 2, 22, 3, () => 0, (u) => T(32.4, .4 - u)); }, [-10.8, -6, 0, 6, 11].map((v) => [-31.9, 31.9, v])),
];
