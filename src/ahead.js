// The next cross street: its name appears small at the top of the screen, grows as you get close, and goes once you are past it
import { wrap } from './car.js';
const tidy = (n) => (n || '').split(';')[0].replace(/^I 440$/, 'I-440 (The Beltline)').replace(/^I 40$/, 'I-40'), base = (n) => n.replace(/^(North|South|East|West) (?=\S+ \S)/, '');
export class Ahead {
  constructor(W) { this.W = W; this.t = 0; this.next = null; this.lost = 0; this.show = { name: '', k: 0, a: 0 }; this.road = ''; }
  // the street under the car that runs the way it is going, even in the middle of a junction
  _road(P, h) { const W = this.W, D = W.D; let best = null, bs = 1e9; W.segsAt(P.x, P.z, (s, e, t, d, u) => { if (D.rc[e] > 7) return; const y = W.py[s] + (W.py[s + 1] - W.py[s]) * t; if (Math.abs(y - P.y) > 3) return; const a = Math.atan2(W.px[s + 1] - W.px[s], -(W.pz[s + 1] - W.pz[s])), c = Math.cos(a - h); if (Math.abs(c) < .6) return; const q = Math.abs(u) + (1 - Math.abs(c)) * 14 - (W.name(e) === this.road ? 4 : 0); if (q < bs) { bs = q; best = { e, dir: c > 0 ? 1 : -1, v: W.ps[s] + (W.ps[s + 1] - W.ps[s]) * t }; } }, 3); return best; }
  // follow the street ahead to the first junction where another named street leaves it
  _look(r, range) {
    const W = this.W, D = W.D, me = base(tidy(W.name(r.e))), o = {}; let e = r.e, dir = r.dir, d = dir > 0 ? W.len[e] - r.v : r.v;
    for (let hop = 0; hop < 14 && d < range; hop++) {
      const nd = dir > 0 ? D.rb[e] : D.ra[e], end = dir > 0 ? W.len[e] : 0; W.at(e, end, 0, o); const h = Math.atan2(o.dx * dir, -o.dz * dir), L = [], names = []; let on = -1, oa = .7;
      for (let k = W.inc.start[nd]; k < W.inc.start[nd + 1]; k++) { const q = W.inc.items[k], f = q >> 1, s = q & 1; if (f === e) continue; W.at(f, s ? W.len[f] : 0, 0, o); const z = s ? -1 : 1, a = wrap(Math.atan2(o.dx * z, -o.dz * z) - h), n = tidy(W.name(f)), w = Math.abs(a) - (n && base(n) === me ? .6 : 0) + (D.rc[f] === 6 && D.rc[e] !== 6 ? .3 : 0); L.push([q, a, n]); if (w < oa) { oa = w; on = q; } }
      for (const [q, a, n] of L.sort((p, q) => p[1] - q[1])) if (q !== on && n && base(n) !== me && Math.abs(a) > .4 && Math.abs(a) < 2.75) { const i = names.findIndex((m) => base(m) === base(n)); if (i < 0) names.push(n); else if (names[i] !== n) names[i] = base(n); }
      if (names.length) return { name: names.slice(0, 2).join('  /  '), d, nd };
      if (on < 0) return null; e = on >> 1; dir = on & 1 ? -1 : 1; d += W.len[e];
    } return null;
  }
  update(dt, P) {
    const S = this.show, sp = P.speed, range = Math.max(95, Math.min(260, 55 + sp * 5));
    if ((this.t -= dt) <= 0) { this.t = .08; const fwd = P.vx * Math.sin(P.yaw) - P.vz * Math.cos(P.yaw), h = sp > 2.5 ? Math.atan2(P.vx, -P.vz) : P.yaw, r = sp > 2.5 && fwd < -1 ? null : this._road(P, h); if (r) { this.lost = 0; this.road = this.W.name(r.e); this.next = this._look(r, range); } else if ((this.lost += .08) > .35) this.next = null; } else if (this.next) this.next.d -= sp * dt;
    const n = this.next; if (n && (S.a < .02 || S.name === n.name)) { S.name = n.name; const k = Math.max(0, Math.min(1, 1 - (n.d - 10) / (range - 10))), j = 1 - Math.exp(-dt * 9); if (S.a < .02) S.k = k; S.k += (k - S.k) * j; S.a += (Math.min(.95, .45 + k * .7) - S.a) * (1 - Math.exp(-dt * 6)); } else { S.a = Math.max(0, S.a - dt * 4); if (S.a > 0) S.k = Math.min(1.12, S.k + dt * .35); }
    return S;
  }
}
