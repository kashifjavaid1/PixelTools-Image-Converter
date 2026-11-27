export type OutType = "image/jpeg" | "image/png" | "image/webp";
export const MAX_BYTES = 25 * 1024 * 1024;
export const EXT: Record<OutType, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
export const FORMAT_LABEL: Record<string, string> = { "image/jpeg": "JPG", "image/png": "PNG", "image/webp": "WebP" };
export const fmt = (b: number) => (b < 1024 ? `${b} B` : b < 1048576 ? `${Math.round(b / 1024)} KB` : `${(b / 1048576).toFixed(1)} MB`);

export function validate(f: File, from?: string): string | null {
  if (!f.size) return "That file is empty. Please choose another image.";
  if (!f.type.startsWith("image/")) return "Please select a JPG, PNG or WebP image.";
  if (from && f.type !== from) return `This tool needs a ${FORMAT_LABEL[from] ?? "supported"} image.`;
  if (f.size > MAX_BYTES) return "That image is larger than 25 MB. Please choose a smaller one.";
  return null;
}
export async function readSize(f: File) {
  try { const b = await createImageBitmap(f); const s = { w: b.width, h: b.height }; b.close(); return s; }
  catch { throw new Error("We couldn't read that image. It may be damaged or in an unsupported format."); }
}
/**
 * Halving steps from (srcW, srcH) down toward (dstW, dstH). Each step halves
 * a side only while its half is still bigger than the target, so every draw
 * shrinks by a factor between 0.5 and 1 — never one big jump. Returns the
 * intermediate sizes only; the final draw lands exactly on (dstW, dstH).
 * No steps at all when the shrink is gentle (factor >= 0.5) or when the
 * picture is being enlarged.
 */
export function halvingSteps(srcW: number, srcH: number, dstW: number, dstH: number): Array<[number, number]> {
  let sw = srcW, sh = srcH;
  const steps: Array<[number, number]> = [];
  while (sw / 2 > dstW || sh / 2 > dstH) {
    const nw = sw / 2 > dstW ? Math.max(1, Math.round(sw / 2)) : sw;
    const nh = sh / 2 > dstH ? Math.max(1, Math.round(sh / 2)) : sh;
    if (nw === sw && nh === sh) break;
    steps.push([nw, nh]);
    sw = nw; sh = nh;
  }
  return steps;
}

/**
 * Draw `bmp` onto `ctx` at (w, h), stepping down by halves when the shrink
 * is large. A single big jump (e.g. 4000 px → 400 px) loses detail that a
 * gentle step-down keeps, even with smoothing set to "high".
 */
function drawScaled(ctx: CanvasRenderingContext2D, bmp: ImageBitmap, w: number, h: number): void {
  let src: CanvasImageSource = bmp;
  for (const [iw, ih] of halvingSteps(bmp.width, bmp.height, w, h)) {
    const c = document.createElement("canvas");
    c.width = iw; c.height = ih;
    const cctx = c.getContext("2d");
    if (!cctx) throw new Error("Your browser can't process images here. Please try a recent Chrome, Firefox, Safari or Edge.");
    cctx.imageSmoothingQuality = "high";
    cctx.drawImage(src, 0, 0, iw, ih);
    src = c;
  }
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(src, 0, 0, w, h);
}

export async function render(file: File, o: { type: OutType; quality?: number; width?: number; height?: number }): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const w = o.width ?? bmp.width, h = o.height ?? bmp.height;
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("Your browser can't process images here. Please try a recent Chrome, Firefox, Safari or Edge.");
  if (o.type === "image/jpeg") { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h); }
  drawScaled(ctx, bmp, w, h); bmp.close();
  const blob = await new Promise<Blob | null>((r) => c.toBlob(r, o.type, o.quality));
  if (!blob || blob.type !== o.type) throw new Error("This browser can't create that format. Please try another browser.");
  return blob;
}

