// The color of a house's own roof, from the 2025 aerial photos (tools/house_roofs.py), brought down from full sun to paint. A bright one, or a strong red or green, is metal
export function roofTone(D, i) {
  const c = [0, 1, 2].map((k) => D.bc[i * 3 + k]), l = (c[0] + c[1] + c[2]) / 3, lo = Math.min(...c), hi = Math.max(...c), metal = l > 188 || l > 95 && hi - lo > 34 && c[0] !== hi || c[0] > c[1] * 1.34, q = metal ? .8 : .66;
  return { metal, c: c.map((v) => Math.max(34, Math.min(255, (l + (v - l) * 1.35) * q))) };
}
const lin = (v) => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; };
// Hand-built houses come from many recipes, and the roof colors in them were mostly guesses from the street. Where the aerial really saw the roof, everything shingled or metal that faces up is brought to that color, keeping its own light and dark
export function repaint(B, n0, D, i) {
  if (D.brf[i] & 128) return; const P = B.P, N = B.N, C = B.C, W = B.W, L = []; let r = 0, g = 0, b = 0, w = 0;
  for (let v = n0; v < B.n; v++) if (N[v * 3 + 1] > .25 && ((k) => k === 4 || k === 8)(W[v * 4 + 2] >> 5) /* shingle, standing seam */) { L.push(v); r += C[v * 3]; g += C[v * 3 + 1]; b += C[v * 3 + 2]; w++; }
  if (w < 8) return; const t = roofTone(D, i).c.map(lin), m = (r + g + b) / w / 3; for (const v of L) { const q = Math.max(.6, Math.min(1.6, (C[v * 3] + C[v * 3 + 1] + C[v * 3 + 2]) / 3 / m)); for (let k = 0; k < 3; k++) C[v * 3 + k] = t[k] * q; }
}
// The same for hand-built shops, offices and halls: a flat roof left in one of the stock grays was never looked at, and more than half of the real ones are white membrane. Those take the tone of the aerial; a color somebody picked stays
const STOCK = [0x8d8c88, 0x8b8a86, 0x77797a, 0x9b9a96, 0x85868a].map((h) => [h >> 16 & 255, h >> 8 & 255, h & 255].map(lin)), near = (a, b) => Math.abs(a - b) < .002;
export function reroof(B, n0, D, i) {
  const N = B.N, C = B.C, W = B.W; let t = null; for (let v = n0; v < B.n; v++) { if (N[v * 3 + 1] < .97 || W[v * 4 + 2] >> 5 !== 12 /* roofing */) continue; const r = C[v * 3], g = C[v * 3 + 1], b = C[v * 3 + 2]; if (!STOCK.some((q) => near(q[0], r) && near(q[1], g) && near(q[2], b))) continue;
    if (!t) { const c = [0, 1, 2].map((k) => D.bc[i * 3 + k]), l = (c[0] + c[1] + c[2]) / 3; if (l < 30) return; const y = l < 90 ? 66 + l / 3 : l < 165 ? 96 + (l - 90) * .95 : 212 + Math.min(26, (l - 165) * .4); t = c.map((v) => lin(Math.min(244, y + Math.max(-12, Math.min(12, (v - l) * .6))))); }
    C[v * 3] = t[0]; C[v * 3 + 1] = t[1]; C[v * 3 + 2] = t[2]; }
}
