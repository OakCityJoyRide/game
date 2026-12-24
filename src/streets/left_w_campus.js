// What was left around the campus: Nelson and Kilgore, the Bostian block, the health center's glass canopy, the steel frame at Witherspoon, a brick arts building on Pullen Road, and the small brick service buildings behind the halls and the Avent Ferry apartments.
// Nelson, Bostian, the canopy and the steel frame follow street photographs. Kilgore, Pullen Road and nearly all the service buildings stand behind trees or hedges and go by age, size and neighbors.
import { M, W, PAL, spots as street, shed, bldg, bays, walls } from './left_w_parts.js'; import { slabRoof, seq, tx } from './saunders_parts.js'; import { SPOTS as YB } from './yarbrough.js';
const RB = [0x96503f, M.brick], LM = 0xd8d0be, D = Math.PI / 180, gardner = YB.find((s) => s.at[0] === -2918 && s.at[1] === 301);
const pane = (k, u, y, w, h, n = 2) => { k.box(u - w / 2 - .1, u + w / 2 + .1, y - .1, y + h + .1, 0, .12, W); k.glass(u - w / 2, u + w / 2, y, y + h, .13, 'office', y); for (let i = 1; i < n; i++) k.box(u - w / 2 + w * i / n - .04, u - w / 2 + w * i / n + .04, y, y + h, .13, .17, W); k.box(u - w / 2, u + w / 2, y + h * .5 - .04, y + h * .5 + .04, .13, .17, W); k.box(u - w / 2 - .2, u + w / 2 + .2, y - .22, y - .1, 0, .2, LM); };
const steps = (w, h = .6) => (k, q) => { for (let i = 0; i < 4; i++) k.box(q.u - w / 2 - i * .1, q.u + w / 2 + i * .1, q.g(q.u) - 1, q.base + .05 - i * h / 4, 1.2 + i * .35, 1.55 + i * .35, 0xc4beb0, M.concrete); k.box(q.u - w / 2, q.u + w / 2, q.g(q.u) - 1, q.base + .05, 0, 1.2, 0xc4beb0, M.concrete); };
const doors = (w = 3.6, t) => (k, q) => { const y = q.base; k.box(q.u - w / 2 - .2, q.u + w / 2 + .2, y, y + 3.1, .1, .22, W); k.glass(q.u - w / 2, q.u + w / 2, y + .05, y + 2.9, .24, 'lobby', y); for (const s of [-.5, 0, .5]) k.box(q.u + s * w - .05, q.u + s * w + .05, y, y + 2.9, .24, .3, W); k.box(q.u - w / 2 - .6, q.u + w / 2 + .6, y + 3.1, y + 3.45, 0, 1.8, LM, M.concrete); if (t) k.sign(q.u, y + 4.1, t.length * .42, .6, { t, fg: '#efe8d6', font: 'slab' }, .16); };
// Nelson: almost blank upper brick with thin upright ribs, one pale band, one low row of white windows
const nelson = (k, q) => { const y = q.base; k.box(-q.L / 2, q.L / 2, y + 5.1, y + 5.45, 0, .12, LM, M.concrete); k.box(-q.L / 2, q.L / 2, q.top - .1, q.top + .7, -.3, .14, 0xc9bfa8, M.concrete); const n = Math.max(1, Math.floor((q.L - 1) / 3.1)); for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) * 3.1; pane(k, u, y + 5.75, 2, 1.5); if (i % 3 !== 1 && q.g(u) < y + 1.2) pane(k, u, y + 2, 1.7, 1.7); } const m = Math.max(1, Math.round(q.L / 6.2)); for (let i = 0; i <= m; i++) { const u = -q.L / 2 + .5 + (q.L - 1) * i / m; for (const s of [-.22, .22]) k.box(u + s - .09, u + s + .09, y + 8.2, q.top, 0, .2, 0x7d4033, M.brick); } };
const kilgore = (k, q) => { const n = Math.max(1, Math.round(q.L / 4.2)), s = q.L / n, y = q.base; for (let i = 0; i <= n; i++) { const u = -q.L / 2 + s * i; k.box(Math.max(-q.L / 2, u - .5), Math.min(q.L / 2, u + .5), y - 4, q.top + .2, 0, .4, ...RB); } for (let f = 0; f < 3; f++) for (let i = 0; i < n; i++) { const u = -q.L / 2 + s * (i + .5), v = y + f * 3.6; if (q.g(u) > v + .6) continue; k.box(u - s / 2 + .5, u + s / 2 - .5, v + .05, v + .95, 0, .16, 0xb9c4c0); pane(k, u, v + 1.1, s - 1.3, 1.8); } k.box(-q.L / 2, q.L / 2, q.top - .5, q.top + .6, 0, .5, LM, M.concrete); };
// Bostian: the ground floor stands open behind heavy brick piers, brick bands bridge from pier to pier
const bostian = (k, q) => { const n = Math.max(1, Math.round(q.L / 6)), s = q.L / n, y = q.base; k.quad(-q.L / 2, q.L / 2, y, y + 3.4, .04, 0x2a2320); for (let i = 0; i < n; i++) if (q.L > 10) k.glass(-q.L / 2 + s * (i + .5) - 1.4, -q.L / 2 + s * (i + .5) + 1.4, Math.max(y, q.g(-q.L / 2 + s * (i + .5))) + .1, y + 2.7, .07, 'lobby', y); for (let f = 0; f < 3; f++) { const v = y + 3.4 + f * 3.55; k.box(-q.L / 2, q.L / 2, v, v + 1.45, 0, .7, ...RB); k.quad(-q.L / 2 + .1, q.L / 2 - .1, v + 1.45, v + 3.55, .08, 0x2f3a42); for (let u = -q.L / 2 + 1; u < q.L / 2; u += 2) k.box(u - .05, u + .05, v + 1.45, v + 3.55, .08, .16, 0x5b4a40); } k.box(-q.L / 2, q.L / 2, q.top - .3, q.top + .9, -.2, .7, ...RB); for (let i = 0; i <= n; i++) { const u = -q.L / 2 + .7 + (q.L - 1.4) * i / n; k.box(u - .7, u + .7, Math.min(y, q.g(u)) - 1, q.top + .9, 0, 1, ...RB); } };
const canopy = { at: [-3215.3, 615.1], own: 1, h: 0, par: 0, hvac: 0, yard: 0, fronts: [{ at: [-3213.65, 611.45, -66 * D], flat: 1, bays: [] }], add(k, e) { const y = e.base, a = -5.2, b = 5.2; k.box(a, b, y - 1, y + .08, -7.8, 0, 0xb9b3a6, M.concrete); k.box(a, a + .5, y, y + 5.4, -7.8, -4.2, 0x8f979b, M.seam); k.box(a + .5, b, y, y + 4.2, -7.8, -7.3, 0x3a4046); k.glass(a + .8, b - .4, y + .1, y + 3.9, -7.28, 'lobby', y); for (let u = a + 2.2; u < b; u += 1.9) k.box(u - .05, u + .05, y, y + 4.2, -7.28, -7.2, 0xdfe2e2); for (const u of [a + .5, b - .5]) for (const z of [-.5, -4]) k.cyl(u, y, z, .14, .14, 4.6 - z * .06, 0xe4e7e8, 10); for (let i = 0; i <= 5; i++) { const u = a + (b - a) * i / 5; k.bar([u, y + 5.35, -7.6], [u, y + 4.65, .4], .09, 0xe4e7e8); } k.poly([[a, y + 4.75, .5], [b, y + 4.75, .5], [b, y + 5.5, -7.8], [a, y + 5.5, -7.8]], 0xa9cdd2); k.poly([[a, y + 5.46, -7.8], [b, y + 5.46, -7.8], [b, y + 4.71, .5], [a, y + 4.71, .5]], 0x93b6bc); k.box(a - .1, b + .1, y + 4.5, y + 4.8, .4, .6, 0xe4e7e8); } };
// an open white steel frame, four bays wide and four high, against the student center
const frame = { at: [-3139.7, 551.9], own: 1, h: 0, par: 0, hvac: 0, yard: 0, fronts: [{ at: [-3141.1, 551.25, -156 * D], flat: 1, bays: [] }], add(k, e) { const y = e.base, c = 0xeef0ee, L = 20, H = 15; k.box(-L / 2, L / 2, y - 1.2, y + .5, -3, 0, ...RB); for (const z of [-.2, -2.8]) for (let i = 0; i <= 4; i++) { const u = -L / 2 + .2 + (L - .4) * i / 4; k.box(u - .15, u + .15, y, y + H, z - .15, z + .15, c); } for (let f = 1; f <= 4; f++) { const v = y + H * f / 4; for (const z of [-.2, -2.8]) k.box(-L / 2, L / 2, v - .3, v, z - .12, z + .12, c); for (let i = 0; i <= 4; i++) { const u = -L / 2 + .2 + (L - .4) * i / 4; k.box(u - .1, u + .1, v - .26, v - .04, -2.8, -.2, c); } for (const h of [-1.2, -2.2, -3.2]) k.box(-L / 2, L / 2, v + h - .04, v + h + .04, -.24, -.16, 0xc9cfd0); } } };
const arts = (k, q) => { if (q.L < 8) return; const n = Math.max(1, Math.round((q.L - 2) / 5)); for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) * 5, y = Math.max(q.base, q.g(u) + .1); if (q.top - y > 3.4) { k.box(u - 1.7, u + 1.7, y + .5, y + 3.2, 0, .1, 0x33383c); k.glass(u - 1.6, u + 1.6, y + .6, y + 3.1, .12, 'gallery', y); for (const s of [-.53, .53]) k.box(u + s - .04, u + s + .04, y + .6, y + 3.1, .12, .17, 0x33383c); } } k.box(-q.L / 2, q.L / 2, q.top - .9, q.top + .3, 0, .16, 0x5f666b, M.seam); };
const tower = (at, h, f, cab) => bldg(at, h, RB, (k, q) => { k.box(-q.L / 2, q.L / 2, q.top - .3, q.top + .5, -.2, .14, LM, M.concrete); if (cab) { k.glass(-q.L / 2 + .3, q.L / 2 - .3, q.top - 2.6, q.top - .6, .05, 'office', q.y); } else if (q.L > 5) for (let i = 0; i < 3; i++) k.box(-1, 1, q.base + 3.2 + i * .5, q.base + 3.45 + i * .5, 0, .08, 0x6b6f72); }, { st: 0, hvac: 0, min: 2, feats: [[f, (k, q) => { k.box(q.u - .7, q.u + .7, q.y - .2, q.y + 2.3, 0, .1, 0x5a6066); k.glow(q.u, q.y + 2.6, .15, .3, .2, .12, 0xfff0c8); }]] });
const S = street('Thurman Drive', [1,0], [-3420,-3220], [
  shed([-3412.6,443.7], [-3410.9,440,-1.15,4], { c: 'rb', r: 'flat', rc: 'l', d: 'roll', dn: 2, h: 3.6, dc: 0x6b7278, gl: 0 }),
  shed([-3367.2,336.8], [-3365.6,333.1,-1.15,2.2], { c: 'ob', r: 'flat', rc: 'l', d: 'roll', dn: 3, h: 4, dc: 0x6b7278, gl: 0 }),
  shed([-3236.7,403.9], [-3235.1,400.2,-1.15,24.9], { c: 'rb', r: 'side', rc: 'g', d: 'man', h: 3, dc: 0x4a5258 }),
  shed([-3225.3,383.2], [-3223.6,379.6,-1.14,1.3], { c: 'rb', r: 'side', rc: 'g', d: 'roll', dn: 4, h: 3, dc: 0xb9bfc2, gl: 0 }),
  shed([-3052.9,468.5], [-3054.2,464.7,-1.91,4], { c: 'rb', r: 'flat', rc: 'l', d: 'roll', dn: 2, h: 3.4, dc: 0x5a6066, gl: 0 }),
]);
export const { CFG, SPOTS, ROWS, EXTRAS } = S;
export const BROOKS = street('Brooks Avenue', [0,1], [140,260], [
  bldg([-3070.7, 181.8], 18.3, RB, nelson, { st: 0, feats: [[[-3046.2, 208.3, 15 * D], seq(steps(5), doors(4.4, 'NELSON HALL'))]] }),
  shed([-3035.7,236.4], [-3034.7,232.6,-1.3,1.7], { c: 'rb', r: 'flat', rc: 'l', d: 'roll', dn: 2, h: 3.8, dc: 0x5a6066, gl: 0 }),
]);
export const PILLS = street('Pillsbury Circle', [1,0], [-3010,-2880], [
  bldg([-2976.8, 196.4], 11.3, RB, kilgore, { st: 0, min: 6, feats: [[[-2978, 200, 105 * D], seq(steps(4.4), doors(4, 'KILGORE HALL'))]] }),
  { ...gardner, at: [-2917.4, 330] },
  bldg([-2875.6, 300], 14.1, RB, bostian, { st: 0, min: 5 }),
  shed([-2971.1,240], [-2974.9,241.3,2.8,4], { c: 'rb', r: 'flat', rc: 'l', d: 'man', h: 3.4, dc: 0x4a5258 }),
]);
export const WALK = street('Hillsborough Street', [1,0], [-2362,-2358], [
  bldg([-2360.3, 367.2], 6.5, RB, (k, q) => { k.box(-q.L / 2, q.L / 2, q.top - .3, q.top + .6, -.2, .12, LM, M.concrete); const n = Math.max(1, Math.round(q.L / 4)); for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) * 4; pane(k, u, q.base + 3.6, 1.7, 1.6); if (i !== n >> 1) pane(k, u, q.base + .7, 1.7, 1.7); } }, { st: 0, hvac: 0, feats: [[[-2359.3, 364.2, -72 * D], (k, q) => { k.box(-.7, .7, q.y, q.y + 2.3, .1, .2, 0x4a2f28); k.box(-1.1, 1.1, q.y + 2.5, q.y + 2.75, 0, 1.2, LM, M.concrete); }]] }),
]);
export const SULLIVAN = street('Sullivan Drive', [1,0], [-3565,-3480], [
  shed([-3559.1,614.1], [-3557.3,610.5,-1.11,4], { c: 'rb', r: 'side', rc: 'g', d: 'man', dx: -.2, h: 3, dc: 0x33404a }),
  shed([-3553.8,593.6], [-3549.8,593.2,-0.09,26], { c: 'rb', r: 'side', rc: 'g', d: 'man', dx: -.1, h: 3.8, dc: 0x33404a }),
  shed([-3546,625.1], [-3544.1,621.6,-1.07,4], { c: 'tn', r: 'front', rc: 'b', d: 'roll', dn: 1, h: 2.8 }),
  shed([-3539.3,610.1], [-3537.4,606.5,-1.08,26], { c: 'g', r: 'side', rc: 'k', d: 'barn', h: 2.6 }),
  shed([-3526.7,633.1], [-3524.9,629.6,-1.09,4], { c: 'rb', r: 'side', rc: 'b', d: 'man', dx: .15, h: 3.6, dc: 0x3f5a48 }),
  shed([-3493.5,653.3], [-3491.7,649.7,-1.1,4], { c: 'rb', r: 'side', rc: 'g', d: 'man', dx: -.12, h: 4.2, rise: 3, dc: 0x33404a, x: (k, e) => { for (const s of [-.43, -.22, .06, .2, .43]) k.win(e.u + s * e.w, e.y + 1, 1.2, 1.5, { f: W, z: e.z, nx: 2 }); } }),
  shed([-3486.5,634.2], [-3484.9,630.6,-1.16,26], { c: 'sl', r: 'front', rc: 'k', d: 'barn', h: 2.6 }),
]);
export const ALLEN = street('Dan Allen Drive', [0,1], [735,1025], [
  shed([-3379,742.5], [-3382,745.3,2.39,26], { c: 'rb', r: 'side', rc: 'g', d: 'roll', dn: 3, h: 4.4, dc: 0x6b7278, gl: 0 }),
  shed([-3418.9,815], [-3422.5,813.1,-2.66,26], { c: 'rb', r: 'side', rc: 'g', d: 'man', dx: .1, h: 3.2, dc: 0x33404a }),
  shed([-3503,1022.2], [-3501.2,1018.7,-1.09,4], { c: 'gb', r: 'side', rc: 'm', d: 'roll', dn: 6, h: 4, rise: 1.6, dc: 0x5f6b58, gl: 0 }),
  shed([-3321.7,783.4], [-3325.2,781.5,-2.66,4], { c: 'rb', r: 'flat', rc: 'l', d: 'roll', dn: 7, h: 3.8, dc: 0xb9bfc2, gl: 0 }),
  shed([-3892.9,862.7], [-3896,860.2,-2.45,26], { c: 'rb', r: 'side', rc: 'g', d: 'roll', dn: 3, h: 4, dc: 0x5a6066, gl: 0 }),
  shed([-3682.6,899.7], [-3684.4,903.2,2.04,25.8], { c: 'rb', r: 'hip', rc: 'k', d: 'barn', h: 2.6, dc: 0x4a5258 }),
  shed([-3662.8,861.6], [-3661.2,858.4,-1.1,26], { c: 'rb', r: 'side', rc: 'k', d: 'man', h: 2.6 }),
  shed([-3650.4,901], [-3652.3,904.5,2.05,26], { c: 'rb', r: 'hip', rc: 'k', d: 'man', h: 3.4, dc: 0x33404a }),
  shed([-3363.1,987], [-3362,984.9,-1.08,21.9], { c: 'rb', r: 'flat', rc: 'l', d: 'open', h: 2.6, t: 0x5a6066 }),
  canopy,
]);
export const CATES = street('Cates Avenue', [1,0], [-3150,-2980], [
  frame,
  shed([-3115.3,629], [-3113.6,625.4,-1.14,26], { c: 'rb', r: 'flat', rc: 'l', d: 'man', h: 2.7, dc: 0x5a6066 }),
  shed([-2979.5,760], [-2979.5,756,-1.57,4], { c: 'rb', r: 'hip', rc: 'g', d: 'man', h: 2.7, dc: 0x4a5258 }),
  shed([-2809,872.1], [-2812.7,870.5,-2.72,12.7], { c: 'rb', r: 'flat', rc: 'l', d: 'roll', dn: 4, h: 4.6, dc: 0x6b7278, gl: 0 }),
  shed([-2646.1,806.4], [-2649.7,804.7,-2.69,26], { c: 'rb', r: 'hip', rc: 'g', d: 'roll', dn: 3, h: 3.6, rise: 2, dc: 0x33404a }),
]);
export const PULLEN = street('Pullen Road', [0,1], [545,590], [
  shed([-2300.3,682.5], [-2299,678.7,-1.24,4], { c: 'rb', r: 'flat', rc: 'l', d: 'man', h: 4, dc: 0x33404a }),
  bldg([-2060.6, 565.5], 6.4, RB, arts, { st: 0, feats: [[[-2071.8, 551.45, -147 * D], (k, q) => { k.box(-3.2, 3.2, q.y, q.y + 3.6, .1, .3, 0x33383c); k.glass(-3, 3, q.y + .05, q.y + 3.4, .32, 'gallery', q.y); for (const s of [-1.5, 0, 1.5]) k.box(s - .06, s + .06, q.y, q.y + 3.4, .32, .4, 0x33383c); slabRoof(2.6, 3.7, 0x5f666b, { L: 9, posts: 3 })(k, q); }]] }),
]);
export const AVENT = street('Avent Ferry Road', [1,0], [-3900,-3100], [
  shed([-3363.5,1144.9], [-3360,1146.9,0.51,26], { c: 'rb', r: 'hip', rc: 'b', d: 'man', h: 2.7 }),
  shed([-3232.4,1176.8], [-3235.9,1174.9,-2.65,4], { c: 'rb', r: 'side', rc: 'b', d: 'roll', dn: 2, h: 3 }),
  shed([-3103.8,1180.8], [-3102.4,1177,-1.22,4], { c: 'rb', r: 'flat', rc: 'l', d: 'roll', dn: 3, h: 4.6, dc: 0x5a6066, gl: 0 }),
  tower([-3223.7, 1191.3], 8.1, [-3225.95, 1194.05, 25 * D]),
  shed([-3898.9,1755.2], [-3896.7,1752.3,-0.91,4], { c: 'tn', r: 'side', rc: 'b', d: 'roll', dn: 4, h: 3 }),
  shed([-3785.7,1634.7], [-3782.6,1637.1,0.66,26], { c: 'cr', r: 'hip', rc: 'b', d: 'man', h: 2.7, dc: 0x33404a }),
]);
export const VARS = street('Varsity Drive', [0,1], [1290,1640], [
  shed([-4046,1309.9], [-4049.6,1308.3,-2.71,26], { c: 'rb', r: 'flat', rc: 'l', d: 'man', h: 2.7, dc: 0x5a6066 }),
  shed([-4018.4,1387.6], [-4018.5,1388,1.87,26], { c: 'rb', r: 'flat', rc: 'l', d: 'roll', dn: 5, h: 4.4, dc: 0xb9bfc2 }),
  shed([-3987.1,1295.3], [-3987.4,1295.2,-2.8,4], { c: 'tb', r: 'flat', rc: 'l', d: 'roll', dn: 3, h: 4.8, dc: 0x33404a }),
  shed([-3948.5,1393.5], [-3944.6,1393.5,-0.01,26], { c: 'rb', r: 'side', rc: 'k', d: 'man', dx: -.15, h: 3.4, dc: 0x33404a }),
  shed([-3983.3,1261.3], [-3979.4,1260.2,-0.29,9.4], { c: 'bf', r: 'hip', rc: 'b', d: 'man', dx: -.1, h: 3.6, dc: 0x3f5a48 }),
  shed([-3803.3,1490], [-3806.8,1491.7,2.69,26], { c: 'rb', r: 'hip', rc: 'b', d: 'man', h: 3.4, dc: 0x33404a }),
  shed([-3494.7,1631.5], [-3498.6,1632.5,2.9,4], { c: 'gb', r: 'side', rc: 'm', d: 'roll', dn: 3, h: 3, dc: 0x5a6066, gl: 0 }),
  shed([-3392,1629.3], [-3392.9,1625.4,-1.8,4], { c: 'bf', r: 'flat', rc: 'l', d: 'roll', dn: 7, h: 3.6, dc: 0x6b7278, gl: 0 }),
  shed([-3287.1,1478.6], [-3287.3,1474.6,-1.62,26], { c: 'rb', r: 'side', rc: 'm', d: 'roll', dn: 6, h: 4, rise: 2.4, dc: 0xb9bfc2, gl: 0 }),
  shed([-3190.7,1373.1], [-3193,1376.4,2.18,26], { c: 'gb', r: 'flat', rc: 'l', d: 'roll', dn: 3, h: 3.6, dc: 0x5a6066, gl: 0 }),
  shed([-2964.9,1330.3], [-2968.8,1330.6,3.05,4.1], { c: 'rb', r: 'hip', rc: 'k', d: 'man', h: 3.4, rise: 2, dc: 0x33404a }),
  tower([-3345, 1390.2], 7, [-3345.4, 1387.75, -96 * D]),
]);
