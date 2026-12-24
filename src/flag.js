// "Flag this": one press saves what is on screen, where it is and the last few seconds of driving, for fixing later. The app writes the files (mac/main.cjs); nothing leaves the computer
const N = 360, K = 18;
export class Flags {
  constructor(G) { this.G = G; this.r = new Float32Array(N * K); this.i = 0; this.want = false; this.busy = false; this.hits = []; this.shown = null; }
  // every frame: where the car and the camera are
  note(dt) { const G = this.G, P = G.car, c = G.cam, q = c.quaternion, o = (this.i++ % N) * K; this.r.set([dt, P.x, P.y, P.z, P.yaw, P.sp, P.sr, P.fwd, c.position.x, c.position.y, c.position.z, q.x, q.y, q.z, q.w, P.kindC, G.shake || 0, P.air], o); }
  hit(v, what) { this.hits.push([+this.G.time.toFixed(2), +v.toFixed(1), what || '']); if (this.hits.length > 12) this.hits.shift(); }
  ask() { if (!this.busy) this.want = true; }
  // straight after the frame is drawn, while the picture still exists
  shoot() {
    this.want = false; this.busy = true; const G = this.G, P = G.car, W = G.W, s = G.stage.r.domElement, w = Math.min(1600, s.width), h = Math.round(w * s.height / s.width), cv = document.createElement('canvas'); cv.width = w; cv.height = h; cv.getContext('2d').drawImage(s, 0, 0, w, h);
    const n = Math.min(this.i, N), rows = []; for (let k = this.i - n; k < this.i; k++) rows.push([...this.r.subarray((k % N) * K, (k % N) * K + K)].map((v) => +v.toFixed(4))); const f = (v) => +v.toFixed(2);
    const info = { x: f(P.x), y: f(P.y), z: f(P.z), yaw: f(P.yaw), mph: Math.round(P.speed * 2.237), street: (P.edge >= 0 && W.name(P.edge)) || G.street || '', near: G.sub || '', edge: P.edge, ground: P.kindC, cam: G.camMode, camP: G.cam.position.toArray().map(f), camQ: G.cam.quaternion.toArray(), fov: f(G.cam.fov), sky: G.stage.time, tier: G.tier(), scale: G.stage.rs, car: P.type, mission: G.def?.id || '', hits: this.hits, now: f(G.time), frames: { columns: 'dt x y z yaw pitch roll speed camX camY camZ qx qy qz qw ground shake air', rows }, cars: G.traffic.cars.filter((c) => Math.hypot(c.x - P.x, c.z - P.z) < 70).map((c) => [c.type, f(c.x), f(c.z), f(c.s || 0)]) };
    const done = (n) => { this.busy = false; G.toast(n ? `Flag ${n} saved` : 'Could not save that flag', n ? info.street || info.near || 'Picture and spot saved' : 'Flags are saved by the Mac app', 2); };
    cv.toBlob(async (b) => { try { const d = new Uint8Array(await b.arrayBuffer()), t = new TextEncoder().encode(JSON.stringify(info)), o = new Uint8Array(4 + t.length + d.length); new DataView(o.buffer).setUint32(0, t.length); o.set(t, 4); o.set(d, 4 + t.length); const r = await fetch('flag', { method: 'POST', body: o }); done(r.ok ? (await r.json()).n : 0); } catch { done(0); } }, 'image/jpeg', .88);
  }
}