export interface TargetResult {
  blob: Blob;
  width: number;
  height: number;
  reached: boolean;
  /** JPEG quality (0.05–0.95) the returned file was encoded at; null when the original file was returned untouched. */
  quality: number | null;
  /** True when the original file was returned unchanged (it was already under the target). */
  unchanged?: boolean;
}

/**
 * Compress an image to a JPG that is at most `targetBytes` ("compress to 50 KB").
 * 0. Already under the target? Return the original file untouched — re-encoding
 *    it at high quality would only make it BIGGER (the original was usually
 *    saved at a lower quality), which is the opposite of compressing.
 * 1. Try the highest quality at the original size.
 * 2. If too big, binary-search the JPG quality for the best result under the target.
 * 3. If the quality that fits drops below a healthy floor, shrink the picture a
 *    little and search again — a smaller photo at good quality looks far better
 *    than a huge photo crushed at the lowest quality. Shrinking is done in
 *    halving steps (see drawScaled), so a big shrink keeps more detail.
 * 4. Keep shrinking until the file fits. `reached` is false only when the target
 *    is physically impossible (we then return the smallest we made).
 */
export async function renderToTarget(file: File, targetBytes: number): Promise<TargetResult> {
  // Already under the target: hand the original back untouched. Re-encoding
  // it at high quality would only make it BIGGER — the original was usually
  // saved at a lower quality than 0.95 — which is the opposite of compressing.
  // Grow mode never reaches this function: the KB-to-MB tool enlarges small
  // files through its own path in ToolWorkspace, which does not call this.
  if (file.size <= targetBytes) {
    const bmp = await createImageBitmap(file);
    try {
      return { blob: file, width: bmp.width, height: bmp.height, reached: true, quality: null, unchanged: true };
    } finally {
      bmp.close();
    }
  }
  const bmp = await createImageBitmap(file);
  try {
    const MIN_Q = 0.05, MAX_Q = 0.95;
    const QUALITY_FLOOR = 0.6;
    let scale = 1;
    let smallest: TargetResult | null = null;
    let bestFit: TargetResult | null = null;
    for (let attempt = 0; attempt < 30; attempt++) {
      const w = Math.max(1, Math.round(bmp.width * scale));
      const h = Math.max(1, Math.round(bmp.height * scale));
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      const ctx = c.getContext("2d");
      if (!ctx) throw new Error("Your browser can't process images here. Please try a recent Chrome, Firefox, Safari or Edge.");
      ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h);
      drawScaled(ctx, bmp, w, h);
      const encode = async (q: number) => {
        const b = await new Promise<Blob | null>((r) => c.toBlob(r, "image/jpeg", q));
        if (!b || b.type !== "image/jpeg") throw new Error("This browser can't create that format. Please try another browser.");
        return b;
      };

      const top = await encode(MAX_Q);
      if (top.size <= targetBytes) return { blob: top, width: w, height: h, reached: true, quality: MAX_Q };

      const bottom = await encode(MIN_Q);
      if (!smallest || bottom.size < smallest.blob.size) smallest = { blob: bottom, width: w, height: h, reached: false, quality: MIN_Q };
      if (bottom.size <= targetBytes) {
        let lo = MIN_Q, hi = MAX_Q, best = bottom, bestQ = MIN_Q;
        for (let i = 0; i < 7; i++) {
          const mid = (lo + hi) / 2;
          const b = await encode(mid);
          if (b.size <= targetBytes) { best = b; bestQ = mid; lo = mid; } else { hi = mid; }
        }
        if (bestQ >= QUALITY_FLOOR) return { blob: best, width: w, height: h, reached: true, quality: bestQ };
        if (!bestFit) bestFit = { blob: best, width: w, height: h, reached: true, quality: bestQ };
      }
      if (w <= 80 || h <= 80) break;
      scale *= 0.85;
    }
    return bestFit ?? smallest!;
  } finally {
    bmp.close();
  }
}
