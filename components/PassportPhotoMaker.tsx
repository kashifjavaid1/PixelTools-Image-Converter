"use client";
import { useRef, useState } from "react";
import NextImage from "next/image";
import { fmt } from "@/lib/image";

const SIZES = [
  { id: "pk-passport", label: "Pakistan Passport 35x45mm", w: 413, h: 531 },
  { id: "pk-cnic", label: "Pakistan CNIC 35x45mm", w: 413, h: 531 },
  { id: "pk-online", label: "Pakistan Online Application 350x467 px", w: 350, h: 467 },
  { id: "us-visa", label: "US Visa 2x2 inch (51x51mm)", w: 600, h: 600 },
  { id: "custom", label: "Custom 35x45mm", w: 413, h: 531 },
] as const;

export default function PassportPhotoMaker() {
  const [file, setFile] = useState<File | null>(null);
  const [src, setSrc] = useState("");
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [dim, setDim] = useState({ w: 0, h: 0 });
  const [sizeIdx, setSizeIdx] = useState(0);
  const [outUrl, setOutUrl] = useState("");
  const [sheetUrl, setSheetUrl] = useState("");
  const [outSize, setOutSize] = useState(0);
  const [err, setErr] = useState("");
  const [drag, setDrag] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const size = SIZES[sizeIdx];

  function pick(f?: File) {
    if (!f) return setErr("No file was selected. Please choose an image.");
    if (!f.type.startsWith("image/")) return setErr("Please choose an image file.");
    if (f.size > 25 * 1024 * 1024) return setErr("File is too large. Please choose an image up to 25 MB.");
    setErr("");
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
    setImg(null);
    setDim({ w: 0, h: 0 });
    setOutSize(0);
    setErr("");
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

  function make() {
    if (!img) return;
    const canvas = document.createElement("canvas");
    canvas.width = size.w;
    canvas.height = size.h;
    const ctx = canvas.getContext("2d")!;
    // White background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size.w, size.h);
    // Cover crop - centre
    const scale = Math.max(size.w / img.width, size.h / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    const dx = (size.w - dw) / 2;
    const dy = (size.h - dh) / 2;
    ctx.drawImage(img, dx, dy, dw, dh);
    canvas.toBlob((b) => {
      if (!b) return;
      setOutUrl((o) => {
        if (o) URL.revokeObjectURL(o);
        return URL.createObjectURL(b);
      });
      setOutSize(b.size);
      setSheetUrl((o) => {
        if (o) URL.revokeObjectURL(o);
        return "";
      });
    }, "image/jpeg", 0.92);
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
    // Same cover crop as the single photo, drawn inside each cell.
    const scale = Math.max(size.w / img.width, size.h / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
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
        ctx.drawImage(img, cx + (size.w - dw) / 2, cy + (size.h - dh) / 2, dw, dh);
        ctx.restore();
        ctx.strokeStyle = "#cbd5e1";
        ctx.strokeRect(cx, cy, size.w, size.h);
      }
    }
    canvas.toBlob((b) => {
      if (!b) return;
      setSheetUrl((o) => {
        if (o) URL.revokeObjectURL(o);
        return URL.createObjectURL(b);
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
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <figure className="group">
          <div className="relative h-64 overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100/70 shadow-inner">
            <span className="absolute left-3 top-3 z-10 rounded-md bg-white/90 px-2.5 py-1 text-[11px] font-bold text-slate-700 shadow-sm">
              Original
            </span>
            <button
              type="button"
              onClick={reset}
              aria-label="Delete photo and start over"
              className="absolute right-3 top-3 z-10 rounded-md bg-white/90 px-2.5 py-1 text-[11px] font-bold text-red-600 shadow-sm transition hover:bg-red-50"
            >
              ✕ Delete
            </button>
            <NextImage
              src={src}
              alt={`Original uploaded photo preview — ${file.name}`}
              fill
              unoptimized
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-contain p-2"
            />
          </div>
          <figcaption className="mt-3 flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>{fmt(file.size)}</span>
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
            <p>Done. Your passport photo is ready — {size.w} × {size.h} px.</p>
            <p className="text-xs font-normal opacity-80">
              {fmt(file.size)} → {fmt(outSize)}
            </p>
          </div>
        </div>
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
