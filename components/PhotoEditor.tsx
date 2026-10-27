"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Download,
  Eraser,
  FlipHorizontal2,
  Image as ImageIcon,
  LayoutTemplate,
  Loader2,
  Palette,
  RotateCcw,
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
  "https://esm.sh/@imgly/background-removal@1.7.0";

interface BgRemovalModule {
  removeBackground?: (source: File, config?: Record<string, unknown>) => Promise<Blob>;
  default?: (source: File, config?: Record<string, unknown>) => Promise<Blob>;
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
  { id: "royal", label: "Royal", from: "#312e81", to: "#6d28d9" },
  { id: "peach", label: "Peach", from: "#fcd34d", to: "#fb923c" },
  { id: "forest", label: "Forest", from: "#34d399", to: "#0d9488" },
  { id: "midnight", label: "Midnight", from: "#334155", to: "#0f172a" },
  { id: "christmas", label: "Christmas Green", from: "#064e3b", to: "#022c22" },
  { id: "festive", label: "Festive Red", from: "#7f1d1d", to: "#dc2626" },
  { id: "newyear", label: "New Year Gold", from: "#0f172a", to: "#78350f" },
  { id: "halloween", label: "Halloween Purple", from: "#581c87", to: "#7c2d12" },
];

const DESIGNS: { id: string; label: string }[] = [
  { id: "confetti", label: "Confetti Party" },
  { id: "bokeh", label: "Golden Bokeh" },
  { id: "sparkles", label: "Sparkle Night" },
  { id: "hearts", label: "Romantic Hearts" },
  { id: "waves", label: "Ocean Waves" },
  { id: "floral", label: "Floral Frame" },
  { id: "roses", label: "Rose Blush" },
  { id: "balloons", label: "Balloons" },
  { id: "morning", label: "Morning Sun" },
  { id: "night", label: "Moon & Stars" },
  { id: "rain", label: "Grey Rain" },
  { id: "snow", label: "Christmas Snow" },
  { id: "fireworks", label: "Gold Fireworks" },
  { id: "goldtree", label: "Gold Tree Night" },
  { id: "pumpkin", label: "Pumpkin Night" },
  { id: "spooky", label: "Spooky Moon" },
];

