"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Download,
  Eraser,
  FlipHorizontal2,
  Image as ImageIcon,
  LayoutTemplate,
  Palette,
  RotateCw,

  Sparkles,
  Type,
  Upload,
  Wand2,
} from "lucide-react";
import { validate } from "@/lib/image";

/* The background remover is loaded at runtime from a CDN (only when a visitor
   clicks the button), so it is not part of the site's bundle. The URL is kept
   in a plain string constant so the build does not try to bundle it. */
const BG_REMOVAL_URL: string =
  "https://cdn.jsdelivr.net/npm/@imgly/background-removal@1/+esm";
const BG_RESOURCES_URL: string =
  "https://cdn.jsdelivr.net/npm/@imgly/background-removal@1/dist/";

interface BgRemovalModule {
  removeBackground: (source: File, config?: Record<string, unknown>) => Promise<Blob>;
}

/* ------------------------------------------------------------------ types */

type BgType = "none" | "color" | "gradient" | "design" | "photo" | "blur";
type FrameShape = "full" | "rounded" | "circle";
type TextPos = "bottom" | "center" | "top";
type RatioId = "square" | "portrait" | "story";

interface Template {
  id: string;
  name: string;
  occasion: string;
  ratio: RatioId;
  bgType: BgType;
  bgValue: string;
  frame: FrameShape;
  font: string;
  titleColor: string;
  title: string;
  message: string;
}

/* -------------------------------------------------------------- constants */

const RATIOS: { id: RatioId; label: string; w: number; h: number }[] = [
  { id: "square", label: "Square 1:1", w: 1080, h: 1080 },
  { id: "portrait", label: "Portrait 4:5", w: 1080, h: 1350 },
  { id: "story", label: "Story 9:16", w: 1080, h: 1920 },
];

const GRADIENTS: { id: string; label: string; from: string; to: string }[] = [
  { id: "party", label: "Party", from: "#f472b6", to: "#a855f7" },
  { id: "sunset", label: "Sunset", from: "#fb923c", to: "#ef4444" },
  { id: "ocean", label: "Ocean", from: "#22d3ee", to: "#2563eb" },
  { id: "rose", label: "Rose", from: "#fda4af", to: "#e11d48" },
  { id: "royal", label: "Royal", from: "#6366f1", to: "#7c3aed" },
  { id: "peach", label: "Peach", from: "#fcd34d", to: "#fb923c" },
  { id: "forest", label: "Forest", from: "#34d399", to: "#0d9488" },
  { id: "midnight", label: "Midnight", from: "#334155", to: "#0f172a" },
];

const DESIGNS: { id: string; label: string }[] = [
  { id: "confetti", label: "Confetti Party" },
  { id: "bokeh", label: "Golden Bokeh" },
  { id: "sparkles", label: "Sparkle Night" },
  { id: "hearts", label: "Romantic Hearts" },
  { id: "waves", label: "Ocean Waves" },
];

const SOLID_COLORS = [
  "#ffffff", "#0f172a", "#fee2e2", "#fef3c7", "#dcfce7", "#dbeafe",
  "#ede9fe", "#fce7f3", "#164e63", "#7f1d1d", "#14532d", "#581c87",
];

const FONTS: { id: string; label: string; family: string; weight: number }[] = [
  { id: "poppins", label: "Poppins Bold", family: "Poppins", weight: 800 },
  { id: "playfair", label: "Playfair Elegant", family: "Playfair Display", weight: 800 },
  { id: "dancing", label: "Dancing Script", family: "Dancing Script", weight: 700 },
  { id: "vibes", label: "Great Vibes", family: "Great Vibes", weight: 400 },
  { id: "montserrat", label: "Montserrat", family: "Montserrat", weight: 800 },
];

const FILTER_PRESETS: { id: string; label: string; extra: string }[] = [
  { id: "none", label: "Natural", extra: "" },
  { id: "vivid", label: "Vivid", extra: "" },
  { id: "warm", label: "Warm", extra: "sepia(28%) hue-rotate(-8deg)" },
  { id: "soft", label: "Soft", extra: "" },
  { id: "bw", label: "Black & White", extra: "grayscale(100%)" },
];

