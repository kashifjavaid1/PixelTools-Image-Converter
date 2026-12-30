"use client";
import { useEffect, useRef, useState } from "react";
import NextImage from "next/image";
import { fmt } from "@/lib/image";

// The DGIP online-portal size is first: it is the size most visitors need
// (online passport renewal / newborn application), and it is the size the
// guide on this site points to.
const SIZES = [
  { id: "pk-online", label: "DGIP online portal 350x467 px", w: 350, h: 467 },
  { id: "pk-passport", label: "35x45mm print crop (check your form)", w: 413, h: 531 },
  { id: "pk-cnic", label: "35x45mm crop (use only if your form asks)", w: 413, h: 531 },
  { id: "ppsc", label: "PPSC 3.5x4.5cm crop (approx. 413x531 px)", w: 413, h: 531 },
  { id: "us-visa", label: "Square crop 600x600 px (check visa rules)", w: 600, h: 600 },
  { id: "passport-40x60", label: "40x60mm print crop (check document)", w: 472, h: 709 },
  { id: "emirates-id", label: "35x40mm print crop (check document)", w: 413, h: 472 },
  { id: "visa-43x55", label: "43x55mm print crop (check document)", w: 508, h: 650 },
  { id: "custom", label: "Generic 35x45mm crop", w: 413, h: 531 },
] as const;

// Quick-pick limits for the max-KB input. "No limit" keeps the old
// behaviour: one JPEG at quality 0.92.
const KB_PRESETS = ["20", "25", "50"];

interface CropBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

// Largest box with the target ratio that fits inside the photo.
// Tall photos keep the top (head) with a small top margin.
function defaultBox(imgW: number, imgH: number, tw: number, th: number): CropBox {
  const ratio = tw / th;
  const imgRatio = imgW / imgH;
  if (imgRatio >= ratio) {
    const w = (imgH * ratio) / imgW;
    return { x: (1 - w) / 2, y: 0, w, h: 1 };
  }
  const h = imgRatio / ratio;
  return { x: 0, y: (1 - h) * 0.15, w: 1, h };
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

// Draw the crop region of `img` onto `ctx` at the target size with the best
// resampling quality. For big downscales (> 2x) the image is first reduced
// to ~2x the target size on a temporary canvas and then drawn to the target
// size — one-step resampling of a 4000 px phone photo to 413x531 is visibly
// softer, even with "high" smoothing.
function drawSharp(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  sx: number, sy: number, sw: number, sh: number,
  dx: number, dy: number, dw: number, dh: number
) {
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  const ratio = Math.max(sw / dw, sh / dh);
  if (ratio <= 2) {
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
    return;
  }
  const mid = document.createElement("canvas");
  mid.width = Math.round(dw * 2);
  mid.height = Math.round(dh * 2);
  const mctx = mid.getContext("2d")!;
  mctx.imageSmoothingEnabled = true;
  mctx.imageSmoothingQuality = "high";
  mctx.drawImage(img, sx, sy, sw, sh, 0, 0, mid.width, mid.height);
  ctx.drawImage(mid, 0, 0, mid.width, mid.height, dx, dy, dw, dh);
}

// Canvas JPEGs carry no DPI value: browsers write a JFIF header with no
// density, which portals read as 72 DPI or "no DPI". Some Pakistani portals
// reject a 72-DPI file even when the pixels are right, so every JPEG this
// tool downloads gets a 300 DPI JFIF header written in. Only the header
// changes — the pixels are untouched. If anything fails, the original blob
// is returned so a download is never blocked.
async function withDpi300(blob: Blob): Promise<Blob> {
  try {
    const buf = new Uint8Array(await blob.arrayBuffer());
    if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return blob;
    // Find the JFIF APP0 segment (its data starts with "JFIF\0").
    let pos = 2;
    let jfifAt = -1;
    while (pos + 4 <= buf.length) {
      if (buf[pos] !== 0xff) break;
      const marker = buf[pos + 1];
      if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
        pos += 2;
        continue;
      }
      if (marker === 0xda || marker === 0xd9) break;
      const len = (buf[pos + 2] << 8) | buf[pos + 3];
      if (len < 2 || pos + 2 + len > buf.length) break;
      if (
        marker === 0xe0 && len >= 16 &&
        buf[pos + 4] === 0x4a && buf[pos + 5] === 0x46 && buf[pos + 6] === 0x49 &&
        buf[pos + 7] === 0x46 && buf[pos + 8] === 0x00
      ) {
        jfifAt = pos + 4;
        break;
      }
      pos += 2 + len;
    }
    if (jfifAt >= 0) {
      const out = new Uint8Array(buf);
      out[jfifAt + 7] = 1; // density units: dots per inch
      out[jfifAt + 8] = 0x01;
      out[jfifAt + 9] = 0x2c; // Xdensity 300
      out[jfifAt + 10] = 0x01;
      out[jfifAt + 11] = 0x2c; // Ydensity 300
      return new Blob([out], { type: "image/jpeg" });
    }
    // No JFIF header — insert one right after SOI.
    const app0 = new Uint8Array([
      0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00,
      0x01, 0x01, 0x01, 0x01, 0x2c, 0x01, 0x2c, 0x00, 0x00,
    ]);
    const out = new Uint8Array(2 + app0.length + (buf.length - 2));
    out.set(buf.subarray(0, 2), 0);
    out.set(app0, 2);
    out.set(buf.subarray(2), 2 + app0.length);
    return new Blob([out], { type: "image/jpeg" });
  } catch {
    return blob;
  }
}