const SOLID_COLORS = [
  "#ffffff", "#2196f3", "#0f172a", "#fee2e2", "#fef3c7", "#dcfce7", "#dbeafe",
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
    id: "good-morning", name: "Good Morning Sunshine", occasion: "Good Morning",
    ratio: "portrait", bgType: "design", bgValue: "morning", frame: "rounded",
    font: "dancing", titleColor: "#7c2d12",
    title: "Good Morning", message: "May your day be bright, calm and full of good news.",
  },
  {
    id: "good-night", name: "Good Night Moon", occasion: "Good Night",
    ratio: "portrait", bgType: "design", bgValue: "night", frame: "rounded",
    font: "playfair", titleColor: "#fef3c7",
    title: "Good Night", message: "Sleep well — may tomorrow bring you better news.",
  },
  {
    id: "love-you", name: "Love You Always", occasion: "Love",
    ratio: "portrait", bgType: "design", bgValue: "hearts", frame: "rounded",
    font: "vibes", titleColor: "#ffffff",
    title: "I Love You", message: "Every day with you is my favourite day.",
  },
  {
    id: "missing-you", name: "Missing You", occasion: "Sad",
    ratio: "portrait", bgType: "design", bgValue: "rain", frame: "rounded",
    font: "playfair", titleColor: "#e2e8f0",
    title: "Missing You", message: "Some days are heavy — it is okay to feel it. This will pass.",
  },
  {
    id: "thank-you", name: "Thank You Floral", occasion: "Thank You",
    ratio: "square", bgType: "design", bgValue: "floral", frame: "rounded",
    font: "dancing", titleColor: "#831843",
    title: "Thank You", message: "Your kindness meant more than you know.",
  },
  {
    id: "congrats", name: "Congratulations Balloons", occasion: "Congratulations",
    ratio: "portrait", bgType: "design", bgValue: "balloons", frame: "rounded",
    font: "poppins", titleColor: "#1e3a8a",
    title: "Congratulations!", message: "You did it — so proud of you, today and always.",
  },
  {
    id: "mothers-day", name: "Mother's Day Roses", occasion: "Mother's Day",
    ratio: "portrait", bgType: "design", bgValue: "roses", frame: "circle",
    font: "vibes", titleColor: "#9d174d",
    title: "Happy Mother's Day", message: "For all the love you give without ever counting — thank you.",
  },
  {
    id: "best-friends", name: "Best Friends", occasion: "Friendship",
    ratio: "square", bgType: "gradient", bgValue: "peach", frame: "rounded",
    font: "montserrat", titleColor: "#7f1d1d",
    title: "Best Friends Forever", message: "Life is simply better with a friend like you in it.",
  },
  {
    id: "christmas-gold", name: "Christmas Gold Tree", occasion: "Christmas",
    ratio: "story", bgType: "design", bgValue: "goldtree", frame: "rounded",
    font: "playfair", titleColor: "#fde68a",
    title: "Merry Christmas", message: "Wishing you joy, peace and a beautiful year ahead.",
  },
  {
    id: "christmas-snow", name: "Christmas Snow Night", occasion: "Christmas",
    ratio: "portrait", bgType: "design", bgValue: "snow", frame: "rounded",
    font: "playfair", titleColor: "#ffffff",
    title: "Merry Christmas", message: "May your holidays be merry and bright.",
  },
  {
    id: "christmas-red", name: "Christmas Red Classic", occasion: "Christmas",
    ratio: "square", bgType: "gradient", bgValue: "festive", frame: "rounded",
    font: "poppins", titleColor: "#fef3c7",
    title: "Merry Christmas", message: "Warm wishes for a happy and peaceful Christmas.",
  },
  {
    id: "newyear-fireworks", name: "New Year Gold Fireworks", occasion: "New Year",
    ratio: "story", bgType: "design", bgValue: "fireworks", frame: "rounded",
    font: "playfair", titleColor: "#fde68a",
    title: "Happy New Year 2027", message: "A new year, new dreams, and a fresh start for you.",
  },
  {
    id: "newyear-midnight", name: "New Year Midnight Gold", occasion: "New Year",
    ratio: "portrait", bgType: "gradient", bgValue: "newyear", frame: "rounded",
    font: "montserrat", titleColor: "#fde68a",
    title: "Happy New Year 2027", message: "Cheers to a bright year full of good news.",
  },
  {
    id: "halloween-pumpkin", name: "Halloween Pumpkin Night", occasion: "Halloween",
    ratio: "portrait", bgType: "design", bgValue: "pumpkin", frame: "rounded",
    font: "poppins", titleColor: "#fdba74",
    title: "Happy Halloween", message: "Trick or treat, and a night full of fun.",
  },
  {
    id: "halloween-moon", name: "Halloween Spooky Moon", occasion: "Halloween",
    ratio: "story", bgType: "design", bgValue: "spooky", frame: "rounded",
    font: "playfair", titleColor: "#fef3c7",
    title: "Happy Halloween", message: "Have a spooky, safe and happy Halloween night.",
  },
  {
    id: "blank-elegant", name: "Blank Elegant", occasion: "Any occasion",
    ratio: "square", bgType: "color", bgValue: "#ffffff", frame: "full",
    font: "montserrat", titleColor: "#0f172a",
    title: "Your title here", message: "Add your own message — a wish, a quote, or a simple hello.",
  },
];

