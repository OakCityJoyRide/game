// The front page's moving picture: the wagon hangs still in the air while the city slides by behind it, and every few seconds a slanted edge sweeps in another place, hour and weather. Each view has its own wagon, lit for that sky, in exactly the same spot
(() => {
  const land = document.querySelector('#land'), V = [...land.querySelectorAll('.v')], E = [...land.querySelectorAll('.edge')], at = land.querySelector('.at'), STAY = 5600, SWEEP = 1050, wait = (ms) => new Promise((k) => setTimeout(k, ms));
  if (getComputedStyle(land).display === 'none' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const drift = (v) => v.querySelector('.bg').animate([{ transform: 'none' }, { transform: 'translate3d(-13.7%,0,0)' }], { duration: STAY + SWEEP * 2 + 2500, fill: 'forwards' });
  // pictures are fetched one view ahead, never all at once
  const load = (v) => { for (const e of v.querySelectorAll('[data-srcset],[data-src]')) for (const k of ['srcset', 'src']) if (e.dataset[k]) { e[k] = e.dataset[k]; delete e.dataset[k]; } return Promise.all([...v.querySelectorAll('img')].map((i) => i.decode())); };
  // a slanted band from x0 to x1 (percent of the width, at the top); the bottom runs 16 behind
  const band = (x0, x1) => `polygon(${x0}% 0, ${x1}% 0, ${x1 - 16}% 100%, ${x0 - 16}% 100%)`;
  const sweep = async (a, b) => {
    const o = { duration: SWEEP, easing: 'cubic-bezier(.6,.05,.3,1)', fill: 'both' }; b.style.zIndex = 2; a.style.zIndex = 1; b.classList.add('on'); drift(b);
    const W = [b.animate([{ clipPath: band(118, 236) }, { clipPath: band(-2, 116) }], o), ...E.map((e, i) => { const w = i ? .7 : 1.5; e.style.visibility = 'visible'; e.style.zIndex = 3; return e.animate([{ clipPath: band(118 - w, 118 + w) }, { clipPath: band(-2 - w, -2 + w) }], o); })];
    setTimeout(() => { at.textContent = b.dataset.at; }, SWEEP * .4); await W[0].finished; for (const w of W) w.cancel(); for (const e of E) e.style.visibility = 'hidden'; a.classList.remove('on'); for (const w of a.querySelector('.bg').getAnimations()) w.cancel();
  };
  (async () => { drift(V[0]); for (let i = 0; land.isConnected; i = (i + 1) % V.length) { const b = V[(i + 1) % V.length]; await wait(1200); const ok = await load(b).then(() => 1, () => 0); await wait(STAY - 1200); while (land.isConnected && (document.hidden || land.scrollTop > innerHeight * .8)) await wait(500); if (!land.isConnected) return; if (!ok) return; await sweep(V[i], b); } })();
})();
