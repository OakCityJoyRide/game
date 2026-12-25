import { TREES_OFF } from './treesoff.js';
import { VISTAS, GONE } from './vistas.js';
import { linkStreets, widthAt } from './links.js'; import { Freeway } from './freeway.js';
import { openingWidths, setOpenings, noseAt, gapAt, openY, openUV } from './openings.js'; import { setLoops, setSlips, setCorners, setScraps, cornerAt } from './corners.js'; import { setGores, setRibbons, goreAt } from './gores.js'; import { setTunnels, joinTunnels, tunnelAt } from './tunnel.js'; import { easeLots } from './lots.js'; import { nearDeck, gradeDecks, setDecks, deckAt, deckClear, deckYoung } from './decks.js';
import { tuneRoads, tuneRings, medians, slabAt, ringAt } from './corridor.js';
// The map as queryable data. Runs on the main thread (physics, AI, HUD) and in the mesh workers.
import { FRONT } from './buildings.js'; import { ALL as STREETS } from './streets/index.js';
// Axes: x east, y up, z south, metres. Lateral road offset u is positive to the right of travel A->B.
export const CLS = { MOTORWAY: 0, TRUNK: 1, PRIMARY: 2, SECONDARY: 3, TERTIARY: 4, LOCAL: 5, RAMP: 6, LINK: 7, SERVICE: 8, RAIL: 9, PATH: 10 };
export const BK = { house: 0, row: 1, strip: 2, office: 3, tower: 4, warehouse: 5, brick: 6, church: 7, shed: 8, deck: 9, canopy: 10, greenhouse: 11, hospital: 12, apart: 13, civic: 14 };
export const VS = 1.6; // hills are drawn 1.6x taller than life: true-scale slopes look flat from a chase camera
export const RC = 32, BC = 48; // spatial hash cell sizes
export const hash = (n) => { n = Math.imul(n ^ (n >>> 15), 0x2c1b3c6d); n = Math.imul(n ^ (n >>> 12), 0x297a2d39); return ((n ^ (n >>> 15)) >>> 0) / 4294967296; };

function csr(nCells, visit) { // two-pass bucket fill
  const start = new Uint32Array(nCells + 1);
  visit((c) => { start[c + 1]++; });
  for (let i = 0; i < nCells; i++) start[i + 1] += start[i];
  const items = new Uint32Array(start[nCells]), fill = start.slice();
  visit((c, v) => { items[fill[c]++] = v; });
  return { start, items };
}

