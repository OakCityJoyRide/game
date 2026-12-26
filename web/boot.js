// The web page's front door: shows the front page (landing.html) until Play is pressed, checks the browser, downloads the game with an honest progress bar, then starts it. FILES is filled in by tools/web.mjs
(() => {
  const FILES = /*FILES*/[], PHONES = /*PHONES*/false, $ = (s) => document.querySelector(s), bar = $('#load .p i'), msg = $('#load span'), MB = (n) => (n / 1e6).toFixed(0);
  const say = (html, ...btns) => { $('#load .p').style.display = 'none'; msg.innerHTML = html; msg.style.cssText = 'max-width:min(560px,86vw);text-align:center;line-height:1.45;font-size:19px'; for (const [t, f] of btns) { const b = document.createElement('button'); b.textContent = t; b.onclick = f; b.style.marginTop = '14px'; msg.append(document.createElement('br'), b); } };
  const run = async () => {
    $('#load .p').style.display = ''; msg.style.cssText = ''; const need = FILES.filter((f) => !f.for || f.for === (touch ? 'phone' : 'computer')), total = need.reduce((a, f) => a + f.size, 0), blobs = {}; let got = 0, last = 0; const show = () => { bar.style.width = (got / total * 60).toFixed(1) + '%'; msg.textContent = `Downloading Raleigh... ${MB(got)} of ${MB(total)} MB`; }; show();
    /* a second try goes round every stored copy: right after an update a server can have kept the wrong one */ const one = async (f, again = 2) => { let n = 0; try { const r = again === 2 ? await fetch(f.url) : await fetch(f.url + '?again=' + Date.now(), { cache: 'no-store' }); if (!r.ok) throw new Error(r.status); const parts = [], rd = r.body.getReader(); for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; got += value.length; if (performance.now() - last > 80) { last = performance.now(); show(); } } if (n !== f.size) throw new Error('short'); blobs[f.name] = new Blob(parts, { type: f.type }); } catch (e) { got -= n; if (!again) throw e; await new Promise((k) => setTimeout(k, 900)); return one(f, again - 1); } };
    try { await Promise.all(need.map((f) => one(f))); } catch { return say('The download stopped partway. Check your connection and try again.', ['Try again', () => location.reload()]); }
    // the game asks for its files by their plain names; hand it the ones already here
    const real = window.fetch.bind(window); window.fetch = (u, o) => { const b = blobs[u]; if (!b) return real(u, o); delete blobs[u]; return Promise.resolve(new Response(b)); };
    window.OCJ = { web: 1, ...(touch && { phone: 1, ...(PHONES && { test: 1 }) }), from: 60, worker: URL.createObjectURL(blobs['worker.js']) }; const js = blobs['game.js']; delete blobs['game.js']; delete blobs['worker.js'];
    window.addEventListener('unhandledrejection', (e) => { if (!$('#load').classList.contains('hide')) { console.error(e.reason); say('The game could not start in this browser. An up-to-date Chrome, Edge, Firefox or Safari on a computer works best.', ['Try again', () => location.reload()]); } });
    if (touch) starting();
    const s = document.createElement('script'); s.src = URL.createObjectURL(js); document.body.append(s);
  };
  // the test copy for phones: if the browser closed the page last time, say how far it had got
  if (PHONES) try { const at = localStorage.getItem('ocj-at'); if (at) { const d = document.createElement('div'); d.style.cssText = 'position:absolute;bottom:10px;font-size:14px;opacity:.8'; d.textContent = 'Test copy. Last time it got to: ' + at; $('#load').append(d); } } catch { }
  const gl = (() => { try { const x = document.createElement('canvas').getContext('webgl2'); x?.getExtension('WEBGL_lose_context')?.loseContext(); return !!x; } catch { return false; } })();
  // when a phone runs out of memory the browser closes the page without a word. A note is kept while the game starts, and torn up once it is running or the player leaves, so finding it here means that happened
  const KEY = 'ocj-starting', note = (v) => { try { if (v) localStorage.setItem(KEY, 1); else localStorage.removeItem(KEY); } catch { } }, died = () => { try { return !!localStorage.getItem(KEY); } catch { return false; } };
  const starting = () => { note(1); const ok = () => { note(0); o.disconnect(); removeEventListener('pagehide', ok); }, o = new MutationObserver(() => { if ($('#load').classList.contains('hide')) ok(); }); o.observe($('#load'), { attributes: true }); addEventListener('pagehide', ok); };
  // iPhones and iPads play the phone version. Android waits until somebody has tried it on a real one: only the test copy lets it in. A laptop with a touch screen has a mouse or trackpad first and is let through; an iPad calls itself a Mac
  const ua = navigator.userAgent, touch = /iPhone|iPod|iPad|Android/.test(ua) || matchMedia('(pointer: coarse)').matches || !matchMedia('(any-pointer: fine)').matches || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), apple = /iPhone|iPod|iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), trailer = ['Watch the trailer', () => { location.href = 'https://www.youtube.com/watch?v=rq4ZCfqnNqM'; }];
  // why this device cannot start the game, or should think twice: the words, and the name of the button if there is one
  const stop = !gl || typeof DecompressionStream === 'undefined' ? ['This game needs a newer browser with 3D graphics turned on. An up-to-date Chrome, Edge, Firefox or Safari works.']
    : touch && !apple && !PHONES ? ['Oak City Joyride plays on computers, iPhones and iPads. It is not ready for this device yet.']
    : touch && !PHONES && died() ? ['Last time, the game closed while it was starting. This device may not have enough memory for the whole city. Closing other apps and tabs can help.', 'Try again'] : null;
  // the front page. #play in the address skips it, so a reload in the middle of the game does not land there, and so does opening the game from a phone's home screen
  const land = $('#land'), home = navigator.standalone || matchMedia('(display-mode: standalone)').matches, play = $('#playnow');
  if (!land || home || location.hash === '#play' || PHONES && location.hash === '#speed') { land?.remove(); if (!stop) run(); else say(stop[0], ...(stop[1] ? [[stop[1], () => { note(0); run(); }]] : []), ...(gl ? [trailer] : [])); return; }
  let saved = false; try { saved = !!localStorage.getItem('oak-city-joyride'); } catch { }
  if (stop) { const w = $('#land .why'); w.textContent = stop[0]; w.style.display = 'block'; }
  if (stop && !stop[1]) return play.remove();
  play.textContent = stop ? stop[1] : saved ? 'Keep driving' : 'Play now'; play.onclick = () => { note(0); history.replaceState(null, '', '#play'); land.remove(); run(); }; play.classList.add('first'); play.onblur = () => play.classList.remove('first'); play.focus({ preventScroll: true });
})();
