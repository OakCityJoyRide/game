// The to-do list: three small things to do while you drive about. Finish all three for a bonus and a new list. It counts during missions too.
import { TO } from './errands.js';
const rnd = Math.random, int = (a, b) => a + ((rnd() * (b - a + 1)) | 0), pick = (L) => L[(rnd() * L.length) | 0], s_ = (n, w, p) => `${n} ${n === 1 ? w : p || w + 's'}`;
// weight, how many, what it says, how progress is shown (none for things you either did or did not)
const GOALS = {
  slide: { w: 3, n: () => int(5, 11), t: (n) => `Slide sideways for ${s_(n, 'second')}, all told`, u: 's' },
  air: { w: 3, n: () => int(3, 6), t: (n) => `Spend ${s_(n, 'second')} off the ground`, u: 's' },
  close: { w: 3, n: () => int(4, 8), t: (n) => `Miss ${s_(n, 'car')} by almost nothing` },
  smash: { w: 3, n: () => int(12, 24), t: (n) => `Flatten ${n} things the city can replace` },
  chain: { w: 2, n: () => int(5, 14) * 100, t: (n) => `Land a stunt chain worth ${n} points`, max: 1 },
  errand: { w: 3, n: () => int(1, 2), t: (n) => n > 1 ? 'Help two people who flag you down' : 'Help somebody who flags you down', if: (S) => S.set.errands !== false },
  coins: { w: 2, n: () => int(4, 9) * 10, t: (n) => `Pick up ${n} acorns off the street` },
  miles: { w: 2, n: () => int(3, 6), t: (n) => `Drive ${s_(n, 'mile')}. Any direction`, u: ' mi' },
  clean: { w: 3, n: () => 1, t: () => 'Go a full mile without hitting one thing', u: ' mi', streak: 1 },
  fast: { w: 2, n: () => 70, t: (n) => `Touch ${n} MPH somewhere sensible`, u: ' MPH', max: 1 },
  dirt: { w: 2, n: () => .5, t: () => 'Drive half a mile where there is no road', u: ' mi' },
  back: { w: 2, n: () => int(6, 12), t: (n) => `Drive backward for ${n} seconds straight`, u: 's', streak: 1 },
  wheels: { w: 1, n: () => 1, t: () => 'Ride a mile on two wheels', u: ' mi' },
  ramp: { w: 2, n: () => int(1, 3), t: (n) => n > 1 ? `Take ${n} proper ramps` : 'Take a proper ramp' },
  dodge: { w: 1.5, n: () => int(3, 5), t: (n) => `On the freeway, dodge ${n} things that fall off a car` },
  roll: { w: 1.5, n: () => int(4, 9) * 100, t: (n) => `Bump a runaway acorn ${n} feet`, u: ' ft', max: 1 },
  duel: { w: 1.5, n: () => 1, t: () => 'Win a race against a stranger at the curb' },
  place: { w: 4, n: () => 1, t: (n, p) => `Stop by ${p[0]}` },
};
const DONE = ['Crossed off.', 'One less thing.', 'Look at you, finishing things.', 'Your mother would be proud. Of this one.', 'That was on the list for a reason. Probably.'];
export class Todo {
  constructor(G) { this.G = G; this.say = 0; this.next = 0; }
  get S() { const s = this.G.save.todo; return s && Array.isArray(s.L) && s.L.length === 3 && s.L.every((g) => GOALS[g.k]) ? s : (this.G.save.todo = { L: this.fresh(), n: s?.n || 0 }); }
  fresh(old = []) { const S = this.G.save, P = this.G.car, left = Object.keys(GOALS).filter((k) => !old.includes(k) && (!GOALS[k].if || GOALS[k].if(S))), L = []; while (L.length < 3) { let q = left.reduce((a, k) => a + GOALS[k].w, 0) * rnd(), i = 0; while ((q -= GOALS[left[i]].w) > 0 && i < left.length - 1) i++; const k = left.splice(i, 1)[0], g = { k, n: GOALS[k].n(), h: 0 }; if (k === 'place') { const far = TO.filter((t) => { const d = P ? Math.hypot(t[1] - P.x, t[2] - P.z) : 1e3; return d > 500 && d < 3200; }); g.p = pick(far.length ? far : TO).slice(0, 3); } L.push(g); } return L; }
  text(g) { return GOALS[g.k].t(g.n, g.p); }
  prog(g) { const d = GOALS[g.k]; if (g.d || g.n === 1 && !d.u || d.max && !d.u) return ''; const f = g.n % 1 || d.u === ' mi' ? g.h.toFixed(1) : Math.floor(g.h); return `${f} of ${g.n}${d.u || ''}`; }
  hit(k, v = 1) { const G = this.G; if (G.state !== 'play') return; for (const g of this.S.L) { if (g.k !== k || g.d) continue; g.h = GOALS[k].max ? Math.max(g.h, v) : g.h + v; if (g.h >= g.n) this.finish(g); } }
  wants(k) { return this.S.L.some((g) => g.k === k && !g.d); }
  zero(k) { for (const g of this.S.L) if (g.k === k && !g.d) g.h = 0; }
  finish(g) { const G = this.G, S = this.S; g.d = 1; g.h = g.n; G.save.coins += 10; G.snd.check(); const left = S.L.filter((q) => !q.d).length; this.q = [left ? 'CROSSED OFF' : 'LIST COMPLETE!', left ? `${this.text(g)}. +10 acorns` : `All three done. +${40 + Math.min(60, S.n * 5)} acorns`, left]; this.say = .1; }
  html() { return `<div class="todo"><b>To do</b>${this.S.L.map((g) => `<span class="${g.d ? 'd' : ''}"><i>${g.d ? '✓' : ''}</i>${this.text(g)}<em>${this.prog(g)}</em></span>`).join('')}</div>`; }
  update(dt, P) {
    const G = this.G, mi = P.speed * dt / 1609, S = this.S; for (const g of S.L) { if (g.d) continue; if (g.k === 'miles') this.hit('miles', mi); else if (g.k === 'clean') this.hit('clean', mi); else if (g.k === 'fast') { if (P.ground) this.hit('fast', P.speed * 2.237); } else if (g.k === 'dirt') { if (P.ground && P.off > .8 && P.speed > 3) this.hit('dirt', mi); } else if (g.k === 'wheels') { if (P.v.two) this.hit('wheels', mi); } else if (g.k === 'back') { if (P.ground && P.fwd < -1.5) this.hit('back', dt); else if (P.fwd > .5) g.h = 0; } else if (g.k === 'place') { if (P.speed < 9 && Math.hypot(P.x - g.p[1], P.z - g.p[2]) < 75) this.hit('place'); } }
    if (this.say > 0 && (this.say -= dt) <= 0) { if (G.toastBusy?.()) this.say = .4; else { G.toast(this.q[0], this.q[2] ? this.q[1] : this.q[1], 2.8); if (this.q[2] === 0) { const n = 40 + Math.min(60, S.n * 5); G.save.coins += n; G.snd.card(); G.save.todo = { L: this.fresh(S.L.map((g) => g.k)), n: S.n + 1 }; this.next = 6; } } }
    if (this.next > 0 && !G.mission && (this.next -= dt) <= 0) G.toast('NEW LIST', this.S.L.map((g) => this.text(g)).join('. ') + '.', 5);
  }
}