export default function PassportPhotoMaker({ defaultSize }: { defaultSize?: string }) {
  const [file, setFile] = useState<File | null>(null);
  const [src, setSrc] = useState("");
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [dim, setDim] = useState({ w: 0, h: 0 });
  const [sizeIdx, setSizeIdx] = useState(() => {
    // Default to the documented DGIP online-upload dimensions.
    if (!defaultSize) return SIZES.findIndex((s) => s.id === "pk-online");
    const idx = SIZES.findIndex((s) => s.id === defaultSize);
    return idx >= 0 ? idx : 0;
  });
  const [box, setBox] = useState<CropBox | null>(null);
  const [outUrl, setOutUrl] = useState("");
  const [sheetUrl, setSheetUrl] = useState("");
  const [outSize, setOutSize] = useState(0);
  const [err, setErr] = useState("");
  // True when the crop region is smaller than the target size, so the
  // photo is stretched to fit and the result may look blurry.
  const [smallPhoto, setSmallPhoto] = useState(false);
  // Max file size in KB, as typed or picked by the user. Empty string means
  // no limit (the old behaviour: one JPEG at quality 0.92).
  const [kbLimit, setKbLimit] = useState("");
  // True when even the lowest usable JPEG quality cannot fit under kbLimit.
  // The smallest file is still offered for download, but the warning is
  // shown — never a silent over-limit file.
  const [kbTooBig, setKbTooBig] = useState(false);
  const [drag, setDrag] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  // Deep link: a guide can send the user here with ?size=<preset-id>
  // so the tool opens on that size instead of the Pakistan default.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("size");
    if (!q) return;
    const idx = SIZES.findIndex((s) => s.id === q);
    if (idx >= 0) setSizeIdx(idx);
  }, []);

  const size = SIZES[sizeIdx];

  // The box actually used: the user box, or the default for the current size.
  const displayBox: CropBox =
    box ?? (img ? defaultBox(img.width, img.height, size.w, size.h) : { x: 0, y: 0, w: 1, h: 1 });

  const editorRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    mode: "move" | "resize";
    startX: number;
    startY: number;
    startBox: CropBox;
    cleared: boolean;
  } | null>(null);

  function clearOutput() {
    setOutUrl((o) => {
      if (o) URL.revokeObjectURL(o);
      return "";
    });
    setOutSize(0);
    setPreviewOpen(false);
    setSmallPhoto(false);
    setKbTooBig(false);
  }

  function onCropPointerDown(e: React.PointerEvent, mode: "move" | "resize") {
    if (!editorRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { mode, startX: e.clientX, startY: e.clientY, startBox: displayBox, cleared: false };
  }

  function onCropPointerMove(e: React.PointerEvent) {
    const d = dragRef.current;
    if (!d || !editorRef.current) return;
    const rect = editorRef.current.getBoundingClientRect();
    const dx = (e.clientX - d.startX) / rect.width;
    const dy = (e.clientY - d.startY) / rect.height;
    if (!d.cleared) {
      clearOutput();
      d.cleared = true;
    }
    if (d.mode === "move") {
      setBox({
        ...d.startBox,
        x: clamp(d.startBox.x + dx, 0, 1 - d.startBox.w),
        y: clamp(d.startBox.y + dy, 0, 1 - d.startBox.h),
      });
    } else {
      const ratio = size.w / size.h;
      let nw = clamp(d.startBox.w + dx, 0.25, 1 - d.startBox.x);
      let nh = nw / ratio;
      if (d.startBox.y + nh > 1) {
        nh = 1 - d.startBox.y;
        nw = nh * ratio;
      }
      setBox({ ...d.startBox, w: nw, h: nh });
    }
  }

  function onCropPointerUp() {
    dragRef.current = null;
  }

  function pick(f?: File) {
    if (!f) return setErr("No file was selected. Please choose an image.");
    if (!f.type.startsWith("image/")) return setErr("Please choose an image file.");
    if (f.size > 25 * 1024 * 1024) return setErr("File is too large. Please choose an image up to 25 MB.");
    setErr("");
    setSmallPhoto(false);
    setKbTooBig(false);
    setBox(null);
    setFile(f);
    setOutUrl((o) => {
      if (o) URL.revokeObjectURL(o);
      return "";
    });
    setOutSize(0);
    setPreviewOpen(false);
    setSheetUrl((o) => {
      if (o) URL.revokeObjectURL(o);
      return "";
    });
    setSrc((old) => {
      if (old) URL.revokeObjectURL(old);
      return URL.createObjectURL(f);
    });
    const im = new Image();
    im.onload = () => {
      setImg(im);
      setDim({ w: im.naturalWidth, h: im.naturalHeight });
    };
    im.src = URL.createObjectURL(f);
  }

  function reset() {
    setFile(null);
    setBox(null);
    setImg(null);
    setDim({ w: 0, h: 0 });
    setOutSize(0);
    setErr("");
    setSmallPhoto(false);
    setKbTooBig(false);
    setPreviewOpen(false);
    setSrc((o) => {
      if (o) URL.revokeObjectURL(o);
      return "";
    });
    setOutUrl((o) => {
      if (o) URL.revokeObjectURL(o);
      return "";
    });
    setSheetUrl((o) => {
      if (o) URL.revokeObjectURL(o);
      return "";
    });
    if (input.current) input.current.value = "";
  }

  // Draws the current crop to the target size, then encodes the JPEG.
  // With no KB limit this is the old behaviour: one JPEG at quality 0.92.
  // With a limit, the quality is binary-searched down (7 steps) for the
  // highest quality that fits under the limit. The pixel size never changes
  // — only the quality moves. If even quality 0.05 cannot fit, the smallest
  // file is still offered, but kbTooBig is set so the warning shows.
  async function make() {
    if (!img) return;
    const canvas = document.createElement("canvas");
    canvas.width = size.w;
    canvas.height = size.h;
    const ctx = canvas.getContext("2d")!;
    // White background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size.w, size.h);
    // Crop box region, drawn to the exact target size with high-quality
    // resampling (two-step downscale for large reductions).
    const b = displayBox;
    // Warn when the crop is smaller than the target: the photo is being
    // stretched to fit, so the result may look blurry.
    setSmallPhoto(b.w * img.width < size.w || b.h * img.height < size.h);
    setKbTooBig(false);
    drawSharp(ctx, img, b.x * img.width, b.y * img.height, b.w * img.width, b.h * img.height, 0, 0, size.w, size.h);
    const encode = (q: number) =>
      new Promise<Blob | null>((res) => canvas.toBlob(res, "image/jpeg", q));
    const limitKb = parseFloat(kbLimit);
    const limitBytes = Number.isFinite(limitKb) && limitKb > 0 ? Math.round(limitKb * 1024) : 0;
    let blob: Blob | null = null;
    if (!limitBytes) {
      blob = await encode(0.92);
    } else {
      const top = await encode(0.92);
      if (top && top.size <= limitBytes) {
        blob = top;
      } else {
        // Highest quality that fits under the limit (binary search).
        let lo = 0.05;
        let hi = 0.92;
        let best: Blob | null = null;
        for (let i = 0; i < 7; i++) {
          const mid = (lo + hi) / 2;
          const trial = await encode(mid);
          if (trial && trial.size <= limitBytes) {
            best = trial;
            lo = mid;
          } else {
            hi = mid;
          }
        }
        if (best) {
          blob = best;
        } else {
          // Even the lowest usable quality is over the limit. Offer the
          // smallest file, but warn — never a silent over-limit download.
          blob = await encode(0.05);
          setKbTooBig(true);
        }
      }
    }
    if (!blob) return;
    blob = await withDpi300(blob);
    setOutUrl((o) => {
      if (o) URL.revokeObjectURL(o);
      return URL.createObjectURL(blob);
    });
    setOutSize(blob.size);
    setSheetUrl((o) => {
      if (o) URL.revokeObjectURL(o);
      return "";
    });
  }


  function makeSheet() {
    if (!img) return;
    const SHEET_W = 1800; // 6 inch at 300 DPI
    const SHEET_H = 1200; // 4 inch at 300 DPI
    const canvas = document.createElement("canvas");
    canvas.width = SHEET_W;
    canvas.height = SHEET_H;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, SHEET_W, SHEET_H);
    const cols = Math.max(1, Math.floor(SHEET_W / size.w));
    const rows = Math.max(1, Math.floor(SHEET_H / size.h));
    const gapX = (SHEET_W - cols * size.w) / (cols + 1);
    const gapY = (SHEET_H - rows * size.h) / (rows + 1);
    // Same crop box region as the single photo, drawn inside each cell.
    const b = displayBox;
    const sx = b.x * img.width;
    const sy = b.y * img.height;
    const sw = b.w * img.width;
    const sh = b.h * img.height;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = gapX + c * (size.w + gapX);
        const cy = gapY + r * (size.h + gapY);
        ctx.save();
        ctx.beginPath();
        ctx.rect(cx, cy, size.w, size.h);
        ctx.clip();
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(cx, cy, size.w, size.h);
        drawSharp(ctx, img, sx, sy, sw, sh, cx, cy, size.w, size.h);
        ctx.restore();
        ctx.strokeStyle = "#cbd5e1";
        ctx.strokeRect(cx, cy, size.w, size.h);
      }
    }
    canvas.toBlob(async (b) => {
      if (!b) return;
      const stamped = await withDpi300(b);
      setSheetUrl((o) => {
        if (o) URL.revokeObjectURL(o);
        return URL.createObjectURL(stamped);
      });
    }, "image/jpeg", 0.92);
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDrag(true);
  };
  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDrag(false);
  };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDrag(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      pick(e.dataTransfer.files[0]);
    }
  };

  // Same drop area as other tools — shown when no photo is uploaded yet.
  if (!file || !src)
    return (
      <section className="w-full" aria-labelledby="passport-upload-heading">
        <h2 id="passport-upload-heading" className="sr-only">
          Upload Photo
        </h2>
        <div
          role="button"
          tabIndex={0}
          aria-label="Upload photo — drop file or click to browse"
          onClick={() => input.current?.click()}
          onKeyDown={(e) =>
            (e.key === "Enter" || e.key === " ") && input.current?.click()
          }
          onDragEnter={handleDragOver}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`group cursor-pointer rounded-3xl border-2 border-dashed p-10 text-center transition-all duration-300 sm:p-16 ${
            drag
              ? "scale-[1.01] border-brand bg-brand-soft shadow-xl shadow-brand/10"
              : "border-slate-300 bg-white hover:border-brand hover:bg-slate-50/50 hover:shadow-xl hover:shadow-slate-200/50"
          }`}
        >
          <div
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-soft text-brand transition-transform duration-300 group-hover:scale-110 group-hover:bg-brand group-hover:text-white"
            aria-hidden="true"
          >
            <svg
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
              />
            </svg>
          </div>
          <p className="mt-5 text-xl font-bold text-slate-900">
            Drop your photo here
          </p>
          <p className="mt-1 text-sm text-slate-600">
            or click to browse from device
          </p>
          <p className="mt-4 text-xs font-medium text-slate-400">
            JPG, PNG, WebP · up to 25 MB
          </p>
          <input
            ref={input}
            type="file"
            accept="image/*"
            className="sr-only"
            aria-label="Choose photo file"
            onChange={(e) => pick(e.target.files?.[0])}
          />
        </div>
        <p className="mt-3 text-center text-xs font-medium text-slate-500">
          🔒 Your images are processed locally in your browser.
        </p>
        {err && (
          <p
            role="alert"
            className="mt-4 rounded-2xl bg-red-50 p-4 text-center text-sm font-semibold text-red-700 ring-1 ring-inset ring-red-500/20"
          >
            {err}
          </p>
        )}
      </section>
    );

  return (
    <section
      className="rise rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-200/40 sm:p-8"
      aria-labelledby="passport-tool-heading"
    >
      <h2 id="passport-tool-heading" className="sr-only">
        Passport Photo Maker Workspace
      </h2>

      <div className="mb-8 space-y-5 rounded-2xl bg-slate-50 p-5 ring-1 ring-inset ring-slate-200/60">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
          Choose Document Size
          <select
            value={sizeIdx}
            onChange={(e) => {
              setSizeIdx(+e.target.value);
              setBox(null);
              setOutUrl((o) => {
                if (o) URL.revokeObjectURL(o);
                return "";
              });
              setOutSize(0);
              setPreviewOpen(false);
            }}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm font-semibold text-slate-800 transition focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/20"
          >
            {SIZES.map((s, i) => (
              <option key={s.id} value={i}>{s.label}</option>
            ))}
          </select>
        </label>

        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Max file size (KB) — optional
          </span>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            {KB_PRESETS.map((kb) => (
              <button
                key={kb}
                type="button"
                onClick={() => {
                  setKbLimit(kb);
                  clearOutput();
                }}
                aria-pressed={kbLimit === kb}
                className={`rounded-lg px-3.5 py-2 text-sm font-bold transition ${
                  kbLimit === kb
                    ? "bg-brand text-white shadow"
                    : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                {kb} KB
              </button>
            ))}
            <input
              type="number"
              min={5}
              max={3000}
              inputMode="numeric"
              placeholder="Custom KB"
              aria-label="Custom max file size in KB"
              value={KB_PRESETS.includes(kbLimit) || kbLimit === "" ? "" : kbLimit}
              onChange={(e) => {
                setKbLimit(e.target.value);
                clearOutput();
              }}
              className="w-28 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 transition focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
            <button
              type="button"
              onClick={() => {
                setKbLimit("");
                clearOutput();
              }}
              className="rounded-lg px-3.5 py-2 text-sm font-bold text-slate-600 transition hover:bg-slate-100"
            >
              No limit
            </button>
          </div>
          <p className="mt-1.5 text-xs text-slate-500">
            The tool lowers the JPG quality until the file fits under your limit. The pixel
            size never changes, and the real file size is shown before you download.
          </p>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <figure className="group">
          <div
            ref={editorRef}
            className={`relative w-full select-none overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100/70 shadow-inner ${
              img ? "" : "h-64"
            }`}
            style={img ? { aspectRatio: `${img.width} / ${img.height}` } : undefined}
          >
            <span className="absolute left-3 top-3 z-20 rounded-md bg-white/90 px-2.5 py-1 text-[11px] font-bold text-slate-700 shadow-sm">
              Original
            </span>
            <button
              type="button"
              onClick={reset}
              aria-label="Delete photo and start over"
              className="absolute right-3 top-3 z-20 rounded-md bg-white/90 px-2.5 py-1 text-[11px] font-bold text-red-600 shadow-sm transition hover:bg-red-50"
            >
              ✕ Delete
            </button>
            {img ? (
              <>
                <img
                  src={src}
                  alt={`Original uploaded photo preview — ${file.name}`}
                  className="absolute inset-0 h-full w-full"
                  draggable={false}
                />
                <div
                  className="absolute z-10 cursor-move touch-none border-2 border-white shadow-[0_0_0_9999px_rgba(15,23,42,0.55)]"
                  style={{
                    left: `${displayBox.x * 100}%`,
                    top: `${displayBox.y * 100}%`,
                    width: `${displayBox.w * 100}%`,
                    height: `${displayBox.h * 100}%`,
                  }}
                  onPointerDown={(e) => onCropPointerDown(e, "move")}
                  onPointerMove={onCropPointerMove}
                  onPointerUp={onCropPointerUp}
                  onPointerCancel={onCropPointerUp}
                >
                  <div className="pointer-events-none absolute inset-y-0 left-1/3 w-px bg-white/40" />
                  <div className="pointer-events-none absolute inset-y-0 left-2/3 w-px bg-white/40" />
                  <div className="pointer-events-none absolute inset-x-0 top-1/3 h-px bg-white/40" />
                  <div className="pointer-events-none absolute inset-x-0 top-2/3 h-px bg-white/40" />
                  <div
                    className="absolute bottom-0 right-0 h-7 w-7 cursor-nwse-resize touch-none"
                    aria-label="Resize crop box"
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      onCropPointerDown(e, "resize");
                    }}
                    onPointerMove={(e) => {
                      e.stopPropagation();
                      onCropPointerMove(e);
                    }}
                    onPointerUp={(e) => {
                      e.stopPropagation();
                      onCropPointerUp();
                    }}
                    onPointerCancel={(e) => {
                      e.stopPropagation();
                      onCropPointerUp();
                    }}
                  >
                    <div className="absolute bottom-1 right-1 h-4 w-4 rounded-sm border-b-[3px] border-r-[3px] border-white drop-shadow" />
                  </div>
                </div>
              </>
            ) : (
              <NextImage
                src={src}
                alt={`Original uploaded photo preview — ${file.name}`}
                fill
                unoptimized
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-contain p-2"
              />
            )}
          </div>
          <figcaption className="mt-3 flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>
              Crop {img ? `${Math.round(displayBox.w * img.width)} × ${Math.round(displayBox.h * img.height)} px` : ""}
            </span>
            <span>
              {dim.w} × {dim.h} px
            </span>
          </figcaption>
        </figure>

        <figure className="group">
          <div
            onClick={() => outUrl && setPreviewOpen(true)}
            className={`relative h-64 overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100/70 shadow-inner transition-all duration-200 ${
              outUrl ? "cursor-pointer hover:border-brand/60 hover:shadow-md" : ""
            }`}
          >
            <span className="absolute left-3 top-3 z-10 rounded-md bg-brand px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
              Output
            </span>
            {outUrl ? (
              <>
                <NextImage
                  src={outUrl}
                  alt="Passport photo result preview"
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-contain p-2 transition-transform duration-200 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900/20 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <span className="rounded-xl bg-slate-900/80 px-4 py-2 text-xs font-bold text-white backdrop-blur-xs">
                    🔍 Click for Full Preview
                  </span>
                </div>
              </>
            ) : (
              <div className="flex h-full items-center justify-center p-4 text-center text-sm text-slate-400">
                Click Make Photo to preview
              </div>
            )}
          </div>
          <figcaption className="mt-3 flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>{outUrl ? fmt(outSize) : "Not created yet"}</span>
            <span>
              {size.w} × {size.h} px
            </span>
          </figcaption>
        </figure>
      </div>

      <p className="mt-4 text-sm text-slate-600">
        Drag the box to frame your face. Drag the corner to resize it. Then click Make Photo.
      </p>

      {outUrl && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 flex items-center gap-3 rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800 ring-1 ring-inset ring-emerald-500/20"
        >
          <div
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-200/80 text-sm font-bold text-emerald-800"
            aria-hidden="true"
          >
            ✓
          </div>
          <div>
            <p>Done. Your passport photo is ready — {size.w} × {size.h} px, saved at 300 DPI.</p>
            <p className="text-xs font-normal opacity-80">
              {fmt(file.size)} → {fmt(outSize)}
              {kbLimit !== "" && Number.isFinite(parseFloat(kbLimit)) && parseFloat(kbLimit) > 0 &&
                ` — limit ${kbLimit} KB: ${outSize <= Math.round(parseFloat(kbLimit) * 1024) ? "fits ✓" : "over limit ⚠"}`}
            </p>
          </div>
        </div>
      )}

      {smallPhoto && outUrl && (
        <p
          role="alert"
          className="mt-6 rounded-2xl bg-amber-50 p-4 text-sm font-semibold text-amber-800 ring-1 ring-inset ring-amber-500/30"
        >
          ⚠ This photo is smaller than the {size.w} × {size.h} px size, so it was
          stretched to fit — the result may look blurry. For a sharp photo, use a
          larger, clearer original.
        </p>
      )}

      {kbTooBig && outUrl && (
        <p
          role="alert"
          className="mt-6 rounded-2xl bg-amber-50 p-4 text-sm font-semibold text-amber-800 ring-1 ring-inset ring-amber-500/30"
        >
          ⚠ Even at the lowest quality this photo is {fmt(outSize)} — over your{" "}
          {kbLimit} KB limit. The pixel size is fixed, so quality cannot go lower.
          Try the DGIP online portal 350x467 px size (a smaller file) or raise the
          limit.
        </p>
      )}

      {err && (
        <p
          role="alert"
          className="mt-6 rounded-2xl bg-red-50 p-4 text-center text-sm font-semibold text-red-700 ring-1 ring-inset ring-red-500/20"
        >
          {err}
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={make}
          className="inline-flex items-center gap-2 rounded-xl bg-brand px-7 py-3.5 font-bold text-white shadow-lg shadow-brand/20 transition hover:bg-brand-dark active:scale-95"
        >
          Make Photo
        </button>
        {outUrl && (
          <a
            href={outUrl}
            download="passport-photo-pixeltools.jpg"
            aria-label="Download passport photo"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-7 py-3.5 font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 active:scale-95"
          >
            Download Photo
          </a>
        )}
        {outUrl && (
          <button
            type="button"
            onClick={() => setPreviewOpen(true)}
            aria-label="Open full preview"
            className="rounded-xl border border-slate-300 bg-slate-50 px-6 py-3.5 font-bold text-slate-700 transition hover:bg-slate-100 active:scale-95"
          >
            🔍 Preview Quality
          </button>
        )}
        {outUrl && (
          <button
            type="button"
            onClick={makeSheet}
            aria-label="Create a printable 4x6 inch sheet of this photo"
            className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-bold text-slate-700 shadow-sm transition hover:bg-slate-50 active:scale-95"
          >
            🖨 Print Sheet (4×6)
          </button>
        )}
        {sheetUrl && (
          <a
            href={sheetUrl}
            download="passport-photo-print-sheet-4x6.jpg"
            aria-label="Download print sheet"
            className="inline-flex items-center gap-2 rounded-xl bg-brand px-7 py-3.5 font-bold text-white shadow-lg shadow-brand/20 transition hover:bg-brand-dark active:scale-95"
          >
            Download Print Sheet
          </a>
        )}
        <button
          type="button"
          onClick={reset}
          aria-label="Reset and start over"
          className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-bold text-slate-700 shadow-sm transition hover:bg-slate-50 active:scale-95"
        >
          Reset
        </button>
      </div>

      <p className="mt-4 text-xs text-slate-500">
        Tip: Take photo in front of a white wall, face straight, no filter. Always re-check official NADRA / passport rules before submitting.
      </p>

      {previewOpen && outUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-dialog-heading"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-4 backdrop-blur-md"
        >
          <div className="relative flex max-h-[90vh] w-full max-w-5xl flex-col rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-4">
              <h3
                id="preview-dialog-heading"
                className="text-xl font-bold text-slate-900"
              >
                Full Image Preview & Comparison
              </h3>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close preview dialog"
                className="rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 grid max-h-[65vh] gap-6 overflow-y-auto p-1 sm:grid-cols-2">
              <div>
                <p className="sticky top-0 z-10 mb-2 bg-white/95 py-1 text-center text-sm font-bold text-slate-700 backdrop-blur-xs">
                  Original Photo ({fmt(file.size)})
                </p>
                <div className="relative h-64 overflow-hidden rounded-2xl bg-slate-100 border border-slate-200">
                  <NextImage
                    src={src}
                    alt={`Original full preview — ${file.name}`}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-contain p-2"
                  />
                </div>
              </div>

              <div>
                <p className="sticky top-0 z-10 mb-2 bg-white/95 py-1 text-center text-sm font-bold text-brand backdrop-blur-xs">
                  Passport Photo ({fmt(outSize)})
                </p>
                <div className="relative h-64 overflow-hidden rounded-2xl bg-slate-100 border border-slate-200">
                  <NextImage
                    src={outUrl}
                    alt="Passport photo full preview"
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-contain p-2"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t pt-4">
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="rounded-xl bg-slate-100 px-5 py-2.5 font-semibold text-slate-700 hover:bg-slate-200"
              >
                Close Preview
              </button>
              <a
                href={outUrl}
                download="passport-photo-pixeltools.jpg"
                aria-label="Download passport photo"
                className="rounded-xl bg-brand px-6 py-2.5 font-semibold text-white shadow hover:bg-brand-dark"
              >
                Download Photo
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
