// The few Glenwood Avenue places in Hayes Barton that are not homes: Raleigh Charter High School on its hill, and the lawn signs of the offices in old houses. Real names, plain lettering.
import { M, W, K, sg, stone, coping } from '../street_parts.js'; import { FE } from './village_parts.js'; import { hedge } from './person.js';
const TAN = 0xd8ceb6, BRK = 0x8c5545;
// brick-based lawn sign, read from both directions of the avenue
const monument = (t, bg, fg, wd = 2.6, h = 1.1, c = 0x8c4f40) => (k, y, T) => { const lo = Math.min(T(-wd / 2, 0), T(wd / 2, 0)); k.box(-wd / 2 - .1, wd / 2 + .1, lo - .4, y + .45, -.22, .22, c, M.brick); k.box(-wd / 2 - .16, wd / 2 + .16, y + .45, y + .54, -.28, .28, TAN, M.stone); for (const s of [-1, 1]) k.box(s * wd / 2 - .09, s * wd / 2 + .09, y + .5, y + .66 + h, -.12, .12, W); k.box(-wd / 2, wd / 2, y + .54, y + .56 + h, -.07, .07, W); for (const s of [1, -1]) k.flat([[-s * (wd / 2 - .1), y + .6, s * .08], [s * (wd / 2 - .1), y + .6, s * .08], [s * (wd / 2 - .1), y + .5 + h, s * .08], [-s * (wd / 2 - .1), y + .5 + h, s * .08]], { ...sg(t, bg, fg), box: 0 }, wd - .2, h - .1); hedge(k, -wd / 2 - .5, wd / 2 + .5, lo, -.35, .5, .5); };
const sign = (x, z, a, t, bg, fg, wd, h) => ({ xz: [x, z, a], solid: [[-1.2, 1.2, 0]], draw: monument(t, bg, fg, wd, h) });
export const SIGNS = [
  sign(-531, -1108, Math.PI, 'Hayes Barton\nAnimal Hospital', '#f4f0e2', '#2d4b3a', 3.2, 1.3),
  sign(-552, -1398, 0, 'DENTISTRY', '#f3f0e6', '#28323c', 2.2, .7),
  sign(-590, -676, 0, 'Raleigh Charter\nHigh School', '#23355a', '#f6f3ea', 3.6, 1.5),
];
export const SCHOOL = [
  // two brick storeys of 1961 on the hill west of the avenue, window bands with pale panels, flat roof and a thin canopy
  { at: [-625, -672], own: 1, c: BRK, m: M.brick, h: 8.2, st: 18, cw: 3.4, fh: 3.9, rc: 0x8b8a86, par: .3, fronts: [{ at: [-613, -671, FE], bays: [
    { w: 16, h: 8.2, c: BRK, m: M.brick, dep: 1, grid: [.9, -.7, 4, 3.2, 3.7, 0xd9d2c0, M.concrete], cap: stone(0xd6d0c0, .3) },
    { w: 11, h: 8.8, c: 0xcfc7b4, m: M.concrete, dep: 1, shop: { h: 2.9, k: 'lobby', f: K, n: 4, door: [1, 2] }, cap: coping(0xd6d0c0), sign: [['.', .5, 5.4, 9.4, 2.2, sg('Raleigh Charter\nHigh School', '#cfc7b4', '#23355a')]], add(k, { u0, u1, y }) { k.box(u0 + .4, u1 - .4, y + 3.15, y + 3.4, 0, 3.2, 0xe9e5da); for (const u of [u0 + .9, u1 - .9]) k.box(u - .09, u + .09, y - .6, y + 3.15, 2.8, 2.98, 0xe9e5da); } },
    { w: 16, h: 8.2, c: BRK, m: M.brick, dep: 1, grid: [.9, -.7, 4, 3.2, 3.7, 0xd9d2c0, M.concrete], cap: stone(0xd6d0c0, .3) } ] }] },
];