// Lawyers, doctors and small partnerships trade under their own names. Those are private people, so their signs only say what they do
const DOC = /\bM\.?D\.?$|\bD\.?D\.?S\b|\bDMD\b|\bDrs?\.? [A-Z]/, LAW = /\blaw (office|firm|group)|\blaw offices\b|attorney|\bPLLC\b|\bP\.?A\.?$/i;
export const plainName = (n, k) => { if (!n || /State Farm|Haywood House|School of Law|\bPope House/i.test(n)) return n; if (/architect/i.test(n)) return LAW.test(n) ? 'Architects' : n; if (/chiropra/i.test(n) && DOC.test(n)) return 'Chiropractor'; if (DOC.test(n)) return 'Doctor\u2019s Office'; return LAW.test(n) ? 'Law Office' : n; };
export class World {
  constructor(D, R = null) { // R: the slow steps done ahead of time (ready.js)
    this.R = R; this.D = D; const t = D.meta.terr; if (!t.vs) { t.vs = VS; t.q *= VS; for (const l of D.meta.lakes) l.y *= VS; } this.t = t;
    this.x0 = t.x0; this.z0 = t.z0; this.ncx = t.ncx; this.ncz = t.ncz; this.ch = t.ch; this.W = t.ncx * t.ch; this.H = t.ncz * t.ch;
    if (!D.meta.plain) { D.meta.plain = 1; for (const p of D.meta.poi) p[0] = plainName(p[0], p[1]); D.meta.strs = D.meta.strs.map((s) => plainName(s)); } // before anything reads a name
    this.strs = D.meta.strs;
    gradeDecks(this); setTunnels(this); this._roads(); this._bridgeWalks(); medians(this); this._meet(); linkStreets(this); this._miter(); this._centers(); this._walkZones(); this._twist(); this.mo0 = this.mo.slice(); setOpenings(this); setGores(this); { const t0 = performance.now(); setRibbons(this); this.ribbonMs = performance.now() - t0; } this._shave(); this._buildings(); setDecks(this); { const t0 = performance.now(); setLoops(this); setSlips(this); setCorners(this); setScraps(this); this.cornMs = performance.now() - t0; } /* after the ground is trimmed: corners take their heights from the driven surface */ this._dups(); { const t0 = performance.now(); this._pads(); this.padMs = performance.now() - t0; } joinTunnels(this); this.fw = new Freeway(this, VS); this._trees(); this._bounds(); this._lakes(); this.R = null;
  }
  // ---- terrain -------------------------------------------------------------
  terrain(x, z) {
    const t = this.t, T = this.D.terr; let fx = (x - t.x0) / t.cell, fz = (z - t.z0) / t.cell;
    fx = Math.max(0, Math.min(t.w - 1.001, fx)); fz = Math.max(0, Math.min(t.h - 1.001, fz));
    const i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, p = j * t.w + i, a = T[p], b = T[p + 1], c = T[p + t.w], d = T[p + t.w + 1];
    // same triangle split as the mesh: diagonal from (1,0) to (0,1)
    return (u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v)) * t.q;
  }
  // ---- roads ---------------------------------------------------------------
  _roads() {
    const D = this.D, n = D.rn.length; this.nE = n;
    this.eo = new Uint32Array(n + 1); for (let i = 0; i < n; i++) this.eo[i + 1] = this.eo[i] + D.rn[i];
    const N = this.eo[n]; this.nP = N;
    const X = this.px = new Float32Array(N), Z = this.pz = new Float32Array(N), Y = this.py = new Float32Array(N), S = this.ps = new Float32Array(N);
    this.pe = new Uint16Array(N);
    for (let i = 0; i < N; i++) { X[i] = D.rx[i] / 20; Z[i] = D.rz[i] / 20; Y[i] = D.ry[i] / 50 * VS; }
    tuneRoads(this, X, Z); tuneRings(this, X, Y, Z); this.len = new Float32Array(n); this.hw = new Float32Array(n);
    this.nNode = D.nx.length; const deg = new Uint32Array(this.nNode + 1);
    for (let e = 0; e < n; e++) {
      let s = 0; for (let i = this.eo[e]; i < this.eo[e + 1]; i++) { if (i > this.eo[e]) s += Math.hypot(X[i] - X[i - 1], Z[i] - Z[i - 1]); S[i] = s; this.pe[i] = e; }
      this.len[e] = s; this.hw[e] = this.sig.get(e)?.hw ?? this.ringE.get(e) ?? D.rw[e] / 100; if (D.rc[e] <= 7) { deg[D.ra[e]]++; deg[D.rb[e]]++; }
    }
    openingWidths(this); this.deg = deg;
    // node -> incident street ends, coded edge*2+end
    this.inc = csr(this.nNode, (put) => { for (let e = 0; e < n; e++) if (D.rc[e] <= 7) { put(D.ra[e], e * 2); put(D.rb[e], e * 2 + 1); } });
    // segment hash
    const gw = this.rgw = Math.ceil(this.W / RC), gh = this.rgh = Math.ceil(this.H / RC);
    this.rg = csr(gw * gh, (put) => {
      for (let e = 0; e < n; e++) { const r = this.hw[e] + 1.5; for (let i = this.eo[e]; i < this.eo[e + 1] - 1; i++) {
        const i0 = Math.max(0, ((Math.min(X[i], X[i + 1]) - r - this.x0) / RC) | 0), i1 = Math.min(gw - 1, ((Math.max(X[i], X[i + 1]) + r - this.x0) / RC) | 0);
        const j0 = Math.max(0, ((Math.min(Z[i], Z[i + 1]) - r - this.z0) / RC) | 0), j1 = Math.min(gh - 1, ((Math.max(Z[i], Z[i + 1]) + r - this.z0) / RC) | 0);
        for (let j = j0; j <= j1; j++) for (let k = i0; k <= i1; k++) put(j * gw + k, i);
      } }
    });
  }
  // Where a street runs under the edge of a higher one at a junction, lift it to meet the other, easing off along the street, so the pavement is one surface
  _meet() {
    const D = this.D, Y = this.py, S = this.ps, X = this.px, Z = this.pz; this.met = 0; const up = new Map();
    for (let e = 0; e < this.nE; e++) { if (D.rc[e] > 7 || D.rfl[e] & 1) continue; const L = this.len[e], a = this.eo[e], b = this.eo[e + 1]; for (let i = a; i < b; i++) { if (S[i] > 22 && L - S[i] > 22) continue; let d = 0; this.segsAt(X[i], Z[i], (s, e2, f) => { if (e2 === e || D.rc[e2] > 7 || D.rfl[e2] & 1 || f <= 0 || f >= 1) return; const q = Y[s] + (Y[s + 1] - Y[s]) * f - Y[i]; if (q > .06 && q < 1.6 && q > d) d = q; }, 1.5); if (d) up.set(i, d); } }
    const add = new Map(); for (const [i, d] of up) { const e = this.pe[i]; for (let k = this.eo[e]; k < this.eo[e + 1]; k++) { const w = d - Math.abs(S[k] - S[i]) * .07; if (w > (add.get(k) || 0)) add.set(k, w); } } for (const [k, w] of add) { Y[k] += w; this.met++; }
  }
  // Streets are level from side to side, but one that meets a street running up a hill has to twist to it: its two corners take the height of the
  // bigger street there, and the tilt eases out over the next few metres. tw: per street end [reach, ease, rise per metre to the right, to the left]
  // a sidewalk on a street's bridge is level with the street, not on a deck of its own a meter below
  _bridgeWalks() { const D = this.D; this.walksUp = 0; for (let e = 0; e < this.nE; e++) { if (D.rc[e] !== 10 || !(D.rfl[e] & 1)) continue; for (let i = this.eo[e]; i < this.eo[e + 1]; i++) { let g = 4, y = 0; this.segsAt(this.px[i], this.pz[i], (s, f, k, d) => { if (D.rc[f] > 7 || !(D.rfl[f] & 1)) return; const q = Math.abs(d) - this.hw[f], Y = this.py[s] + (this.py[s + 1] - this.py[s]) * k; if (q < g && Math.abs(Y - this.py[i]) < 2.5) { g = q; y = Y + .1; } }, 4); if (g < 4 && Math.abs(this.py[i] - y) > .15) { this.py[i] = y; this.walksUp++; } } } }
  _twist() {
    const q0 = {};
    const D = this.D, Y = this.py, S = this.ps, X = this.px, Z = this.pz, T = this.tw = new Float32Array(this.nE * 8), M = this.mo = new Float32Array(this.nE * 4); this.twisted = 0;
    const leg = (q) => { const e = q >> 1, s = q & 1, a = this.eo[e], b = this.eo[e + 1] - 1, n = s ? b : a, d = s ? -1 : 1, L = this.len[e], m = Math.min(8, L); let i = n; while (i !== (s ? a : b) && Math.abs(S[i] - S[n]) < m) i += d; const l = Math.hypot(X[i] - X[n], Z[i] - Z[n]) || 1, v = Math.abs(S[i] - S[n]) || 1; return { q, e, s, x: (X[i] - X[n]) / l, z: (Z[i] - Z[n]) / l, g: (Y[i] - Y[n]) / v, w: this.hw[e], c: D.rc[e] }; };
    for (let n = 0; n < this.nNode; n++) {
      const Q = []; for (let k = this.inc.start[n]; k < this.inc.start[n + 1]; k++) { const q = this.inc.items[k]; if (!(D.rfl[q >> 1] & 1)) Q.push(leg(q)); } if (Q.length < 3) continue;
      let A = null, B = null, r = 1e9; for (const a of Q) for (const b of Q) if (a.q < b.q && a.x * b.x + a.z * b.z < -.8) { const k = Math.max(a.c, b.c) * 100 - Math.min(a.w, b.w) + (D.rname[a.e] === D.rname[b.e] ? 0 : .5); if (k < r) { r = k; A = a; B = b; } } if (!A) continue;
      for (const m of Q) { if (m === A || m === B) continue; for (const p of [A, B]) { const c = m.x * p.x + m.z * p.z, sn = Math.max(.35, Math.abs(m.x * p.z - m.z * p.x)), right = -p.z * m.x + p.x * m.z > 0, k = p.q * 2 + (right !== (p.s === 1) ? 1 : 0); M[k] = Math.max(M[k], Math.min(26, this.len[p.e] * .45, (m.w + p.w * c) / sn + 1.6)); } /* how far the mouth of a side street reaches along the bigger one: no curb there */ const rx = -m.z, rz = m.x, sn = Math.max(.5, Math.abs(m.x * A.z - m.z * A.x)), L = this.len[m.e], reach = Math.min(L * .6, Math.max(A.w, B.w) / sn + .6), o = m.q * 4;
        const side = (g) => { const p = (rx * A.x + rz * A.z) * g > 0 ? A : B; const c = Math.max(.3, Math.abs(rx * p.x + rz * p.z)), v = Math.min(this.len[p.e], Math.max(3, m.w / c)), y0 = Y[p.s ? this.eo[p.e + 1] - 1 : this.eo[p.e]]; this.at(p.e, p.s ? this.len[p.e] - v : v, 0, q0); /* the bigger street's own height at this one's corner */ return Math.max(-.45, Math.min(.45, (q0.y - y0) / v)) * Math.abs(rx * p.x + rz * p.z); }, R = side(1), l = side(-1); T[o] = reach; T[o + 1] = Math.min(10, Math.max(.5, L * .92 - reach)); T[o + 2] = m.s ? l : R; T[o + 3] = m.s ? R : l; this.twisted++; }
    }
  }
  // how far above the middle of street e its surface is, u metres to the right at v metres along
  cross(e, v, u) { const T = this.tw; if (!T || !u) return 0; const o = e * 8, h = this.hw[e], U = u < 0 ? Math.min(h, -u) : Math.min(h, u), k = u < 0 ? 3 : 2; let y = 0; if (T[o]) { const f = 1 - (v - T[o]) / T[o + 1]; if (f > 0) y += Math.min(1, f) * T[o + k] * U; } if (T[o + 4]) { const f = 1 - (this.len[e] - v - T[o + 4]) / T[o + 5]; if (f > 0) y += Math.min(1, f) * T[o + 4 + k] * U; } return y; }
  // Trim terrain cells that poke up through a street (tight ramps, gore areas). Deterministic, so every worker agrees.
  _shave() {
    if (this.R) return this.R.shave(this); const D = this.D, t = this.t, T = D.terr, o = {}; this.shaved = 0; const held = (p, y, m) => { let up = false; this.segsAt(t.x0 + (p % t.w) * t.cell, t.z0 + ((p / t.w) | 0) * t.cell, (s, e2, f, d) => { if (Math.abs(d) <= this.hw[e2] - m && D.rc[e2] <= 7 && !(D.rfl[e2] & 1) && this.py[s] + (this.py[s + 1] - this.py[s]) * f > y + .5) up = true; }); return up; }; /* ground carrying a higher street stays */ for (let pass = 0; pass < 4; pass++) for (let e = 0; e < this.nE; e++) { if (D.rc[e] > 7 || D.rfl[e] & 17) continue; const L = this.len[e], hw = this.hw[e]; for (let v = 0; v <= L; v += 1.5) { this.at(e, v, 0, o); const x0 = o.x, z0 = o.z, y0 = o.y, dx = o.dx, dz = o.dz; const wide = D.rfl[e] & 32 ? this.mlAt(e, v) : 0; for (let q = wide > .3 ? -1.5 : -1; q <= 1; q += .5) { const U = q < -1 ? -hw - wide : hw * q, x = x0 - dz * U, z = z0 + dx * U, y = y0 + this.cross(e, v, hw * Math.max(-1, q)); if (this.terrain(x, z) < y - .07) continue; const i = Math.floor((x - t.x0) / t.cell), j = Math.floor((z - t.z0) / t.cell); if (i < 0 || j < 0 || i >= t.w - 1 || j >= t.h - 1) continue; const m = Math.floor((y - .16) / t.q); for (const p of [j * t.w + i, j * t.w + i + 1, (j + 1) * t.w + i, (j + 1) * t.w + i + 1]) if (T[p] > m && !held(p, y, pass === 3 ? 4.6 : pass === 2 ? 2.8 : 0)) { T[p] = m; this.shaved++; } } } }
  }
  // Visit road segments whose surface might cover (x,z): cb(segStart, edge, t, distance, u)
  // streets whose two halves are parted only by paint: how far each half's paving reaches past its own left edge, per point
  _centers() {
    const D = this.D, M = this.ml = new Float32Array(this.nP); for (let e = 0; e < this.nE; e++) { if (!(D.rfl[e] & 32)) continue; const a = this.eo[e], b = this.eo[e + 1];
      for (let i = a; i < b; i++) { const j = Math.min(i, b - 2), dx = this.px[j + 1] - this.px[j], dz = this.pz[j + 1] - this.pz[j]; let best = 0, any = 0; for (const [k, q] of [[j, i - j], [i, .33], [i, .66], [i - 1, .33], [i - 1, .66]]) { if (k < a || k > b - 2) continue; const X = this.px[k] + (this.px[k + 1] - this.px[k]) * q, Z = this.pz[k] + (this.pz[k + 1] - this.pz[k]) * q; let g = 1e9; const nl = Math.hypot(dx, dz) || 1, we = widthAt(this, e, this.ps[k] + (this.ps[k + 1] - this.ps[k]) * q); /* the lookup only knows streets near the point asked about, so ask at a few points toward the other half */
        for (const o of [0, 7, 14, 21]) this.segsAt(X + dz / nl * o, Z - dx / nl * o, (s, f) => { if (f === e || !(D.rfl[f] & 2) || D.rc[f] > 5 && !(D.rfl[f] & 32)) return; const ax = this.px[s + 1] - this.px[s], az = this.pz[s + 1] - this.pz[s], al = Math.hypot(ax, az) || 1; if (ax * dx + az * dz > -.75 * al * nl) return; const t = Math.max(0, Math.min(1, ((X - this.px[s]) * ax + (Z - this.pz[s]) * az) / al / al)), rx = this.px[s] + ax * t - X, rz = this.pz[s] + az * t - Z; if (rx * dz - rz * dx < 0) return; g = Math.min(g, Math.hypot(rx, rz) - widthAt(this, f, this.ps[s] + (this.ps[s + 1] - this.ps[s]) * t) - we); }, 4); if (g < 11) { const m = g / 2 + .05; if (!any) { best = m; any = 1; } else best = Math.max(best, Math.min(m, Math.max(best + .3, best * 1.4))); } } if (any) M[i] = Math.max(0, Math.min(6, best)); } }
  }
  // lane paint ends, and the stop line lies, just behind the crosswalk wherever a corner has one. walks: every place a mapped crosswalk crosses a street, [edge, metres along, half its width along the street, angle]
  walkSpots() { const D = this.D, li = D.meta.lcls.indexOf('crossing'), l2 = D.meta.lcls.indexOf('crossline'), out = []; let p = 0; for (let i = 0; i < D.lk.length; p += D.ln[i], i++) { if (D.lk[i] !== li && D.lk[i] !== l2) continue; const n = D.ln[i], seen = new Set(); for (let k = p; k < p + n - 1; k++) { const x1 = D.lx[k] / 4, z1 = D.lz[k] / 4, dx = D.lx[k + 1] / 4 - x1, dz = D.lz[k + 1] / 4 - z1, L = Math.hypot(dx, dz); if (L < .5) continue; for (let q = 0, m = Math.ceil(L / 3); q <= m; q++) this.segsAt(x1 + dx * q / m, z1 + dz * q / m, (s, e) => { if (D.rc[e] > 7 || seen.has(e)) return; const sx = this.px[s + 1] - this.px[s], sz = this.pz[s + 1] - this.pz[s], l = Math.hypot(sx, sz), d = dx * sz - dz * sx; if (l < .01 || Math.abs(d) < .25 * L * l) return; const t = ((this.px[s] - x1) * sz - (this.pz[s] - z1) * sx) / d, f = ((this.px[s] - x1) * dz - (this.pz[s] - z1) * dx) / d; if (f < 0 || f > 1 || t < -.2 || t > 1.2) return; seen.add(e); const si = Math.abs(d) / L / l, co = Math.sqrt(1 - Math.min(1, si * si)); out.push([e, this.ps[s] + l * f, 1.5 / si + co / si * this.hw[e] * .5, si]); }, 0); } } return out; }
  // a stop line belongs a few metres behind the last pavement its lanes cross (or the crosswalk), not back where some far corner of a big junction ends, and never out on the other street
  _stopZones(spots) {
    const D = this.D, Z = D.rzone, o = {}, walks = new Map(); for (const [e, v, h] of spots) (walks.get(e) || walks.set(e, []).get(e)).push([v, h]); this.moved = [0, 0]; this.noStop = new Set(); /* slanted joins with no room for one */
    for (let q = 0; q < this.nE * 2; q++) { const e = q >> 1, s = q & 1, c = D.rctl[q], z = Z[q] / 8, len = this.len[e]; if (c !== 1 && c !== 2 || D.rc[e] > 5 || this.xo.has(e) || this.link[q] >= 0 || z < 1) continue; let last = 0;
      for (let v = 0; v < Math.min(len, 32) && v - last < 6.5; v++) for (const f of [.05, .5, .95]) { this.at(e, s ? len - v : v, f * this.hw[e] * (s ? 1 : -1), o); let on = false; this.segsAt(o.x, o.z, (i, g) => { if (g !== e && D.rc[g] <= 7 && !(D.rfl[g] & 1) && this.link[q ^ 1] >> 1 !== g && !this.xo.has(g) && Math.abs(this.py[i] - o.y) < 3) on = true; }); if (on) { last = v; break; } }
      let need = last; for (const [v, h] of walks.get(e) || []) { const d = s ? len - v : v; if (d < last + 14) need = Math.max(need, d + h); }
      if (z > need + 7) { Z[q] = Math.ceil((need + 4.5) * 8); this.moved[0]++; } else if (z < last + .5 && last < 30 && last + 1.5 < len * .6) { Z[q] = Math.ceil((last + 1.5) * 8); this.moved[1]++; } else if (z < last - .5) this.noStop.add(q); }
  }
  _walkZones() { const D = this.D, Z = D.rzone, top = Z.BYTES_PER_ELEMENT === 1 ? 255 : 65535; this.zoned = 0; const spots = this.walkSpots(); this._stopZones(spots); for (const [e, v, h] of spots) for (const [k, d] of [[0, v], [1, this.len[e] - v]]) { const z = Z[e * 2 + k] / 8, w = d + h + .7; const c = D.rctl[e * 2 + k], held = (c === 1 || c === 2) && d < this.len[e] / 2 + 2; if (w > z && d < 30 && (d < z + 9 && w < this.len[e] * .45 || held && d < z + 14 && w < this.len[e] - Z[e * 2 + 1 - k] / 8 - 1.5)) { Z[e * 2 + k] = Math.min(top, Math.ceil(w * 8)); this.zoned++; } } }
  // the nearest plain street at least `min` metres away: the middle of its right lane, facing the way traffic goes
  roadSpot(x, z, min = 8) { const D = this.D, o = {}; let b = 1e9, r = null; for (let e = 0; e < this.nE; e++) { if (D.rc[e] < 2 || D.rc[e] > 5 || D.rfl[e] & 17 || this.len[e] < 24) continue; for (let i = this.eo[e]; i < this.eo[e + 1]; i++) { const d = Math.hypot(this.px[i] - x, this.pz[i] - z), v = this.ps[i]; if (d < min || d >= b || v < 10 && this.len[e] > 30 || v > this.len[e] - 10 && this.len[e] > 30) continue; b = d; r = [e, Math.max(8, Math.min(this.len[e] - 8, v))]; } } if (!r) return null; const [e, v] = r, one = D.rfl[e] & 2; this.at(e, v, one ? 0 : Math.min(this.hw[e] * .45, 2.2), o); return [o.x, o.z, Math.atan2(o.dx, -o.dz), o.y]; }
  mlAt(e, v) { let i = this.eo[e]; const b = this.eo[e + 1] - 2; while (i < b && this.ps[i + 1] < v) i++; return Math.max(this.ml[i], this.ml[i + 1]); }
  centerAt(x, z) { let y = null; this.segsAt(x, z, (s, e, f, d, u) => { if (!(this.D.rfl[e] & 32) || f <= 0 || f >= 1 || u > 0) return; if (-u <= this.hw[e] + this.ml[s] + (this.ml[s + 1] - this.ml[s]) * f + .1) y = this.py[s] + (this.py[s + 1] - this.py[s]) * f; }, 5); return y; }
  segsAt(x, z, cb, pad = 0) {
    const i = ((x - this.x0) / RC) | 0, j = ((z - this.z0) / RC) | 0; if (i < 0 || j < 0 || i >= this.rgw || j >= this.rgh) return;
    const g = this.rg, c = j * this.rgw + i, X = this.px, Z = this.pz;
    for (let k = g.start[c]; k < g.start[c + 1]; k++) {
      const s = g.items[k], dx = X[s + 1] - X[s], dz = Z[s + 1] - Z[s], L2 = dx * dx + dz * dz || 1e-6, ex = x - X[s], ez = z - Z[s];
      let t = (ex * dx + ez * dz) / L2; t = t < 0 ? 0 : t > 1 ? 1 : t; const qx = ex - dx * t, qz = ez - dz * t, d = Math.sqrt(qx * qx + qz * qz), e = this.pe[s];
      if (d <= this.hw[e] + pad) cb(s, e, t, d, (qx * -dz + qz * dx) >= 0 ? d : -d);
    }
  }
  // how far along a piece a point lies, 0 to 1, measured between the slanted joints at its two ends as the road is drawn: on a hill the pieces of a bend then meet without a step. _da, _db: metres past each joint
  _miter() { this.wide = new Uint8Array(this.nE); for (let e = 0; e < this.nE; e++) if (this.D.rc[e] <= 7 && (this.ends[e * 2] < this.hw[e] - .05 || this.ends[e * 2 + 1] < this.hw[e] - .05)) this.wide[e] = 1; /* streets that narrow toward an end */ this.tight = new Uint8Array(this.nP); for (let e = 0; e < this.nE; e++) for (let i = this.eo[e]; i < this.eo[e + 1] - 1; i++) { const p = this.nrm(i), q = this.nrm(i + 1), t = Math.abs(p[0] * q[1] - p[1] * q[0]); if (t * this.hw[e] > (this.ps[i + 1] - this.ps[i]) * .8) for (let k = Math.max(this.eo[e], i - 1); k <= Math.min(this.eo[e + 1] - 2, i + 1); k++) this.tight[k] = 1; } /* bends tighter than the street is wide */ const N = this.nt = new Float32Array(this.nP * 2); for (let i = 0; i < this.nP; i++) if (this.D.rc[this.pe[i]] <= 8) { const n = this.nrm(i); N[i * 2] = n[1]; N[i * 2 + 1] = -n[0]; } }
  along(s, x, z, f) { const N = this.nt, a = this._da = (x - this.px[s]) * N[s * 2] + (z - this.pz[s]) * N[s * 2 + 1], b = this._db = (this.px[s + 1] - x) * N[s * 2 + 2] + (this.pz[s + 1] - z) * N[s * 2 + 3]; return a <= 0 ? b <= 0 ? f : 0 : b <= 0 ? 1 : a / (a + b); }
  // how far inside its own pavement a point is: from the sides, and from an end where the street does not carry on
  _in(q) { const e = q.e, v = this.ps[q.s] + (this.ps[q.s + 1] - this.ps[q.s]) * q.f; const h = this.hw[e], wa = this.ends ? widthAt(this, e, v) : h; let m = wa - Math.abs(q.u); if (m < .3 && wa < h) m = .3 * Math.max(0, h - Math.abs(q.u)) / (h - wa + .3); /* joined pieces are equally wide where they meet */ if (this.link) { for (const k of [0, 1]) { const p = this.link[e * 2 + k], w = k ? this.len[e] - v : v; if (p < 0) m = Math.min(m, w); else if (m > w && this.ends[p] < this.ends[e * 2 + k] - .05) m = Math.min(m, Math.max(w, this.ends[p] - Math.abs(q.u))); /* it carries on narrower */ } } return m; }
  _mouth(x, z, b, n, y) {
    const D = this.D, L = this._hit, R = 1.5; let A = 0, S = 0, dead = 0, rim = 0; for (let i = 0; i < n; i++) { const q = L[i]; if (!q.end || Math.abs(q.y - b.y) > 1.2 || D.rc[q.e] > 7) continue; const t = Math.sqrt(Math.max(0, q.d * q.d - q.u * q.u)), r = Math.max(0, this.hw[q.e] - Math.abs(q.d)), w = (1e-4 + Math.min(1, r)) / (t + .04); A += w; S += w * q.y; rim = Math.max(rim, r); if (this.deg[D[q.g >= 1 ? 'rb' : 'ra'][q.e]] === 1) dead += w; }
    if (dead) { const w = (1 / (rim + .04) - 1 / 3.04) * dead / A, h = this.terrain(x, z) + .02; if (w > 0) { A += w; S += w * (y - Math.min(1, y - h) * Math.max(0, Math.min(1, (8 - y + h) / 4))); } } /* past a dead end it runs out onto the ground */
    this.segsAt(x, z, (s, e, f, d, u) => { if (D.rc[e] > 7 || this.xo.has(e)) return; const g = Math.abs(d) - this.hw[e]; if (g <= 0) return; let far = 1; if (f <= 0 || f >= 1) { const i = f <= 0 ? s : s + 1, dx = this.px[s + 1] - this.px[s], dz = this.pz[s + 1] - this.pz[s]; far = 1 - Math.abs((x - this.px[i]) * dx + (z - this.pz[i]) * dz) / (Math.hypot(dx, dz) || 1) / R; if (far <= 0) return; } for (let i = 0; i < n; i++) if (L[i].e === e) return; const Y = this.py[s] + (this.py[s + 1] - this.py[s]) * (this.nt ? this.along(s, x, z, f) : f) + this.cross(e, this.ps[s] + (this.ps[s + 1] - this.ps[s]) * f, Math.sign(u) * this.hw[e]); if (Math.abs(Y - y) > 1.2) return; const w = (1 / (g + .04) - 1 / (R + .04)) * far; A += w; S += w * Y; }, R); return S / A;
  }
  // Highest drivable surface not above yRef. out: {y, kind, edge, u, s, bridge}
  surface(x, z, yRef, out) {
    const D = this.D, t = this.terrain(x, z); out.y = t; out.kind = 0; out.edge = -1; out.seg = -1; const L = this._hit ||= []; let n = 0;
    // each street answers with the piece right under the point. Its other pieces reach here too (a piece covers a round end as wide as the road), but on a hill they are higher or lower
    this.segsAt(x, z, (s, e, f, d, u) => {
      if (f <= 0 || f >= 1) { const i = f <= 0 ? s : s + 1, dx = this.px[s + 1] - this.px[s], dz = this.pz[s + 1] - this.pz[s], l = Math.hypot(dx, dz) || 1; u = ((x - this.px[i]) * -dz + (z - this.pz[i]) * dx) / l; } /* past the end of a line, d is the distance to its last point: the tilt goes by the offset sideways */
      let end = f <= 0 || f >= 1, g = f, past = 0, tg = 0; if (this.nt && D.rc[e] <= 7 && !this.xo.has(e)) { g = this.along(s, x, z, f); end = this._da < 0 || this._db < 0; if (this.tight[s] && !(this._da < 0 && s === this.eo[e] || this._db < 0 && s === this.eo[e + 1] - 2)) { tg = 1; past = -Math.min(this._da, this._db); } } const xo = this.xo.get(e); if (xo?.pt) { const o = openUV(xo, x, z).u; if (o < -.12 || o > 1.12) return; } /* only where pavement is really laid: a street that narrows, and a gap between two halves, reach no further than they are drawn */ const y = xo?.pt ? openY(xo, x, z) : this.py[s] + (this.py[s + 1] - this.py[s]) * g + this.cross(e, this.ps[s] + (this.ps[s + 1] - this.ps[s]) * g, u); for (let i = 0; i < n; i++) { const q = L[i]; if (q.e !== e || Math.abs(q.y - y) > 2.5) continue; if (tg || !end) { const w = (Math.abs(d) + .1) ** -4 * (end ? Math.max(0, 1 - past / 2) : 1); q.wy += w * y; q.w += w; q.m++; } if (q.end === end ? Math.abs(d) < Math.abs(q.d) : q.end) { q.s = s; q.f = f; q.d = d; q.u = u; q.y = y; q.end = end; q.g = g; } return; }
      const q = L[n] ||= {}; n++; q.e = e; q.s = s; q.f = f; q.d = d; q.u = u; q.y = y; q.end = end; q.g = g; q.m = q.w = q.wy = 0; if (tg || !end) { q.m = 1; q.w = (Math.abs(d) + .1) ** -4 * (end ? Math.max(0, 1 - past / 2) : 1); q.wy = q.w * y; }
    }); for (let i = 0; i < n; i++) { const q = L[i]; if (q.m > 1 && q.w > 0) q.y = q.wy / q.w; } /* inside a tight bend on a hill several pieces lie under the point: ease from one to the next */
    for (let i = 0; i < n; i++) { const q = L[i]; if (q.end && !(q.g <= 0 && q.s === this.eo[q.e] || q.g >= 1 && q.s === this.eo[q.e + 1] - 2)) q.end = false; } /* the outside of a bend is the street itself, not its end */ if (this.nt && this.link) { let m = 0; for (let i = 0; i < n; i++) { const q = L[i]; if (q.end && D.rc[q.e] <= 7 && this.link[q.e * 2 + (q.g >= 1 ? 1 : 0)] >= 0 || this.wide?.[q.e] && Math.abs(q.u) > widthAt(this, q.e, this.ps[q.s] + (this.ps[q.s + 1] - this.ps[q.s]) * q.g) + .1) continue; if (m !== i) { L[i] = L[m]; L[m] = q; } m++; } n = m; } /* where a street carries on into the next piece it has no rounded end */
    let b = null, c = null; for (let i = 0; i < n; i++) { const q = L[i]; if (q.y > yRef || q.y < t - 1.2) continue; if (!q.end) { if (!b) b = q; else { const x0 = this.xo.has(b.e), x1 = this.xo.has(q.e); if (x0 !== x1 && Math.abs(q.y - b.y) < 1.6 ? x0 : q.y > b.y) b = q; } } /* the street itself comes before the piece that joins its halves */ else if (!c || (Math.abs(q.y - c.y) > 1.6 ? q.y > c.y : Math.abs(q.d) < Math.abs(c.d))) c = q; }
    if (c && (!b || c.y > b.y + 1.6 || D.rc[b.e] > 9 && D.rc[c.e] < 9 && c.y > b.y - .8)) b = c; // the round end of a street counts only where no street runs, or on a deck above
    let y = b ? b.y : 0; if (b && !b.end && n > 1) { // where streets cross at slightly different heights, ramp from one onto the other over its outer few metres
      const S = this._mix ||= []; let m = 0; for (let i = 0; i < n; i++) { const q = L[i]; if (q.end || Math.abs(q.y - b.y) > 1.6 || q.y < t - 1.2) continue; q.in = Math.max(0, this._in(q)); q.top = this.xo.has(q.e) ? 0 : 1; let j = m++; while (j > 0 && (S[j - 1].top - q.top || S[j - 1].y - q.y) > 0) { S[j] = S[j - 1]; j--; } S[j] = q; } /* lowest first; the highest covers the others wherever it is well inside its own edges, and each one fades to nothing at its edge, so none of them starts or stops with a step */
      if (m > 1) { let R = 1; for (let i = 0; i < m; i++) for (let j = 0; j < i; j++) R = Math.max(R, 1 + Math.min(2, Math.max(0, Math.abs(S[i].y - S[j].y) * 7 - 1)) * Math.min(1, S[i].in * 2) * Math.min(1, S[j].in * 2)); let k = 1, A = 0, Y = 0; for (let i = m - 1; i >= 0; i--) { const w = Math.min(1, S[i].in / R), s = w * (1 + w * (1 - w)); A += k * s; Y += k * s * S[i].y; k *= 1 - s; } if (A > 1e-6) y = Y / A; } }
    if (b && b.end && D.rc[b.e] <= 7 && !(D.rfl[b.e] & 1)) y = this._mouth(x, z, b, n, y); // the rounded end of a street eases into whatever pavement lies beside it
    if (b) { out.y = Math.max(y, t); out.kind = D.rc[b.e] === 9 ? 2 : 1; out.edge = b.e; out.seg = b.s; out.u = b.u; out.v = this.ps[b.s] + (this.ps[b.s + 1] - this.ps[b.s]) * b.f; out.bridge = D.rfl[b.e] & 1; }
    if (out.edge >= 0 && this.xo.has(out.edge) && noseAt(this, out.edge, x, z)) { out.y += .12; out.kind = 0; out.edge = -1; }
    if (out.edge < 0 && out.kind === 0) { const y = this.centerAt(x, z) ?? cornerAt(this, x, z, yRef) ?? slabAt(this, x, z) ?? gapAt(this, x, z) ?? ringAt(this, x, z) ?? this.fw?.at(x, z) ?? goreAt(this, x, z, yRef) ?? null; if (y !== null && y > t - .3 && y < yRef + .3) { out.y = Math.max(y, t); out.kind = 4; } }
    if (this.ramps) for (const r of this.ramps) { const dx = x - r.x, dz = z - r.z, f = dx * r.sx - dz * r.cx, l = dx * r.cx + dz * r.sx; if (f > -r.len / 2 && f < r.len / 2 && Math.abs(l) < r.w / 2) { const y = r.y + (f / r.len + .5) * r.h; if (y < yRef + .4 && y > out.y) { out.y = y; out.kind = 4; out.edge = -1; } } }
    if (yRef > t + 3) { const b = this.roofAt(x, z, yRef); if (b > out.y) { out.y = b; out.kind = 3; out.edge = -1; } }
    if (this.decks?.length) { const y = deckAt(this, x, z); if (y !== null && y < yRef && y > out.y) { out.y = y; out.kind = 4; out.edge = -1; } }
    const u = tunnelAt(this, x, z, yRef); if (u !== null) { out.y = u; out.kind = 4; out.edge = -1; out.bridge = 0; }
    return out;
  }
  // nearest street (class <= maxCls) to a point, searching outward
  nearestStreet(x, z, maxCls = 7, R = 90) {
    let bd = 1e9, bs = -1, bt = 0; const X = this.px, Z = this.pz, rc = this.D.rc, pe = this.pe, { start, items } = this.rg, w = this.rgw, h = this.rgh, rr = Math.ceil(R / RC);
    const ci = ((x - this.x0) / RC) | 0, cj = ((z - this.z0) / RC) | 0;
    for (let r = 0; r <= rr; r++) {
      for (let j = Math.max(0, cj - r); j <= cj + r && j < h; j++) { const edge = j === cj - r || j === cj + r; for (let i = ci - r; i <= ci + r; i += edge || !r ? 1 : 2 * r) {
        if (i < 0 || i >= w) continue; const c = j * w + i;
        for (let k = start[c], end = start[c + 1]; k < end; k++) {
          const s = items[k]; if (rc[pe[s]] > maxCls) continue;
          const dx = X[s + 1] - X[s], dz = Z[s + 1] - Z[s], L2 = dx * dx + dz * dz || 1e-6; let t = ((x - X[s]) * dx + (z - Z[s]) * dz) / L2; t = t < 0 ? 0 : t > 1 ? 1 : t;
          const qx = x - (X[s] + dx * t), qz = z - (Z[s] + dz * t); if (Math.abs(qx) > bd || Math.abs(qz) > bd) continue; const d = Math.hypot(qx, qz);
          if (d < bd) { bd = d; bs = s; bt = t; }
        }
      } }
      if (bs >= 0 && bd < r * RC) break;
    }
    if (bs < 0) return null; const s = bs, t = bt, dx = X[s + 1] - X[s], dz = Z[s + 1] - Z[s];
    return { d: bd, e: pe[s], s, t, x: X[s] + dx * t, z: Z[s] + dz * t, y: this.py[s] + (this.py[s + 1] - this.py[s]) * t, yaw: Math.atan2(dx, -dz), v: this.ps[s] + (this.ps[s + 1] - this.ps[s]) * t };
  }
  // point on edge e at arc length v, lateral offset u -> o{x,y,z,dx,dz}
  at(e, v, u, o) {
    let a = this.eo[e], b = this.eo[e + 1] - 1; const S = this.ps; v = Math.max(0, Math.min(this.len[e], v));
    while (b - a > 1) { const m = (a + b) >> 1; if (S[m] <= v) a = m; else b = m; }
    const L = S[a + 1] - S[a] || 1e-6, t = (v - S[a]) / L, dx = (this.px[a + 1] - this.px[a]) / L, dz = (this.pz[a + 1] - this.pz[a]) / L;
    o.x = this.px[a] + dx * (v - S[a]) - dz * u; o.z = this.pz[a] + dz * (v - S[a]) + dx * u; o.y = this.py[a] + (this.py[a + 1] - this.py[a]) * t + this.cross(e, v, u); o.dx = dx; o.dz = dz; return o;
  }
  // which way is "right" at a point of a street line: shared by both pieces that meet there, so edges, paint and cars all bend together
  nrm(i) { const e = this.pe[i], a = this.eo[e], b = this.eo[e + 1] - 1, X = this.px, Z = this.pz; let dx, dz; if (i === a || i === b) { const t = this.D.ret[e * 2 + (i === b ? 1 : 0)]; if (t !== 32767) { dx = Math.cos(t / 10000); dz = Math.sin(t / 10000); const j = i === a ? 1 : 0, cx = X[i + j] - X[i + j - 1], cz = Z[i + j] - Z[i + j - 1]; if (dx * cx + dz * cz < 0) { dx = -dx; dz = -dz; } } else { const j = i === a ? 1 : 0; dx = X[i + j] - X[i + j - 1]; dz = Z[i + j] - Z[i + j - 1]; } } else { const l1 = Math.hypot(X[i] - X[i - 1], Z[i] - Z[i - 1]) || 1, l2 = Math.hypot(X[i + 1] - X[i], Z[i + 1] - Z[i]) || 1; dx = (X[i] - X[i - 1]) / l1 + (X[i + 1] - X[i]) / l2; dz = (Z[i] - Z[i - 1]) / l1 + (Z[i + 1] - Z[i]) / l2; } const l = Math.hypot(dx, dz) || 1; return [-dz / l, dx / l]; }
  // a car's place in its lane, v metres along its own way of travel. Joined up at every bend, unlike at(), which steps sideways where two pieces meet at an angle
  lane(e, dir, u, v, o) { const len = this.len[e], S = this.ps; v = Math.max(0, Math.min(len, dir > 0 ? v : len - v)); let a = this.eo[e], b = this.eo[e + 1] - 1; while (b - a > 1) { const m = (a + b) >> 1; if (S[m] <= v) a = m; else b = m; } const t = (v - S[a]) / (S[a + 1] - S[a] || 1e-6), p = this.nrm(a), q = this.nrm(a + 1), x0 = this.px[a] + p[0] * u, z0 = this.pz[a] + p[1] * u, x1 = this.px[a + 1] + q[0] * u, z1 = this.pz[a + 1] + q[1] * u, l = Math.hypot(x1 - x0, z1 - z0) || 1e-6; o.x = x0 + (x1 - x0) * t; o.z = z0 + (z1 - z0) * t; o.y = this.py[a] + (this.py[a + 1] - this.py[a]) * t + this.cross(e, v, u); o.dx = (x1 - x0) / l * dir; o.dz = (z1 - z0) / l * dir; return o; }
  // lateral centre of lane k travelling forward (dir 1) or backward (dir -1); k=0 is the lane by the centreline
  laneU(e, dir, k) {
    const D = this.D, lw = D.rlw[e] / 50, sh = D.rsh[e] / 50, hw = this.hw[e];
    return dir > 0 ? hw - sh - (D.r_lf[e] - k - .5) * lw : -hw + sh + (D.r_lb[e] - k - .5) * lw;
  }
  // narrow streets have parked cars along one side only, the same side for the whole street
  parkSide(e) { let h = 7; for (const c of this.name(e)) h = (h * 31 + c.charCodeAt(0)) | 0; const o = this._ps ||= {}; this.at(e, 0, 0, o); const x = o.x, z = o.z; this.at(e, this.len[e], 0, o); const dx = o.x - x, dz = o.z - z, w = Math.abs(dx) > Math.abs(dz) ? dx > 0 : dz > 0; return (h & 1) === (w ? 1 : 0) ? 1 : -1; }
  name(e) { return e < 0 ? '' : this.strs[this.D.rname[e]] || this.strs[this.D.rref[e]] || ''; }
  // ---- buildings -----------------------------------------------------------
  // No building sits sunken: a house buried too deep comes up out of the hill, then the ground still above the sill is graded down away from the walls, so the foundation shows all the way around. Ground that carries a street, a track or a mapped walk beside one stays as it is.
  _pads() {
    if (this.R) return this.R.pads(this); const D = this.D, t = this.t, T = D.terr, q = t.q, n = this.nB, B = this.bb, E = new Float64Array(20000); let nE = 0; this.padded = [0, 0]; const fixed = new Uint8Array(t.w * t.h), held = (k) => { let r = fixed[k]; if (!r) { const x = t.x0 + (k % t.w) * t.cell, z = t.z0 + ((k / t.w) | 0) * t.cell; r = nearDeck(x, z) ? 2 : 1; this.segsAt(x, z, (s, e, f, d) => { if (D.rc[e] <= 9 && Math.abs(d) < this.hw[e] + 2.5) r = 2; }, 4); fixed[k] = r; } return r === 2; };
    { let r = 0, v = 0; const ok = new Set(['field', 'track', 'baseball', 'tennis', 'basketball'].map((c) => D.meta.pcls.indexOf(c))); for (let i = 0; i < D.pk.length; i++) { const v0 = v, n0 = D.pl[r]; for (let k = 0; k < D.pnr[i]; k++) v += D.pl[r++]; if (!ok.has(D.pk[i])) continue; /* playing fields are level already: no building regrades one */ let z0 = 1e9, z1 = -1e9; for (let a = v0; a < v0 + n0; a++) { z0 = Math.min(z0, D.pz[a] / 4); z1 = Math.max(z1, D.pz[a] / 4); } for (let b = Math.max(0, Math.floor((z0 - t.z0) / t.cell)); b <= Math.min(t.h - 1, Math.ceil((z1 - t.z0) / t.cell)); b++) { const z = Math.max(z0 + .01, Math.min(z1 - .01, t.z0 + b * t.cell)), X = []; for (let a = v0, c = v0 + n0 - 1; a < v0 + n0; c = a++) { const za = D.pz[a] / 4, zc = D.pz[c] / 4; if ((za > z) !== (zc > z)) X.push(D.px[a] / 4 + (D.px[c] - D.px[a]) / 4 * (z - za) / (zc - za)); } X.sort((p, q) => p - q); for (let k = 0; k + 1 < X.length; k += 2) for (let a = Math.max(0, Math.floor((X[k] - t.x0) / t.cell)); a <= Math.min(t.w - 1, Math.ceil((X[k + 1] - t.x0) / t.cell)); a++) fixed[b * t.w + a] = 2; } } }
    // water lies flat: every pool sits on a level terrace that eases into the hillside
    { let r = 0, v = 0; const pool = D.meta.pcls.indexOf('pool'); for (let i = 0; i < D.pk.length; i++) { const v0 = v, n0 = D.pl[r]; for (let k = 0; k < D.pnr[i]; k++) v += D.pl[r++]; if (D.pk[i] !== pool) continue; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; const H = []; for (let a = v0; a < v0 + n0; a++) { const x = D.px[a] / 4, z = D.pz[a] / 4; x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); H.push(this.terrain(x, z)); } H.sort((p, q) => p - q); const Y = H[H.length >> 1], N = t.cell * 1.3, F = t.cell * 3.4, S = [];
      for (let b = Math.max(0, Math.floor((z0 - F - t.z0) / t.cell)); b <= Math.min(t.h - 1, Math.ceil((z1 + F - t.z0) / t.cell)); b++) for (let a = Math.max(0, Math.floor((x0 - F - t.x0) / t.cell)); a <= Math.min(t.w - 1, Math.ceil((x1 + F - t.x0) / t.cell)); a++) { const k = b * t.w + a, x = t.x0 + a * t.cell, z = t.z0 + b * t.cell; let d = 1e9, on = false; for (let p = v0, c = v0 + n0 - 1; p < v0 + n0; c = p++) { const X = D.px[c] / 4, Z = D.pz[c] / 4, ex = D.px[p] / 4 - X, ez = D.pz[p] / 4 - Z, f = Math.max(0, Math.min(1, ((x - X) * ex + (z - Z) * ez) / (ex * ex + ez * ez || 1e-6))); d = Math.min(d, Math.hypot(x - X - ex * f, z - Z - ez * f)); if ((Z > z) !== (Z + ez > z) && x < X + ex * (z - Z) / ez) on = !on; } if (on) d = 0; const w = d <= N ? 1 : d < F ? (F - d) / (F - N) : 0; if (!w || held(k)) continue; const y = T[k] * q; S.push([k, y + Math.max(-3.5, Math.min(3.5, Y - y)) * w, w]); } for (const [k, y, w] of S) { T[k] = Math.round(y / q); if (w === 1) fixed[k] = 2; } } }
    for (let i = 0; i < n; i++) { if (this.dup.has(i)) continue; const o = i * 4, k0 = D.bk[i], small = k0 < 2 || k0 === 8 || k0 === 13, CUT = k0 === 8 ? .5 : small ? .9 : 1.6, bank = small ? .3 : .09, SILL = k0 === 8 ? .06 : .16, R = 3, pad = R + (CUT + 1.2) / (small ? .3 : .1); nE = 0; let hi = -1e9; this.eachEdge(i, (x1, z1, x2, z2) => { const ex = x2 - x1, ez = z2 - z1; E[nE] = x1; E[nE + 1] = z1; E[nE + 2] = ex; E[nE + 3] = ez; E[nE + 4] = 1 / (ex * ex + ez * ez || 1e-6); nE += 5; for (const f of [0, .5]) hi = Math.max(hi, this.terrain(x1 + (x2 - x1) * f, z1 + (z2 - z1) * f)); }); if (hi < 5) continue;
      if (small && hi - this.by[i] > CUT) { this.by[i] = hi - CUT; this.padded[0]++; } const y0 = this.by[i] - SILL; if (hi < y0) continue; let cut = false;
      for (let b = Math.max(0, Math.floor((B[o + 1] - pad - t.z0) / t.cell)); b <= Math.min(t.h - 1, Math.ceil((B[o + 3] + pad - t.z0) / t.cell)); b++) for (let a = Math.max(0, Math.floor((B[o] - pad - t.x0) / t.cell)); a <= Math.min(t.w - 1, Math.ceil((B[o + 2] + pad - t.x0) / t.cell)); a++) { const k = b * t.w + a, y = T[k] * q; if (y <= y0 || y > y0 + 14) continue; const x = t.x0 + a * t.cell, z = t.z0 + b * t.cell; let d = 1e9, on = false; for (let j = 0; j < nE; j += 5) { const px = x - E[j], pz = z - E[j + 1], ex = E[j + 2], ez = E[j + 3]; let f = (px * ex + pz * ez) * E[j + 4]; f = f < 0 ? 0 : f > 1 ? 1 : f; const u = px - ex * f, v = pz - ez * f, l = u * u + v * v; if (l < d) d = l; if ((pz < 0) !== (pz < ez) && px < ex * pz / ez) on = !on; } if (on || D.br[i] > 1 && d < 40 && this.inside(i, x, z)) d = 0; d = Math.sqrt(d); const m = Math.max(y0 + Math.max(0, d - t.cell * 1.05) * bank, y - (CUT + 1.2) * Math.max(0, 1 - d / pad)); if (y > m + q && !held(k)) { T[k] = Math.floor(m / q); cut = true; } /* never more than this much off, and less toward the edge, so no cliff is left */ } if (cut) this.padded[1]++; }
    const t0 = performance.now(); easeLots(this, held); this.easeMs = performance.now() - t0;
  }
  _buildings() {
    const D = this.D, n = D.bk.length; this.nB = n; this.dup = new Set(); const ro = this.bro = new Uint32Array(n + 1), po = this.bpo = new Uint32Array(n + 1);
    for (let i = 0; i < n; i++) { ro[i + 1] = ro[i] + D.br[i]; po[i + 1] = po[i] + D.bnr[i]; }
    const pr = this.bpr = new Int32Array(n).fill(-1), pq = this.bpq = []; for (let i = 0, a = 0, b = 0; i < n; i++) if (D.bpn[i]) { pr[i] = a++; pq.push(b); b += D.bpn[i]; } // pitched roofs of the bigger buildings
    const nr = D.brl.length, vo = this.bvo = new Uint32Array(nr + 1); for (let i = 0; i < nr; i++) vo[i + 1] = vo[i] + D.brl[i];
    const B = this.bb = new Float32Array(n * 4); this.by = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      let a = 1e9, b = 1e9, c = -1e9, d = -1e9, lo = 1e9, hi = -1e9;
      this.eachEdge(i, (x, z) => { a = Math.min(a, x); b = Math.min(b, z); c = Math.max(c, x); d = Math.max(d, z); const y = this.terrain(x, z); lo = Math.min(lo, y); hi = Math.max(hi, y); });
      B.set([a, b, c, d], i * 4); const fb = FRONT[this.strs[D.bname[i]]], f = fb === undefined ? D.bf[i] / 127 * Math.PI : (fb - 90) * Math.PI / 180, fx = Math.cos(f), fz = Math.sin(f); if (fb !== undefined) D.bf[i] = Math.round(Math.atan2(fz, fx) / Math.PI * 127);
      // ground floor meets the ground at the street door; elsewhere the slope shows as foundation
      let m = -1e9, y = 0, q = 0; this.eachEdge(i, (x1, z1, x2, z2) => { m = Math.max(m, (x1 + x2) / 2 * fx + (z1 + z2) / 2 * fz); }); this.eachEdge(i, (x1, z1, x2, z2) => { const x = (x1 + x2) / 2, z = (z1 + z2) / 2, l = Math.hypot(x2 - x1, z2 - z1); if (x * fx + z * fz > m - 3) { y += this.terrain(x, z) * l; q += l; } }); y = q ? y / q : lo; this.by[i] = Math.max(lo + (hi - lo) * .3, Math.min(hi, y + .12)); if (D.bk[i] < 2 && D.ba && [1, 2, 3, 5, 6, 7, 9, 16, 17, 18, 23, 25].includes(D.ba[i]) && hi - this.by[i] > 1) this.by[i] = Math.max(this.by[i], Math.min(hi - .9, this.by[i] + .9)); /* dug into a hill: up a few steps, so the ground at the back stays below the windows */
    }
    const gw = this.bgw = Math.ceil(this.W / BC), gh = this.bgh = Math.ceil(this.H / BC);
    this.bg = csr(gw * gh, (put) => { for (let i = 0; i < n; i++) { const o = i * 4; for (let j = Math.max(0, ((B[o + 1] - 3 - this.z0) / BC) | 0); j <= Math.min(gh - 1, ((B[o + 3] + 3 - this.z0) / BC) | 0); j++) for (let k = Math.max(0, ((B[o] - 3 - this.x0) / BC) | 0); k <= Math.min(gw - 1, ((B[o + 2] + 3 - this.x0) / BC) | 0); k++) put(j * gw + k, i); } });
  }
  // The same building sometimes appears in two source datasets. Keep the larger footprint.
  _dups() {
    const B = this.bb, dup = this.dup = new Set(), ar = (i) => (B[i * 4 + 2] - B[i * 4]) * (B[i * 4 + 3] - B[i * 4 + 1]) * (this.strs[this.D.bname[i]] ? 1.8 : 1), F = [[.5, .5], [.3, .3], [.7, .3], [.3, .7], [.7, .7]]; for (let i = 0; i < this.nB; i++) { const o = i * 4; let n = 0; const c = {}; for (const [a, b] of F) { const x = B[o] + (B[o + 2] - B[o]) * a, z = B[o + 1] + (B[o + 3] - B[o + 1]) * b; let hit = null; this.buildingsNear(x, z, (j) => { const q = j * 4; if (j === i || x < B[q] || z < B[q + 1] || x > B[q + 2] || z > B[q + 3] || dup.has(j) || ar(j) < ar(i) || (ar(j) === ar(i) && j < i)) return; hit ??= this.inside(i, x, z); if (hit && this.inside(j, x, z)) c[j] = (c[j] || 0) + 1; }); if (hit ?? this.inside(i, x, z)) n++; } if (n && Object.values(c).some((k) => k >= n * .6)) dup.add(i); } for (const [x, z] of GONE) for (let i = 0; i < this.nB; i++) if (this.inside(i, x, z)) dup.add(i);
  }
  rectCorners(i, r, grow = 0) { const D = this.D, a = D.bang[i] / 5000, c = Math.cos(a), s = Math.sin(a), k = this.bro[i] + r, x = D.brx[k] / 10, z = D.brz[k] / 10, w = D.brw[k] / 20 + grow, d = D.brd[k] / 20 + grow; return [[-w, -d], [w, -d], [w, d], [-w, d]].map(([p, q]) => [x + p * c - q * s, z + p * s + q * c]); }
  // walks every footprint edge: cb(x1,z1,x2,z2)
  eachEdge(i, cb) {
    const D = this.D;
    if (D.br[i]) { for (let r = 0; r < D.br[i]; r++) { const c = this.rectCorners(i, r); for (let k = 0; k < 4; k++) { const n = (k + 1) & 3; cb(c[k][0], c[k][1], c[n][0], c[n][1], r); } } return; }
    for (let r = this.bpo[i]; r < this.bpo[i + 1]; r++) { const a = this.bvo[r], b = this.bvo[r + 1]; for (let k = a; k < b; k++) { const n = k + 1 < b ? k + 1 : a; cb(D.bpx[k] / 10, D.bpz[k] / 10, D.bpx[n] / 10, D.bpz[n] / 10, r); } }
  }
  inside(i, x, z) {
    const o = i * 4, B = this.bb; if (x < B[o] || z < B[o + 1] || x > B[o + 2] || z > B[o + 3]) return false;
    if (this.D.br[i]) { const D = this.D, a = D.bang[i] / 5000, c = Math.cos(a), s = Math.sin(a); for (let k = this.bro[i]; k < this.bro[i + 1]; k++) { const dx = x - D.brx[k] / 10, dz = z - D.brz[k] / 10; if (Math.abs(dx * c + dz * s) < D.brw[k] / 20 && Math.abs(-dx * s + dz * c) < D.brd[k] / 20) return true; } return false; }
    let r = false; this.eachEdge(i, (x1, z1, x2, z2) => { if ((z1 > z) !== (z2 > z) && x < (x2 - x1) * (z - z1) / (z2 - z1) + x1) r = !r; }); return r;
  }
  buildingsNear(x, z, cb) { const i = ((x - this.x0) / BC) | 0, j = ((z - this.z0) / BC) | 0; if (i < 0 || j < 0 || i >= this.bgw || j >= this.bgh) return; const c = j * this.bgw + i, g = this.bg; for (let k = g.start[c]; k < g.start[c + 1]; k++) if (!this.dup.has(g.items[k])) cb(g.items[k]); }
  top(i) { return this.by[i] + this.D.bh[i] / 10; }
  over(i, x, z) { return this.rideRoof?.get(i)?.(x, z) ?? this.top(i); } // the roof right here: a few buildings have one you can drive on (src/stunts.js)
  roofAt(x, z, yRef) { let b = -1e9; this.buildingsNear(x, z, (i) => { if (this.rideRoof?.has(i)) return; const y = this.over(i, x, z); if (y <= yRef && y > b && this.inside(i, x, z)) b = y; }); if (this.rideRoof) for (const f of this.rideRoof.values()) if (f.on(x, z)) { const y = f(x, z); if (y <= yRef && y > b) b = y; } return b; }
  buildingAt(x, z, y = -1e9) { let r = -1; this.buildingsNear(x, z, (i) => { if (r < 0 && y < this.over(i, x, z) && !(y > -1e8 && this.D.bk[i] === BK.canopy) && this.inside(i, x, z)) r = i; }); return r; }
  // ---- trees ---------------------------------------------------------------
  _trees() { const n = this.D.tn.length, o = this.to = new Uint32Array(n + 1); for (let i = 0; i < n; i++) o[i + 1] = o[i] + this.D.tn[i]; if (this.R) this.R.trees(this); else this._thinTrees(); for (const [x, z] of STREETS.flatMap((s) => s.OPEN || [])) { const b = this.buildingAt(x, z); if (b >= 0) this.D.bk[b] = BK.canopy; } }
  _thinTrees() { this._youngTrees([...deckYoung, ...STREETS.flatMap((s) => s.YOUNG || [])]); this._clearTrees([...deckClear, ...TREES_OFF.map(([x, z]) => [x, z, .3]), ...[...this.xo.values()].flatMap((q) => [0, .25, .5, .75, 1].map((f) => { const o = {}; this.at(q.e, this.len[q.e] * f, 0, o); return [o.x, o.z, this.hw[q.e] + 1.2]; })), ...this._deckTrees(), ...STREETS.flatMap((s) => s.CLEAR || []), ...VISTAS.flatMap(([x0, z0, x1, z1, r0, r1]) => { const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 4); return Array.from({ length: n + 1 }, (_, i) => [x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n, r0 + (r1 - r0) * i / n]); })]); const T0 = globalThis.performance?.now(); this._wallTrees(); this.walledMs = globalThis.performance?.now() - T0; }
  // trees standing under or against a bridge and tall enough to come up through its deck
  _deckTrees() { const D = this.D, L = [], o = {}; const add = (x, z, y, hw) => L.push([x, z, hw, y]); for (let e = 0; e < D.rc.length; e++) if (D.rfl[e] & 1 && D.rc[e] !== 9) for (let v = 0; v <= this.len[e]; v += 3) { this.at(e, v, 0, o); add(o.x, o.z, o.y, this.hw[e]); }
    for (const s of this.fw?.S || []) if (s.med) { const y = s.a.y + s.a.d / 2; if (y - this.terrain(s.a.x, s.a.z) > 2) add(s.a.x, s.a.z, y, Math.max(s.a.gl, s.a.gr)); }
    const p = {}, gone = []; for (const [x, z, hw, y] of L) { const R = hw + 4.5; for (let j = Math.floor((z - R - this.z0) / this.ch); j <= Math.floor((z + R - this.z0) / this.ch); j++) for (let i = Math.floor((x - R - this.x0) / this.ch); i <= Math.floor((x + R - this.x0) / this.ch); i++) { if (i < 0 || j < 0 || i >= this.ncx || j >= this.ncz) continue; const c = j * this.ncx + i; for (let k = this.to[c]; k < this.to[c + 1]; k++) { this.treePos(k, c, p); const d = Math.hypot(p.x - x, p.z - z), g = this.terrain(p.x, p.z); if (d < hw + Math.min(4.5, 1 + p.h * .16) && g + p.h > y - 1.5 && g < y + 1) gone.push([p.x, p.z, .05]); } } } return gone; }
  // signature streets may list circles [x, z, r] where mapped trees would stand in front of (or inside) a rebuilt landmark; those trees leave the map for drawing and collisions alike
  _youngTrees(L) { const D = this.D, p = {}; for (const [x, z, r] of L) { const i = Math.floor((x - this.x0) / this.ch), j = Math.floor((z - this.z0) / this.ch); for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) { const c = (j + b) * this.ncx + i + a; if (c < 0 || c >= this.ncx * this.ncz) continue; for (let k = this.to[c]; k < this.to[c + 1]; k++) if (D.th[k] > 7) { this.treePos(k, c, p); if (Math.hypot(p.x - x, p.z - z) < r) D.th[k] = 6 + (k & 1); } } } }
  _clearTrees(L) { const D = this.D, to = this.to, gone = new Set(), p = {}; for (const [x, z, r] of L) for (let j = Math.floor((z - r - this.z0) / this.ch); j <= Math.floor((z + r - this.z0) / this.ch); j++) for (let i = Math.floor((x - r - this.x0) / this.ch); i <= Math.floor((x + r - this.x0) / this.ch); i++) { if (i < 0 || j < 0 || i >= this.ncx || j >= this.ncz) continue; const c = j * this.ncx + i; for (let k = to[c]; k < to[c + 1]; k++) { this.treePos(k, c, p); if ((p.x - x) ** 2 + (p.z - z) ** 2 < r * r) gone.add(k); } } this._dropTrees(gone); }
  _dropTrees(gone) { const D = this.D, to = this.to; if (!gone.size) return; const s = Int32Array.from(gone).sort(); let q = 0; for (const f of ['tx', 'tz', 'th', 'te', 'tr']) { const O = D[f], A = new O.constructor(O.length - s.length); let from = 0, n = 0; for (let i = 0; i <= s.length; i++) { const end = i < s.length ? s[i] : O.length; for (let k = from; k < end; k++) A[n++] = O[k]; from = end + 1; } D[f] = A; } for (let c = 0; c < to.length; c++) { while (q < s.length && s[q] < to[c]) q++; to[c] -= q; } }
  treeKind(k, o) { const e = this.D.te[k], q = (o.r * 57) % 1; return o.h < 6.5 ? (!e && q < .13 ? 3 : 2) : e ? (o.h < 11 && q < .5 ? 4 : 1) : o.h < 13 && q < .02 ? 3 : 0; } // 0 oak, 1 pine, 2 small, 3 crape myrtle, 4 magnolia
  // no tree stands in a wall or pushes its crown through one: a trunk under a building or against it is dropped, and beside a building about as tall as the tree the crown is narrowed to the room it has
  _wallTrees() { const D = this.D, o = {}, gone = new Set(); this.walled = [0, 0]; for (let c = 0; c < this.ncx * this.ncz; c++) for (let k = this.to[c]; k < this.to[c + 1]; k++) { if (!D.th[k]) continue; this.treePos(k, c, o); const r = D.tr[k] / 8, x = o.x, z = o.z; if (this.cornG && [[0, 0], [.5, 0], [-.5, 0], [0, .5], [0, -.5]].some(([a, b]) => cornerAt(this, x + a, z + b, 1e9) !== null)) { gone.add(k); this.cornTrees = (this.cornTrees || 0) + 1; continue; } let room = 99, big = false, B = this.bb; this.buildingsNear(x, z, (i) => { const q = i * 4; if (x < B[q] - r || z < B[q + 1] - r || x > B[q + 2] + r || z > B[q + 3] + r) return; let d = 99; if (this.inside(i, x, z)) d = 0; else this.eachEdge(i, (x1, z1, x2, z2) => { const dx = x2 - x1, dz = z2 - z1, t = Math.max(0, Math.min(1, ((x - x1) * dx + (z - z1) * dz) / (dx * dx + dz * dz || 1e-6))); d = Math.min(d, Math.hypot(x - x1 - dx * t, z - z1 - dz * t)); }); const up = this.top(i) - this.terrain(x, z); if (d < .7 || up > o.h * .45) { room = Math.min(room, d); if (up > 8.5 && d < r) big = true; } }); { let cut = 99, dy = 0, curb = false; const wide = this.D.te?.[k] ? r : Math.max(r, o.h * .345); this.segsAt(x, z, (s, e, f, d) => { if (D.rc[e] <= 8 && !(D.rfl[e] & 1) && f > -.3 && f < 1.3 && Math.abs(d) < this.hw[e] + 1) curb = true; if (!(D.rfl[e] & 1) || D.rc[e] > 10 || f < -.05 || f > 1.05) return; const g = Math.abs(d) - this.hw[e] - .35, y = this.py[s] + (this.py[s + 1] - this.py[s]) * Math.max(0, Math.min(1, f)), t = this.terrain(x, z); if (g > wide || y - t < 1.2 || t + o.h < y - .8) return; if (g < cut) { cut = g; dy = y - t; } }, wide + 1); if (curb) { const s = {}, t = this.terrain(x, z); if ([[0, 0], [.7, 0], [-.7, 0], [0, .7], [0, -.7], [.5, .5], [.5, -.5], [-.5, .5], [-.5, -.5]].some(([a, b]) => { this.surface(x + a, z + b, t + 1.2, s); return s.kind === 1 && Math.abs(s.y - t) < 1.5; })) { gone.add(k); this.curbTrees = (this.curbTrees || 0) + 1; continue; } } /* no trunk against a curb */ if (cut < 99) { this.bridgeTrees ??= [0, 0]; const nh = Math.max(cut / .345, dy - 1.2); if (cut < .8 && dy < 6 || nh < 5 || !this.D.te?.[k] && nh < o.h * .4) { gone.add(k); this.bridgeTrees[0]++; continue; } this.bridgeTrees[1]++; D.th[k] = Math.max(5, Math.min(D.th[k], Math.floor(nh / 1.1))); D.tr[k] = Math.max(8, Math.min(D.tr[k], Math.round(Math.max(cut, 1) * 8))); } } /* canopies stay clear of bridge decks */ if (room < .7 || big && room + .7 < r * .45 && o.h > 9) { gone.add(k); this.walled[0]++; } else if (room + .7 < r) { D.tr[k] = Math.max(8, Math.round(Math.max(r * .5, room + .7) * 8)); this.walled[1]++; } } this._dropTrees(gone); }
  treePos(k, c, o) { const D = this.D, h = hash(Math.imul(D.tx[k] + 1, 73856093) ^ Math.imul(D.tz[k] + 1, 19349663) ^ Math.imul(c + 1, 83492791)); o.x = this.x0 + (c % this.ncx) * this.ch + D.tx[k] + h; o.z = this.z0 + ((c / this.ncx) | 0) * this.ch + D.tz[k] + (h * 97) % 1; o.h = D.th[k] * (.9 + .2 * h); o.r = h; return o; }
  // ---- playable boundary ---------------------------------------------------
  _bounds() {
    const D = this.D, n = D.bx.length; this.bdx = new Float32Array(n); this.bdz = new Float32Array(n); for (let i = 0; i < n; i++) { this.bdx[i] = D.bx[i] / 10; this.bdz[i] = D.bz[i] / 10; }
  }
  inPlay(x, z) { let r = false; const X = this.bdx, Z = this.bdz; for (let i = 0, j = X.length - 1; i < X.length; j = i++) if ((Z[i] > z) !== (Z[j] > z) && x < (X[j] - X[i]) * (z - Z[i]) / (Z[j] - Z[i]) + X[i]) r = !r; return r; }
  _lakes() { this.lakes = this.D.meta.lakes.map((l) => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, z] of l.p) { a = Math.min(a, x); b = Math.min(b, z); c = Math.max(c, x); d = Math.max(d, z); } return { ...l, b: [a, b, c, d] }; }); }
  // the swimming pool at a point: its number, or -1
  poolAt(x, z) { const D = this.D; if (!this.pools) { const k = D.meta.pcls.indexOf('pool'), L = this.pools = []; let r = 0, v = 0; for (let i = 0; i < D.pk.length; i++) { const p = []; if (D.pk[i] === k) for (let q = v; q < v + D.pl[r]; q++) p.push([D.px[q] / 4, D.pz[q] / 4]); for (let n = 0; n < D.pnr[i]; n++) v += D.pl[r++]; if (p.length) L.push({ p, b: [Math.min(...p.map((q) => q[0])), Math.min(...p.map((q) => q[1])), Math.max(...p.map((q) => q[0])), Math.max(...p.map((q) => q[1]))] }); } } for (let k = 0; k < this.pools.length; k++) { const { p, b } = this.pools[k]; if (x < b[0] || z < b[1] || x > b[2] || z > b[3]) continue; let r = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) r = !r; if (r) return k; } return -1; }
  lakeAt(x, z) { for (const l of this.lakes) { const b = l.b; if (l.r || x < b[0] || z < b[1] || x > b[2] || z > b[3]) continue; const f = (p) => { let r = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) r = !r; return r; }; if (f(l.p) && !l.i.some(f)) return l; } return null; }
  // ---- routing (A* over streets; one-ways respected) -----------------------
  route(from, to, fd = 0) { // fd: force the starting direction (no U-turn)
    // from/to: nearestStreet results. Returns [{e,dir}] or null
    const D = this.D, goal = [D.ra[to.e], D.rb[to.e]], gx = to.x, gz = to.z, G = new Map(), prev = new Map(), heap = [];
    const push = (f, n) => { let i = heap.length; heap.push([f, n]); while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= f) break; heap[i] = heap[p]; i = p; heap[i] = [f, n]; } };
    const pop = () => { const r = heap[0], l = heap.pop(); if (heap.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= l[0]) break; heap[i] = heap[c]; i = c; } heap[i] = l; } return r; };
    const H = (n) => Math.hypot(D.nx[n] / 20 - gx, D.nz[n] / 20 - gz) / 27, W = (e) => 1 / Math.max(9, D.rsp[e] * .447);
    const one = (e) => D.rfl[e] & 2;
    if (from.e === to.e && (!one(from.e) || from.v <= to.v) && (!fd || (to.v - from.v) * fd >= 0)) return [{ e: from.e, dir: from.v <= to.v ? 1 : -1 }];
    const start = (n, c, dir) => { if (c < (G.get(n) ?? 1e9)) { G.set(n, c); prev.set(n, { e: from.e, dir, n: -1 }); push(c + H(n), n); } };
    if (fd >= 0) start(D.rb[from.e], (this.len[from.e] - from.v) * W(from.e), 1); if (!one(from.e) && fd <= 0) start(D.ra[from.e], from.v * W(from.e), -1);
    let end = null, bestEnd = 1e9;
    for (let it = 0; heap.length && it < 20000; it++) {
      const [f, n] = pop(), g = G.get(n); if (f > bestEnd) break; if (f > g + H(n) + 1e-3) continue;
      if (n === goal[0]) { const c = g + to.v * W(to.e); if (c < bestEnd) { bestEnd = c; end = { n, dir: 1 }; } }
      if (n === goal[1] && !one(to.e)) { const c = g + (this.len[to.e] - to.v) * W(to.e); if (c < bestEnd) { bestEnd = c; end = { n, dir: -1 }; } }
      for (let k = this.inc.start[n]; k < this.inc.start[n + 1]; k++) { const c = this.inc.items[k], e = c >> 1, s = c & 1; if (s && one(e)) continue; if (fd && e === from.e && prev.get(n).n === -1) continue; const m = s ? D.ra[e] : D.rb[e], ng = g + this.len[e] * W(e) + .6; if (this.closed && this.closed.has(e)) continue; if (ng < (G.get(m) ?? 1e9)) { G.set(m, ng); prev.set(m, { e, dir: s ? -1 : 1, n }); push(ng + H(m), m); } }
    }
    if (!end) return null; const out = [{ e: to.e, dir: end.dir }]; for (let n = end.n; n !== -1;) { const p = prev.get(n); out.push({ e: p.e, dir: p.dir }); n = p.n; } return out.reverse();
  }
}
// Traffic light cycle, shared by the shader, the AI and the HUD. 0 green, 1 yellow, 2 red
export const CYCLE = 30;
export function sigState(cluster, phase, t) { const p = (t + cluster * 7.3 + (phase ? CYCLE / 2 : 0)) % CYCLE; return p < 11.5 ? 0 : p < 14 ? 1 : 2; }
