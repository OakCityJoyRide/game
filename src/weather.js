// Weather and the turning of the day: one flat list of sky and light values per hour, blended from one to the next, and showers that come and go.
import * as THREE from 'three'; import { U } from './materials.js'; import { below } from './tunnel.js';
const cl = (v, a, b) => v < a ? a : v > b ? b : v, HEX = ['top', 'mid', 'low', 'gnd', 'sun', 'fog', 'cloud'], c3 = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
const flat = (p) => { const k = p.look, q = { az: p.az, el: p.el, hemA: c3(p.hemi[0]), hemB: c3(p.hemi[1]), hemI: p.hemi[2], sunI: p.sunI, env: p.env, night: p.night, near: 260, far: 4200, over: 0, ...p.x, exp: k.exp, sat: k.sat, con: k.con, bloom: k.bloom, tint: k.tint, lift: k.lift, ao: k.ao }; for (const n of HEX) q[n] = c3(p[n]); return q; };
const CLEAR = {
  day: { top: 0x1f6fe0, mid: 0x62b4ff, low: 0xcfeaff, gnd: 0xa39c86, sun: 0xfff0cf, sunI: 4.3, env: .70, hemi: [0xfff0d8, 0xd2c4a4, 1.25], fog: 0xbfe0fa, night: 0, az: .7, el: .80, cloud: 0xffffff, look: { exp: .80, sat: 1.15, con: 1.20, bloom: .075, tint: [1.02, 1, .985], lift: [0, 0, 0], ao: [.19, .19, .27] } },
  sunset: { top: 0x3b4db4, mid: 0xff9566, low: 0xffc983, gnd: 0x9a6a58, sun: 0xffb070, sunI: 3.9, env: .85, hemi: [0xffe2cc, 0xb09a94, 1.0], fog: 0xf4b58c, night: .45, az: 2.5, el: .27, cloud: 0xffb896, look: { exp: .92, sat: 1.12, con: 1.16, bloom: .13, tint: [1.05, .99, .95], lift: [.003, 0, .006], ao: [.24, .12, .36] } },
  night: { top: 0x060b2c, mid: 0x16265f, low: 0x37508f, gnd: 0x1a2140, sun: 0x9db8ff, sunI: .85, env: 1.15, hemi: [0x5f7cd0, 0x2b3258, .55], fog: 0x1c2a5c, night: 1, az: 1.1, el: .8, cloud: 0x35457e, look: { exp: 1.18, sat: 1.12, con: 1.10, bloom: .22, tint: [1, 1, 1.03], lift: [.001, .002, .008], ao: [.10, .10, .30] } } };
const WET = {
  day: { ...CLEAR.day, top: 0x56708c, mid: 0x8098ab, low: 0xb4c4cc, gnd: 0x7a7b72, sun: 0xe6eef2, sunI: 1.1, env: .95, hemi: [0xe2ecf2, 0xb0aa98, 1.5], fog: 0xa4b5be, night: .16, cloud: 0x8b9aa8, x: { near: 45, far: 1500, over: 1 }, look: { exp: .92, sat: 1.12, con: 1.16, bloom: .10, tint: [.98, 1, 1.03], lift: [0, 0, .003], ao: [.17, .18, .27] } },
  sunset: { ...CLEAR.sunset, top: 0x474b78, mid: 0x8d6f86, low: 0xd09a86, gnd: 0x6f5a58, sun: 0xffc0a0, sunI: 1.0, env: 1.0, hemi: [0xe6cdd0, 0x8f8490, 1.2], fog: 0xa88892, night: .55, cloud: 0x84708c, x: { near: 45, far: 1300, over: 1 }, look: { exp: .95, sat: 1.10, con: 1.14, bloom: .15, tint: [1.03, .99, 1], lift: [.002, 0, .007], ao: [.20, .14, .34] } },
  night: { ...CLEAR.night, top: 0x0a0f26, mid: 0x18233f, low: 0x35425f, gnd: 0x161c30, sunI: .35, env: 1.2, hemi: [0x5c74b4, 0x2a3150, .62], fog: 0x1c2744, cloud: 0x222c48, x: { near: 35, far: 1100, over: 1 }, look: { exp: 1.2, sat: 1.12, con: 1.10, bloom: .25, tint: [1, 1, 1.03], lift: [.001, .002, .009], ao: [.10, .10, .30] } } };
