// Decodes raleigh.bin: gzip( u32 metaLen | meta JSON | byte-plane, delta coded typed arrays )
const T = { uint8: Uint8Array, int8: Int8Array, uint16: Uint16Array, int16: Int16Array, int32: Int32Array, uint32: Uint32Array };
export async function gunzip(buf) {
  const h = new Uint8Array(buf, 0, 2);
  if (h[0] !== 0x1f || h[1] !== 0x8b) return buf; // some hosts already inflate it for us
  return new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}
export function decode(buf) {
  const u8 = new Uint8Array(buf), n = new DataView(buf).getUint32(0, true);
  const meta = JSON.parse(new TextDecoder().decode(u8.subarray(4, 4 + n))), base = 4 + n, D = { meta };
  for (const [name, type, enc, len, off] of meta.arrays) {
    const A = T[type], sz = A.BYTES_PER_ELEMENT, src = u8.subarray(base + off, base + off + len * sz);
    let a;
    if (sz === 1) a = new A(src.slice().buffer);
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
