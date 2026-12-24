// a finished drawing without its canvas: taking the picture gives the canvas a fresh empty sheet as big as the first, so shrink that at once
export const lift = (cv) => { const b = cv.transferToImageBitmap(); cv.width = cv.height = 1; return b; };
