// Jaycee Park off Wade Avenue: the sand volleyball courts (which the map draws as a soccer field), their nets, shade huts and lights, and the playground's lime shades on blue ground. From the 2025 aerial and street photos.
import { cfg, vnet, vcourt, nop, sail, play, wire, bench, put, shelter, SAND, Q, box4, picnic } from './g10_parts.js'; import { tower } from './g10_field.js'; import { open } from './corridor_parts.js';
export const CFG = cfg(3);
const NET = [[-2064.5, -956], [-2052, -956], [-2037.5, -956], [-2024, -956], [-2024.6, -986.5], [-2011.6, -986.5]], BLK = [[-2072.5, -971.5], [-2012, -970.5], [-2012, -935], [-2072.5, -934.5]], NE = [[-2032, -1001], [-2003.5, -1000], [-2003.5, -972.5], [-2031, -972.5]];
export const SPOTS = [open([-2045.7, -968.1], '', { c: 0x8b9298, hip: 0, h: 2.5, rise: .8, over: .4, pc: 0x8a6440 })], ROWS = [];
export const EXTRAS = [...NET.map(([x, z]) => vnet(x, z, 0)), nop(-2070, -953), nop(-2015, -953), nop(-2031, -986), nop(-2004, -986), nop(-2073, -953), nop(-2012, -953),
  shelter(-2046, -938.4, 0, 4.4, 3, { c: 0x8b9298, h: 2.3, tables: 0, open: 1 }), tower(-2058.2, -953, 0, { H: 11 }), tower(-2030.8, -953, 0, { H: 11 }), tower(-2018, -999, Q, { H: 11 }),
  ...wire([[-2073, -972], [-2052, -972]], { h: 1.2, c: 0x6d5238 }), ...wire([[-2040, -971.6], [-2034, -971.6]], { h: 1.2, c: 0x6d5238 }),
  ...[-2068, -2060, -2034, -2026].map((x) => put(x, -973.6, Math.PI / 2, (k, y) => bench(k, 0, y, 0), 1)),
  vnet(-4032.5, 463.9, -.295, { c: 0x55595c }), vnet(-5588.7, 3028.8, 1.86), vnet(-5585, 3015.9, -1.29), vnet(275.9, -54.1, .02), vnet(-5119.7, -3165.8, -.42), // other sand courts around town
  sail(-2122.5, -986.6, .25, 6.4, 0xb6dc3c), sail(-2103.6, -981.6, -.2, 6.4, 0xb6dc3c), play(-2111, -986.5, .1, [0x2f5aa8, 0x3f8f52, 0x2f6bc0, 0xb6dc3c], { big: 1 })];
export const PAINT = [[SAND, BLK, 0, { edge: '#c9b98c', ew: .5 }], [SAND, NE, 0, { edge: '#c9b98c', ew: .5 }], ...NET.flatMap(([x, z]) => vcourt(x, z, 0)), ['#5f8fc0', [[-2127, -992], [-2094, -991.5], [-2094, -979], [-2127, -979]], 0, { edge: '#cdc7ba', ew: .8 }]];
export const CLEAR = [[-2061, -962, 13], [-2045, -953, 15], [-2026, -955, 14], [-2018, -987, 15], [-2111, -985.5, 9], [-2122, -986, 6], [-2100, -985, 6]];