for (const T of [CLEAR, WET]) for (const k in T) T[k] = flat(T[k]);
export const sky = (name, rain) => (rain ? WET : CLEAR)[name];
export const mix = (a, b, k, out = {}) => { for (const n in b) { if (n === 'az' || n === 'el') continue; const x = a[n], y = b[n]; if (typeof y === 'number') out[n] = x + (y - x) * k; else { const o = out[n] ||= [0, 0, 0]; for (let i = 0; i < 3; i++) o[i] = x[i] + (y[i] - x[i]) * k; } } const q = k < .5 ? a : b; out.az = q.az; out.el = q.el; if (a.az !== b.az || a.el !== b.el) out.sunI *= Math.abs(Math.cos(k * Math.PI)) ** .8; return out; }; // the light dims, then comes back from its new place, instead of every shadow in town sweeping round

const N = 2000, BOX = [24, 15, 24];
export class Rain {
  constructor(scene) {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const s = new Float32Array(N * 4); for (let i = 0; i < s.length; i++) s[i] = Math.random(); g.setAttribute('iS', new THREE.InstancedBufferAttribute(s, 4)); this.g = g;
    this.u = { cam: { value: new THREE.Vector3() }, mid: { value: new THREE.Vector3() }, fall: { value: new THREE.Vector3() }, ax: { value: new THREE.Vector3() }, col: { value: new THREE.Vector4() }, px: { value: .001 }, ca: { value: [new THREE.Vector4(), new THREE.Vector4()] }, cb: { value: [new THREE.Vector4(0, 0, 0, -1e9), new THREE.Vector4(0, 0, 0, -1e9)] } };
    this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: this.u, vertexShader: `attribute vec4 iS;uniform vec3 cam,mid,fall,ax;uniform vec4 ca[2],cb[2];uniform float px;varying vec2 q;varying float a;
      void main(){ vec3 B=vec3(${BOX.map((v) => v.toFixed(1)).join(',')}); vec3 p=mid+(fract(iS.xyz+(fall*(.85+.3*iS.w)-mid)/B)-.5)*B; bool dry=false;
        for(int i=0;i<2;i++){ vec2 r=p.xz-ca[i].xy; float s=dot(r,ca[i].zw),u=dot(r,vec2(-ca[i].w,ca[i].z)); if(p.y<cb[i].w&&abs(u)<cb[i].x&&s>cb[i].y&&s<cb[i].z) dry=true; }
        vec3 v=p-cam; float d=length(v); vec3 side=normalize(cross(ax,v)+vec3(1e-5)); float w=max(.0085+.006*iS.w,d*px); q=vec2(position.x,position.y); a=smoothstep(.9,2.4,d)*(1.-smoothstep(9.,13.5,d))*(.55+.45*iS.w)*min(1.,.014/(d*px)); if(dry) a=0.;
        gl_Position=a>.002?projectionMatrix*viewMatrix*vec4(p+side*position.x*w+ax*(position.y-.5)*(.7+.6*iS.w),1.):vec4(2.,2.,2.,1.); }`, fragmentShader: 'uniform vec4 col;varying vec2 q;varying float a;void main(){gl_FragColor=vec4(col.rgb,col.a*a*(1.-abs(q.x))*smoothstep(0.,.35,q.y)*smoothstep(1.,.8,q.y));}' }));
    this.m.frustumCulled = false; this.m.renderOrder = 8; this.m.visible = false; scene.add(this.m); this.off = new THREE.Vector3(); this.pc = new THREE.Vector3(); this.v = new THREE.Vector3(); this.d = new THREE.Vector3(); this.covT = 0; this.under = false;
  }
  // roofs over the road close by: tunnels and the undersides of bridges, as up to two straight strips the drops leave out
  _cover(W, x, y, z) { const D = W.D, L = [], T = below(W, x, z, y) || (W.tun || []).find((t) => x > t.bb[0] - 12 && z > t.bb[1] - 12 && x < t.bb[2] + 12 && z < t.bb[3] + 12); if (T) L.push([T.a[0], T.a[1], T.d[0], T.d[1], T.w + 1.2, T.p[0], T.p[1], T.c + .6, 0]); const seen = new Set(); W.segsAt(x, z, (s, e, f, d) => { if (!(D.rfl[e] & 1) || seen.has(e) || L.length > 3) return; const Y = W.py[s] + (W.py[s + 1] - W.py[s]) * f; if (Y < y + 1.2 || Y - W.terrain(x, z) < 3) return; seen.add(e); const dx = W.px[s + 1] - W.px[s], dz = W.pz[s + 1] - W.pz[s], l = Math.hypot(dx, dz) || 1; L.push([W.px[s] + dx * f, W.pz[s] + dz * f, dx / l, dz / l, W.hw[e] + .5, -32, 32, Y - .4, Math.abs(d)]); }, 16); L.sort((a, b) => a[8] - b[8]); this.under = false;
    for (let i = 0; i < 2; i++) { const q = L[i], a = this.u.ca.value[i], b = this.u.cb.value[i]; if (!q) { b.w = -1e9; continue; } a.set(q[0], q[1], q[2], q[3]); b.set(q[4], q[5], q[6], q[7]); const rx = x - q[0], rz = z - q[1], s = rx * q[2] + rz * q[3], u = rz * q[2] - rx * q[3]; if (y < q[7] && Math.abs(u) < q[4] && s > q[5] && s < q[6]) this.under = true; } }
  frame(dt, k, W, cam, P, h, lite) {
    const m = this.m; m.visible = k > .01; if (!m.visible) { this.fresh = true; return; } const u = this.u, c = cam.position, e = cam.matrixWorld.elements; if (this.fresh) { this.pc.copy(c); this.v.set(0, 0, 0); this.covT = 0; this.fresh = false; } const g = Math.max(dt, .004); this.d.copy(c).sub(this.pc).divideScalar(g); this.pc.copy(c); if (this.d.length() < 90) this.v.lerp(this.d, 1 - Math.exp(-dt * 10));
    this.off.set(this.off.x + dt * 1.6, this.off.y - dt * 15, this.off.z + dt * .8); for (let i = 0; i < 3; i++) { const b = ['x', 'y', 'z'][i], w = BOX[i] * 200; if (Math.abs(this.off[b]) > w) this.off[b] %= w; } u.fall.value.copy(this.off);
    u.ax.value.set(1.6, -15, .8).sub(this.v).multiplyScalar(.034); const l = u.ax.value.length(); if (l > 1.1) u.ax.value.multiplyScalar(1.1 / l); u.cam.value.copy(c); u.mid.value.set(c.x - e[8] * 8, c.y - e[9] * 8, c.z - e[10] * 8); u.px.value = Math.tan(cam.fov * Math.PI / 360) * 1.1 / h; this.g.instanceCount = Math.round(N * (lite ? .55 : 1) * k); if ((this.covT -= dt) <= 0) { this.covT = .1; this._cover(W, c.x, c.y, c.z); }
  }
}
export class Weather {
  constructor(G) { this.G = G; this.reset(); }
  reset() { this.on = false; this.fall = 0; this.wet = 0; this.t = 0; this.at = 420; this.end = 0; this.bow = 0; this.bowT = 0; U.uWet.value.set(0, 0); this.G.snd.shower(0); }
  get set() { return this.G.save.set.weather || 'cycle'; }
  // should it be raining now
  want(dt) { const G = this.G, s = this.set; if (s === 'rain') return true; if (s === 'clear' || G.auto && !this.force) return false; this.t += dt; if (this.end) { if (this.t < this.end) return true; this.end = 0; this.at = this.t + 480 + Math.random() * 420; return false; } if (this.t < this.at || this.timed) return false; this.end = this.t + 105 + Math.random() * 35; return true; }
  get timed() { const M = this.G.mission; return !!M && (M.k === 'race' || M.trial || !!this.G.def?.trial || M.limit > 0); }
  update(dt, P) {
    const G = this.G, was = this.on, on = this.on = this.want(dt), S = G.stage; if (was && !on && S.time === 'day' && this.wet > .5) this.bowT = 62;
    this.fall = cl(this.fall + (on ? dt / 7 : -dt / 9), 0, 1); this.wet = cl(this.wet + (this.fall > .25 ? dt / 13 : -dt / 60), 0, 1); if (this.bowT > 0) { this.bowT -= dt; if (S.time !== 'day' || on) this.bowT = Math.min(this.bowT, 6); this.bow = cl(Math.min((62 - this.bowT - 5) / 9, this.bowT / 12), 0, 1); } else this.bow = 0;
    U.uWet.value.set(this.wet * this.wet * (3 - 2 * this.wet), this.fall); P.wet = this.wet > .3 && !this.timed ? 1 - .1 * this.wet : 1; G.snd.shower(this.fall, S.rain.under);
    if (this.wet > .35 && P.ground && P.speed > 8 && P.off < .5 && !S.rain.under) { const s = Math.sin(P.yaw), c = Math.cos(P.yaw), v = P.v; for (const k of [-1, 1]) if (Math.random() < dt * Math.min(45, P.speed * 2) * this.wet) G.fx.puff(P.x + c * k * v.W * .8 - s * v.wb / 2, P.y + .16, P.z + s * k * v.W * .8 + c * v.wb / 2, { c: S.time === 'night' ? [.34, .38, .48] : [.80, .85, .90], sp: 1.4, vy: 1.3, g: 4, s: .20, gr: 2.2, l: .42, a: .12, vx: P.vx * .45, vz: P.vz * .45 }); }
  }
  // skip straight to how things would be by now
  snap() { const G = this.G; this.on = this.want(0); this.fall = this.on ? 1 : 0; this.wet = this.on ? 1 : 0; this.bow = this.bowT = 0; }
}
