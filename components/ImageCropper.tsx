"use client";

import { useCallback, useRef, useState } from "react";
import { Crop, Download, RotateCcw, RotateCw, Upload } from "lucide-react";
import { validate, fmt } from "@/lib/image";

interface CropBox { x: number; y: number; w: number; h: number } // fractions of the image

const PRESETS: { id: string; label: string; aspect: number | null; circle?: boolean }[] = [
  { id: "free", label: "Free", aspect: null },
  { id: "1:1", label: "Square 1:1", aspect: 1 },
  { id: "4:5", label: "Portrait 4:5", aspect: 4 / 5 },
  { id: "3:4", label: "Portrait 3:4", aspect: 3 / 4 },
  { id: "3:2", label: "Photo 3:2", aspect: 3 / 2 },
  { id: "16:9", label: "Wide 16:9", aspect: 16 / 9 },
  { id: "9:16", label: "Story 9:16", aspect: 9 / 16 },
  { id: "circle", label: "Circle", aspect: 1, circle: true },
];

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

export default function ImageCropper() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const dragRef = useRef<{ mode: string; sx: number; sy: number; start: CropBox } | null>(null);

  const [imgUrl, setImgUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [origSize, setOrigSize] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [crop, setCrop] = useState<CropBox>({ x: 0.1, y: 0.1, w: 0.8, h: 0.8 });
  const [presetId, setPresetId] = useState("free");
  const [format, setFormat] = useState<"png" | "jpg">("png");

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const IW = imgRef.current?.naturalWidth ?? 0;
  const IH = imgRef.current?.naturalHeight ?? 0;
  const cropPx = { w: Math.round(crop.w * IW), h: Math.round(crop.h * IH) };

  const loadImage = useCallback((src: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = reject;
      im.src = src;
    });
  }, []);

  const onPick = async (f: File | undefined) => {
    if (!f) return;
    const err = validate(f);
    if (err) { setError(err); return; }
    setError(null);
    setFileName(f.name);
    setOrigSize(fmt(f.size));
    const url = URL.createObjectURL(f);
    imgRef.current = await loadImage(url);
    setImgUrl(url);
    setCrop({ x: 0.1, y: 0.1, w: 0.8, h: 0.8 });
    setPresetId("free");
  };

  const applyPreset = (id: string) => {
    setPresetId(id);
    const p = PRESETS.find((x) => x.id === id) ?? PRESETS[0];
    if (!IW || !IH) return;
    if (p.aspect === null) {
      setCrop({ x: 0.1, y: 0.1, w: 0.8, h: 0.8 });
      return;
    }
    // largest centred box with this pixel aspect, at 84% of the limiting side
    let wf = 0.84;
    let hf = (wf * IW) / (p.aspect * IH);
    if (hf > 0.84) {
      hf = 0.84;
      wf = (hf * p.aspect * IH) / IW;
    }
    setCrop({ x: (1 - wf) / 2, y: (1 - hf) / 2, w: wf, h: hf });
  };

  const rotate = async () => {
    const im = imgRef.current;
    if (!im) return;
    const c = document.createElement("canvas");
    c.width = im.naturalHeight;
    c.height = im.naturalWidth;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.translate(c.width / 2, c.height / 2);
    ctx.rotate(Math.PI / 2);
    ctx.drawImage(im, -im.naturalWidth / 2, -im.naturalHeight / 2);
    const url = await new Promise<string>((res) => c.toBlob((b) => res(URL.createObjectURL(b!)), "image/png"));
    imgRef.current = await loadImage(url);
    setImgUrl(url);
    setCrop({ x: 0.1, y: 0.1, w: 0.8, h: 0.8 });
    setPresetId("free");
  };

  /* --------------------------------------------------------- dragging */

  const startDrag = (mode: string) => (e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragRef.current = { mode, sx: e.clientX, sy: e.clientY, start: { ...crop } };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    const wrap = wrapRef.current;
    if (!d || !wrap || !IW) return;
    const rect = wrap.getBoundingClientRect();
    const dx = (e.clientX - d.sx) / rect.width;
    const dy = (e.clientY - d.sy) / rect.height;
    const s = d.start;
    const minFrac = 0.05;

    if (d.mode === "move") {
      setCrop({
        ...s,
        x: clamp(s.x + dx, 0, 1 - s.w),
        y: clamp(s.y + dy, 0, 1 - s.h),
      });
      return;
    }
    // resize from a corner: nw, ne, sw, se
    let { x, y, w, h } = s;
    const right = s.x + s.w;
    const bottom = s.y + s.h;
    if (d.mode.includes("e")) w = clamp(s.w + dx, minFrac, 1 - s.x);
    if (d.mode.includes("s")) h = clamp(s.h + dy, minFrac, 1 - s.y);
    if (d.mode.includes("w")) {
      const nx = clamp(s.x + dx, 0, right - minFrac);
      w = right - nx;
      x = nx;
    }
    if (d.mode.includes("n")) {
      const ny = clamp(s.y + dy, 0, bottom - minFrac);
      h = bottom - ny;
      y = ny;
    }
    if (preset.aspect !== null) {
      // keep the pixel aspect: derive h from w, anchored at the dragged corner
      const targetH = (w * IW) / (preset.aspect * IH);
      if (d.mode.includes("n")) {
        y = bottom - targetH;
        if (y < 0) { h = bottom; w = (h * preset.aspect * IH) / IW; x = d.mode.includes("w") ? right - w : s.x; }
        else h = targetH;
      } else {
        h = targetH;
        if (y + h > 1) { h = 1 - y; w = (h * preset.aspect * IH) / IW; if (d.mode.includes("w")) x = right - w; }
      }
      h = clamp(h, minFrac, 1);
      w = clamp(w, minFrac, 1);
    }
    setCrop({ x, y, w, h });
  };

  const endDrag = () => { dragRef.current = null; };

  /* ---------------------------------------------------------- export */

  const download = () => {
    const im = imgRef.current;
    if (!im) return;
    const sx = crop.x * IW, sy = crop.y * IH;
    const sw = crop.w * IW, sh = crop.h * IH;
    const out = document.createElement("canvas");
    out.width = Math.max(1, Math.round(sw));
    out.height = Math.max(1, Math.round(sh));
    const ctx = out.getContext("2d");
    if (!ctx) return;
    if (format === "jpg") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, out.width, out.height);
    }
    ctx.save();
    if (preset.circle) {
      ctx.beginPath();
      ctx.arc(out.width / 2, out.height / 2, Math.min(out.width, out.height) / 2, 0, Math.PI * 2);
      ctx.clip();
    }
    ctx.drawImage(im, sx, sy, sw, sh, 0, 0, out.width, out.height);
    ctx.restore();
    out.toBlob((b) => {
      if (!b) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(b);
      a.download = `pixeltools-cropped.${format}`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }, format === "jpg" ? "image/jpeg" : "image/png", 0.92);
  };

  const chip = (active: boolean) =>
    `rounded-full px-3 py-1.5 text-xs font-semibold transition ${
      active ? "bg-cyan-500 text-white shadow-md shadow-cyan-500/30" : "bg-slate-700/80 text-slate-300 hover:bg-slate-700 hover:text-white"
    }`;

  const handle = "absolute h-4 w-4 rounded-full bg-cyan-400 ring-2 ring-white/80 shadow";

  return (
    <div className="overflow-hidden rounded-3xl bg-slate-900 shadow-2xl shadow-slate-900/20 ring-1 ring-slate-800">
      <div className="grid gap-0 lg:grid-cols-[1fr_370px]">
        <div className="flex flex-col items-center gap-3 p-4 sm:p-6">
          {imgUrl ? (
            <div
              ref={wrapRef}
              className="relative w-full max-w-[560px] touch-none overflow-hidden rounded-2xl ring-1 ring-slate-700"
              onPointerMove={onMove}
              onPointerUp={endDrag}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgUrl} alt="To crop" className="block h-auto w-full select-none" draggable={false} />
              <div
                className={`absolute cursor-move border-2 border-cyan-400 ${preset.circle ? "rounded-full" : "rounded-sm"}`}
                style={{
                  left: `${crop.x * 100}%`, top: `${crop.y * 100}%`,
                  width: `${crop.w * 100}%`, height: `${crop.h * 100}%`,
                  boxShadow: "0 0 0 9999px rgba(2,6,23,0.55)",
                }}
                onPointerDown={startDrag("move")}
              >
                <span className={`${handle} -left-2 -top-2 cursor-nwse-resize`} onPointerDown={startDrag("nw")} />
                <span className={`${handle} -right-2 -top-2 cursor-nesw-resize`} onPointerDown={startDrag("ne")} />
                <span className={`${handle} -bottom-2 -left-2 cursor-nesw-resize`} onPointerDown={startDrag("sw")} />
                <span className={`${handle} -bottom-2 -right-2 cursor-nwse-resize`} onPointerDown={startDrag("se")} />
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex min-h-[320px] w-full max-w-[560px] flex-col items-center justify-center gap-2 rounded-2xl px-6 py-16 text-center ring-1 ring-slate-700"
            >
              <Upload className="h-9 w-9 text-cyan-400" />
              <span className="text-sm font-bold text-slate-100">Drop your photo here or click to choose</span>
              <span className="text-xs text-slate-400">JPG, PNG or WebP, up to 25 MB — processed in your browser</span>
            </button>
          )}
          {fileName && (
            <p className="text-center text-xs text-slate-400">
              {fileName} · {origSize} · original {IW}×{IH}px — <span className="text-cyan-300">crop {cropPx.w}×{cropPx.h}px</span>. Drag the box to move it, drag the corner dots to resize it.
            </p>
          )}
          {error && <p className="rounded-xl bg-red-500/10 px-3 py-2 text-center text-xs font-semibold text-red-300 ring-1 ring-red-500/30">{error}</p>}
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => onPick(e.target.files?.[0])} />
        </div>

        <div className="space-y-3 border-t border-slate-800 p-4 sm:p-5 lg:border-l lg:border-t-0">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-700/80 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
          >
            <Upload className="h-4 w-4" /> {fileName ? "Choose a different photo" : "Choose a photo"}
          </button>

          <div>
            <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-300"><Crop className="h-3.5 w-3.5 text-cyan-400" /> Crop shape & size</p>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button key={p.id} type="button" className={chip(presetId === p.id)} onClick={() => applyPreset(p.id)}>{p.label}</button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={rotate} disabled={!fileName} className="flex items-center gap-1.5 rounded-full bg-slate-700/80 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-slate-700 disabled:opacity-50">
              <RotateCw className="h-3.5 w-3.5" /> Rotate 90°
            </button>
            <button type="button" onClick={() => applyPreset(presetId)} disabled={!fileName} className="flex items-center gap-1.5 rounded-full bg-slate-700/80 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-slate-700 disabled:opacity-50">
              <RotateCcw className="h-3.5 w-3.5" /> Reset crop
            </button>
          </div>

          <div className="border-t border-slate-800 pt-3">
            <div className="mb-2 flex flex-wrap gap-2">
              <button type="button" className={chip(format === "png")} onClick={() => setFormat("png")}>PNG</button>
              <button type="button" className={chip(format === "jpg")} onClick={() => setFormat("jpg")}>JPG</button>
            </div>
            <button
              type="button"
              onClick={download}
              disabled={!fileName}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-cyan-500/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Download className="h-4 w-4" /> Download cropped photo
            </button>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
              The crop is cut at the photo's full original resolution — no quality is lost. Circle crops download with transparent corners in PNG.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