const TEMPLATES: Template[] = [
  {
    id: "birthday-confetti", name: "Birthday Confetti", occasion: "Birthday",
    ratio: "portrait", bgType: "design", bgValue: "confetti", frame: "rounded",
    font: "poppins", titleColor: "#ffffff",
    title: "Happy Birthday!", message: "Wishing you a day filled with love, laughter and cake.",
  },
  {
    id: "birthday-bokeh", name: "Birthday Gold", occasion: "Birthday",
    ratio: "square", bgType: "design", bgValue: "bokeh", frame: "circle",
    font: "playfair", titleColor: "#fde68a",
    title: "Happy Birthday!", message: "May your year ahead shine as bright as you do.",
  },
  {
    id: "birthday-pastel", name: "Birthday Pastel", occasion: "Birthday",
    ratio: "portrait", bgType: "gradient", bgValue: "peach", frame: "rounded",
    font: "dancing", titleColor: "#7f1d1d",
    title: "Happy Birthday!", message: "Another year of you — and the world is better for it.",
  },
  {
    id: "anniversary-hearts", name: "Anniversary Hearts", occasion: "Anniversary",
    ratio: "portrait", bgType: "design", bgValue: "hearts", frame: "rounded",
    font: "vibes", titleColor: "#ffffff",
    title: "Happy Anniversary", message: "Every love story is beautiful, but yours is my favourite.",
  },
  {
    id: "anniversary-royal", name: "Anniversary Royal", occasion: "Anniversary",
    ratio: "square", bgType: "gradient", bgValue: "royal", frame: "circle",
    font: "playfair", titleColor: "#ffffff",
    title: "Happy Anniversary", message: "Cheers to the years behind you — and the best still to come.",
  },
  {
    id: "blank-elegant", name: "Blank Elegant", occasion: "Any occasion",
    ratio: "square", bgType: "color", bgValue: "#ffffff", frame: "full",
    font: "montserrat", titleColor: "#0f172a",
    title: "Your title here", message: "Add your own message — a wish, a quote, or a simple hello.",
  },
];

/* --------------------------------------------------------------- helpers */

/** Small deterministic random generator so designs look the same on every redraw. */
function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, rot: number, color: string, alpha: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(s / 32, s / 32);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.bezierCurveTo(-18, -6, -8, -18, 0, -8);
  ctx.bezierCurveTo(8, -18, 18, -6, 0, 10);
  ctx.fill();
  ctx.restore();
  ctx.globalAlpha = 1;
}

function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string, alpha: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(r * 0.18, -r * 0.18, r, 0);
  ctx.quadraticCurveTo(r * 0.18, r * 0.18, 0, r);
  ctx.quadraticCurveTo(-r * 0.18, r * 0.18, -r, 0);
  ctx.quadraticCurveTo(-r * 0.18, -r * 0.18, 0, -r);
  ctx.fill();
  ctx.restore();
  ctx.globalAlpha = 1;
}