const TEMPLATE_PREVIEWS: Record<string, { bg: string; emoji: string; dark: boolean }> = {
  "birthday-confetti": { bg: "linear-gradient(135deg,#7c3aed,#db2777)", emoji: "🎉", dark: false },
  "birthday-bokeh": { bg: "linear-gradient(135deg,#1e1b4b,#581c87)", emoji: "✨", dark: false },
  "birthday-pastel": { bg: "linear-gradient(135deg,#fcd34d,#fb923c)", emoji: "🎂", dark: true },
  "anniversary-hearts": { bg: "linear-gradient(135deg,#7f1d1d,#be123c)", emoji: "❤️", dark: false },
  "anniversary-royal": { bg: "linear-gradient(135deg,#312e81,#6d28d9)", emoji: "👑", dark: false },
  "good-morning": { bg: "linear-gradient(135deg,#fde68a,#fda4af)", emoji: "☀️", dark: true },
  "good-night": { bg: "linear-gradient(135deg,#0b1026,#1e3a8a)", emoji: "🌙", dark: false },
  "love-you": { bg: "linear-gradient(135deg,#7f1d1d,#be123c)", emoji: "💖", dark: false },
  "missing-you": { bg: "linear-gradient(135deg,#475569,#1e293b)", emoji: "🌧️", dark: false },
  "thank-you": { bg: "linear-gradient(135deg,#fbcfe8,#fda4af)", emoji: "🌸", dark: true },
  "congrats": { bg: "linear-gradient(135deg,#7dd3fc,#e0f2fe)", emoji: "🎈", dark: true },
  "mothers-day": { bg: "linear-gradient(135deg,#fff1f2,#fbcfe8)", emoji: "🌹", dark: true },
  "best-friends": { bg: "linear-gradient(135deg,#fcd34d,#fb923c)", emoji: "🤝", dark: true },
  "christmas-gold": { bg: "linear-gradient(135deg,#064e3b,#022c22)", emoji: "🎄", dark: false },
  "christmas-snow": { bg: "linear-gradient(135deg,#064e3b,#0f766e)", emoji: "❄️", dark: false },
  "christmas-red": { bg: "linear-gradient(135deg,#7f1d1d,#dc2626)", emoji: "🎅", dark: false },
  "newyear-fireworks": { bg: "linear-gradient(135deg,#0f172a,#78350f)", emoji: "🎆", dark: false },
  "newyear-midnight": { bg: "linear-gradient(135deg,#0f172a,#78350f)", emoji: "🥂", dark: false },
  "halloween-pumpkin": { bg: "linear-gradient(135deg,#581c87,#7c2d12)", emoji: "🎃", dark: false },
  "halloween-moon": { bg: "linear-gradient(135deg,#2e1065,#0f172a)", emoji: "👻", dark: false },
  "blank-elegant": { bg: "linear-gradient(135deg,#ffffff,#e2e8f0)", emoji: "✏️", dark: true },
};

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
  const drawLeaf = (x: number, y: number, len: number, ang: number, col: string, alpha: number) => {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(ang);
    ctx.globalAlpha = alpha; ctx.fillStyle = col;
    ctx.beginPath(); ctx.ellipse(0, 0, len, len * 0.34, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore(); ctx.globalAlpha = 1;
  };
  const drawFlower = (x: number, y: number, r: number, petal: string, center: string) => {
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * Math.PI * 2;
      ctx.save();
      ctx.translate(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55);
      ctx.rotate(a);
      ctx.globalAlpha = 0.95; ctx.fillStyle = petal;
      ctx.beginPath(); ctx.ellipse(0, 0, r * 0.52, r * 0.30, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = 1; ctx.fillStyle = center;
    ctx.beginPath(); ctx.arc(x, y, r * 0.30, 0, Math.PI * 2); ctx.fill();
  };
  const drawRose = (x: number, y: number, r: number) => {
    const rings: [number, string][] = [[1, "#f9a8d4"], [0.68, "#f472b6"], [0.4, "#ec4899"]];
    for (const [scale, col] of rings) {
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2 + scale * 2;
        ctx.fillStyle = col; ctx.globalAlpha = 0.95;
        ctx.beginPath();
        ctx.arc(x + Math.cos(a) * r * 0.38 * scale, y + Math.sin(a) * r * 0.38 * scale, r * 0.42 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1; ctx.fillStyle = "#9d174d";
    ctx.beginPath(); ctx.arc(x, y, r * 0.14, 0, Math.PI * 2); ctx.fill();
  };
  if (id === "floral") {
    diag("#fdf2f8", "#d1fae5");
    const cols = ["#ec4899", "#f59e0b", "#a855f7", "#f43f5e", "#fb923c"];
    const spots: [number, number, number][] = [
      [0.06, 0.05, 1], [0.2, 0.03, 0.7], [0.86, 0.06, 1], [0.97, 0.16, 0.7],
      [0.05, 0.93, 1], [0.2, 0.98, 0.7], [0.88, 0.95, 1], [0.98, 0.84, 0.7],
    ];
    spots.forEach(([fx, fy, sc], i) => {
      drawLeaf(fx * W + W * 0.05, fy * H, W * 0.075 * sc, 0.7 + i, "#22c55e", 0.75);
      drawLeaf(fx * W - W * 0.05, fy * H + H * 0.02, W * 0.06 * sc, 2.4 + i, "#16a34a", 0.7);
      drawFlower(fx * W, fy * H, W * 0.052 * sc, cols[i % cols.length], "#facc15");
    });
    return;
  }
  if (id === "roses") {
    diag("#fff1f2", "#fbcfe8");
    drawRose(W * 0.09, H * 0.07, W * 0.075);
    drawRose(W * 0.9, H * 0.06, W * 0.06);
    drawRose(W * 0.08, H * 0.94, W * 0.065);
    drawRose(W * 0.92, H * 0.93, W * 0.08);
    drawLeaf(W * 0.2, H * 0.05, W * 0.06, 0.5, "#86efac", 0.8);
    drawLeaf(W * 0.8, H * 0.96, W * 0.06, 2.6, "#86efac", 0.8);
    for (let i = 0; i < 26; i++) {
      drawStar(ctx, rnd() * W, rnd() * H, 3 + rnd() * 6, "#d4af37", 0.25 + rnd() * 0.4);
    }
    return;
  }
  if (id === "balloons") {
    diag("#7dd3fc", "#e0f2fe");
    const bcols = ["#ef4444", "#ec4899", "#a855f7", "#f59e0b"];
    const bsp: [number, number, number][] = [[0.1, 0.1, 1], [0.24, 0.06, 0.75], [0.88, 0.09, 1], [0.76, 0.05, 0.7]];
    bsp.forEach(([fx, fy, sc], i) => {
      const bx = fx * W, by = fy * H, br = W * 0.055 * sc;
      ctx.strokeStyle = "rgba(100,116,139,0.7)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(bx, by + br * 1.35);
      ctx.quadraticCurveTo(bx + br * 0.4, by + br * 2.1, bx, by + br * 2.8); ctx.stroke();
      ctx.fillStyle = bcols[i % bcols.length];
      ctx.beginPath(); ctx.ellipse(bx, by, br, br * 1.18, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(bx - br * 0.18, by + br * 1.15); ctx.lineTo(bx + br * 0.18, by + br * 1.15); ctx.lineTo(bx, by + br * 1.38);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      ctx.beginPath(); ctx.ellipse(bx - br * 0.35, by - br * 0.4, br * 0.2, br * 0.34, -0.5, 0, Math.PI * 2); ctx.fill();
    });
    for (let i = 0; i < 60; i++) {
      ctx.globalAlpha = 0.35 + rnd() * 0.4;
      ctx.fillStyle = bcols[Math.floor(rnd() * bcols.length)];
      ctx.beginPath(); ctx.arc(rnd() * W, rnd() * H * 0.5, 2.5 + rnd() * 4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    return;
  }
  if (id === "morning") {
    diag("#fde68a", "#fda4af");
    const sx = W * 0.8, sy = H * 0.14, sr = W * 0.16;
    const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr * 2.2);
    g.addColorStop(0, "rgba(255,247,204,0.95)");
    g.addColorStop(0.35, "rgba(253,224,71,0.55)");
    g.addColorStop(1, "rgba(253,224,71,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(sx, sy, sr * 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff7cc";
    ctx.beginPath(); ctx.arc(sx, sy, sr * 0.55, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 34; i++) {
      drawStar(ctx, rnd() * W, rnd() * H * 0.6, 3 + rnd() * 6, "#ffffff", 0.3 + rnd() * 0.45);
    }
    return;
  }
  if (id === "night") {
    diag("#0b1026", "#1e3a8a");
    for (let i = 0; i < 90; i++) {
      drawStar(ctx, rnd() * W, rnd() * H, 3 + rnd() * 9, rnd() > 0.4 ? "#ffffff" : "#fde68a", 0.35 + rnd() * 0.6);
    }
    const mx = W * 0.8, my = H * 0.13, mr = W * 0.075;
    ctx.fillStyle = "#fde68a";
    ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#131f42";
    ctx.beginPath(); ctx.arc(mx + mr * 0.45, my - mr * 0.2, mr * 0.85, 0, Math.PI * 2); ctx.fill();
    return;
  }
  if (id === "rain") {
    diag("#475569", "#1e293b");
    ctx.strokeStyle = "rgba(226,232,240,0.5)"; ctx.lineWidth = 2; ctx.lineCap = "round";
    for (let i = 0; i < 110; i++) {
      const x = rnd() * W, y = rnd() * H, len = 14 + rnd() * 26;
      ctx.globalAlpha = 0.10 + rnd() * 0.22;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - len * 0.25, y + len); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    const v = ctx.createRadialGradient(W / 2, H * 0.42, W * 0.2, W / 2, H * 0.55, W * 0.95);
    v.addColorStop(0, "rgba(0,0,0,0)");
    v.addColorStop(1, "rgba(2,6,23,0.45)");
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
    return;
  }
  if (id === "snow") {
    diag("#064e3b", "#022c22");
    for (let i = 0; i < 130; i++) {
      ctx.globalAlpha = 0.25 + rnd() * 0.6;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(rnd() * W, rnd() * H, 2 + rnd() * 5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    for (let i = 0; i < 40; i++) {
      drawStar(ctx, rnd() * W, rnd() * H, 4 + rnd() * 9, "#fde68a", 0.35 + rnd() * 0.5);
    }
    return;
  }
  if (id === "fireworks") {
    diag("#0f172a", "#1e293b");
    const cols = ["#fde68a", "#facc15", "#fb923c", "#ffffff"];
    for (let k = 0; k < 8; k++) {
      const cx = W * (0.12 + rnd() * 0.76), cy = H * (0.08 + rnd() * 0.45);
      for (let a = 0; a < 22; a++) {
        const ang = (a / 22) * Math.PI * 2, len = W * (0.04 + rnd() * 0.05);
        ctx.strokeStyle = cols[k % cols.length]; ctx.globalAlpha = 0.7; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len); ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    for (let i = 0; i < 50; i++) {
      drawStar(ctx, rnd() * W, rnd() * H, 3 + rnd() * 6, "#fde68a", 0.3 + rnd() * 0.5);
    }
    return;
  }
  if (id === "goldtree") {
    diag("#064e3b", "#022c22");
    for (let i = 0; i < 80; i++) {
      ctx.globalAlpha = 0.25 + rnd() * 0.5;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(rnd() * W, rnd() * H, 2 + rnd() * 4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    const tx = W * 0.78, ty = H * 0.62;
    ctx.fillStyle = "#14532d";
    for (let k = 0; k < 3; k++) {
      const wdt = W * (0.22 - k * 0.05), top = ty - k * H * 0.14;
      ctx.beginPath();
      ctx.moveTo(tx, top - H * 0.16); ctx.lineTo(tx - wdt, top); ctx.lineTo(tx + wdt, top); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = "#78350f";
    ctx.fillRect(tx - W * 0.02, ty, W * 0.04, H * 0.06);
    const orn = ["#fde68a", "#ef4444", "#ffffff", "#facc15"];
    for (let i = 0; i < 14; i++) {
      ctx.fillStyle = orn[i % orn.length];
      ctx.beginPath(); ctx.arc(tx + (rnd() - 0.5) * W * 0.26, ty - rnd() * H * 0.42, W * 0.012 + rnd() * W * 0.01, 0, Math.PI * 2); ctx.fill();
    }
    for (let i = 0; i < 30; i++) {
      drawStar(ctx, tx + (rnd() - 0.5) * W * 0.3, ty - rnd() * H * 0.4, 3 + rnd() * 7, "#fde68a", 0.5 + rnd() * 0.5);
    }
    return;
  }
  if (id === "pumpkin") {
    diag("#581c87", "#7c2d12");
    for (let i = 0; i < 60; i++) {
      drawStar(ctx, rnd() * W, rnd() * H, 3 + rnd() * 7, "#ffffff", 0.25 + rnd() * 0.5);
    }
    const px = W * 0.78, py = H * 0.20, pr = W * 0.14;
    ctx.fillStyle = "#ea580c";
    ctx.beginPath(); ctx.ellipse(px, py, pr, pr * 0.85, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f97316";
    ctx.beginPath(); ctx.ellipse(px - pr * 0.5, py, pr * 0.5, pr * 0.7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(px + pr * 0.5, py, pr * 0.5, pr * 0.7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#16a34a";
    ctx.fillRect(px - W * 0.015, py - pr * 1.05, W * 0.03, H * 0.05);
    return;
  }
  if (id === "spooky") {
    diag("#2e1065", "#0f172a");
    for (let i = 0; i < 90; i++) {
      drawStar(ctx, rnd() * W, rnd() * H, 3 + rnd() * 8, rnd() > 0.4 ? "#ffffff" : "#fdba74", 0.3 + rnd() * 0.6);
    }
    const mx = W * 0.8, my = H * 0.13, mr = W * 0.075;
    ctx.fillStyle = "#fef3c7";
    ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#2e1065";
    ctx.beginPath(); ctx.arc(mx + mr * 0.45, my - mr * 0.2, mr * 0.85, 0, Math.PI * 2); ctx.fill();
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
  const [bgProg, setBgProg] = useState<number | null>(null);
  const [bgSecs, setBgSecs] = useState(0);
  const bgTimerRef = useRef<number | null>(null);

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
  const [textOffY, setTextOffY] = useState(0);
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

  const stopBgTimer = (done: boolean) => {
    if (bgTimerRef.current) {
      window.clearInterval(bgTimerRef.current);
      bgTimerRef.current = null;
    }
    if (done) {
      setBgProg(100);
      window.setTimeout(() => setBgProg(null), 1200);
    } else {
      setBgProg(null);
    }
  };
  const bgFail = (msg: string) => {
    stopBgTimer(false);
    setBgBusy(msg);
    window.setTimeout(() => setBgBusy(null), 7000);
  };

  const removeBackground = async () => {
    const file = fileObjRef.current;
    if (!file || bgBusy) return;
    setBgBusy("Loading the background remover — the first time downloads the AI model (about 40 MB), so it can take a little while…");
    setBgProg(8);
    setBgSecs(0);
    if (bgTimerRef.current) window.clearInterval(bgTimerRef.current);
    let ticks = 0;
    bgTimerRef.current = window.setInterval(() => {
      ticks += 1;
      setBgSecs(Math.floor(ticks / 4));
      setBgProg(Math.min(92, 8 + ticks * 0.8));
    }, 250);
    let mod: BgRemovalModule;
    try {
      mod = (await import(/* webpackIgnore: true */ BG_REMOVAL_URL)) as BgRemovalModule;
    } catch {
      bgFail("The background remover could not be loaded. Check your internet connection and try again — everything else still works.");
      return;
    }
    const removeFn = mod.removeBackground ?? mod.default;
    if (!removeFn) {
      bgFail("The background remover could not be loaded. Please try again.");
      return;
    }
    try {
      const out: Blob = await removeFn(file, {
        model: "isnet_quint8",
        output: { format: "image/png", quality: 1 },
        progress: (key: string, current: number, total: number) => {
          if (total > 0 && key.indexOf("fetch") === 0) {
            setBgBusy(`Downloading the AI model… ${Math.round((current / total) * 100)}%`);
          } else if (key.indexOf("compute") === 0) {
            setBgBusy("Removing the background…");
          }
        },
      });
      stopBgTimer(true);
      beforeRemoveRef.current = imgRef.current;
      const url = URL.createObjectURL(out);
      imgRef.current = await loadImage(url);
      setIsCutout(true);
      setFrame("full");
      setBgBusy(null);
      setTick((t) => t + 1);
    } catch {
      bgFail("Background removal did not finish. Please try again — a photo where the person stands out clearly from the background works best.");
    }
  };

  const resetAll = () => {
    imgRef.current = null;
    bgImgRef.current = null;
    fileObjRef.current = null;
    beforeRemoveRef.current = null;
    setHasPhoto(false);
    setIsCutout(false);
    setFrame("rounded");
    setCircleSize(72);
    setCircleC({ x: 0.5, y: 0.24 });
    setBorderOn(true);
    setBorderColor("#ffffff");
    setZoom(1);
    setOff({ x: 0, y: 0 });
    setRot(0);
    setFlip(false);
    setBgBusy(null);
    setError(null);
    setFilterId("none");
    setBright(100);
    setContrast(100);
    setSaturate(100);
    setTextPos("bottom");
    setTextSize(100);
    setOutline(false);
    setShadow(true);
    applyTemplate(TEMPLATES[0]);
    setOpen("template");
    setTick((t) => t + 1);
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
    const maxBlock = textPos === "center" ? H * 0.52 : H * 0.36;
    const fit = rawBlockH > maxBlock && rawBlockH > 0 ? Math.max(0.45, maxBlock / rawBlockH) : 1;
    const tSize = titleSize * fit;
    const mSize = msgSize * fit;
    // Re-measure at the fitted size so the position maths uses the true height.
    const titleH2 = title.trim()
      ? (() => { ctx.font = `${font.weight} ${tSize}px ${font.family}, sans-serif`; return wrapLines(ctx, title, W * 0.86).length * tSize * 1.16; })()
      : 0;
    const msgH2 = message.trim()
      ? (() => { ctx.font = `${font.weight} ${mSize}px ${font.family}, sans-serif`; return wrapLines(ctx, message, W * 0.84).length * mSize * 1.3; })()
      : 0;
    const blockH = titleH2 + (titleH2 && msgH2 ? mSize * 0.7 : 0) + msgH2;
    const offY = (textOffY / 100) * H;
    let startY: number;
    if (textPos === "top") startY = H * 0.07 + tSize + offY;
    else if (textPos === "center") startY = H / 2 - blockH / 2 + tSize + offY;
    else startY = H * 0.95 - blockH + tSize + offY;

    let y = startY;
    if (title.trim()) {
      y += drawBlock(title, tSize, font.weight, font.family, y, tSize * 1.16) + mSize * 0.7;
    }
    if (title.trim() && message.trim()) {
      ctx.save();
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = textColor;
      ctx.fillRect(W / 2 - W * 0.09, y - mSize * 0.45, W * 0.18, Math.max(3, W * 0.003));
      ctx.restore();
    }
    if (message.trim()) {
      drawBlock(message, mSize, 500, "Poppins", y, mSize * 1.3);
    }
  }, [ratio, bgType, bgColor, bgGrad, bgDesign, frame, circleSize, circleC, borderOn, borderColor, zoom, off, rot, flip, isCutout, bright, contrast, saturate, filterId, title, message, fontId, textColor, textPos, textSize, outline, shadow, textOffY, hasPhoto]);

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
          <button type="button" onClick={resetAll} className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 transition hover:text-slate-200">
            <RotateCcw className="h-3.5 w-3.5" /> Reset everything — start fresh
          </button>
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
              {TEMPLATES.map((t) => {
                const pv = TEMPLATE_PREVIEWS[t.id] ?? { bg: "linear-gradient(135deg,#334155,#0f172a)", emoji: "🎁", dark: false };
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => applyTemplate(t)}
                    style={{ background: pv.bg }}
                    className="overflow-hidden rounded-xl px-3 py-3 text-left transition hover:brightness-110 hover:scale-[1.02] ring-1 ring-white/20"
                  >
                    <span className="block text-2xl leading-none">{pv.emoji}</span>
                    <span className={`mt-2 block text-xs font-bold leading-tight ${pv.dark ? "text-slate-900" : "text-white"}`}>{t.name}</span>
                    <span className={`mt-0.5 block text-[11px] ${pv.dark ? "text-slate-700" : "text-white/80"}`}>{t.occasion}</span>
                  </button>
                );
              })}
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
                {bgProg !== null ? <Loader2 className="h-4 w-4 animate-spin" /> : <Eraser className="h-4 w-4" />} Remove photo background
              </button>
            )}
            {isCutout && (
              <button type="button" onClick={undoRemove} className="w-full rounded-xl bg-slate-700/80 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-700">
                Undo background removal
              </button>
            )}
            {bgBusy && <p className="rounded-xl bg-cyan-500/10 px-3 py-2 text-xs font-medium text-cyan-200 ring-1 ring-cyan-500/30">{bgBusy}</p>}
            {bgProg !== null && (
              <div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-700">
                  <div className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 transition-all duration-300" style={{ width: `${bgProg}%` }} />
                </div>
                <p className="mt-1 text-[11px] text-slate-400">Working… {bgProg}% · {bgSecs}s — please wait. The first removal can take about a minute.</p>
              </div>
            )}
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
                {bgProg !== null ? <Loader2 className="h-4 w-4 animate-spin" /> : <Eraser className="h-4 w-4" />} Remove photo background
              </button>
            )}
            {isCutout && (
              <button type="button" onClick={undoRemove} className="w-full rounded-xl bg-slate-700/80 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-700">
                Undo background removal
              </button>
            )}
            {bgBusy && <p className="rounded-xl bg-cyan-500/10 px-3 py-2 text-xs font-medium text-cyan-200 ring-1 ring-cyan-500/30">{bgBusy}</p>}
            {bgProg !== null && (
              <div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-700">
                  <div className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 transition-all duration-300" style={{ width: `${bgProg}%` }} />
                </div>
                <p className="mt-1 text-[11px] text-slate-400">Working… {bgProg}% · {bgSecs}s — please wait. The first removal can take about a minute.</p>
              </div>
            )}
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
            {slider("Text up / down", textOffY, setTextOffY, -20, 20)}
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
