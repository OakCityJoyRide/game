// Decodes raleigh.bin: gzip( u32 metaLen | meta JSON | typed arrays, coded as tools/s6_pack.py or, tighter, tools/squeeze.mjs writes them )
const T = { uint8: Uint8Array, int8: Int8Array, uint16: Uint16Array, int16: Int16Array, int32: Int32Array, uint32: Uint32Array };
export async function gunzip(buf) {
  const h = new Uint8Array(buf, 0, 2);
  if (h[0] !== 0x1f || h[1] !== 0x8b) return buf; // some hosts already inflate it for us
  return new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}
export function decode(buf, skip = '') { // skip: a table this reader has no use for
  const u8 = new Uint8Array(buf), n = new DataView(buf).getUint32(0, true);
  const meta = JSON.parse(new TextDecoder().decode(u8.subarray(4, 4 + n))), base = 4 + n, D = { meta };
  for (const [name, type, enc, len, off, big] of meta.arrays) {
    if (name === skip) continue;
    const A = T[type], sz = A.BYTES_PER_ELEMENT, src = u8.subarray(base + off, base + off + len * sz);
    let a;
    if (enc === 'zd' || enc === 'z2') { // one byte each, 255 meaning the next of the big ones kept behind; low bit is the sign
      const X = new DataView(buf, base + off + len, big * 4); let x = 0, s = 0; const v = (i) => { let q = src[i]; if (q === 255) { q = X.getUint32(x, true); x += 4; } return q & 1 ? -((q + 1) / 2) : q / 2; };
      if (enc === 'zd') { a = new Int32Array(len); for (let i = 0; i < len; i++) a[i] = s += v(i); }
      else { a = new A(len); const w = meta.terr.w; for (let p = 0; p < len; s = 0) for (const e = p + w; p < e; p++) a[p] = (s += v(p)) + (p < w ? 0 : a[p - w]); }
    } else if (enc === 'b') { a = new A(len); for (let i = 0, s = 0; i < len; i++) a[i] = s += src[i]; }
    else if (enc === 'r') { const H = D.th, m = meta.trm; a = new A(len); for (let i = 0; i < len; i++) a[i] = src[i] + m[H[i]]; }
    else if (enc === 'u') { const w = meta.cover.w; a = new A(len); for (let i = 0; i < len; i++) a[i] = src[i] ? src[i] - 1 : a[i - w]; }
    else if (sz === 1) a = new A(src.slice().buffer);
    else {
      const out = new Uint8Array(len * sz);
      for (let b = 0; b < sz; b++) for (let i = 0, p = b * len, q = b; i < len; i++, p++, q += sz) out[q] = src[p];
      a = new A(out.buffer);
    }
    if (enc === 'd') { const o = new Int32Array(len); let s = 0; for (let i = 0; i < len; i++) o[i] = s += a[i]; a = o; }
    if (enc === '2d') {
      const w = meta.terr.w, h = meta.terr.h;
      for (let j = 0; j < h; j++) for (let i = 1, p = j * w + 1; i < w; i++, p++) a[p] += a[p - 1];
      for (let p = w; p < w * h; p++) a[p] += a[p - w];
    }
    D[name] = a;
  }
  return D;
}