function paintDesign(ctx: CanvasRenderingContext2D, id: string, W: number, H: number) {
  const rnd = seeded(id.split("").reduce((a, c) => a + c.charCodeAt(0), 7));
  const diag = (c1: string, c2: string) => {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, c1); g.addColorStop(1, c2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  };
  if (id === "confetti") {
    diag("#7c3aed", "#db2777");
    const colors = ["#facc15", "#22d3ee", "#f472b6", "#a3e635", "#ffffff", "#fb923c"];
    for (let i = 0; i < 170; i++) {
      const x = rnd() * W, y = rnd() * H, s = 6 + rnd() * 13;
      ctx.save();
      ctx.translate(x, y); ctx.rotate(rnd() * Math.PI);
      ctx.globalAlpha = 0.55 + rnd() * 0.45;
      ctx.fillStyle = colors[Math.floor(rnd() * colors.length)];
      if (rnd() > 0.5) { ctx.beginPath(); ctx.arc(0, 0, s / 2, 0, Math.PI * 2); ctx.fill(); }
      else ctx.fillRect(-s / 2, -s / 4, s, s / 2);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    return;
  }
  if (id === "bokeh") {
    diag("#1e1b4b", "#581c87");
    for (let i = 0; i < 70; i++) {
      const x = rnd() * W, y = rnd() * H, r = 12 + rnd() * 85;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      const warm = rnd() > 0.45;
      g.addColorStop(0, warm ? "rgba(253,224,71,0.20)" : "rgba(255,255,255,0.16)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    return;
  }
  if (id === "sparkles") {
    diag("#0f172a", "#334155");
    for (let i = 0; i < 110; i++) {
      drawStar(ctx, rnd() * W, rnd() * H, 4 + rnd() * 13, rnd() > 0.5 ? "#fde68a" : "#ffffff", 0.35 + rnd() * 0.6);
    }
    return;
  }
  if (id === "hearts") {
    diag("#7f1d1d", "#be123c");
    for (let i = 0; i < 46; i++) {
      drawHeart(ctx, rnd() * W, rnd() * H, 16 + rnd() * 46, (rnd() - 0.5) * 0.7, rnd() > 0.5 ? "#fda4af" : "#ffffff", 0.10 + rnd() * 0.30);
    }
    return;
  }
  // waves
  diag("#0284c7", "#1d4ed8");
  for (let k = 0; k < 5; k++) {
    ctx.beginPath();
    const baseY = H * (0.55 + k * 0.1);
    ctx.moveTo(0, baseY);
    for (let x = 0; x <= W; x += 16) {
      ctx.lineTo(x, baseY + Math.sin(x / 130 + k * 1.7) * 26);
    }
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
    ctx.fillStyle = `rgba(255,255,255,${0.05 + k * 0.035})`;
    ctx.fill();
  }
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines.slice(0, 6);
}

/* ------------------------------------------------------------- component */

export default function PhotoEditor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const bgFileRef = useRef<HTMLInputElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const bgImgRef = useRef<HTMLImageElement | null>(null);
  const fileObjRef = useRef<File | null>(null);
  const beforeRemoveRef = useRef<HTMLImageElement | null>(null);
  const dragRef = useRef<{ x: number; y: number } | null>(null);

  const [open, setOpen] = useState<string>("template");
  const [ratio, setRatio] = useState<RatiosDef>(RATIOS[1]);
  const [hasPhoto, setHasPhoto] = useState(false);
  const [isCutout, setIsCutout] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // photo placement
  const [frame, setFrame] = useState<FrameShape>("rounded");
  const [circleSize, setCircleSize] = useState(72); // % of the card's smaller side
  const [circleC, setCircleC] = useState({ x: 0.5, y: 0.24 }); // circle centre, as fractions of the card
  const [borderOn, setBorderOn] = useState(true);
  const [borderColor, setBorderColor] = useState("#ffffff");
  const [zoom, setZoom] = useState(1);
  const [off, setOff] = useState({ x: 0, y: 0 });
  const [rot, setRot] = useState(0);
  const [flip, setFlip] = useState(false);

  // background
  const [bgType, setBgType] = useState<BgType>("design");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [bgGrad, setBgGrad] = useState("party");
  const [bgDesign, setBgDesign] = useState("confetti");
  const [bgBusy, setBgBusy] = useState<string | null>(null);

  // beautify
  const [bright, setBright] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturate, setSaturate] = useState(100);
  const [filterId, setFilterId] = useState("none");

  // text
  const [title, setTitle] = useState("Happy Birthday!");
  const [message, setMessage] = useState("Wishing you a day filled with love, laughter and cake.");
  const [fontId, setFontId] = useState("poppins");
  const [textColor, setTextColor] = useState("#ffffff");
  const [textPos, setTextPos] = useState<TextPos>("bottom");
  const [textSize, setTextSize] = useState(100);
  const [outline, setOutline] = useState(false);
  const [shadow, setShadow] = useState(true);

  const [format, setFormat] = useState<"png" | "jpg">("png");
  const [, setTick] = useState(0);

  type RatiosDef = (typeof RATIOS)[number];

  /* Load the display fonts once (falls back to system fonts if offline). */
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Poppins:wght@600;800&family=Playfair+Display:wght@700;800&family=Dancing+Script:wght@700&family=Great+Vibes&family=Montserrat:wght@600;800&display=swap";
    document.head.appendChild(link);
    document.fonts?.ready.then(() => setTick((t) => t + 1)).catch(() => {});
    return () => { link.remove(); };
  }, []);

  const loadImage = useCallback((src: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = reject;
      im.src = src;
    });
  }, []);

  const onPickPhoto = async (f: File | undefined) => {
    if (!f) return;
    const err = validate(f);
    if (err) { setError(err); return; }
    setError(null);
    fileObjRef.current = f;
    beforeRemoveRef.current = null;
    setIsCutout(false);
    const url = URL.createObjectURL(f);
    const im = await loadImage(url);
    imgRef.current = im;
    setOff({ x: 0, y: 0 });
    setZoom(1);
    setHasPhoto(true);
    setOpen("photo");
  };

  const onPickBgPhoto = async (f: File | undefined) => {
    if (!f) return;
    const err = validate(f);
    if (err) { setError(err); return; }
    setError(null);
    const url = URL.createObjectURL(f);
    bgImgRef.current = await loadImage(url);
    setBgType("photo");
    setTick((t) => t + 1);
  };

  const removeBackground = async () => {
    const file = fileObjRef.current;
    if (!file || bgBusy) return;
    setBgBusy("Loading the background remover — the first time downloads a small AI model, so it can take a little while…");
    try {
      const mod = (await import(/* webpackIgnore: true */ BG_REMOVAL_URL)) as BgRemovalModule;
      const out: Blob = await mod.removeBackground(file, {
        publicPath: BG_RESOURCES_URL,
        output: { format: "image/png", quality: 1 },
      });
      beforeRemoveRef.current = imgRef.current;
      const url = URL.createObjectURL(out);
      imgRef.current = await loadImage(url);
      setIsCutout(true);
      setFrame("full");
      setBgBusy(null);
      setTick((t) => t + 1);
    } catch {
      setBgBusy("Background removal could not load. Check your internet connection and try again — everything else still works.");
    }
  };

  const undoRemove = () => {
    if (beforeRemoveRef.current) {
      imgRef.current = beforeRemoveRef.current;
      beforeRemoveRef.current = null;
      setIsCutout(false);
      setTick((t) => t + 1);
    }
  };

  /* ------------------------------------------------------------ drawing */

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const W = ratio.w, H = ratio.h;
    if (canvas.width !== W) canvas.width = W;
    if (canvas.height !== H) canvas.height = H;
    ctx.clearRect(0, 0, W, H);

    // ---- background
    if (bgType === "color") {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, W, H);
    } else if (bgType === "gradient") {
      const g = GRADIENTS.find((x) => x.id === bgGrad) ?? GRADIENTS[0];
      const gr = ctx.createLinearGradient(0, 0, W, H);
      gr.addColorStop(0, g.from); gr.addColorStop(1, g.to);
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, W, H);
    } else if (bgType === "design") {
      paintDesign(ctx, bgDesign, W, H);
    } else if (bgType === "photo" && bgImgRef.current) {
      const im = bgImgRef.current;
      const s = Math.max(W / im.naturalWidth, H / im.naturalHeight);
      ctx.drawImage(im, (W - im.naturalWidth * s) / 2, (H - im.naturalHeight * s) / 2, im.naturalWidth * s, im.naturalHeight * s);
    } else if (bgType === "blur" && imgRef.current) {
      const im = imgRef.current;
      const s = Math.max(W / im.naturalWidth, H / im.naturalHeight) * 1.15;
      ctx.save();
      ctx.filter = "blur(28px) brightness(0.92) saturate(1.2)";
      ctx.drawImage(im, (W - im.naturalWidth * s) / 2, (H - im.naturalHeight * s) / 2, im.naturalWidth * s, im.naturalHeight * s);
      ctx.restore();
    }

    // ---- photo
    const im = imgRef.current;
    if (im) {
      // frame region
      let rx = 0, ry = 0, rw = W, rh = H;
      if (frame === "rounded") { rx = W * 0.08; ry = H * 0.06; rw = W * 0.84; rh = H * 0.60; }
      if (frame === "circle") {
        const d = (Math.min(W, H) * circleSize) / 100;
        const cx = Math.max(d / 2, Math.min(W - d / 2, circleC.x * W));
        const cy = Math.max(d / 2, Math.min(H - d / 2, circleC.y * H));
        rx = cx - d / 2; ry = cy - d / 2; rw = d; rh = d;
      }
      ctx.save();
      ctx.beginPath();
      if (frame === "circle") ctx.arc(rx + rw / 2, ry + rh / 2, rw / 2, 0, Math.PI * 2);
      else if (frame === "rounded") ctx.roundRect(rx, ry, rw, rh, 44);
      else ctx.rect(0, 0, W, H);
      ctx.clip();

      const preset = FILTER_PRESETS.find((f) => f.id === filterId) ?? FILTER_PRESETS[0];
      const b = filterId === "soft" ? bright + 5 : filterId === "vivid" ? bright : bright;
      const c2 = filterId === "vivid" ? contrast + 6 : filterId === "soft" ? contrast - 5 : contrast;
      const s2 = filterId === "vivid" ? saturate + 35 : filterId === "soft" ? saturate + 10 : saturate;
      ctx.filter = `brightness(${b}%) contrast(${c2}%) saturate(${s2}%) ${preset.extra}`.trim();

      const iw = im.naturalWidth, ih = im.naturalHeight;
      const rotated = rot % 180 !== 0;
      const fit = isCutout ? "contain" : "cover";
      let sc: number;
      if (fit === "contain") sc = Math.min(rw / (rotated ? ih : iw), rh / (rotated ? iw : ih)) * 0.96 * zoom;
      else sc = Math.max(rw / (rotated ? ih : iw), rh / (rotated ? iw : ih)) * zoom;
      ctx.translate(rx + rw / 2 + off.x * W * 0.35, ry + rh / 2 + off.y * H * 0.35);
      ctx.rotate((rot * Math.PI) / 180);
      if (flip) ctx.scale(-1, 1);
      ctx.drawImage(im, (-iw * sc) / 2, (-ih * sc) / 2, iw * sc, ih * sc);
      ctx.restore();

      if (borderOn && frame !== "full") {
        ctx.save();
        ctx.beginPath();
        if (frame === "circle") ctx.arc(rx + rw / 2, ry + rh / 2, rw / 2, 0, Math.PI * 2);
        else ctx.roundRect(rx, ry, rw, rh, 44);
        ctx.lineWidth = 10;
        ctx.strokeStyle = borderColor;
        ctx.stroke();
        ctx.restore();
      }
    }

    // ---- text
    const font = FONTS.find((f) => f.id === fontId) ?? FONTS[0];
    const titleSize = W * 0.088 * (textSize / 100);
    const msgSize = W * 0.040 * (textSize / 100);
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    const applyFx = (size: number) => {
      if (shadow) {
        ctx.shadowColor = "rgba(0,0,0,0.45)";
        ctx.shadowBlur = size * 0.18;
        ctx.shadowOffsetY = size * 0.06;
      } else {
        ctx.shadowColor = "transparent";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
      }
    };
    const drawBlock = (text: string, size: number, weight: number, family: string, y: number, lh: number): number => {
      ctx.font = `${weight} ${size}px ${family}, sans-serif`;
      const lines = wrapLines(ctx, text, W * 0.86);
      applyFx(size);
      lines.forEach((ln, i) => {
        const ly = y + i * lh;
        if (outline) {
          ctx.lineWidth = size / 13;
          ctx.lineJoin = "round";
          ctx.strokeStyle = "rgba(15,23,42,0.85)";
          ctx.strokeText(ln, W / 2, ly);
        }
        ctx.fillStyle = textColor;
        ctx.fillText(ln, W / 2, ly);
      });
      ctx.shadowColor = "transparent";
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      return lines.length * lh;
    };

    const titleH = title.trim()
      ? (() => { ctx.font = `${font.weight} ${titleSize}px ${font.family}, sans-serif`; return wrapLines(ctx, title, W * 0.86).length * titleSize * 1.16; })()
      : 0;
    const msgH = message.trim()
      ? (() => { ctx.font = `${font.weight} ${msgSize}px ${font.family}, sans-serif`; return wrapLines(ctx, message, W * 0.84).length * msgSize * 1.3; })()
      : 0;
    const rawBlockH = titleH + (titleH && msgH ? msgSize * 0.7 : 0) + msgH;
    // Auto-fit: if the text is long, shrink it until the whole block fits its
    // area instead of spilling over the photo.
    const maxBlock = textPos === "center" ? H * 0.52 : H * 0.38;
    const fit = rawBlockH > maxBlock && rawBlockH > 0 ? Math.max(0.5, maxBlock / rawBlockH) : 1;
    const tSize = titleSize * fit;
    const mSize = msgSize * fit;
    const blockH = rawBlockH * fit;
    let startY: number;
    if (textPos === "top") startY = H * 0.07 + tSize;
    else if (textPos === "center") startY = H / 2 - blockH / 2 + tSize;
    else startY = H * 0.95 - blockH + tSize;

    let y = startY;
    if (title.trim()) {
      y += drawBlock(title, tSize, font.weight, font.family, y, tSize * 1.16) + mSize * 0.7;
    }
    if (message.trim()) {
      drawBlock(message, mSize, 500, "Poppins", y, mSize * 1.3);
    }
  }, [ratio, bgType, bgColor, bgGrad, bgDesign, frame, circleSize, circleC, borderOn, borderColor, zoom, off, rot, flip, isCutout, bright, contrast, saturate, filterId, title, message, fontId, textColor, textPos, textSize, outline, shadow, hasPhoto]);

  useEffect(() => { draw(); });

  /* -------------------------------------------------------------- drag */

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!imgRef.current) return;
    dragRef.current = { x: e.clientX, y: e.clientY };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const d = dragRef.current;
    if (!d || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    if (frame === "circle") {
      const dxf = (e.clientX - d.x) / rect.width;
      const dyf = (e.clientY - d.y) / rect.height;
      dragRef.current = { x: e.clientX, y: e.clientY };
      setCircleC((c) => ({
        x: Math.max(0.05, Math.min(0.95, c.x + dxf)),
        y: Math.max(0.05, Math.min(0.95, c.y + dyf)),
      }));
      return;
    }
    const dx = ((e.clientX - d.x) / rect.width) * 2.8;
    const dy = ((e.clientY - d.y) / rect.height) * 2.8;
    dragRef.current = { x: e.clientX, y: e.clientY };
    setOff((o) => ({ x: Math.max(-1, Math.min(1, o.x + dx)), y: Math.max(-1, Math.min(1, o.y + dy)) }));
  };
  const onPointerUp = () => { dragRef.current = null; };

  const applyTemplate = (t: Template) => {
    setRatio(RATIOS.find((r) => r.id === t.ratio) ?? RATIOS[0]);
    setBgType(t.bgType);
    if (t.bgType === "color") setBgColor(t.bgValue);
    if (t.bgType === "gradient") setBgGrad(t.bgValue);
    if (t.bgType === "design") setBgDesign(t.bgValue);
    setFrame(t.frame);
    setFontId(t.font);
    setTextColor(t.titleColor);
    setTitle(t.title);
    setMessage(t.message);
    setTextPos("bottom");
  };

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (format === "jpg") {
      // JPG has no transparency: flatten onto white on a temp canvas
      const tmp = document.createElement("canvas");
      tmp.width = canvas.width; tmp.height = canvas.height;
      const tctx = tmp.getContext("2d");
      if (!tctx) return;
      tctx.fillStyle = "#ffffff";
      tctx.fillRect(0, 0, tmp.width, tmp.height);
      tctx.drawImage(canvas, 0, 0);
      tmp.toBlob((b) => saveBlob(b, "jpg"), "image/jpeg", 0.92);
    } else {
      canvas.toBlob((b) => saveBlob(b, "png"), "image/png");
    }
  };
  const saveBlob = (b: Blob | null, ext: string) => {
    if (!b) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = `pixeltools-wish-card.${ext}`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  };

  /* ---------------------------------------------------------------- UI */

  const Section = ({ id, icon, label, children }: { id: string; icon: React.ReactNode; label: string; children: React.ReactNode }) => (
    <div className="overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-800/60">
      <button
        type="button"
        onClick={() => setOpen(open === id ? "" : id)}
        className="flex w-full items-center gap-2.5 px-4 py-3 text-left text-sm font-bold text-slate-100 transition hover:bg-slate-800"
        aria-expanded={open === id}
      >
        <span className="text-cyan-400">{icon}</span>
        <span className="flex-1">{label}</span>
        <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${open === id ? "rotate-180" : ""}`} />
      </button>
      {open === id && <div className="space-y-4 border-t border-slate-700/70 px-4 py-4">{children}</div>}
    </div>
  );

  const chip = (active: boolean) =>
    `rounded-full px-3 py-1.5 text-xs font-semibold transition ${
      active ? "bg-cyan-500 text-white shadow-md shadow-cyan-500/30" : "bg-slate-700/80 text-slate-300 hover:bg-slate-700 hover:text-white"
    }`;

  const slider = (label: string, val: number, set: (n: number) => void, min: number, max: number) => (
    <label className="block">
      <span className="mb-1 flex justify-between text-xs font-semibold text-slate-300">
        <span>{label}</span>
        <span className="text-cyan-300">{val}</span>
      </span>
      <input type="range" min={min} max={max} value={val} onChange={(e) => set(Number(e.target.value))} className="w-full accent-cyan-400" />
    </label>
  );

  return (
    <div className="overflow-hidden rounded-3xl bg-slate-900 shadow-2xl shadow-slate-900/20 ring-1 ring-slate-800">
      <div className="grid gap-0 lg:grid-cols-[1fr_370px]">
        {/* preview */}
        <div className="flex flex-col items-center gap-3 p-4 sm:p-6">
          <div
            className="relative w-full max-w-[520px] overflow-hidden rounded-2xl ring-1 ring-slate-700"
            style={{
              backgroundImage:
                "linear-gradient(45deg,#1e293b 25%,transparent 25%),linear-gradient(-45deg,#1e293b 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#1e293b 75%),linear-gradient(-45deg,transparent 75%,#1e293b 75%)",
              backgroundSize: "24px 24px",
              backgroundPosition: "0 0,0 12px,12px -12px,-12px 0",
              backgroundColor: "#0f172a",
            }}
          >
            <canvas
              ref={canvasRef}
              className="block h-auto w-full cursor-grab touch-none active:cursor-grabbing"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerLeave={onPointerUp}
            />
          </div>
          <p className="text-center text-xs text-slate-400">
            {hasPhoto ? (frame === "circle" ? "Tip: drag on the card to move the circle. Use Zoom and Circle size in section 2 to fit the photo." : "Tip: drag the photo inside the card to move it. Use the sections on the side to design your card.") : "Pick a template, add a photo, write your wish — download a ready-to-share card."}
          </p>
          {error && <p className="rounded-xl bg-red-500/10 px-3 py-2 text-center text-xs font-semibold text-red-300 ring-1 ring-red-500/30">{error}</p>}
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => onPickPhoto(e.target.files?.[0])} />
          <input ref={bgFileRef} type="file" accept="image/*" className="hidden" onChange={(e) => onPickBgPhoto(e.target.files?.[0])} />
        </div>

        {/* controls */}
        <div className="space-y-3 border-t border-slate-800 p-4 sm:p-5 lg:border-l lg:border-t-0">
          <Section id="template" icon={<LayoutTemplate className="h-4 w-4" />} label="1 · Template & size">
            <div>
              <p className="mb-2 text-xs font-semibold text-slate-300">Card size</p>
              <div className="flex flex-wrap gap-2">
                {RATIOS.map((r) => (
                  <button key={r.id} type="button" className={chip(ratio.id === r.id)} onClick={() => setRatio(r)}>
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => applyTemplate(t)}
                  className="rounded-xl bg-slate-700/70 px-3 py-2.5 text-left transition hover:bg-slate-700 ring-1 ring-slate-600/60"
                >
                  <span className="block text-xs font-bold text-white">{t.name}</span>
                  <span className="mt-0.5 block text-[11px] text-cyan-300">{t.occasion}</span>
                </button>
              ))}
            </div>
          </Section>

          <Section id="photo" icon={<ImageIcon className="h-4 w-4" />} label="2 · Photo & crop">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-cyan-500/25 transition hover:brightness-110"
            >
              <Upload className="h-4 w-4" /> {hasPhoto ? "Change photo" : "Add your photo"}
            </button>
            {hasPhoto && !isCutout && (
              <button
                type="button"
                onClick={removeBackground}
                disabled={!!bgBusy}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-500 to-purple-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-fuchsia-500/25 transition hover:brightness-110 disabled:opacity-60"
              >
                <Eraser className="h-4 w-4" /> Remove photo background
              </button>
            )}
            {isCutout && (
              <button type="button" onClick={undoRemove} className="w-full rounded-xl bg-slate-700/80 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-700">
                Undo background removal
              </button>
            )}
            {bgBusy && <p className="rounded-xl bg-cyan-500/10 px-3 py-2 text-xs font-medium text-cyan-200 ring-1 ring-cyan-500/30">{bgBusy}</p>}
            {hasPhoto && (
              <>
                <div>
                  <p className="mb-2 text-xs font-semibold text-slate-300">Photo shape (crop)</p>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" className={chip(frame === "full")} onClick={() => setFrame("full")}>Full card</button>
                    <button type="button" className={chip(frame === "rounded")} onClick={() => setFrame("rounded")}>Rounded</button>
                    <button type="button" className={chip(frame === "circle")} onClick={() => setFrame("circle")}>Circle</button>
                  </div>
                </div>
                {slider("Zoom", Math.round(zoom * 100), (n) => setZoom(n / 100), 40, 300)}
                {frame === "circle" && slider("Circle size", circleSize, setCircleSize, 30, 100)}
                {frame === "circle" && <p className="-mt-2 text-[11px] text-slate-400">Drag on the card to move the circle wherever you want it.</p>}
                <div className="flex flex-wrap items-center gap-2">
                  <button type="button" onClick={() => setRot((r) => (r + 90) % 360)} className="flex items-center gap-1.5 rounded-full bg-slate-700/80 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-slate-700">
                    <RotateCw className="h-3.5 w-3.5" /> Rotate
                  </button>
                  <button type="button" onClick={() => setFlip((f) => !f)} className="flex items-center gap-1.5 rounded-full bg-slate-700/80 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-slate-700">
                    <FlipHorizontal2 className="h-3.5 w-3.5" /> Flip
                  </button>
                  <button type="button" onClick={() => { setOff({ x: 0, y: 0 }); setZoom(1); setRot(0); }} className="rounded-full bg-slate-700/80 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-slate-700">
                    Reset position
                  </button>
                </div>
                {frame !== "full" && (
                  <label className="flex items-center justify-between text-xs font-semibold text-slate-300">
                    <span className="flex items-center gap-2">
                      <input type="checkbox" checked={borderOn} onChange={(e) => setBorderOn(e.target.checked)} className="h-4 w-4 accent-cyan-400" />
                      Photo border
                    </span>
                    <input type="color" value={borderColor} onChange={(e) => setBorderColor(e.target.value)} className="h-7 w-10 cursor-pointer rounded bg-transparent" />
                  </label>
                )}
              </>
            )}
          </Section>

          <Section id="background" icon={<Palette className="h-4 w-4" />} label="3 · Background">
            {hasPhoto && !isCutout && (
              <button
                type="button"
                onClick={removeBackground}
                disabled={!!bgBusy}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-500 to-purple-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-fuchsia-500/25 transition hover:brightness-110 disabled:opacity-60"
              >
                <Eraser className="h-4 w-4" /> Remove photo background
              </button>
            )}
            {isCutout && (
              <button type="button" onClick={undoRemove} className="w-full rounded-xl bg-slate-700/80 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-700">
                Undo background removal
              </button>
            )}
            {bgBusy && <p className="rounded-xl bg-cyan-500/10 px-3 py-2 text-xs font-medium text-cyan-200 ring-1 ring-cyan-500/30">{bgBusy}</p>}
            <div className="flex flex-wrap gap-2">
              {(["none", "color", "gradient", "design", "photo", "blur"] as BgType[]).map((b) => (
                <button key={b} type="button" className={chip(bgType === b)} onClick={() => setBgType(b)}>
                  {b === "none" ? "Transparent" : b === "photo" ? "My photo" : b === "blur" ? "Blur of photo" : b[0].toUpperCase() + b.slice(1)}
                </button>
              ))}
            </div>
            {bgType === "color" && (
              <div className="flex flex-wrap items-center gap-2">
                {SOLID_COLORS.map((c) => (
                  <button key={c} type="button" aria-label={c} onClick={() => setBgColor(c)} className={`h-8 w-8 rounded-full ring-2 ${bgColor === c ? "ring-cyan-400" : "ring-slate-600"}`} style={{ backgroundColor: c }} />
                ))}
                <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="h-8 w-10 cursor-pointer rounded bg-transparent" />
              </div>
            )}
            {bgType === "gradient" && (
              <div className="grid grid-cols-4 gap-2">
                {GRADIENTS.map((g) => (
                  <button key={g.id} type="button" onClick={() => setBgGrad(g.id)} className={`h-10 rounded-lg ring-2 ${bgGrad === g.id ? "ring-cyan-400" : "ring-transparent"}`} style={{ background: `linear-gradient(135deg, ${g.from}, ${g.to})` }} aria-label={g.label} />
                ))}
              </div>
            )}
            {bgType === "design" && (
              <div className="flex flex-wrap gap-2">
                {DESIGNS.map((d) => (
                  <button key={d.id} type="button" className={chip(bgDesign === d.id)} onClick={() => setBgDesign(d.id)}>{d.label}</button>
                ))}
              </div>
            )}
            {bgType === "photo" && (
              <button type="button" onClick={() => bgFileRef.current?.click()} className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-700/80 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:bg-slate-700">
                <Upload className="h-4 w-4" /> Choose a background photo
              </button>
            )}
            {bgType === "blur" && !hasPhoto && <p className="text-xs text-slate-400">Add a photo first — its blurred version becomes the background, and the sharp photo stays on top.</p>}
          </Section>

          <Section id="beautify" icon={<Sparkles className="h-4 w-4" />} label="4 · Beautify photo">
            <div className="flex flex-wrap gap-2">
              {FILTER_PRESETS.map((f) => (
                <button key={f.id} type="button" className={chip(filterId === f.id)} onClick={() => setFilterId(f.id)}>{f.label}</button>
              ))}
            </div>
            {slider("Brightness", bright, setBright, 40, 160)}
            {slider("Contrast", contrast, setContrast, 40, 160)}
            {slider("Colour richness", saturate, setSaturate, 0, 200)}
            {!hasPhoto && <p className="text-xs text-slate-400">These work on your photo — add one in section 2.</p>}
          </Section>

          <Section id="text" icon={<Type className="h-4 w-4" />} label="5 · Text & wish">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-slate-300">Title / name</span>
              <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={60} className="w-full rounded-xl bg-slate-900/70 px-3 py-2 text-sm font-semibold text-white ring-1 ring-slate-600 outline-none focus:ring-cyan-400" placeholder="Happy Birthday, Ahmed!" />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-slate-300">Your message</span>
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} maxLength={220} rows={3} className="w-full rounded-xl bg-slate-900/70 px-3 py-2 text-sm text-white ring-1 ring-slate-600 outline-none focus:ring-cyan-400" placeholder="Write your wish…" />
            </label>
            <div className="flex flex-wrap gap-2">
              {FONTS.map((f) => (
                <button key={f.id} type="button" className={chip(fontId === f.id)} onClick={() => setFontId(f.id)}>{f.label}</button>
              ))}
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-slate-300">Text colour</span>
              <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="h-8 w-12 cursor-pointer rounded bg-transparent" />
            </div>
            <div className="flex flex-wrap gap-2">
              {(["top", "center", "bottom"] as TextPos[]).map((p) => (
                <button key={p} type="button" className={chip(textPos === p)} onClick={() => setTextPos(p)}>{p[0].toUpperCase() + p.slice(1)}</button>
              ))}
            </div>
            {slider("Text size", textSize, setTextSize, 60, 160)}
            <div className="flex gap-5">
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <input type="checkbox" checked={outline} onChange={(e) => setOutline(e.target.checked)} className="h-4 w-4 accent-cyan-400" /> Outline
              </label>
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <input type="checkbox" checked={shadow} onChange={(e) => setShadow(e.target.checked)} className="h-4 w-4 accent-cyan-400" /> Shadow
              </label>
            </div>
          </Section>

          <Section id="download" icon={<Download className="h-4 w-4" />} label="6 · Download">
            <div className="flex flex-wrap gap-2">
              <button type="button" className={chip(format === "png")} onClick={() => setFormat("png")}>PNG (best quality)</button>
              <button type="button" className={chip(format === "jpg")} onClick={() => setFormat("jpg")}>JPG (smaller file)</button>
            </div>
            <button
              type="button"
              onClick={download}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-cyan-500/25 transition hover:brightness-110"
            >
              <Download className="h-4 w-4" /> Download my card ({ratio.w}×{ratio.h})
            </button>
            <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-400">
              <Wand2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
              No watermark, no sign-up. Your photo is processed only in your browser — it is never uploaded to a server.
            </p>
          </Section>
        </div>
      </div>
    </div>
  );
}
