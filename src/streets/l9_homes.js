// Haywood Hall on New Bern Place, about 1800: white clapboard, five bays, black shutters, stone foundation, brick chimneys on both ends and a two-story porch on four thin columns in the middle of the south front.
// From a 2014 photograph, the measured plan and the 2025 aerial.
import { L9, M, W, K, OFF, sp } from './l9_parts.js';
export const CFG = OFF('Old houses (l9)');
const WH = 0xf4f3ee, ST = 0xb08d72, BR = 0x9a4a38, RF = 0x4a5056, SH = 0x23272a;
const haywood = L9([378.5, 1030], Math.PI / 2 + .04, .1, WH, { rc: RF, fr: [378.6, 1036] }, (d) => {
  d.y -= 1; const { k } = d, H = 6.3, F = -2.15, B = F - 10.5, X = d.L / 2, c = -.35; d.b(-X, X, -4, 0, B, F, ST, M.stone); d.b(-X - .05, X + .05, 0, H, B - .05, F + .05, WH, M.lap); for (const s of [-1, 1]) d.b(s * X - .12, s * X + .12, 0, H, F - .06, F + .12, WH);
  d.b(-X - .2, X + .2, H, H + .35, B - .35, F + .4, WH); k.gable(0, d.y + H + .35, 2 * X, 10.6, 2.5, F, RF, WH, { over: .45, axis: 0, m: M.shingle }); for (let i = 0; i < 26; i++) d.b(-X + .2 + i * (2 * X - .4) / 25 - .07, -X + .2 + i * (2 * X - .4) / 25 + .07, H + .05, H + .3, F + .4, F + .52, WH);
  const U = [-X + 1.75, -X + 4.35, X - 4.35, X - 1.75]; d.w(U, .85, 1.05, 1.95, F + .05, W, 3, 6, SH); d.w(U, 4, 1.05, 1.75, F + .05, W, 3, 5, SH); for (const u of U) d.b(u - .5, u + .5, -.95, -.35, F, F + .06, SH);
  // porch: brick-and-stone foot, two decks, four columns on each, low hipped roof
  const a = c - 2.75, b = c + 2.75, z = .1; d.b(a, b, -4, -.12, F, z, ST, M.stone); d.b(a + .4, b - .4, -1.3, -.4, z - .02, z + .04, SH); d.b(a - .1, b + .1, -.12, .05, F, z + .15, 0xd9d6cc); d.b(a - .05, b + .05, 2.95, 3.3, F, z + .1, WH); d.b(a - .05, b + .05, H - .15, H + .3, F, z + .1, WH); d.b(a + .05, b - .05, 3.3, 3.34, F, z, 0xb9bfc2); d.hi(a, b, F - 1, z + .1, H + .3, .75, RF, .3);
  for (const u of sp(a - .62, b + .62, 4)) { d.c(u, z - .2, .05, 2.95, .15, W, 10); d.c(u, z - .2, 3.3, H - .15, .14, W, 10); for (const y of [2.82, H - .28]) d.b(u - .2, u + .2, y, y + .13, z - .4, z, W); }
  for (const y of [.05, 3.34]) { const gap = y < 1 ? [[a + .1, c - .85], [c + .85, b - .1]] : [[a + .1, b - .1]]; for (const [p, q] of gap) d.b(p, q, y + .15, y + .85, z - .25, z - .17, WH); for (const s of [a + .05, b - .13]) d.b(s, s + .08, y + .15, y + .85, F, z - .2, WH); d.b(c - .75, c + .75, y, y + 2.55, F + .05, F + .14, W); d.b(c - .48, c + .48, y, y + 2.1, F + .14, F + .2, y < 1 ? 0x5b2f28 : 0x2f3a36); k.glass(c - .55, c + .55, d.y + y + 2.2, d.y + y + 2.48, F + .16, 'win', d.y + y + 1); d.b(c - .1, c + .1, y + 2.35, y + 2.7, -.95, -.75, 0x33302c); }
  d.st(c, z + .15, 1.7, 0xb9b0a2, 0, .3); d.w([c - 1.85, c + 1.85], .85, .9, 1.9, F + .05, W, 3, 6); d.w([c - 1.85, c + 1.85], 4, .9, 1.75, F + .05, W, 3, 5);
  // end chimneys, wide at the foot, and the windows beside them
  for (const s of [-1, 1]) { const x = s * (X + .45); d.b(x - .5, x + .5, -4, 3.4, B + 3.9, B + 6.7, BR, M.brick); d.b(x - .45, x + .45, 3.4, 9.9, B + 4.5, B + 6.1, BR, M.brick); d.b(x - .55, x + .55, 9.9, 10.15, B + 4.4, B + 6.2, 0x7c3b2e); d.side(s, (t) => { const m = d.D / 2 - 5.25 + F; for (const e of [-1, 1]) { const u = s * -(m) * 1 + e * 3.4; t.w([u], .85, .95, 1.95, .05, W, 3, 6); t.w([u], 4, .95, 1.75, .05, W, 3, 5); } }); }
  // back: low white-roofed addition and the kitchen ell toward Edenton Street
  d.b(-7.6, X - 1.2, -4, 4.2, B - 4.1, B, WH, M.lap, 0xe9ebea); d.b(-.6, 6.6, -4, 4.2, B - 12.4, B - 4.1, WH, M.lap, 0xe9ebea); d.side(2, (t) => { t.w([-5, -2.6], .9, 1, 1.8, .05, W, 2, 2); t.d(-.9, 0x3b4a42, .05, .95, W, 2.1); });
}, (d) => { d.b(-8.2, 8.2, -4, 6, -12.6, -2.1, WH, 0, RF); d.b(-7.8, 7.8, 6, 7.6, -10, -4.8, RF); });
export const CLEAR = [[381, 1041, 5]];
export const SPOTS = [haywood];
