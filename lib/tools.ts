import type { OutType } from "./image";

export type Category = "Compress" | "Resize" | "Convert" | "Photo";

export interface Tool {
  slug: string;
  name: string;
  desc: string; 
  h1: string; 
  meta: string; 
  category: Category;
  mode: "compress" | "resize" | "convert" | "images-to-pdf" | "passport-photo" | "cnic-photocopy" | "wish-card-maker" | "background-remover" | "image-cropper" | "dpi-changer";
  from?: string;
  to?: OutType;
  targetKB?: number;
  sizePresets?: number[]; 
  icon: string;
}

const PDF = "application/pdf" as unknown as OutType;

const conv = (
  slug: string, name: string, fromN: string, toN: string,
  from: string, to: OutType, desc: string
): Tool => ({
  slug, name, desc,
  h1: fromN === "Text" ? `${name}: Convert Text Files to ${toN} Online` : `${name}: Convert ${fromN} to ${toN} Online`,
  category: "Convert", mode: "convert", from, to, icon: "⇄",
  meta: fromN === "Text" ? `Convert text, code or HTML files to ${toN} in your browser. Free, private, and nothing is uploaded.` : `Convert ${fromN} images to ${toN} in your browser. Free, private, and nothing is uploaded.`,
});

const toSize = (kb: number): Tool => ({
  slug: `compress-image-to-${kb}kb`,
  name: `Compress Image to ${kb}KB`,
  desc: `Shrink any photo to ${kb} KB or less for forms and uploads.`,
  h1: `Compress Image to ${kb}KB Online`,
  meta: `Compress a JPG, PNG or WebP image to ${kb} KB or less in your browser. Free and private.`,
  category: "Compress", mode: "compress", targetKB: kb, sizePresets: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100], icon: "⇣",
});

