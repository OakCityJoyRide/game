// What you delivered stays where you left it: once a mission is done, the thing stands there for good. Run into it and it flies; it is back the next time you come by.
import { cargo } from './things.js'; import { snap, treeNear } from './missions.js';
const o = {};
// mission, what it is, where, which side of the street, how far along from that point, size, and what is said when you hit it
const KEEP = [
  ['barrel', 'barrelman', [-6223, -376], -1, 0, 1.2, ['NINE BARRELS AGAIN', 'Bram will put him back together. He always does.']],
  ['pumpkin', 'pumpkin', [-6223, -376], -1, 26, 1.7, ['PIE', 'Four more pounds and that would have been a ribbon.']],
  ['walter', 'walter', [-40, 2106], 1, 0, 1.5, ['SORRY, WALTER', 'He has been through worse.']],
  ['chicken', 'hatchicken', [-4242, -2908], 1, 0, 1.6, ['FOWL', 'The committee will hear about this.']],
];
export class Keepsakes {
  constructor(G) { this.G = G; this.n = 0; this.on = new Map(); }
  spot([, , p, sd, along]) { const W = this.G.W, s = snap(W, p), v = Math.max(3, Math.min(W.len[s.e] - 3, s.v + along)); W.at(s.e, v, 0, o); const cx = o.x, cz = o.z;
    for (const k of [2.4, 3.4, 4.8, 1.6]) for (const q of [sd, -sd]) { W.at(s.e, v, q * (W.hw[s.e] + k), o); const x = o.x, z = o.z; if (W.buildingAt(x, z) >= 0 || treeNear(W, x, z, 1)) continue; const y = W.surface(x, z, W.terrain(x, z) + 3, {}).y; return { x, z, y, yaw: Math.atan2(cx - x, -(cz - z)) }; } return null; }
  update(dt, P) {
    const G = this.G; if (++this.n % 40 === 0) for (const k of KEEP) { const id = k[0], d = Math.hypot(k[2][0] - P.x, k[2][1] - P.z), q = this.on.get(id); if (q && (d > 330 || G.mission?.d.id === id)) { G.scene.remove(q.m); this.on.delete(id); } else if (!q && d < 280 && G.save.done[id] && G.mission?.d.id !== id) { const at = this.spot(k); if (!at) continue; const m = cargo(k[1]); m.scale.setScalar(k[5]); m.position.set(at.x, at.y, at.z); m.rotation.set(0, -at.yaw, 0); G.scene.add(m); this.on.set(id, { m, k, ...at, t: 0 }); } }
    for (const q of this.on.values()) { if (q.t) { q.t += dt; q.vy -= 14 * dt; q.m.position.x += q.vx * dt; q.m.position.y += q.vy * dt; q.m.position.z += q.vz * dt; q.m.rotation.x += q.w * dt; q.m.rotation.z += q.w * .6 * dt; if (q.m.position.y < q.y - 6) q.m.visible = false; continue; }
      const d = Math.hypot(q.x - P.x, q.z - P.z); if (d < P.L * .5 + .7 && P.speed > 3 && Math.abs(P.y - q.y) < 3) { q.t = .01; q.vx = P.vx * 1.1; q.vz = P.vz * 1.1; q.vy = 5 + P.speed * .15; q.w = 5; G.snd.crash(4); G.fx.burst(q.x, q.y + 1.2, q.z, 14, { c: q.k[0] === 'chicken' ? [1, 1, 1] : [1, .6, .2], sp: 7, vy: 3, g: 6, s: .4, l: .8, a: 1 }); G.combo.add('smash', 50); G.toast(...q.k[6], 2.6); } }
  }
}
