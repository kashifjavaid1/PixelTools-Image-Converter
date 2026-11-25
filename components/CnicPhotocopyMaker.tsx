"use client";
import { useRef, useState } from "react";
import NextImage from "next/image";
import { fmt } from "@/lib/image";

// CNIC card true size (ID-1): 85.6 x 53.98 mm. At 300 DPI that is 1011 x 638 px.
// A4 at 300 DPI is 2480 x 3508 px.
// Copies: one copy is a front + a back at true size. 1, 2 or 4 copies fit on
// one A4 sheet; 8 copies need two sheets (16 true-size cards cannot fit on
// one A4 page), so the tool makes two sheets when 8 is chosen.
const CARD_W = 1011;
const CARD_H = 638;
const A4_W = 2480;
const A4_H = 3508;
const CARD_MM_W = 85.6;
const CARD_MM_H = 53.98;
const COPY_OPTIONS = [1, 2, 4, 8] as const;

type Side = "front" | "back";

export default function CnicPhotocopyMaker() {
  const [imgs, setImgs] = useState<{ front: HTMLImageElement | null; back: HTMLImageElement | null }>({
    front: null,
    back: null,
  });
  const [srcs, setSrcs] = useState<{ front: string; back: string }>({ front: "", back: "" });
  const [names, setNames] = useState<{ front: string; back: string }>({ front: "", back: "" });
  const [fileSizes, setFileSizes] = useState<{ front: number; back: number }>({ front: 0, back: 0 });
  const [watermark, setWatermark] = useState("");
  const [copies, setCopies] = useState<number>(1);
  const [sheetUrl, setSheetUrl] = useState("");
  const [sheetSize, setSheetSize] = useState(0);
  const [sheetUrl2, setSheetUrl2] = useState("");
  const [sheetSize2, setSheetSize2] = useState(0);
  const [err, setErr] = useState("");
  // True when a photo is smaller than the 1011 x 638 print card, so it is
  // stretched to fill the card and the print may look soft.
  const [smallPhoto, setSmallPhoto] = useState(false);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const previewWanted = useRef(false);
  const frontInput = useRef<HTMLInputElement>(null);
  const backInput = useRef<HTMLInputElement>(null);

  function clearSheets() {
    setSheetUrl((o) => {
      if (o) URL.revokeObjectURL(o);
      return "";
    });
    setSheetUrl2((o) => {
      if (o) URL.revokeObjectURL(o);
      return "";
    });
    setSheetSize(0);
    setSheetSize2(0);
  }

  function changeCopies(n: number) {
    setCopies(n);
    clearSheets();
  }

  // Copies per sheet: 1-4 fit on one A4 sheet; 8 copies split into two
  // sheets of 4 copies each.
  function sheetsForCopies(n: number): number[] {
    return n <= 4 ? [n] : [4, 4];
  }

  function pick(side: Side, f?: File) {
    if (!f) return;
    if (!f.type.startsWith("image/"))
      return setErr("Please choose an image file — a photo or scan of your CNIC.");
    if (f.size > 25 * 1024 * 1024)
      return setErr("File is too large. Please choose an image up to 25 MB.");
    setErr("");
    setSmallPhoto(false);
    const url = URL.createObjectURL(f);
    const im = new Image();
    im.onload = () => {
      // Card photos from phones / WhatsApp often arrive sideways (portrait frame,
      // card lying across it). If the photo is taller than it is wide, bake a
      // 90-degree rotation in automatically so the card lands upright.
      if (im.height > im.width) {
        const c = document.createElement("canvas");
        c.width = im.height;
        c.height = im.width;
        const cx = c.getContext("2d")!;
        cx.fillStyle = "#ffffff";
        cx.fillRect(0, 0, c.width, c.height);
        cx.translate(c.width / 2, c.height / 2);
        cx.rotate(Math.PI / 2);
        cx.drawImage(im, -im.width / 2, -im.height / 2);
        c.toBlob(
          (b) => {
            if (!b) {
              setImgs((st) => ({ ...st, [side]: im }));
              return;
            }
            const nurl = URL.createObjectURL(b);
            const ni = new Image();
            ni.onload = () => setImgs((st) => ({ ...st, [side]: ni }));
            ni.src = nurl;
            setSrcs((st) => {
              if (st[side]) URL.revokeObjectURL(st[side]);
              URL.revokeObjectURL(url);
              return { ...st, [side]: nurl };
            });
          },
          "image/jpeg",
          0.95
        );
      } else {
        setImgs((st) => ({ ...st, [side]: im }));
        setSrcs((st) => {
          if (st[side]) URL.revokeObjectURL(st[side]);
          return { ...st, [side]: url };
        });
      }
    };
    im.onerror = () => {
      URL.revokeObjectURL(url);
      setErr("That image could not be read. Please try another photo of your CNIC.");
    };
    im.src = url;
    setNames((s) => ({ ...s, [side]: f.name }));
    setFileSizes((s) => ({ ...s, [side]: f.size }));
    clearSheets();
  }

  function removeSide(side: Side) {
    setSmallPhoto(false);
    setImgs((s) => ({ ...s, [side]: null }));
    setSrcs((s) => {
      if (s[side]) URL.revokeObjectURL(s[side]);
      return { ...s, [side]: "" };
    });
    setNames((s) => ({ ...s, [side]: "" }));
    setFileSizes((s) => ({ ...s, [side]: 0 }));
    clearSheets();
    if (side === "front" && frontInput.current) frontInput.current.value = "";
    if (side === "back" && backInput.current) backInput.current.value = "";
  }

  function rotateSide(side: Side) {
    const img = imgs[side];
    if (!img) return;
    const c = document.createElement("canvas");
    c.width = img.height;
    c.height = img.width;
    const cx = c.getContext("2d")!;
    cx.translate(c.width / 2, c.height / 2);
    cx.rotate(Math.PI / 2);
    cx.drawImage(img, -img.width / 2, -img.height / 2);
    c.toBlob(
      (b) => {
        if (!b) return;
        const url = URL.createObjectURL(b);
        const ni = new Image();
        ni.onload = () => setImgs((st) => ({ ...st, [side]: ni }));
        ni.src = url;
        setSrcs((st) => {
          if (st[side]) URL.revokeObjectURL(st[side]);
          return { ...st, [side]: url };
        });
        clearSheets();
      },
      "image/jpeg",
      0.95
    );
  }

  function drawCard(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, CARD_W, CARD_H);
    ctx.clip();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x, y, CARD_W, CARD_H);
    // Cover crop — centre. Photograph the card straight and filling the frame for a true copy.
    // High-quality resampling: without this, Chrome uses the default ("low")
    // smoothing and an enlarged photo prints visibly soft.
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    const scale = Math.max(CARD_W / img.width, CARD_H / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    ctx.drawImage(img, x + (CARD_W - dw) / 2, y + (CARD_H - dh) / 2, dw, dh);
    const wm = watermark.trim();
    if (wm) {
      ctx.globalAlpha = 0.16;
      ctx.fillStyle = "#334155";
      ctx.font = "bold 46px Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.translate(x + CARD_W / 2, y + CARD_H / 2);
      ctx.rotate(-0.5);
      for (let r = -1; r <= 1; r++) ctx.fillText(wm.toUpperCase(), 0, r * 150);
      ctx.globalAlpha = 1;
    }
    ctx.restore();
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, CARD_W, CARD_H);
  }

  function cardCanvas(img: HTMLImageElement): HTMLCanvasElement {
    const c = document.createElement("canvas");
    c.width = CARD_W;
    c.height = CARD_H;
    drawCard(c.getContext("2d")!, img, 0, 0);
    return c;
  }

  // True when a photo is smaller than the 1011 x 638 print card, so the
  // cover fit stretches it and the print may look soft.
  function anyPhotoTooSmall(list: HTMLImageElement[]): boolean {
    return list.some((im) => Math.max(CARD_W / im.width, CARD_H / im.height) > 1);
  }

  function presentImages(): HTMLImageElement[] {
    const list: HTMLImageElement[] = [];
    if (imgs.front) list.push(imgs.front);
    if (imgs.back) list.push(imgs.back);
    return list;
  }

  type CardPos = { img: HTMLImageElement; x: number; y: number };

  // Card positions on one A4 sheet (pixels). 1 copy keeps the original
  // stacked layout (front above back, centred). 2 or 4 copies use a 2-column
  // grid — one copy per row, front left, back right. Every copy is drawn from
  // the same source image at the full 1011 x 638 card size, so a copy is
  // exactly as sharp as a single copy.
  function sheetCardPositions(
    front: HTMLImageElement | null,
    back: HTMLImageElement | null,
    copiesOnSheet: number
  ): CardPos[] {
    const pos: CardPos[] = [];
    if (copiesOnSheet === 1) {
      const list = [front, back].filter((im): im is HTMLImageElement => !!im);
      const gap = 170;
      const totalH = list.length * CARD_H + (list.length - 1) * gap;
      let y = Math.round((A4_H - totalH) / 2);
      const x = Math.round((A4_W - CARD_W) / 2);
      for (const img of list) {
        pos.push({ img, x, y });
        y += CARD_H + gap;
      }
      return pos;
    }
    const colGap = 120;
    const rowGap = 120;
    const totalW = 2 * CARD_W + colGap;
    const x0 = Math.round((A4_W - totalW) / 2);
    const totalH = copiesOnSheet * CARD_H + (copiesOnSheet - 1) * rowGap;
    const y0 = Math.round((A4_H - totalH) / 2);
    for (let r = 0; r < copiesOnSheet; r++) {
      const y = y0 + r * (CARD_H + rowGap);
      if (front) pos.push({ img: front, x: x0, y });
      if (back) pos.push({ img: back, x: x0 + CARD_W + colGap, y });
    }
    return pos;
  }

  // Light dashed cut guides in the gaps between cards, so copies cut out
  // cleanly. Only drawn when both sides are present.
  function drawCutGuides(
    ctx: CanvasRenderingContext2D,
    copiesOnSheet: number,
    front: HTMLImageElement | null,
    back: HTMLImageElement | null
  ) {
    if (!front || !back) return;
    ctx.save();
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2;
    ctx.setLineDash([10, 8]);
    if (copiesOnSheet === 1) {
      const gap = 170;
      const totalH = 2 * CARD_H + gap;
      const y0 = Math.round((A4_H - totalH) / 2);
      const x0 = Math.round((A4_W - CARD_W) / 2);
      const gy = y0 + CARD_H + gap / 2;
      ctx.beginPath();
      ctx.moveTo(x0, gy);
      ctx.lineTo(x0 + CARD_W, gy);
      ctx.stroke();
    } else {
      const colGap = 120;
      const rowGap = 120;
      const totalW = 2 * CARD_W + colGap;
      const x0 = Math.round((A4_W - totalW) / 2);
      const totalH = copiesOnSheet * CARD_H + (copiesOnSheet - 1) * rowGap;
      const y0 = Math.round((A4_H - totalH) / 2);
      ctx.beginPath();
      ctx.moveTo(x0 + CARD_W + colGap / 2, y0);
      ctx.lineTo(x0 + CARD_W + colGap / 2, y0 + totalH);
      ctx.stroke();
      for (let r = 0; r < copiesOnSheet - 1; r++) {
        const gy = y0 + r * (CARD_H + rowGap) + CARD_H + rowGap / 2;
        ctx.beginPath();
        ctx.moveTo(x0, gy);
        ctx.lineTo(x0 + totalW, gy);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function renderSheetCanvas(
    front: HTMLImageElement | null,
    back: HTMLImageElement | null,
    copiesOnSheet: number
  ): HTMLCanvasElement {
    const canvas = document.createElement("canvas");
    canvas.width = A4_W;
    canvas.height = A4_H;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, A4_W, A4_H);
    const positions = sheetCardPositions(front, back, copiesOnSheet);
    for (const p of positions) drawCard(ctx, p.img, p.x, p.y);
    drawCutGuides(ctx, copiesOnSheet, front, back);
    return canvas;
  }

  function makeSheet() {
    const list = presentImages();
    if (!list.length) return setErr("Please add at least one photo — the front of your CNIC.");
    setErr("");
    setSmallPhoto(anyPhotoTooSmall(list));
    const sheets = sheetsForCopies(copies);
    const toJpeg = (canvas: HTMLCanvasElement): Promise<Blob | null> =>
      new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.92));
    (async () => {
      const blobs: (Blob | null)[] = [];
      for (const n of sheets) {
        const canvas = renderSheetCanvas(imgs.front, imgs.back, n);
        blobs.push(await toJpeg(canvas));
      }
      const b1 = blobs[0];
      if (b1) {
        setSheetUrl((o) => {
          if (o) URL.revokeObjectURL(o);
          return URL.createObjectURL(b1);
        });
        setSheetSize(b1.size);
      }
      const b2 = blobs[1];
      if (b2) {
        setSheetUrl2((o) => {
          if (o) URL.revokeObjectURL(o);
          return URL.createObjectURL(b2);
        });
        setSheetSize2(b2.size);
      } else {
        clearSheetsKeepFirst();
      }
      if (previewWanted.current) {
        previewWanted.current = false;
        setPreviewOpen(true);
      }
    })();
  }

  // Revoke only the second sheet (used when the new output has one sheet).
  function clearSheetsKeepFirst() {
    setSheetUrl2((o) => {
      if (o) URL.revokeObjectURL(o);
      return "";
    });
    setSheetSize2(0);
  }

  const loadScript = (src: string, check: () => any): Promise<any> =>
    new Promise((resolve, reject) => {
      if (check()) return resolve(check());
      const el = document.createElement("script");
      el.src = src;
      el.onload = () => resolve(check());
      el.onerror = () => reject(new Error("Failed to load: " + src));
      document.body.appendChild(el);
    });

  async function downloadPdf() {
    const list = presentImages();
    if (!list.length) return setErr("Please add at least one photo — the front of your CNIC.");
    setErr("");
    setSmallPhoto(anyPhotoTooSmall(list));
    setPdfBusy(true);
    try {
      const JsPDF = await loadScript(
        "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
        () => (window as any).jspdf?.jsPDF
      );
      const doc = new JsPDF({ unit: "mm", format: "a4" });
      const sheets = sheetsForCopies(copies);
      sheets.forEach((n, si) => {
        if (si > 0) doc.addPage("a4");
        if (n === 1) {
          // Original stacked layout, centred.
          const x = (210 - CARD_MM_W) / 2;
          const gapMm = 14;
          const totalH = list.length * CARD_MM_H + (list.length - 1) * gapMm;
          let y = (297 - totalH) / 2;
          for (const img of list) {
            const data = cardCanvas(img).toDataURL("image/jpeg", 0.92);
            doc.addImage(data, "JPEG", x, y, CARD_MM_W, CARD_MM_H);
            y += CARD_MM_H + gapMm;
          }
        } else {
          // 2-column grid, one copy per row — same geometry as the JPG sheet.
          const colGapMm = 10.16;
          const rowGapMm = 10.16;
          const totalW = 2 * CARD_MM_W + colGapMm;
          const x0 = (210 - totalW) / 2;
          const totalH = n * CARD_MM_H + (n - 1) * rowGapMm;
          const y0 = (297 - totalH) / 2;
          for (let r = 0; r < n; r++) {
            const y = y0 + r * (CARD_MM_H + rowGapMm);
            if (imgs.front) {
              const data = cardCanvas(imgs.front).toDataURL("image/jpeg", 0.92);
              doc.addImage(data, "JPEG", x0, y, CARD_MM_W, CARD_MM_H);
            }
            if (imgs.back) {
              const data = cardCanvas(imgs.back).toDataURL("image/jpeg", 0.92);
              doc.addImage(data, "JPEG", x0 + CARD_MM_W + colGapMm, y, CARD_MM_W, CARD_MM_H);
            }
          }
        }
      });
      doc.save("cnic-photocopy-pixeltools.pdf");
    } catch {
      setErr("The PDF could not be made. Please download the JPG sheet instead and print it at 100% (Actual Size).");
    } finally {
      setPdfBusy(false);
    }
  }

  function reset() {
    removeSide("front");
    removeSide("back");
    setWatermark("");
    setCopies(1);
    setErr("");
  }

  function slot(side: Side, label: string) {
    const src = srcs[side];
    const inputRef = side === "front" ? frontInput : backInput;
    return (
      <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <p className="text-sm font-bold uppercase tracking-wider text-slate-600">{label}</p>
        {src ? (
          <div className="mt-3">
            <div className="relative h-44 overflow-hidden rounded-2xl bg-slate-100 ring-1 ring-slate-200">
              <NextImage
                src={src}
                alt={`CNIC ${side} preview`}
                fill
                unoptimized
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-contain p-2"
              />
            </div>
            <p className="mt-2 truncate text-xs text-slate-500">
              {names[side]} · {fmt(fileSizes[side])}
            </p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50 active:scale-95"
              >
                Change
              </button>
              <button
                type="button"
                onClick={() => removeSide(side)}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50 active:scale-95"
              >
                Remove
              </button>
              <button
                type="button"
                onClick={() => rotateSide(side)}
                aria-label={`Rotate CNIC ${side} photo 90 degrees`}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50 active:scale-95"
              >
                Rotate ↻
              </button>
            </div>
          </div>
        ) : (
          <div
            role="button"
            tabIndex={0}
            aria-label={`Upload CNIC ${side} photo`}
            onClick={() => inputRef.current?.click()}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && inputRef.current?.click()}
            className="mt-3 cursor-pointer rounded-2xl border-2 border-dashed border-slate-300 bg-white p-6 text-center transition hover:border-brand hover:bg-slate-50/50"
          >
            <p className="text-base font-bold text-slate-900">Drop the {side} photo here</p>
            <p className="mt-1 text-sm text-slate-600">or click to browse from device</p>
            <p className="mt-3 text-xs font-medium text-slate-400">JPG, PNG, WebP · up to 25 MB</p>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          aria-label={`Choose CNIC ${side} image file`}
          onChange={(e) => pick(side, e.target.files?.[0])}
        />
      </div>
    );
  }

  return (
    <section className="w-full" aria-labelledby="cnic-photocopy-heading">
      <h2 id="cnic-photocopy-heading" className="sr-only">
        CNIC Photocopy Maker
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        {slot("front", "CNIC Front")}
        {slot("back", "CNIC Back")}
      </div>

      <div className="mt-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
          Watermark (optional)
          <input
            type="text"
            value={watermark}
            maxLength={40}
            placeholder="e.g. For Bank Account Only"
            aria-label="Watermark text printed on the copies"
            onChange={(e) => setWatermark(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm font-semibold text-slate-800 transition focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
        </label>
        <p className="mt-2 text-xs text-slate-500">
          A purpose watermark stops your CNIC copy being misused for anything else. Recommended for
          bank and office copies.
        </p>
      </div>

      <div className="mt-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
          Copies on each sheet
        </p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Copies per sheet">
          {COPY_OPTIONS.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => changeCopies(n)}
              aria-pressed={copies === n}
              className={
                copies === n
                  ? "rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white shadow transition active:scale-95"
                  : "rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50 active:scale-95"
              }
            >
              {n} {n === 1 ? "copy" : "copies"}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-slate-500">
          Each copy is front + back at true size (85.6 × 54 mm). 1, 2 or 4 copies fit on one A4
          sheet; 8 copies print on two sheets.
        </p>
      </div>

      {sheetUrl && (
        <div
          role="status"
          className="mt-6 flex items-center gap-3 rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800 ring-1 ring-inset ring-emerald-500/20"
        >
          <div
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-200/80 text-sm font-bold text-emerald-800"
            aria-hidden="true"
          >
            ✓
          </div>
          <div>
            <p>
              Done. {copies === 8 ? "Two A4 sheets are ready" : "Your A4 sheet is ready"} — {copies}{" "}
              {copies === 1 ? "copy" : "copies"}, cards at true size (85.6 × 54 mm).
            </p>
            <p className="text-xs font-normal opacity-80">
              Sheet 1: {fmt(sheetSize)}
              {sheetUrl2 ? ` · Sheet 2: ${fmt(sheetSize2)}` : ""} · Print at 100% (Actual Size) so
              the size stays exact.
            </p>
          </div>
        </div>
      )}

      {smallPhoto && (
        <p
          role="alert"
          className="mt-6 rounded-2xl bg-amber-50 p-4 text-sm font-semibold text-amber-800 ring-1 ring-inset ring-amber-500/30"
        >
          ⚠ One of your photos is smaller than the print size (1011 × 638 px), so
          it was enlarged to fill the card — the print may look soft. For a sharp
          copy, use a clearer, higher-resolution photo of your CNIC.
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
          onClick={makeSheet}
          className="inline-flex items-center gap-2 rounded-xl bg-brand px-7 py-3.5 font-bold text-white shadow-lg shadow-brand/20 transition hover:bg-brand-dark active:scale-95"
        >
          Make A4 Sheet
        </button>
        <button
          type="button"
          onClick={() => {
            if (!presentImages().length)
              return setErr("Please add at least one photo — the front of your CNIC.");
            previewWanted.current = true;
            makeSheet();
          }}
          aria-label="Preview the A4 sheet before downloading"
          className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-bold text-slate-700 shadow-sm transition hover:bg-slate-50 active:scale-95"
        >
          Preview
        </button>
        {sheetUrl && (
          <a
            href={sheetUrl}
            download="cnic-photocopy-a4-pixeltools.jpg"
            aria-label="Download A4 sheet as JPG"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-7 py-3.5 font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 active:scale-95"
          >
            Download JPG{copies === 8 ? " — Sheet 1" : ""}
          </a>
        )}
        {sheetUrl2 && (
          <a
            href={sheetUrl2}
            download="cnic-photocopy-a4-sheet2-pixeltools.jpg"
            aria-label="Download second A4 sheet as JPG"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-7 py-3.5 font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 active:scale-95"
          >
            Download JPG — Sheet 2
          </a>
        )}
                <button
          type="button"
          onClick={downloadPdf}
          disabled={pdfBusy}
          aria-label="Download A4 sheet as PDF at exact size"
          className="rounded-xl border border-slate-300 bg-slate-50 px-6 py-3.5 font-bold text-slate-700 transition hover:bg-slate-100 active:scale-95 disabled:opacity-50"
        >
          {pdfBusy ? "Making PDF..." : "Download PDF (exact size)"}
        </button>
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
        Tip: Sideways photos are straightened automatically. Photograph each side in bright light,
        with the card filling the frame. Choose 1, 2, 4 or 8 copies above — 8 copies print on two
        sheets. Your CNIC photos are processed in your browser and never uploaded — close the tab
        and they are gone.
      </p>

      {previewOpen && sheetUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="A4 sheet preview"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="max-h-full overflow-auto rounded-2xl bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="text-sm font-bold text-slate-800">
                A4 Preview — print at 100% (Actual Size)
              </p>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close preview"
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50 active:scale-95"
              >
                ✕ Close
              </button>
            </div>
            
            <img
              src={sheetUrl}
              alt="Preview of the A4 CNIC photocopy sheet"
              className="mx-auto max-h-[75vh] w-auto rounded-lg ring-1 ring-slate-200"
            />
          </div>
        </div>
      )}
    </section>
  );
}
