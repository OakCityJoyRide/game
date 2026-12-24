// Driving, menus and the city map with fingers, for phones and tablets held sideways. Left thumb steers from wherever it lands; right thumb has gas, brake and the handbrake and can slide between them
import { $ } from './ui.js';
const cl = (v, a, b) => v < a ? a : v > b ? b : v, REACH = 54; // how far the thumb goes for full lock
const ICON = { pause: '<path d="M8 5v14M16 5v14"/>', cam: '<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.4"/>', horn: '<path d="M4 10v4h4l7 5V5l-7 5zM18.5 9q2 3 0 6"/>' };
const CSS = `
html,body{position:fixed;inset:0;width:100%;overscroll-behavior:none;touch-action:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
.scroll,.pan{touch-action:pan-y;-webkit-overflow-scrolling:touch}
#hud{left:env(safe-area-inset-left);right:env(safe-area-inset-right)}
#hud>:not(#bubs):not(#toast):not(#big):not(#fps){zoom:var(--k)}
#mm{left:8px;top:8px;bottom:auto;width:94px;height:94px;border-width:4px;box-shadow:0 0 0 3px var(--but),0 5px 0 3px rgba(29,34,51,.35);pointer-events:auto}
#where{left:114px;top:9px;bottom:auto;max-width:25vw}#where b{font-size:17px}#where span{font-size:11px}
#lim{position:absolute;left:-108px;top:101px;font-size:6px;border-width:2px;padding:2px 5px 1px;white-space:nowrap}#lim i{font-size:15px}
#coins{right:150px;top:11px;font-size:20px;gap:5px}#coins svg{width:21px;height:24px}
#heat{right:8px;top:54px;width:132px}#heat div{height:13px;border-width:3px}#heat span{font-size:10px}
#combo{right:8px;top:90px;max-width:26vw}#combo b{font-size:20px}#combo span{font-size:11px}
#top{top:7px;width:32vw}#next{font-size:19px}#obj .t{font-size:14px}#obj .c{font-size:25px}#obj .p{width:170px;height:11px;border-width:3px;margin-top:3px}#obj .w{font-size:14px}#obj .h{font-size:15px}
#toast{max-width:46vw}#toast b{font-size:25px}#toast span{font-size:14px}
#spd{left:50%;right:auto;bottom:4px;width:88px;height:70px;margin-left:-44px}#spd canvas{width:88px;height:70px}
#prompt{bottom:84px;font-size:16px;padding:10px 16px;border-width:3px;pointer-events:auto;max-width:42vw;text-align:center;background:var(--but)}
#quip{bottom:80px;font-size:13px;padding:4px 12px 4px 5px;gap:8px;border-width:3px;border-radius:14px;max-width:38vw}#quip svg{width:46px;height:46px;border-width:3px;border-radius:10px}#prompt:not(.hide)~#quip{bottom:140px}
.bub{font-size:12px;padding:3px 8px;border-width:2px}
.tb{position:absolute;pointer-events:auto;display:flex;align-items:center;justify-content:center;border:4px solid var(--ink);background:rgba(255,246,223,.8);border-radius:50%;font-size:15px;color:var(--ink);box-shadow:0 4px 0 rgba(29,34,51,.5)}.tb.on{background:var(--but);transform:translateY(3px);box-shadow:0 1px 0 rgba(29,34,51,.5)}
.tb svg{width:23px;height:23px;fill:none;stroke:var(--ink);stroke-width:2.8;stroke-linejoin:round;stroke-linecap:round;pointer-events:none}.tb.s{width:40px;height:40px;top:7px;border-width:3px}
#t-gas{right:10px;bottom:16px;width:104px;height:104px;background:rgba(127,214,120,.85);font-size:20px}#t-brk{right:126px;bottom:12px;width:82px;height:82px;background:rgba(242,113,90,.85)}#t-hand{right:92px;bottom:108px;width:66px;height:66px;font-size:12px}#t-gas.on,#t-brk.on,#t-hand.on{background:var(--but)}
#t-steer{position:absolute;left:0;bottom:0;width:40%;height:62%;pointer-events:auto}#t-steer div{position:absolute;left:14px;bottom:16px;width:170px;height:78px;border:4px solid var(--ink);border-radius:40px;background:rgba(255,246,223,.55)}#t-steer div:before,#t-steer div:after{content:"";position:absolute;top:24px;border:11px solid transparent}#t-steer div:before{left:-2px;border-right-color:var(--ink)}#t-steer div:after{right:-2px;border-left-color:var(--ink)}
#t-steer i{position:absolute;left:50%;top:50%;width:62px;height:62px;margin:-31px;border:4px solid var(--ink);border-radius:50%;background:var(--cream);z-index:1}#t-steer.on i{background:var(--but)}
.padon .tb:not(.s),.padon #t-steer{display:none}
#dlg{padding:12px calc(14px + env(safe-area-inset-right)) 14px calc(14px + env(safe-area-inset-left))}#dlg .b{zoom:var(--m);width:min(860px,calc(88vw / var(--m)))}#dlg small{font-size:17px}#dlg .sk{margin-left:14px;font-size:18px;padding:9px 20px}
#menu .pan,#card .pan{zoom:var(--m);max-height:calc(96vh / var(--m));max-width:calc((100vw - env(safe-area-inset-left) - env(safe-area-inset-right) - 16px) / var(--m));overflow-y:auto;padding:18px 26px}.pan .todo{order:9;margin:16px 0 0}.pan h2{font-size:30px}.pan .sub{margin-bottom:10px}.pan .row{margin-top:12px}.pan .ms button{padding:12px 18px;font-size:17px}.opt .seg button{padding:11px 16px}.opt input{height:44px}
#title{padding-left:calc(5vw + env(safe-area-inset-left))}#title .l{margin-bottom:22px}#title .col{zoom:var(--m);display:grid;grid-template-columns:1fr 1fr;width:470px;gap:12px}#title .col button{padding:13px 16px}#title .col .pri{grid-column:1/3}
#map .k{left:calc(10px + env(safe-area-inset-left));top:10px;padding:7px 13px;font-size:12px;border-width:3px;border-radius:14px;pointer-events:none}#map .k h2{font-size:16px}#t-close{position:absolute;right:calc(12px + env(safe-area-inset-right));top:12px;font-size:19px;padding:12px 18px;z-index:2}
#turn{position:fixed;inset:0;z-index:99;background:#7cc4ff;display:none;flex-direction:column;align-items:center;justify-content:center;gap:26px;font-size:24px;text-align:center;padding:30px}#turn i{width:62px;height:106px;border:6px solid var(--ink);border-radius:14px;background:var(--cream);animation:turn 2.2s infinite}@keyframes turn{0%,20%{transform:rotate(0)}60%,100%{transform:rotate(-90deg)}}@media(orientation:portrait){#turn{display:flex}}`;
export class Touch {
  constructor(G) {
    this.G = G; this.on = new Map(); this.steer = 0; const st = document.createElement('style'); st.textContent = CSS; document.head.append(st); document.body.classList.add('touch'); const vp = $('meta[name=viewport]'); vp.content = 'width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover';
    const hud = $('#hud'), add = (id, cls, html, to = hud) => { const d = document.createElement('div'); d.id = id; d.className = cls; d.innerHTML = html; to.append(d); return d; }, svg = (k) => `<svg viewBox="0 0 24 24">${ICON[k]}</svg>`;
    const S = this.pad = add('t-steer', '', '<div><i></i></div>'); this.knob = S.querySelector('i'); add('t-gas', 'tb', 'GAS'); add('t-brk', 'tb', 'BRAKE'); add('t-hand', 'tb', 'DRIFT'); const x = add('t-pause', 'tb s', svg('pause')), c = add('t-cam', 'tb s', svg('cam')), h = add('t-horn', 'tb s', svg('horn')); x.style.right = '8px'; c.style.right = '54px'; h.style.right = '100px';
    add('turn', '', '<i></i>Turn your phone sideways to drive', document.body);
    // pedals: a thumb may slide from one to the next without lifting
    const PED = ['t-gas', 't-brk', 't-hand']; for (const id of PED) $('#' + id).addEventListener('pointerdown', (e) => { this.on.set(e.pointerId, id); this._lit(); });
    addEventListener('pointermove', (e) => { if (e.pointerId === this.sid) return this._turn(e.clientX - this.sx); if (!this.on.has(e.pointerId)) return; const q = document.elementFromPoint(e.clientX, e.clientY)?.id; if (PED.includes(q) && q !== this.on.get(e.pointerId)) { this.on.set(e.pointerId, q); this._lit(); } });
    const up = (e) => { if (e.pointerId === this.sid) { this.sid = null; S.classList.remove('on'); this._turn(0); } if (this.on.delete(e.pointerId)) this._lit(); }; for (const k of ['pointerup', 'pointercancel']) addEventListener(k, up, true); S.addEventListener('pointerdown', (e) => { if (this.sid != null) return; this.sid = e.pointerId; this.sx = e.clientX; S.classList.add('on'); this._turn(0); });
    // while a thumb is on the gas the browser does not report clicks by a second finger, so everything used while driving answers to the touch itself
    const tap = (el, f) => el.addEventListener('pointerdown', (e) => { e.stopPropagation(); G.usePad(false); if (G.state === 'play') { f(); el.classList.add('on'); setTimeout(() => el.classList.remove('on'), 140); } }); tap(x, () => G.act('pause')); tap(c, () => G.act('cam')); tap(h, () => G.act('horn')); tap($('#mm'), () => G.act('map')); tap($('#prompt'), () => G.act('use'));
    const D = $('#dlg'); D.onclick = null; D.addEventListener('pointerup', (e) => G.ui.adv(!!e.target.closest?.('.sk')));
    // look around: drag anywhere that is not a control
    const cv = $('#c'); let look = null; cv.addEventListener('pointerdown', (e) => { look = [e.pointerId, e.clientX, e.clientY]; }); cv.addEventListener('pointermove', (e) => { if (!look || look[0] !== e.pointerId || G.state !== 'play') return; G.orb += (e.clientX - look[1]) * .008; G.orb = Math.atan2(Math.sin(G.orb), Math.cos(G.orb)); G.orbY = cl(G.orbY + (e.clientY - look[2]) * .005, -.25, .9); G.orbT = 1.6; look[1] = e.clientX; look[2] = e.clientY; });
    this._map();
    // sound starts on the end of a touch, not on its start
    for (const k of ['touchend', 'click']) addEventListener(k, () => { if (G.state !== 'load') G.snd.init(); }, true);
    addEventListener('touchmove', (e) => { if (!e.target.closest?.('.pan,.scroll,input')) e.preventDefault(); }, { passive: false }); for (const k of ['gesturestart', 'contextmenu', 'dblclick']) addEventListener(k, (e) => e.preventDefault());
    const away = () => { this.clear(); if (G.state === 'play') G.pause(); if (G.state !== 'load') G.persist(); }; document.addEventListener('visibilitychange', () => { if (document.hidden) away(); }); addEventListener('pagehide', away); matchMedia('(orientation: portrait)').addEventListener?.('change', (e) => { if (e.matches) away(); });
    // the phone may take the graphics chip away from a page left in the background. Everything it held is gone, so start again from the saved game
    cv.addEventListener('webglcontextlost', () => { if (this.lost) return; this.lost = 1; G.persist(); const go = () => { if (!document.hidden) location.reload(); }; if (performance.now() > 20000) { go(); document.addEventListener('visibilitychange', go); } });
    // with a controller nobody touches the glass, and the phone would dim and lock in the middle of a drive
    let lock = null, busy = false; setInterval(async () => { const want = G.padOn && !document.hidden && (G.state === 'play' || G.state === 'talk'); if (busy || !navigator.wakeLock || want === !!(lock && !lock.released)) return; busy = true; try { if (want) lock = await navigator.wakeLock.request('screen'); else { await lock.release(); lock = null; } } catch {} busy = false; }, 2000);
    this.size(); addEventListener('resize', () => this.size());
  }
  size() { const s = document.documentElement.style, w = innerWidth, h = innerHeight; s.setProperty('--k', cl(Math.min(w / 760, h / 345), .78, 1.7).toFixed(3)); s.setProperty('--m', cl(h / 500, .66, 1.25).toFixed(3)); }
  clear() { this.on.clear(); this.sid = null; this.pad.classList.remove('on'); this._turn(0); this._lit(); }
  _turn(dx) { const v = cl(dx / REACH, -1, 1); this.steer = Math.sign(v) * Math.abs(v) ** 1.35; this.knob.style.transform = `translateX(${v * 50}px)`; }
  _lit() { const s = new Set(this.on.values()); for (const id of ['t-gas', 't-brk', 't-hand']) $('#' + id).classList.toggle('on', s.has(id)); this.held = s; }
  // the handbrake keeps the gas on: one thumb cannot hold both
  add(c) { const s = this.held; if (s?.has('t-gas') || s?.has('t-hand')) c.thr = 1; if (s?.has('t-brk')) c.brk = 1; if (s?.has('t-hand')) c.hand = true; if (this.steer) c.steer = this.steer; }
  _map() {
    const G = this.G, M = $('#map'), P = new Map(); let pinch = null; $('#map .k').innerHTML = '<h2>Raleigh, inside the Beltline</h2><span class="kb">Drag to move, pinch to zoom, tap to set a pin</span><span class="gp">Left stick moves, triggers zoom, bottom button sets a pin, right button closes</span>'; const b = document.createElement('button'); b.id = 't-close'; b.textContent = 'Drive'; M.append(b); for (const k of ['pointerdown', 'pointerup']) b.addEventListener(k, (e) => e.stopPropagation()); b.onclick = () => G.closeMap();
    const two = () => { const [a, b] = [...P.values()]; return { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 }; };
    M.addEventListener('pointerdown', (e) => { P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 2) pinch = two(); if (pinch) e.stopImmediatePropagation(); }, true);
    M.addEventListener('pointermove', (e) => { if (P.has(e.pointerId)) P.set(e.pointerId, [e.clientX, e.clientY]); if (!pinch) return; e.stopImmediatePropagation(); if (P.size !== 2) return; const q = two(), v = G.mv, s = cl(v.s * q.d / pinch.d, .06, 2.4), w = innerWidth / 2, h = innerHeight / 2; v.x += (pinch.x - w) / v.s - (q.x - w) / s; v.z += (pinch.y - h) / v.s - (q.y - h) / s; v.s = s; pinch = q; G.drawMap(); }, true);
    const end = (e) => { P.delete(e.pointerId); if (pinch) { e.stopImmediatePropagation(); if (!P.size) pinch = null; } }; for (const k of ['pointerup', 'pointercancel']) M.addEventListener(k, end, true);
  }
}
