// The web page's front door: checks the browser, downloads the game with an honest progress bar, then starts it. FILES is filled in by tools/web.mjs
(() => {
  const FILES = /*FILES*/[], $ = (s) => document.querySelector(s), bar = $('#load .p i'), msg = $('#load span'), MB = (n) => (n / 1e6).toFixed(0);
  const say = (html, ...btns) => { $('#load .p').style.display = 'none'; msg.innerHTML = html; msg.style.cssText = 'max-width:min(560px,86vw);text-align:center;line-height:1.45;font-size:19px'; for (const [t, f] of btns) { const b = document.createElement('button'); b.textContent = t; b.onclick = f; b.style.marginTop = '14px'; msg.append(document.createElement('br'), b); } };
  const run = async () => {
    $('#load .p').style.display = ''; msg.style.cssText = ''; const total = FILES.reduce((a, f) => a + f.size, 0), blobs = {}; let got = 0, last = 0; const show = () => { bar.style.width = (got / total * 60).toFixed(1) + '%'; msg.textContent = `Downloading Raleigh... ${MB(got)} of ${MB(total)} MB`; }; show();
    const one = async (f, again = 2) => { let n = 0; try { const r = await fetch(f.url); if (!r.ok) throw new Error(r.status); const parts = [], rd = r.body.getReader(); for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; got += value.length; if (performance.now() - last > 80) { last = performance.now(); show(); } } if (n !== f.size) throw new Error('short'); blobs[f.name] = new Blob(parts, { type: f.type }); } catch (e) { got -= n; if (!again) throw e; await new Promise((k) => setTimeout(k, 900)); return one(f, again - 1); } };
    try { await Promise.all(FILES.map((f) => one(f))); } catch { return say('The download stopped partway. Check your connection and try again.', ['Try again', () => location.reload()]); }
    // the game asks for its files by their plain names; hand it the ones already here
    const real = window.fetch.bind(window); window.fetch = (u, o) => { const b = blobs[u]; if (!b) return real(u, o); delete blobs[u]; return Promise.resolve(new Response(b)); };
    window.OCJ = { web: 1, from: 60, worker: URL.createObjectURL(blobs['worker.js']) }; const js = blobs['game.js']; delete blobs['game.js']; delete blobs['worker.js'];
    window.addEventListener('unhandledrejection', (e) => { if (!$('#load').classList.contains('hide')) { console.error(e.reason); say('The game could not start in this browser. An up-to-date Chrome, Edge, Firefox or Safari on a computer works best.', ['Try again', () => location.reload()]); } });
    const s = document.createElement('script'); s.src = URL.createObjectURL(js); document.body.append(s);
  };
  const gl = (() => { try { const x = document.createElement('canvas').getContext('webgl2'); x?.getExtension('WEBGL_lose_context')?.loseContext(); return !!x; } catch { return false; } })();
  if (!gl || typeof DecompressionStream === 'undefined') say('This game needs a newer browser with 3D graphics turned on. An up-to-date Chrome, Edge, Firefox or Safari works.');
  else if (!matchMedia('(any-pointer: fine)').matches) say('Oak City Joyride is made for a computer. You need a keyboard or a game controller to drive.<br>Come back on a laptop or desktop!', ['Watch the trailer', () => { location.href = 'https://www.youtube.com/watch?v=rq4ZCfqnNqM'; }], ['I have a controller', run]);
  else run();
})();