export const TOOLS: Tool[] = [
  {
    slug: "image-compressor", name: "Image Compressor",
    desc: "Reduce image file size while keeping great quality.",
    h1: "Compress Images Online for Free",
    meta: "Reduce JPG, PNG and WebP image sizes directly in your browser without uploading your files.",
    category: "Compress", mode: "compress", icon: "⇣",
  },
  toSize(10),
  toSize(20),
  toSize(50),
  toSize(100),
  toSize(200),
  {
    slug: "kb-to-mb", name: "KB to MB",
    desc: "Grow a small photo to 1 MB or more — pick a size, download, done.",
    h1: "KB to MB: Increase Image Size to 1MB Online",
    meta: "Grow a small photo to 1 MB or more in your browser. Free, private, nothing is uploaded.",
    category: "Compress", mode: "compress", targetKB: 1000, sizePresets: [1000, 2000, 5000], icon: "⇧",
  },
  {
    slug: "image-resizer", name: "Image Resizer",
    desc: "Resize images to exact dimensions in seconds.",
    h1: "Resize Images Online for Free",
    meta: "Resize images to exact pixel dimensions or social media presets, right in your browser.",
    category: "Resize", mode: "resize", icon: "⤢",
  },
  {
    slug: "pixel-reducer", name: "Pixel Reducer",
    desc: "Reduce pixels of an image — make photos smaller in pixels and file size.",
    h1: "Pixel Reducer: Reduce Pixels of an Image Online",
    meta: "Reduce pixels of an image with a free pixel reducer. Make photos smaller in pixels and file size, right in your browser.",
    category: "Resize", mode: "resize", icon: "⤢",
  },
  {
    slug: "passport-photo-maker", name: "Passport Photo Maker",
    desc: "Make passport, visa and ID photos online free — exact size (35x45mm, 2x2 inch), no login, no upload.",
    h1: "Passport Photo Maker Online Free (Pakistan)",
    meta: "Make passport photo online free in Pakistan. Crop to exact 35x45mm, 2x2 inch and other sizes, download instantly. No login, no upload.",
    category: "Photo", mode: "passport-photo", icon: "🪪",
  },
  {
    slug: "cnic-photocopy-maker", name: "CNIC Photocopy Maker",
    desc: "Put CNIC front and back on one A4 page at true size. Optional watermark, PDF download.",
    h1: "CNIC Photocopy Maker: Front & Back on One A4 Page",
    meta: "Make a CNIC photocopy online free — front and back on one A4 page at true size (85.6x54mm), optional watermark, print-ready PDF. No login, no upload.",
    category: "Photo", mode: "cnic-photocopy", icon: "🪪",
  },
  {
    slug: "wish-card-maker", name: "Wish Card Maker",
    desc: "Create birthday and anniversary cards with a name and photo — ready templates, backgrounds and text, free with no watermark.",
    h1: "Wish Card Maker: Birthday & Anniversary Cards with Name and Photo",
    meta: "Make birthday and anniversary cards with a name and photo online. Ready templates, background remover, filters and text. Free, no watermark, no sign-up.",
    category: "Photo", mode: "wish-card-maker", icon: "🎉",
  },
  {
    slug: "background-remover", name: "Background Remover",
    desc: "Remove the background from a photo and replace it with white, a colour, a design or another photo.",
    h1: "Background Remover: Remove Image Background Online",
    meta: "Remove the background from a photo online in one click. Keep it transparent or add white, a colour, a gradient or your own photo. Free, private, no sign-up.",
    category: "Photo", mode: "background-remover", icon: "✨",
  },
  {
    slug: "dpi-changer", name: "DPI Changer",
    desc: "Check the DPI of an image and set it to 300 DPI for forms and printing — header only, no quality loss.",
    h1: "Change Image DPI to 300 Online",
    meta: "Change image DPI to 300 online free — check the DPI of a JPG or PNG and set it to 300 DPI for NADRA, PPSC and print shops. No upload, no sign-up.",
    category: "Photo", mode: "dpi-changer", icon: "\uD83D\uDDBB",
  },
  {
    slug: "image-cropper", name: "Image Cropper",
    desc: "Crop a photo freely or to an exact shape — square, portrait, story or a circle — at full original quality.",
    h1: "Image Cropper: Crop a Photo Online",
    meta: "Crop a photo online with a movable crop box — free crop, square, portrait, story and circle shapes at full quality. Free, private, no sign-up.",
    category: "Photo", mode: "image-cropper", icon: "✂️",
  },
  conv("jpg-to-png", "JPG to PNG", "JPG", "PNG", "image/jpeg", "image/png", "Convert JPG images to PNG format instantly."),
  conv("png-to-jpg", "PNG to JPG", "PNG", "JPG", "image/png", "image/jpeg", "Convert PNG images to JPG format quickly."),
  conv("webp-to-jpg", "WebP to JPG", "WebP", "JPG", "image/webp", "image/jpeg", "Turn WebP images into JPG files that open anywhere."),
  conv("webp-to-png", "WebP to PNG", "WebP", "PNG", "image/webp", "image/png", "Convert WebP images to PNG and keep transparency."),
  conv("jpg-to-webp", "JPG to WebP", "JPG", "WebP", "image/jpeg", "image/webp", "Convert JPG images into smaller WebP files."),
  conv("png-to-webp", "PNG to WebP", "PNG", "WebP", "image/png", "image/webp", "Convert PNG images to modern WebP format."),
  {
    slug: "jpg-to-pdf", name: "JPG to PDF",
    desc: "Combine one or more images into a single PDF file.",
    h1: "JPG to PDF Converter",
    meta: "Convert JPG and PNG images to a PDF in your browser. Free and private.",
    category: "Convert", mode: "images-to-pdf", from: "image/jpeg", to: PDF, icon: "⇄",
  },
  {
    slug: "png-to-pdf", name: "PNG to PDF",
    desc: "Combine one or more PNG images into a single PDF file.",
    h1: "PNG to PDF Converter",
    meta: "Convert PNG images to a PDF in your browser. Free and private.",
    category: "Convert", mode: "images-to-pdf", from: "image/png", to: PDF, icon: "⇄",
  },
  conv("text-to-pdf", "Text to PDF", "Text", "PDF", "text/plain", PDF, "Convert plain text, code, or HTML files directly into PDF documents."),
];

export const bySlug = (s: string) => TOOLS.find((t) => t.slug === s);
