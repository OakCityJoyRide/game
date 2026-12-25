// Three steps of preparing the map (trimming the ground under streets, grading it at the houses, thinning trees at walls, bridges and views) take most of the time and always come out the same.
// ready.mjs works them out when the game is built and writes down what changed; this reads it back. Without the file, or with one made for other code or another map, the World does the work itself
export const KEY = typeof __READY__ === 'undefined' ? '' : __READY__;
export function readReady(raw) {
  if (!raw || !KEY) return null; const u8 = new Uint8Array(raw), n = new DataView(raw).getUint32(0, true); if (n > u8.length) return null; let H; try { H = JSON.parse(new TextDecoder().decode(u8.subarray(4, 4 + n))); } catch { return null; } if (H.key !== KEY) return null;
  const at = {}; let p = 4 + n; for (const [k, l] of H.parts) { at[k] = p; p += l; }
  // number pairs: how far on from the last one, and (in a second run of bytes) by how much it changes
  const each = (k, f) => { let q = at[k], t = at[k + '+'], i = 0; const end = q + H.parts.find((s) => s[0] === k)[1]; while (q < end) { let r = 0, m = 1, b; do { b = u8[q++]; r += (b & 127) * m; m *= 128; } while (b & 128); i += r; r = 0; m = 1; do { b = u8[t++]; r += (b & 127) * m; m *= 128; } while (b & 128); f(i, r & 1 ? -(r + 1) / 2 : r / 2); } };
  const add = (k, A) => each(k, (i, d) => { A[i] += d; }), done = (W, k) => { for (const [a, b] of Object.entries(H.props[k])) W[a] = b; };
  return {
    shave(W) { add('shave', W.D.terr); done(W, 'shave'); },
    pads(W) { add('pads', W.D.terr); const f = new DataView(raw, at.byv), n0 = H.parts.find((s) => s[0] === 'byv')[1] / 4; let j = 0; each('by', (i) => { if (j < n0) W.by[i] = f.getFloat32(4 * j++, true); }); done(W, 'pads'); },
    trees(W) { add('th', W.D.th); add('tr', W.D.tr); const gone = new Set(); each('gone', (i) => gone.add(i)); W._dropTrees(gone); done(W, 'trees'); },
  };
}
