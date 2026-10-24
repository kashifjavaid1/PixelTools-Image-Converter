"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Download, Eraser, Image as ImageIcon, Loader2, RotateCcw, Upload } from "lucide-react";
import { validate, fmt } from "@/lib/image";

/* The background remover library is loaded at runtime from a CDN (only when a
   visitor clicks the button), so it is not part of the site's bundle. The URL
   is kept in a plain string constant so the build does not try to bundle it. */
const BG_REMOVAL_URL: string =
  "https://esm.sh/@imgly/background-removal@1.7.0";

interface BgRemovalModule {
  removeBackground?: (source: File, config?: Record<string, unknown>) => Promise<Blob>;
  default?: (source: File, config?: Record<string, unknown>) => Promise<Blob>;
}

type BgChoice = "transparent" | "color" | "gradient" | "photo" | "blur";

const GRADIENTS: { id: string; label: string; from: string; to: string }[] = [
  { id: "sky", label: "Sky", from: "#7dd3fc", to: "#2563eb" },
  { id: "sunset", label: "Sunset", from: "#fb923c", to: "#ef4444" },
  { id: "rose", label: "Rose", from: "#fda4af", to: "#e11d48" },
  { id: "royal", label: "Royal", from: "#6366f1", to: "#7c3aed" },
  { id: "forest", label: "Forest", from: "#34d399", to: "#0d9488" },
  { id: "peach", label: "Peach", from: "#fcd34d", to: "#fb923c" },
  { id: "studio", label: "Studio Grey", from: "#e2e8f0", to: "#94a3b8" },
  { id: "midnight", label: "Midnight", from: "#334155", to: "#0f172a" },
];

const SOLID_COLORS = [
  "#ffffff", "#2196f3", "#000000", "#f1f5f9", "#fee2e2", "#fef3c7", "#dcfce7",
  "#dbeafe", "#ede9fe", "#fce7f3", "#164e63", "#7f1d1d", "#14532d",
];

