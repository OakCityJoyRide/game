// Phones and tablets: the page is closed without a word when it uses too much memory, so there everything heavy is smaller, is done one thing at a time, and is let go as soon as the graphics chip has it.
// web/boot.js decides who is one. On a computer none of this runs
export const PHONE = !!globalThis.OCJ?.phone;
// the test copy keeps a note of how far it got, so that after the browser has closed the page it can say where that was
export const mark = (s) => { if (globalThis.OCJ?.test) try { localStorage.setItem('ocj-at', s); } catch { } };
const gone = function () { this.array = null; };
// a model that never changes: the graphics chip has its own copy, so the page drops its one once that is made
export function shed(g, keep) { if (!PHONE) return; if (!g.boundingSphere) g.computeBoundingSphere(); /* asked for later, when sorting */ for (const a of Object.values(g.attributes)) if (!a.isInstancedBufferAttribute && a !== keep) (a.data || a).onUpload(gone); if (g.index && g.index !== keep) g.index.onUpload(gone); }
// the same for a picture
export function shedPicture(t) { if (PHONE) t.onUpdate = () => { const im = t.image; t.onUpdate = null; if (im?.close) im.close(); else if (im?.getContext) im.width = im.height = 1; else if (im?.data) im.data = null; }; return t; }
