// Who says what, and when to keep quiet. Every list is dealt like a deck of cards, so a line only comes back once all the others in its list have been heard.
import * as L from './lines.js';
const rnd = Math.random, LEAD = { campus: ['NC State University', 'Centennial Campus', 'Meredith College', 'Shaw University', "St. Augustine's", 'Vet School', 'University Park'], downtown: ['Downtown', 'State Government Complex', 'Glenwood South', 'Warehouse District', 'Moore Square', 'Village District', 'North Hills', 'Midtown', 'Seaboard'], park: ['Dorothea Dix Park', 'Pullen Park', 'Lake Johnson', 'Fred Fletcher Park', 'Kiwanis Park', 'Lions Park', 'Chavis Heights', 'Crabtree Creek', 'Walnut Creek', 'Museum of Art', 'Raulston Arboretum'], fair: ['State Fairgrounds'], arena: ['Stadium and Arena'] }, ZONE = {};
for (const k in LEAD) for (const d of LEAD[k]) ZONE[d] = k;
// how long Loretta waits before she may use the same kind of remark again
const AGAIN = { crash: 22, off: 45, air: 30, fast: 50, water: 5, pool: 25, tree: 22, smash: 60, reverse: 90, idle: 80, loop: 200, night: 1, sunset: 1, rain: 1, busted: 1, chase: 1, escape: 1, stuck: 20, scooter: 1, honk: 90 };
export class Chatter {
  constructor(G) { this.G = G; this.t = 0; this.last = {}; this.wait = 40; this.think = 70; this.call = 150; this.ped = 3; this.car = 0; this.sm = 0; this.idle = 0; this.back = 0; this.ring = 0; }
  get level() { return this.G.save.set.chat ?? 2; }
  // deal the next line of a list: a shuffled deck, remembered between sessions
  deal(key, list) { const S = this.G.save.said ||= {}; let had = S[key]; if (!Array.isArray(had)) had = S[key] = []; let left = list.map((_, i) => i).filter((i) => !had.includes(i)); if (!left.length) { const keep = had[had.length - 1]; had.length = 0; left = list.map((_, i) => i).filter((i) => i !== keep || list.length === 1); } const i = left[(rnd() * left.length) | 0]; had.push(i); return list[i]; }
  // Loretta reacting to something you did. Now and then she lets it go
  gps(k, sure) { const G = this.G, D = L.GPS[k]; if (!D || !this.level || G.state !== 'play' || G.quipT > 0 || this.t - (this.last[k] ?? -999) < AGAIN[k] * (this.level > 1 ? 1 : 2.5)) return; if (!sure && rnd() < .2) { this.last[k] = this.t - AGAIN[k] * .7; return; } this.last[k] = this.t; G.say('loretta', this.deal(k, D)); this.wait = Math.max(this.wait, 25); }
  bubble(list, key, x, y, z, ref, pitch = 1) { const t = this.deal(key, list); this.G.fx.say(t, x, y, z, ref); this.G.snd.talk?.(150 * pitch + rnd() * 120); }
  driver(kind, c) { if (!c || this.t < this.car || this.level < 1) return; this.car = this.t + (kind === 'close' ? 9 : 4); this.bubble(L.DRIVERS[kind], 'd_' + kind, c.x, c.y + 2.1, c.z, c); }
  dive(x, y, z) { this.says(this.deal('dive', L.DIVES), x, y, z); }
  // a bubble from anybody at all, geese included: with small talk off there are none
  says(...a) { if (this.level) this.G.fx.say(...a); }
  zone() { const G = this.G; return ZONE[G.dist] || 'hood'; }
  smash() { if (++this.sm >= 9) { this.sm = 0; this.gps('smash', 1); } }
  // a street or a place she has something to say about
  lore(P) { const G = this.G; for (const [k, set, w] of [['s_' + G.street, L.STREETS[G.street], 0], ['p_' + G.dist, L.PLACES[G.dist], 1]]) { if (!set) continue; const at = this.last[k]; if (at !== undefined && this.t - at < (set.length > 1 ? 420 : 1500)) continue; this.last[k] = this.t; G.say('loretta', this.deal(k, set)); return 1; } return 0; }
  friend() { const S = this.G.save, L_ = L.CALLS.filter((c) => S.done[c[2]]); if (!L_.length) return 0; const had = S.said?.call || [], n = L.CALLS, open = L_.filter((c) => !had.includes(n.indexOf(c))); const c = (open.length ? open : L_)[(rnd() * (open.length || L_.length)) | 0]; S.said ||= {}; S.said.call = open.length > 1 ? [...had, n.indexOf(c)] : [n.indexOf(c)]; this.G.snd.check?.(); this.G.say(c[0], c[1]); return 1; }
  update(dt, P) {
    const G = this.G; this.t += dt; if (!this.level) return; const v = P.speed, k = this.level > 1 ? 1 : 2.2, still = v < .5;
    // the street comes to you: walkers when you are going slowly or have just honked, drivers when you lean on the horn
    if (G.honking) { this.ring = .45; const S = Math.sin(P.yaw), C = -Math.cos(P.yaw); let b = null, bd = 26; for (const c of G.traffic.cars) { const dx = c.x - P.x, dz = c.z - P.z, f = dx * S + dz * C, d = Math.hypot(dx, dz); if (f > 0 && d < bd && Math.abs(dx * -C + dz * S) < 7) { bd = d; b = c; } } if (b && rnd() < .7) this.driver('honk', b); else if (rnd() < .3) this.gps('honk'); }
    if ((this.ped -= dt) < 0) { this.ped = .4; if (v < 8.5 || this.ring > 0) { let b = null, bd = this.ring > 0 ? 24 : 13; for (const p of G.peds.p) { if (p.j || p.px === undefined) continue; const d = Math.hypot(p.px - P.x, p.pz - P.z); if (d < bd && this.t - (p.said ?? -99) > 60) { bd = d; b = p; } } if (b) { b.said = this.t; this.ped = (6 + rnd() * 9) * k; const z = this.zone(), n = G.stage.time === 'night' && rnd() < .4 ? 'night' : rnd() < .62 ? z : 'any'; this.bubble(L.WALKERS[n] || L.WALKERS.any, 'w_' + n, b.px, b.py + 2.05, b.pz, null, b.sc); } } this.ring = Math.max(0, this.ring - .4); }
    this.idle = still ? this.idle + dt : 0; this.back = P.ground && P.fwd < -2.5 ? this.back + dt : 0; if (this.back > 3.5) { this.back = -20; this.gps('reverse'); }
    if (G.stage.time !== this.when) { if (this.when && G.stage.time !== 'day') { this.soon = G.stage.time; this.soonT = 7; } this.when = G.stage.time; } if (this.soonT > 0 && (this.soonT -= dt) <= 0) this.gps(this.soon, 1);
    // from here on it is small talk, and nobody talks over a job
    if (G.mission || G.police.active) { this.wait = Math.max(this.wait, 14); return; } if (this.idle > 16) { this.idle = -30; this.gps('idle', 1); return; }
    if (this.street !== G.street) { this.street = G.street; this.on = 0; } else this.on = (this.on || 0) + dt; this.wait -= dt; this.think -= dt; this.call -= dt; if (this.wait > 0 || G.quipT > 0 || G.toastBusy() || G.state !== 'play') return;
    if (this.on > 4 && v > 4 && this.lore(P)) { this.wait = (42 + rnd() * 25) * k; return; } if (this.call < 0 && v > 2) { this.call = (200 + rnd() * 120) * k; if (this.friend()) { this.wait = 40 * k; return; } } if (/Beltline/.test(G.street || '') && this.on > 14 && this.t - (this.last.loop ?? -999) > AGAIN.loop) { this.gps('loop', 1); return; }
    if (this.think < 0) { this.think = (95 + rnd() * 70) * k; this.wait = 30; G.say('loretta', this.deal('think', L.THOUGHTS)); }
  }
}