export default function BackgroundRemover() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const bgFileRef = useRef<HTMLInputElement>(null);
  const origRef = useRef<HTMLImageElement | null>(null);
  const cutRef = useRef<HTMLImageElement | null>(null);
  const bgImgRef = useRef<HTMLImageElement | null>(null);
  const fileObjRef = useRef<File | null>(null);

  const [fileName, setFileName] = useState<string | null>(null);
  const [origSize, setOrigSize] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [prog, setProg] = useState<number | null>(null);
  const [secs, setSecs] = useState(0);
  const timerRef = useRef<number | null>(null);
  const [removed, setRemoved] = useState(false);
  const [bg, setBg] = useState<BgChoice>("transparent");
  const [color, setColor] = useState("#ffffff");
  const [grad, setGrad] = useState("sky");
  const [format, setFormat] = useState<"png" | "jpg">("png");
  const [, setTick] = useState(0);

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
    setStatus(null);
    setRemoved(false);
    cutRef.current = null;
    fileObjRef.current = f;
    setFileName(f.name);
    setOrigSize(fmt(f.size));
    origRef.current = await loadImage(URL.createObjectURL(f));
    setTick((t) => t + 1);
  };

  const onPickBg = async (f: File | undefined) => {
    if (!f) return;
    const err = validate(f);
    if (err) { setError(err); return; }
    setError(null);
    bgImgRef.current = await loadImage(URL.createObjectURL(f));
    setBg("photo");
    setTick((t) => t + 1);
  };

  const removeBg = async () => {
    const file = fileObjRef.current;
    if (!file || busy) return;
    setBusy(true);
    setError(null);
    setStatus("Loading the background remover — the first time downloads the AI model (about 40 MB), so it can take a little while. Your photo itself is never uploaded.");
    setProg(8);
    setSecs(0);
    if (timerRef.current) window.clearInterval(timerRef.current);
    let ticks = 0;
    timerRef.current = window.setInterval(() => {
      ticks += 1;
      setSecs(Math.floor(ticks / 4));
      setProg(Math.min(92, 8 + ticks * 0.8));
    }, 250);
    let mod: BgRemovalModule;
    try {
      mod = (await import(/* webpackIgnore: true */ BG_REMOVAL_URL)) as BgRemovalModule;
    } catch {
      if (timerRef.current) window.clearInterval(timerRef.current);
      setProg(null);
      setBusy(false);
      setStatus(null);
      setError("The background remover could not be loaded. Check your internet connection and try again.");
      return;
    }
    const removeFn = mod.removeBackground ?? mod.default;
    if (!removeFn) {
      if (timerRef.current) window.clearInterval(timerRef.current);
      setProg(null);
      setBusy(false);
      setStatus(null);
      setError("The background remover could not be loaded. Please try again.");
      return;
    }
    try {
      const out = await removeFn(file, {
        model: "isnet_quint8",
        output: { format: "image/png", quality: 1 },
        progress: (key: string, current: number, total: number) => {
          if (total > 0 && key.indexOf("fetch") === 0) {
            setStatus(`Downloading the AI model… ${Math.round((current / total) * 100)}%`);
          } else if (key.indexOf("compute") === 0) {
            setStatus("Removing the background…");
          }
        },
      });
      if (timerRef.current) window.clearInterval(timerRef.current);
      setProg(100);
      window.setTimeout(() => setProg(null), 1200);
      cutRef.current = await loadImage(URL.createObjectURL(out));
      setRemoved(true);
      setStatus("Background removed. Now choose what goes behind the person — or keep it transparent.");
    } catch {
      if (timerRef.current) window.clearInterval(timerRef.current);
      setProg(null);
      setStatus(null);
      setError("Background removal did not finish. Please try again — a photo where the person stands out clearly from the background works best.");
    } finally {
      setBusy(false);
    }
  };

  /* ------------------------------------------------------------ drawing */

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const subject = cutRef.current ?? origRef.current;
    if (!canvas || !subject) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const W = subject.naturalWidth, H = subject.naturalHeight;
    if (canvas.width !== W) canvas.width = W;
    if (canvas.height !== H) canvas.height = H;
    ctx.clearRect(0, 0, W, H);

    if (removed) {
      if (bg === "color") {
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, W, H);
      } else if (bg === "gradient") {
        const g = GRADIENTS.find((x) => x.id === grad) ?? GRADIENTS[0];
        const gr = ctx.createLinearGradient(0, 0, W, H);
        gr.addColorStop(0, g.from); gr.addColorStop(1, g.to);
        ctx.fillStyle = gr;
        ctx.fillRect(0, 0, W, H);
      } else if (bg === "photo" && bgImgRef.current) {
        const im = bgImgRef.current;
        const s = Math.max(W / im.naturalWidth, H / im.naturalHeight);
        ctx.drawImage(im, (W - im.naturalWidth * s) / 2, (H - im.naturalHeight * s) / 2, im.naturalWidth * s, im.naturalHeight * s);
      } else if (bg === "blur" && origRef.current) {
        const im = origRef.current;
        const s = Math.max(W / im.naturalWidth, H / im.naturalHeight) * 1.12;
        ctx.save();
        ctx.filter = "blur(24px) brightness(0.95)";
        ctx.drawImage(im, (W - im.naturalWidth * s) / 2, (H - im.naturalHeight * s) / 2, im.naturalWidth * s, im.naturalHeight * s);
        ctx.restore();
      }
      ctx.drawImage(subject, 0, 0, W, H);
    } else {
      ctx.drawImage(subject, 0, 0, W, H);
    }
  }, [removed, bg, color, grad]);

  useEffect(() => { draw(); });

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (format === "jpg") {
      const tmp = document.createElement("canvas");
      tmp.width = canvas.width; tmp.height = canvas.height;
      const tctx = tmp.getContext("2d");
      if (!tctx) return;
      tctx.fillStyle = "#ffffff";
      tctx.fillRect(0, 0, tmp.width, tmp.height);
      tctx.drawImage(canvas, 0, 0);
      tmp.toBlob((b) => save(b, "jpg"), "image/jpeg", 0.92);
    } else {
      canvas.toBlob((b) => save(b, "png"), "image/png");
    }
  };
  const save = (b: Blob | null, ext: string) => {
    if (!b) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = `pixeltools-no-background.${ext}`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  };

  const reset = () => {
    origRef.current = null;
    cutRef.current = null;
    bgImgRef.current = null;
    fileObjRef.current = null;
    setFileName(null);
    setOrigSize(null);
    setRemoved(false);
    setStatus(null);
    setError(null);
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const chip = (active: boolean) =>
    `rounded-full px-3 py-1.5 text-xs font-semibold transition ${
      active ? "bg-cyan-500 text-white shadow-md shadow-cyan-500/30" : "bg-slate-700/80 text-slate-300 hover:bg-slate-700 hover:text-white"
    }`;

  return (
    <div className="overflow-hidden rounded-3xl bg-slate-900 shadow-2xl shadow-slate-900/20 ring-1 ring-slate-800">
      <div className="grid gap-0 lg:grid-cols-[1fr_370px]">
        <div className="flex flex-col items-center gap-3 p-4 sm:p-6">
          <div
            className="relative flex min-h-[320px] w-full max-w-[560px] items-center justify-center overflow-hidden rounded-2xl ring-1 ring-slate-700"
            style={{
              backgroundImage:
                "linear-gradient(45deg,#1e293b 25%,transparent 25%),linear-gradient(-45deg,#1e293b 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#1e293b 75%),linear-gradient(-45deg,transparent 75%,#1e293b 75%)",
              backgroundSize: "24px 24px",
              backgroundPosition: "0 0,0 12px,12px -12px,-12px 0",
              backgroundColor: "#0f172a",
            }}
          >
            {fileName ? (
              <canvas ref={canvasRef} className="block h-auto max-h-[560px] w-full object-contain" />
            ) : (
              <button type="button" onClick={() => fileRef.current?.click()} className="flex flex-col items-center gap-2 px-6 py-16 text-center">
                <Upload className="h-9 w-9 text-cyan-400" />
                <span className="text-sm font-bold text-slate-100">Drop your photo here or click to choose</span>
                <span className="text-xs text-slate-400">JPG, PNG or WebP, up to 25 MB — processed in your browser</span>
              </button>
            )}
          </div>
          {fileName && (
            <p className="text-center text-xs text-slate-400">
              {fileName} · {origSize} — {removed ? "background removed, choose a new one on the side" : "click Remove Background to begin"}
            </p>
          )}
          {status && <p className="rounded-xl bg-cyan-500/10 px-3 py-2 text-center text-xs font-medium text-cyan-200 ring-1 ring-cyan-500/30">{status}</p>}
          {prog !== null && (
            <div className="w-full max-w-[560px]">
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-700">
                <div className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 transition-all duration-300" style={{ width: `${prog}%` }} />
              </div>
              <p className="mt-1 text-center text-[11px] text-slate-400">Working… {prog}% · {secs}s — please wait, do not close the page. The first removal can take about a minute.</p>
            </div>
          )}
          {error && <p className="rounded-xl bg-red-500/10 px-3 py-2 text-center text-xs font-semibold text-red-300 ring-1 ring-red-500/30">{error}</p>}
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => onPick(e.target.files?.[0])} />
          <input ref={bgFileRef} type="file" accept="image/*" className="hidden" onChange={(e) => onPickBg(e.target.files?.[0])} />
        </div>

        <div className="space-y-3 border-t border-slate-800 p-4 sm:p-5 lg:border-l lg:border-t-0">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-700/80 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
          >
            <Upload className="h-4 w-4" /> {fileName ? "Choose a different photo" : "Choose a photo"}
          </button>

          <button
            type="button"
            onClick={removeBg}
            disabled={!fileName || busy || removed}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-500 to-purple-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-fuchsia-500/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Eraser className="h-4 w-4" />} {busy ? "Removing…" : removed ? "Background removed ✓" : "Remove Background"}
          </button>

          {removed && (
            <>
              <div>
                <p className="mb-2 text-xs font-semibold text-slate-300">New background</p>
                <div className="flex flex-wrap gap-2">
                  {(["transparent", "color", "gradient", "photo", "blur"] as BgChoice[]).map((b) => (
                    <button key={b} type="button" className={chip(bg === b)} onClick={() => setBg(b)}>
                      {b === "transparent" ? "Transparent" : b === "photo" ? "My photo" : b === "blur" ? "Blurred original" : b[0].toUpperCase() + b.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              {bg === "color" && (
                <>
                <button type="button" onClick={() => setColor("#2196f3")} className="mb-2 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white shadow-md transition hover:brightness-110" style={{ backgroundColor: "#2196f3" }}>
                  Passport Blue — for passport &amp; ID photos
                </button>
                <div className="flex flex-wrap items-center gap-2">
                  {SOLID_COLORS.map((c) => (
                    <button key={c} type="button" aria-label={c} onClick={() => setColor(c)} className={`h-8 w-8 rounded-full ring-2 ${color === c ? "ring-cyan-400" : "ring-slate-600"}`} style={{ backgroundColor: c }} />
                  ))}
                  <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-8 w-10 cursor-pointer rounded bg-transparent" />
                </div>
                </>
              )}
              {bg === "gradient" && (
                <div className="grid grid-cols-4 gap-2">
                  {GRADIENTS.map((g) => (
                    <button key={g.id} type="button" onClick={() => setGrad(g.id)} className={`h-10 rounded-lg ring-2 ${grad === g.id ? "ring-cyan-400" : "ring-transparent"}`} style={{ background: `linear-gradient(135deg, ${g.from}, ${g.to})` }} aria-label={g.label} />
                  ))}
                </div>
              )}
              {bg === "photo" && (
                <button type="button" onClick={() => bgFileRef.current?.click()} className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-700/80 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:bg-slate-700">
                  <ImageIcon className="h-4 w-4" /> Choose a background photo
                </button>
              )}
            </>
          )}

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
              <Download className="h-4 w-4" /> Download result
            </button>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
              PNG keeps a transparent background. JPG fills transparency with white. For passports and forms, white is the usual choice.
            </p>
            {fileName && (
              <button type="button" onClick={reset} className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-slate-400 transition hover:text-slate-200">
                <RotateCcw className="h-3.5 w-3.5" /> Start over
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
