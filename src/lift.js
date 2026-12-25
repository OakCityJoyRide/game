// a finished drawing without its canvas: taking the picture gives the canvas a fresh empty sheet as big as the first, so shrink that at once
export const lift = (cv) => { const b = cv.transferToImageBitmap(); cv.width = cv.height = 1; return b; };
// a small copy of a block's painted ground, 1.6 m to a dot, 16 bits each: the page asks it what the car is on, and never has to read a picture back from the graphics card
export const TINT = 160; let tg = null;
export const tints = (im) => { tg ||= new OffscreenCanvas(TINT, TINT).getContext('2d', { willReadFrequently: true }); tg.imageSmoothingQuality = 'medium'; tg.drawImage(im, 0, 0, TINT, TINT); const d = tg.getImageData(0, 0, TINT, TINT)?.data; if (!d) return null; /* no real canvas: a test */ const o = new Uint16Array(TINT * TINT); for (let i = 0, q = 0; i < o.length; i++, q += 4) o[i] = (d[q] >> 3) << 11 | (d[q + 1] >> 2) << 5 | d[q + 2] >> 3; return o; };
