"use client";
import { useEffect, useRef, useState } from "react";
import { fmt } from "@/lib/image";

// ---------------------------------------------------------------------------
// DPI header helpers. Everything runs in the browser; the file is never
// uploaded. Changing DPI only rewrites the small "how big to print this"
// number stored in the file header — the pixels are never touched, so
// there is no quality loss and no re-encoding.
// ---------------------------------------------------------------------------

// CRC32 (IEEE 802.3). A PNG chunk's CRC covers its type + data, so when the
// pHYs chunk is written or changed, the CRC has to be recomputed.
const CRC_TABLE: Uint32Array = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function readU16BE(b: Uint8Array, o: number): number {
  return (b[o] << 8) | b[o + 1];
}
function writeU16BE(b: Uint8Array, o: number, v: number): void {
  b[o] = (v >> 8) & 0xff;
  b[o + 1] = v & 0xff;
}
function readU32BE(b: Uint8Array, o: number): number {
  return (b[o] * 0x1000000 + ((b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3])) >>> 0;
}
function writeU32BE(b: Uint8Array, o: number, v: number): void {
  b[o] = (v >>> 24) & 0xff;
  b[o + 1] = (v >>> 16) & 0xff;
  b[o + 2] = (v >>> 8) & 0xff;
  b[o + 3] = v & 0xff;
}

// Pixels per metre stored in a PNG pHYs chunk for a given DPI.
const dpiToPpm = (dpi: number) => Math.round(dpi / 0.0254);

export interface DpiInfo {
  dpi: number | null; // null = no DPI value stored in the file
  source: string; // where the value came from, or why there is none
  headers: string[]; // which headers were found (JFIF, EXIF, pHYs)
}

// Walk JPEG markers. Returns the byte offset of the JFIF APP0 data
// ("JFIF\0"...) and of the EXIF APP1 data ("Exif\0\0"...), or -1.
function findJpegSegments(buf: Uint8Array): { jfif: number; exif: number } {
  let jfif = -1;
  let exif = -1;
  let pos = 2; // skip SOI (FF D8)
  while (pos + 4 <= buf.length) {
    if (buf[pos] !== 0xff) break;
    const marker = buf[pos + 1];
    // Standalone markers carry no length field.
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      pos += 2;
      continue;
    }
    if (marker === 0xda || marker === 0xd9) break; // SOS / EOI — image data starts
    const len = readU16BE(buf, pos + 2);
    if (len < 2 || pos + 2 + len > buf.length) break;
    const data = pos + 4;
    if (
      marker === 0xe0 &&
      len >= 16 &&
      buf[data] === 0x4a && buf[data + 1] === 0x46 && buf[data + 2] === 0x49 &&
      buf[data + 3] === 0x46 && buf[data + 4] === 0x00
    ) {
      jfif = data;
    }
    if (
      marker === 0xe1 &&
      len >= 8 &&
      buf[data] === 0x45 && buf[data + 1] === 0x78 && buf[data + 2] === 0x69 &&
      buf[data + 3] === 0x66 && buf[data + 4] === 0x00 && buf[data + 5] === 0x00
    ) {
      exif = data + 6; // TIFF header starts after "Exif\0\0"
    }
    pos += 2 + len;
  }
  return { jfif, exif };
}

// Read XResolution / YResolution / ResolutionUnit out of a TIFF header
// (the EXIF block). Returns the DPI, or null when the tags are missing.
function readExifDpi(buf: Uint8Array, tiff: number): number | null {
  if (tiff + 8 > buf.length) return null;
  const little = buf[tiff] === 0x49 && buf[tiff + 1] === 0x49;
  const big = buf[tiff] === 0x4d && buf[tiff + 1] === 0x4d;
  if (!little && !big) return null;
  const u16 = (o: number) =>
    little ? buf[o] | (buf[o + 1] << 8) : (buf[o] << 8) | buf[o + 1];
  const u32 = (o: number) =>
    little
      ? buf[o] | (buf[o + 1] << 8) | (buf[o + 2] << 16) | buf[o + 3] * 0x1000000
      : (buf[o] * 0x1000000 + ((buf[o + 1] << 16) | (buf[o + 2] << 8) | buf[o + 3])) >>> 0;
  if (u16(tiff + 2) !== 42) return null;
  const ifd0 = tiff + u32(tiff + 4);
  if (ifd0 + 2 > buf.length) return null;
  const count = u16(ifd0);
  let xRes: number | null = null;
  let unit = 2; // 2 = inches, 3 = centimetres
  for (let i = 0; i < count; i++) {
    const e = ifd0 + 2 + i * 12;
    if (e + 12 > buf.length) break;
    const tag = u16(e);
    const type = u16(e + 2);
    const valOff = e + 8;
    if (tag === 0x011a && type === 5) {
      const off = tiff + u32(valOff);
      if (off + 8 <= buf.length) {
        const num = u32(off);
        const den = u32(off + 4);
        if (den > 0) xRes = num / den;
      }
    }
    if (tag === 0x0128 && type === 3) unit = u16(valOff);
  }
  if (xRes === null) return null;
  return unit === 3 ? xRes * 2.54 : xRes;
}

function readJpegDpi(buf: Uint8Array): DpiInfo {
  const { jfif, exif } = findJpegSegments(buf);
  const headers: string[] = [];
  if (jfif >= 0) {
    headers.push("JFIF");
    const units = buf[jfif + 7];
    const x = readU16BE(buf, jfif + 8);
    if (units === 1 && x > 0) return { dpi: x, source: "JFIF header", headers };
    if (units === 2 && x > 0) return { dpi: x / 2.54, source: "JFIF header (dots per cm)", headers };
    // units 0 = no density recorded; fall through to EXIF.
  }
  if (exif >= 0) {
    headers.push("EXIF");
    const d = readExifDpi(buf, exif);
    if (d !== null && d > 0) return { dpi: d, source: "EXIF data", headers };
  }
  return {
    dpi: null,
    source: "No DPI value is stored in this file",
    headers,
  };
}

function readPngDpi(buf: Uint8Array): DpiInfo {
  // PNG signature (8 bytes), then chunks: length, type, data, CRC.
  let pos = 8;
  while (pos + 8 <= buf.length) {
    const len = readU32BE(buf, pos);
    const type = String.fromCharCode(buf[pos + 4], buf[pos + 5], buf[pos + 6], buf[pos + 7]);
    if (type === "pHYs" && len === 9 && pos + 8 + 9 <= buf.length) {
      const x = readU32BE(buf, pos + 8);
      const unit = buf[pos + 8 + 8];
      if (unit === 1 && x > 0) {
        return { dpi: x * 0.0254, source: "PNG pHYs chunk", headers: ["pHYs"] };
      }
      return { dpi: null, source: "The pHYs chunk has no unit set", headers: ["pHYs"] };
    }
    if (type === "IDAT" || type === "IEND") break;
    pos += 12 + len;
  }
  return { dpi: null, source: "No DPI value is stored in this file", headers: [] };
}

function readDpi(buf: Uint8Array, type: string): DpiInfo {
  if (type === "image/jpeg") return readJpegDpi(buf);
  if (type === "image/png") return readPngDpi(buf);
  return {
    dpi: null,
    source: "WebP files have no standard place to store a DPI value",
    headers: [],
  };
}

// Write `dpi` into a JPEG: patch the JFIF density fields (adding a JFIF
// APP0 segment when the file has none), and patch the EXIF resolution tags
// when an EXIF block with those tags is present. Pixels are untouched.
function setJpegDpi(buf: Uint8Array, dpi: number): { bytes: Uint8Array; wrote: string[] } {
  const wrote: string[] = [];
  let out = new Uint8Array(buf);
  let { jfif, exif } = findJpegSegments(out);
  if (jfif >= 0) {
    out[jfif + 7] = 1; // density units: dots per inch
    writeU16BE(out, jfif + 8, dpi);
    writeU16BE(out, jfif + 10, dpi);
    wrote.push("JFIF header");
  } else {
    // No JFIF header — insert one right after the SOI marker.
    const app0 = new Uint8Array([
      0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00,
      0x01, 0x01, 0x01,
      (dpi >> 8) & 0xff, dpi & 0xff, (dpi >> 8) & 0xff, dpi & 0xff,
      0x00, 0x00,
    ]);
    const next = new Uint8Array(2 + app0.length + (out.length - 2));
    next.set(out.subarray(0, 2), 0);
    next.set(app0, 2);
    next.set(out.subarray(2), 2 + app0.length);
    out = next;
    wrote.push("JFIF header (added)");
    // The insert moved every later segment 18 bytes forward, so the EXIF
    // offset found before the insert is now wrong — find it again.
    exif = findJpegSegments(out).exif;
  }
  // EXIF: patch XResolution / YResolution / ResolutionUnit in place when
  // the tags exist. Adding brand-new tags would mean rebuilding the IFD,
  // so when they are missing the JFIF header alone carries the DPI.
  if (exif >= 0) {
    const tiff = exif;
    const little = out[tiff] === 0x49 && out[tiff + 1] === 0x49;
    const big = out[tiff] === 0x4d && out[tiff + 1] === 0x4d;
    if (little || big) {
      const u16 = (o: number) =>
        little ? out[o] | (out[o + 1] << 8) : (out[o] << 8) | out[o + 1];
      const u32 = (o: number) =>
        little
          ? out[o] | (out[o + 1] << 8) | (out[o + 2] << 16) | out[o + 3] * 0x1000000
          : (out[o] * 0x1000000 + ((out[o + 1] << 16) | (out[o + 2] << 8) | out[o + 3])) >>> 0;
      const w16 = (o: number, v: number) => {
        if (little) { out[o] = v & 0xff; out[o + 1] = (v >> 8) & 0xff; }
        else { out[o] = (v >> 8) & 0xff; out[o + 1] = v & 0xff; }
      };
      const w32 = (o: number, v: number) => {
        if (little) {
          out[o] = v & 0xff; out[o + 1] = (v >> 8) & 0xff;
          out[o + 2] = (v >> 16) & 0xff; out[o + 3] = (v >> 24) & 0xff;
        } else {
          out[o] = (v >> 24) & 0xff; out[o + 1] = (v >> 16) & 0xff;
          out[o + 2] = (v >> 8) & 0xff; out[o + 3] = v & 0xff;
        }
      };
      if (u16(tiff + 2) === 42) {
        const ifd0 = tiff + u32(tiff + 4);
        if (ifd0 + 2 <= out.length) {
          const count = u16(ifd0);
          let patched = false;
          for (let i = 0; i < count; i++) {
            const e = ifd0 + 2 + i * 12;
            if (e + 12 > out.length) break;
            const tag = u16(e);
            const type = u16(e + 2);
            if ((tag === 0x011a || tag === 0x011b) && type === 5) {
              const off = tiff + u32(e + 8);
              if (off + 8 <= out.length) {
                w32(off, dpi);
                w32(off + 4, 1);
                patched = true;
              }
            }
            if (tag === 0x0128 && type === 3) {
              w16(e + 8, 2); // ResolutionUnit = inches
              patched = true;
            }
          }
          if (patched) wrote.push("EXIF");
        }
      }
    }
  }
  return { bytes: out, wrote };
}

// Write `dpi` into a PNG: patch the pHYs chunk (adding it right after
// IHDR when the file has none) and recompute its CRC. Pixels untouched.
function setPngDpi(buf: Uint8Array, dpi: number): { bytes: Uint8Array; wrote: string[] } {
  const ppm = dpiToPpm(dpi);
  const data = new Uint8Array(9);
  writeU32BE(data, 0, ppm);
  writeU32BE(data, 4, ppm);
  data[8] = 1; // unit: pixels per metre
  // Pass 1: patch an existing pHYs chunk in place (a PNG must have at most
  // one pHYs chunk, so never insert a second one).
  let pos = 8;
  let ihdrEnd = -1;
  while (pos + 8 <= buf.length) {
    const len = readU32BE(buf, pos);
    const type = String.fromCharCode(buf[pos + 4], buf[pos + 5], buf[pos + 6], buf[pos + 7]);
    if (type === "pHYs" && len === 9 && pos + 8 + 9 <= buf.length) {
      const out = new Uint8Array(buf);
      out.set(data, pos + 8);
      const crcInput = new Uint8Array(4 + 9);
      crcInput.set(out.subarray(pos + 4, pos + 8), 0);
      crcInput.set(data, 4);
      writeU32BE(out, pos + 8 + 9, crc32(crcInput));
      return { bytes: out, wrote: ["PNG pHYs chunk"] };
    }
    if (type === "IHDR") ihdrEnd = pos + 12 + len;
    if (type === "IDAT" || type === "IEND") break;
    pos += 12 + len;
  }
  // Pass 2: no pHYs chunk — insert one right after IHDR.
  if (ihdrEnd >= 0) {
    const chunk = new Uint8Array(12 + 9);
    writeU32BE(chunk, 0, 9);
    chunk.set([0x70, 0x48, 0x59, 0x73], 4); // "pHYs"
    chunk.set(data, 8);
    const crcInput = new Uint8Array(4 + 9);
    crcInput.set(chunk.subarray(4, 8), 0);
    crcInput.set(data, 4);
    writeU32BE(chunk, 8 + 9, crc32(crcInput));
    const out = new Uint8Array(buf.length + chunk.length);
    out.set(buf.subarray(0, ihdrEnd), 0);
    out.set(chunk, ihdrEnd);
    out.set(buf.subarray(ihdrEnd), ihdrEnd + chunk.length);
    return { bytes: out, wrote: ["PNG pHYs chunk (added)"] };
  }
  return { bytes: new Uint8Array(buf), wrote: [] };
}

const DPI_PRESETS = ["72", "96", "150", "200", "300", "600"];

const inAt = (px: number, dpi: number) => px / dpi;
const cmAt = (px: number, dpi: number) => (px / dpi) * 2.54;
const fmtIn = (v: number) => (v >= 10 ? v.toFixed(1) : v.toFixed(2));
const fmtCm = (v: number) => (v >= 10 ? v.toFixed(1) : v.toFixed(2));

interface DpiItem {
  id: number;
  file: File;
  inUrl: string;
  format: string;
  w: number;
  h: number;
  size: number;
  dpi: number | null;
  dpiSource: string;
  outUrl: string;
  outName: string;
  outSize: number;
  wroteNote: string;
  verifiedDpi: number | null;
  error: string;
}

// A single-file preview made by "Show Preview": the converted file, shown
// before any download. Kept apart from the items' out fields so the Done
// box only appears after a real download.
interface PreviewResult {
  url: string;
  name: string;
  size: number;
  verifiedDpi: number | null;
  wroteNote: string;
}

// ZIP writer (STORED entries, no compression) — byte-tested with Node and
// Python's zipfile, so the ZIP any browser downloads opens everywhere.
function zipU16(v: number): Uint8Array {
  const b = new Uint8Array(2);
  b[0] = v & 0xff;
  b[1] = (v >> 8) & 0xff;
  return b;
}
function zipU32(v: number): Uint8Array {
  const b = new Uint8Array(4);
  b[0] = v & 0xff;
  b[1] = (v >> 8) & 0xff;
  b[2] = (v >> 16) & 0xff;
  b[3] = (v >> 24) & 0xff;
  return b;
}
function zipConcat(parts: Uint8Array[]): Uint8Array {
  const total = parts.reduce((n, p) => n + p.length, 0);
  const out = new Uint8Array(total);
  let o = 0;
  for (const p of parts) {
    out.set(p, o);
    o += p.length;
  }
  return out;
}
const zipEncoder = new TextEncoder();
function buildZip(files: { name: string; data: Uint8Array }[]): Uint8Array {
  const chunks: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  let offset = 0;
  for (const f of files) {
    const name = zipEncoder.encode(f.name);
    const crc = crc32(f.data);
    const local = zipConcat([
      zipU32(0x04034b50), zipU16(20), zipU16(0x0800), zipU16(0), zipU16(0), zipU16(0),
      zipU32(crc), zipU32(f.data.length), zipU32(f.data.length),
      zipU16(name.length), zipU16(0), name, f.data,
    ]);
    chunks.push(local);
    central.push(zipConcat([
      zipU32(0x02014b50), zipU16(20), zipU16(20), zipU16(0x0800), zipU16(0), zipU16(0), zipU16(0),
      zipU32(crc), zipU32(f.data.length), zipU32(f.data.length),
      zipU16(name.length), zipU16(0), zipU16(0), zipU16(0), zipU16(0), zipU32(0), zipU32(offset), name,
    ]));
    offset += local.length;
  }
  const cd = zipConcat(central);
  const end = zipConcat([
    zipU32(0x06054b50), zipU16(0), zipU16(0), zipU16(files.length), zipU16(files.length),
    zipU32(cd.length), zipU32(offset), zipU16(0),
  ]);
  return zipConcat([...chunks, cd, end]);
}

const MAX_FILES = 20;
const MAX_SIZE = 25 * 1024 * 1024;

export default function DpiChanger() {
  const [items, setItems] = useState<DpiItem[]>([]);
  const [targetDpi, setTargetDpi] = useState("300");
  const [outFormat, setOutFormat] = useState("same");
  const [err, setErr] = useState("");
  const [drag, setDrag] = useState(false);
  const [busy, setBusy] = useState(false);
  const [zipUrl, setZipUrl] = useState("");
  const [zipName, setZipName] = useState("");
  const [zipSize, setZipSize] = useState(0);
  // Single-file preview (see PreviewResult above): the converted file made
  // by "Show Preview", shown before any download.
  const [preview, setPreview] = useState<PreviewResult | null>(null);
  // True after a preview was cleared by a DPI/format change — the preview
  // must never show a result made for older settings.
  const [previewStale, setPreviewStale] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const nextId = useRef(1);
  const itemsRef = useRef<DpiItem[]>([]);
  const addFilesRef = useRef<(list: File[] | FileList) => Promise<void>>(async () => {});

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  // Paste images straight from the clipboard (Ctrl+V), anywhere on the
  // page except while typing in a field.
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const active = document.activeElement;
      if (active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA")) return;
      const files = Array.from(e.clipboardData?.files ?? []).filter((f) =>
        f.type.startsWith("image/")
      );
      if (files.length > 0) {
        e.preventDefault();
        void addFilesRef.current(files);
      }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, []);

  function clearOutputs() {
    for (const it of itemsRef.current) if (it.outUrl) URL.revokeObjectURL(it.outUrl);
    setItems((prev) =>
      prev.map((it) => ({
        ...it,
        outUrl: "",
        outName: "",
        outSize: 0,
        wroteNote: "",
        verifiedDpi: null,
        error: "",
      }))
    );
    setZipUrl((o) => {
      if (o) URL.revokeObjectURL(o);
      return "";
    });
    setZipName("");
    setZipSize(0);
    // A preview belongs to the settings it was made with — a DPI or format
    // change (which calls this) must never leave a stale preview behind.
    setPreview((old) => {
      if (old) URL.revokeObjectURL(old.url);
      return null;
    });
    setPreviewStale(false);
  }

  async function addFiles(list: File[] | FileList) {
    const incoming = Array.from(list);
    if (incoming.length === 0) return;
    const problems: string[] = [];
    const accepted: File[] = [];
    for (const f of incoming) {
      if (!["image/jpeg", "image/png", "image/webp"].includes(f.type)) {
        problems.push(`${f.name}: only JPG, PNG or WebP images are supported.`);
      } else if (f.size > MAX_SIZE) {
        problems.push(`${f.name}: over the 25 MB limit.`);
      } else {
        accepted.push(f);
      }
    }
    const room = Math.max(0, MAX_FILES - itemsRef.current.length);
    const take = accepted.slice(0, room);
    if (accepted.length > room) {
      problems.push(`Only ${MAX_FILES} files at a time — the extra files were skipped.`);
    }
    setErr(problems.length > 0 ? problems.join(" ") : "");
    if (take.length === 0) return;
    clearOutputs();
    setOutFormat(take.every((f) => f.type === "image/webp") ? "jpg" : "same");
    for (const f of take) {
      try {
        const bmp = await createImageBitmap(f);
        const w = bmp.width;
        const h = bmp.height;
        bmp.close();
        const buf = new Uint8Array(await f.arrayBuffer());
        const found = readDpi(buf, f.type);
        const id = nextId.current++;
        const item: DpiItem = {
          id,
          file: f,
          inUrl: URL.createObjectURL(f),
          format: f.type === "image/jpeg" ? "JPG" : f.type === "image/png" ? "PNG" : "WebP",
          w,
          h,
          size: f.size,
          dpi: found.dpi,
          dpiSource: found.source,
          outUrl: "",
          outName: "",
          outSize: 0,
          wroteNote: "",
          verifiedDpi: null,
          error: "",
        };
        setItems((prev) => (prev.length >= MAX_FILES ? prev : [...prev, item]));
      } catch {
        setErr("We couldn't read one of the images. It may be damaged or in an unsupported format.");
      }
    }
  }

  useEffect(() => {
    addFilesRef.current = addFiles;
  });

  function removeItem(id: number) {
    const it = itemsRef.current.find((x) => x.id === id);
    if (it) {
      if (it.inUrl) URL.revokeObjectURL(it.inUrl);
      if (it.outUrl) URL.revokeObjectURL(it.outUrl);
    }
    setItems((prev) => prev.filter((x) => x.id !== id));
    setZipUrl((o) => {
      if (o) URL.revokeObjectURL(o);
      return "";
    });
    setZipName("");
    setZipSize(0);
    // A preview belongs to the file it was made from.
    setPreview((old) => {
      if (old) URL.revokeObjectURL(old.url);
      return null;
    });
    setPreviewStale(false);
  }

  function reset() {
    for (const it of itemsRef.current) {
      if (it.inUrl) URL.revokeObjectURL(it.inUrl);
      if (it.outUrl) URL.revokeObjectURL(it.outUrl);
    }
    setItems([]);
    setErr("");
    setTargetDpi("300");
    setOutFormat("same");
    setZipUrl((o) => {
      if (o) URL.revokeObjectURL(o);
      return "";
    });
    setZipName("");
    setZipSize(0);
    setPreview((old) => {
      if (old) URL.revokeObjectURL(old.url);
      return null;
    });
    setPreviewStale(false);
    if (input.current) input.current.value = "";
  }

  // One button, one download: write the DPI, start the download right
  // away, and show the result. No second download button for the same file.
  function triggerDownload(url: string, name: string) {
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function convertOne(item: DpiItem, dpi: number, format: string) {
    const targetMime: string =
      format === "same"
        ? item.file.type
        : format === "jpg"
          ? "image/jpeg"
          : format === "png"
            ? "image/png"
            : "image/webp";
    const targetExt =
      targetMime === "image/jpeg" ? "jpg" : targetMime === "image/png" ? "png" : "webp";
    const stem = item.file.name.replace(/\.[^.]+$/, "") || "image";
    let blob: Blob;
    let wrote: string[] = [];
    let reencoded = false;
    if (targetMime === item.file.type && item.file.type !== "image/webp") {
      const buf = new Uint8Array(await item.file.arrayBuffer());
      const r = item.file.type === "image/jpeg" ? setJpegDpi(buf, dpi) : setPngDpi(buf, dpi);
      blob = new Blob([r.bytes], { type: targetMime });
      wrote = r.wrote;
    } else {
      const bmp = await createImageBitmap(item.file);
      const canvas = document.createElement("canvas");
      canvas.width = bmp.width;
      canvas.height = bmp.height;
      const ctx = canvas.getContext("2d")!;
      if (targetMime === "image/jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(bmp, 0, 0);
      bmp.close();
      const encoded = await new Promise<Blob | null>((res) =>
        canvas.toBlob(res, targetMime, targetMime === "image/png" ? undefined : 0.92)
      );
      if (!encoded) throw new Error("encode failed");
      reencoded = true;
      if (targetMime === "image/webp") {
        blob = encoded;
      } else {
        const buf = new Uint8Array(await encoded.arrayBuffer());
        const r = targetMime === "image/jpeg" ? setJpegDpi(buf, dpi) : setPngDpi(buf, dpi);
        blob = new Blob([r.bytes], { type: targetMime });
        wrote = r.wrote;
      }
    }
    const name =
      targetMime === "image/webp" ? `${stem}.webp` : `${stem}-${dpi}dpi.${targetExt}`;
    return { blob, name, wrote, reencoded, targetMime };
  }

  // The Done-box note for a converted file: what was written, and whether
  // the pixels were re-encoded. Shared by the download and preview paths so
  // both show the same words for the same file.
  function buildWroteNote(
    r: { blob: Blob; targetMime: string; wrote: string[]; reencoded: boolean },
    dpi: number
  ): string {
    if (r.targetMime === "image/webp")
      return `Saved as WebP (${fmt(r.blob.size)}). WebP files cannot store a DPI value, so this file has no DPI stored — pick JPG or PNG if a form needs a DPI value.`;
    if (r.reencoded)
      return r.wrote.length > 0
        ? `Converted to ${r.targetMime === "image/jpeg" ? "JPG" : "PNG"} and wrote ${dpi} DPI into the ${r.wrote.join(" and ")}. Pixels unchanged — the file was re-encoded, so the size may differ.`
        : `Converted to ${r.targetMime === "image/jpeg" ? "JPG" : "PNG"}. Could not write a DPI header into this file.`;
    return r.wrote.length > 0
      ? `Wrote ${dpi} DPI into the ${r.wrote.join(" and ")}. Pixels unchanged — the file is ${fmt(r.blob.size)}, the same picture.`
      : `Could not write a DPI header into this file. The pixels are unchanged.`;
  }

  // Single file only: run the same conversion the download uses, but show
  // the result as a before/after preview instead of downloading it. The
  // download button then downloads this exact file — nothing is downloaded
  // from a preview alone, and no Done box appears until it is.
  async function showPreview() {
    if (itemsRef.current.length !== 1 || busy) return;
    const item = itemsRef.current[0];
    const dpi = Math.round(parseFloat(targetDpi));
    if (!Number.isFinite(dpi) || dpi < 1 || dpi > 2400) {
      setErr("Please enter a DPI between 1 and 2400.");
      return;
    }
    setErr("");
    setBusy(true);
    try {
      const r = await convertOne(item, dpi, outFormat);
      const buf = new Uint8Array(await r.blob.arrayBuffer());
      // Re-read the finished file to prove the new DPI is really in it.
      const v = readDpi(buf, r.targetMime);
      const url = URL.createObjectURL(r.blob);
      // The preview replaces any earlier download of this file, so the
      // download button offers this exact file, not the older one.
      const oldUrls = new Set<string>();
      if (preview) oldUrls.add(preview.url);
      if (item.outUrl) oldUrls.add(item.outUrl);
      for (const u of oldUrls) URL.revokeObjectURL(u);
      setItems((prev) =>
        prev.map((it) =>
          it.id === item.id
            ? { ...it, outUrl: "", outName: "", outSize: 0, wroteNote: "", verifiedDpi: null, error: "" }
            : it
        )
      );
      setPreview({
        url,
        name: r.name,
        size: r.blob.size,
        verifiedDpi: v.dpi,
        wroteNote: buildWroteNote(r, dpi),
      });
      setPreviewStale(false);
    } catch {
      setErr("We couldn't make a preview of this image. Try another image.");
    } finally {
      setBusy(false);
    }
  }

  async function applyDpi() {
    if (items.length === 0 || busy) return;
    const dpi = Math.round(parseFloat(targetDpi));
    if (!Number.isFinite(dpi) || dpi < 1 || dpi > 2400) {
      setErr("Please enter a DPI between 1 and 2400.");
      return;
    }
    setErr("");
    setBusy(true);
    try {
      // Single file with a preview already made: download that exact file —
      // converting it a second time would give the same file.
      if (itemsRef.current.length === 1 && preview) {
        const item = itemsRef.current[0];
        setItems((prev) =>
          prev.map((it) =>
            it.id === item.id
              ? { ...it, outUrl: preview.url, outName: preview.name, outSize: preview.size, wroteNote: preview.wroteNote, verifiedDpi: preview.verifiedDpi, error: "" }
              : it
          )
        );
        triggerDownload(preview.url, preview.name);
        return;
      }
      const zipParts: { name: string; data: Uint8Array }[] = [];
      const doneUrls: { url: string; name: string }[] = [];
      for (const item of itemsRef.current) {
        try {
          const r = await convertOne(item, dpi, outFormat);
          const buf = new Uint8Array(await r.blob.arrayBuffer());
          // Re-read the finished file to prove the new DPI is really in it.
          const v = readDpi(buf, r.targetMime);
          const url = URL.createObjectURL(r.blob);
          const note = buildWroteNote(r, dpi);
          setItems((prev) =>
            prev.map((it) =>
              it.id === item.id
                ? { ...it, outUrl: url, outName: r.name, outSize: r.blob.size, wroteNote: note, verifiedDpi: v.dpi, error: "" }
                : it
            )
          );
          doneUrls.push({ url, name: r.name });
          zipParts.push({ name: r.name, data: buf });
        } catch {
          setItems((prev) =>
            prev.map((it) =>
              it.id === item.id
                ? { ...it, error: "This file could not be converted. Try another image." }
                : it
            )
          );
        }
      }
      if (zipParts.length === 0) return;
      if (zipParts.length === 1) {
        triggerDownload(doneUrls[0].url, doneUrls[0].name);
      } else {
        const zipBytes = buildZip(zipParts);
        const zipBlob = new Blob([zipBytes], { type: "application/zip" });
        const zUrl = URL.createObjectURL(zipBlob);
        const zName = `images-${dpi}dpi.zip`;
        triggerDownload(zUrl, zName);
        setZipUrl((o) => {
          if (o) URL.revokeObjectURL(o);
          return zUrl;
        });
        setZipName(zName);
        setZipSize(zipBlob.size);
      }
    } finally {
      setBusy(false);
    }
  }

  function downloadAgain() {
    if (items.length > 1 && zipUrl) {
      triggerDownload(zipUrl, zipName);
    } else if (items.length === 1 && items[0].outUrl) {
      triggerDownload(items[0].outUrl, items[0].outName);
    }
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
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) void addFiles(e.dataTransfer.files);
  };

  if (items.length === 0)
    return (
      <section className="w-full" aria-labelledby="dpi-upload-heading">
        <h2 id="dpi-upload-heading" className="sr-only">
          Upload Images
        </h2>
        <div
          role="button"
          tabIndex={0}
          aria-label="Upload images — drop files, click to browse, or paste with Ctrl+V"
          onClick={() => input.current?.click()}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && input.current?.click()}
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
          <p className="mt-5 text-xl font-bold text-slate-900">Drop your images here</p>
          <p className="mt-1 text-sm text-slate-600">or click to browse from device</p>
          <p className="mt-4 text-xs font-medium text-slate-400">
            JPG, PNG, WebP · up to 20 files, 25 MB each · or paste with Ctrl+V
          </p>
          <input
            ref={input}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            className="sr-only"
            aria-label="Choose image files"
            onChange={(e) => {
              if (e.target.files) void addFiles(e.target.files);
              e.target.value = "";
            }}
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

  const single = items.length === 1;
  const first = items[0];
  const allWebp = items.every((it) => it.format === "WebP");
  const allDone = items.every((it) => it.outUrl);
  const doneCount = items.filter((it) => it.outUrl).length;
  const newDpi = Math.round(parseFloat(targetDpi)) || 300;
  const showDpi = first.dpi;

  // The "New" side of the preview: the previewed file if one was made,
  // otherwise the downloaded file (after a download without previewing).
  const newFig = preview
    ? { url: preview.url, size: preview.size }
    : first.outUrl
      ? { url: first.outUrl, size: first.outSize }
      : null;

  // Download format: same as the uploaded file by default; any other
  // choice re-encodes the image first. WebP input can only go to JPG/PNG
  // because WebP cannot store a DPI value.
  const formatOptions: { value: string; label: string }[] = allWebp
    ? [
        { value: "jpg", label: "JPG" },
        { value: "png", label: "PNG" },
      ]
    : [
        { value: "same", label: single ? `Same as original (${first.format})` : "Same as original" },
        { value: "jpg", label: "JPG" },
        { value: "png", label: "PNG" },
        { value: "webp", label: "WebP" },
      ];
  const formatNote =
    outFormat === "webp"
      ? "WebP files cannot store a DPI value — the downloaded file will have no DPI stored. Pick JPG or PNG if a form needs a DPI value."
      : outFormat === "same"
        ? "Only the DPI number in the file header changes. The pixels, the size and the quality stay exactly the same."
        : "The image will be re-encoded in the new format. The pixels stay the same, but the file size may change slightly.";

  return (
    <section
      className="rise rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-200/40 sm:p-8"
      aria-labelledby="dpi-tool-heading"
    >
      <h2 id="dpi-tool-heading" className="sr-only">
        DPI Checker and Changer
      </h2>

      {/* Add more files */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Add more images — drop files, click to browse, or paste with Ctrl+V"
        onClick={() => input.current?.click()}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && input.current?.click()}
        onDragEnter={handleDragOver}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`cursor-pointer rounded-2xl border-2 border-dashed p-4 text-center transition ${
          drag
            ? "border-brand bg-brand-soft"
            : "border-slate-300 bg-white hover:border-brand hover:bg-slate-50/50"
        }`}
      >
        <p className="text-sm font-bold text-slate-900">
          Add more images — drop here, click to browse, or paste with Ctrl+V
        </p>
        <p className="mt-0.5 text-xs text-slate-500">
          {items.length} of {MAX_FILES} files · JPG, PNG, WebP · up to 25 MB each
        </p>
        <input
          ref={input}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="sr-only"
          aria-label="Choose image files"
          onChange={(e) => {
            if (e.target.files) void addFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {single ? (
        <>
          {/* Current DPI read-out */}
          <div
            role="status"
            aria-live="polite"
            className={`mt-6 rounded-2xl p-5 ring-1 ring-inset ${
              showDpi
                ? "bg-emerald-50 ring-emerald-500/20"
                : "bg-amber-50 ring-amber-500/30"
            }`}
          >
            <p className="text-sm font-bold text-slate-900">
              {showDpi ? (
                <>
                  This image is {Math.round(showDpi)} DPI{" "}
                  <span className="font-normal text-slate-600">({first.dpiSource})</span>
                </>
              ) : (
                <>
                  No DPI stored in this file{" "}
                  <span className="font-normal text-slate-600">({first.dpiSource})</span>
                </>
              )}
            </p>
            <p className="mt-1 text-sm text-slate-600">
              {first.format} · {first.w} × {first.h} px · {fmt(first.size)}
              {showDpi && (
                <>
                  {" "}
                  · prints at {fmtIn(inAt(first.w, showDpi))} × {fmtIn(inAt(first.h, showDpi))} in (
                  {fmtCm(cmAt(first.w, showDpi))} × {fmtCm(cmAt(first.h, showDpi))} cm)
                </>
              )}
              {". "}
              At 300 DPI it prints at {fmtIn(inAt(first.w, 300))} × {fmtIn(inAt(first.h, 300))} in (
              {fmtCm(cmAt(first.w, 300))} × {fmtCm(cmAt(first.h, 300))} cm).
            </p>
          </div>

          {/* Print-size table */}
          <div className="mt-6 overflow-x-auto rounded-2xl ring-1 ring-slate-200">
            <table className="w-full min-w-[420px] text-sm">
              <thead>
                <tr className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                  <th className="px-4 py-3 font-bold">DPI</th>
                  <th className="px-4 py-3 font-bold">Print size (inches)</th>
                  <th className="px-4 py-3 font-bold">Print size (cm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {[72, 150, 300, 600].map((d) => (
                  <tr key={d} className={d === 300 ? "bg-emerald-50/60 font-semibold" : ""}>
                    <td className="px-4 py-2.5">{d} DPI</td>
                    <td className="px-4 py-2.5">
                      {fmtIn(inAt(first.w, d))} × {fmtIn(inAt(first.h, d))} in
                    </td>
                    <td className="px-4 py-2.5">
                      {fmtCm(cmAt(first.w, d))} × {fmtCm(cmAt(first.h, d))} cm
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <>
          {/* Batch file list */}
          <div className="mt-6 space-y-3">
            {items.map((it) => (
              <div
                key={it.id}
                className="flex items-center gap-4 rounded-2xl p-3 ring-1 ring-slate-200"
              >
                <img
                  src={it.inUrl}
                  alt={it.file.name}
                  className="h-16 w-16 shrink-0 rounded-xl object-cover ring-1 ring-slate-200"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-slate-900">{it.file.name}</p>
                  <p className="text-xs text-slate-600">
                    {it.format} · {it.w} × {it.h} px · {fmt(it.size)}
                    {it.dpi !== null ? ` · ${Math.round(it.dpi)} DPI` : " · No DPI stored"}
                    {" · "}prints at {fmtIn(inAt(it.w, newDpi))} × {fmtIn(inAt(it.h, newDpi))} in
                    at {newDpi} DPI
                  </p>
                  {it.outUrl && (
                    <p className="mt-0.5 text-xs font-semibold text-emerald-700">
                      Done — {it.outName} ({fmt(it.outSize)})
                      {it.verifiedDpi !== null
                        ? ` · Verified ${Math.round(it.verifiedDpi)} DPI`
                        : ""}
                    </p>
                  )}
                  {it.outUrl && it.verifiedDpi === null && it.wroteNote && (
                    <p className="mt-0.5 text-xs text-slate-500">{it.wroteNote}</p>
                  )}
                  {it.error && (
                    <p className="mt-0.5 text-xs font-semibold text-red-700">{it.error}</p>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {it.outUrl && (
                    <a
                      href={it.outUrl}
                      download={it.outName}
                      className="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-emerald-700"
                    >
                      Download
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => removeItem(it.id)}
                    aria-label={`Remove ${it.file.name}`}
                    className="rounded-lg border border-slate-300 px-2.5 py-2 text-xs font-bold text-slate-600 transition hover:bg-slate-100"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Batch summary */}
          {doneCount > 0 && (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 flex items-start gap-3 rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800 ring-1 ring-inset ring-emerald-500/20"
            >
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-200/80 text-sm font-bold text-emerald-800"
                aria-hidden="true"
              >
                ✓
              </div>
              <div>
                <p>
                  Done — {doneCount} of {items.length} files converted to {newDpi} DPI
                  {zipName ? ` and downloaded as ${zipName} (${fmt(zipSize)})` : ""}.
                </p>
                <p className="text-xs font-normal opacity-80">
                  Each finished file was re-read after writing to verify the new DPI.
                  Pixels unchanged.
                </p>
              </div>
            </div>
          )}
        </>
      )}

      {first.format === "WebP" && single && (
        <p
          role="alert"
          className="mt-6 rounded-2xl bg-amber-50 p-4 text-sm font-semibold text-amber-800 ring-1 ring-inset ring-amber-500/30"
        >
          ⚠ WebP files have no standard place to store a DPI value, so the DPI cannot be
          written into this file as it is. Pick JPG or PNG under "Download as" below —
          the pixels stay the same, and the DPI is written into the new file.
        </p>
      )}

      {/* Target DPI picker */}
      <div className="mt-6">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
          Set DPI to
        </span>
        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          {DPI_PRESETS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => {
                setTargetDpi(d);
                clearOutputs();
                if (preview) setPreviewStale(true);
              }}
              aria-pressed={targetDpi === d}
              className={`rounded-lg px-3.5 py-2 text-sm font-bold transition ${
                targetDpi === d
                  ? "bg-brand text-white shadow"
                  : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              {d} DPI
            </button>
          ))}
          <input
            type="number"
            min={1}
            max={2400}
            inputMode="numeric"
            placeholder="Custom DPI"
            aria-label="Custom DPI value"
            value={DPI_PRESETS.includes(targetDpi) ? "" : targetDpi}
            onChange={(e) => {
              setTargetDpi(e.target.value);
              clearOutputs();
              if (preview) setPreviewStale(true);
            }}
            className="w-32 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 transition focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
        </div>
        <p className="mt-1.5 text-xs text-slate-500">
          Only the DPI number in the file header changes. The pixels, the size and the
          quality stay exactly the same.
        </p>
      </div>

      {/* Download format */}
      <div className="mt-6">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
          Download as
        </span>
        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          {formatOptions.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => {
                setOutFormat(f.value);
                clearOutputs();
                if (preview) setPreviewStale(true);
              }}
              aria-pressed={outFormat === f.value}
              className={`rounded-lg px-3.5 py-2 text-sm font-bold transition ${
                outFormat === f.value
                  ? "bg-brand text-white shadow"
                  : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="mt-1.5 text-xs text-slate-500">{formatNote}</p>
      </div>

      {single && first.wroteNote && first.outUrl && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 flex items-start gap-3 rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800 ring-1 ring-inset ring-emerald-500/20"
        >
          <div
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-200/80 text-sm font-bold text-emerald-800"
            aria-hidden="true"
          >
            ✓
          </div>
          <div>
            <p>
              Done — {first.outName} ({fmt(first.outSize)}).
            </p>
            <p className="text-xs font-normal opacity-80">{first.wroteNote}</p>
            {first.verifiedDpi !== null && (
              <p className="mt-1 text-xs font-semibold">
                Verified — the downloaded file reads {Math.round(first.verifiedDpi)} DPI.
              </p>
            )}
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

      {/* Before / after preview — the pictures look the same, because only
          the DPI number in the file header changed. The labels show the change. */}
      {single && first.inUrl && (
        <div className="mt-6">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Preview
          </span>
          <div className="mt-2 grid gap-4 sm:grid-cols-2">
            <figure>
              <img
                src={first.inUrl}
                alt="Original image"
                className="max-h-72 w-full rounded-2xl object-contain ring-1 ring-slate-200"
              />
              <figcaption className="mt-2 text-sm font-semibold text-slate-700">
                Original — {showDpi ? `${Math.round(showDpi)} DPI` : "No DPI stored"}
              </figcaption>
            </figure>
            {newFig && (
              <figure>
                <img
                  src={newFig.url}
                  alt="Image with new DPI"
                  className="max-h-72 w-full rounded-2xl object-contain ring-1 ring-slate-200"
                />
                <figcaption className="mt-2 text-sm font-semibold text-slate-700">
                  {outFormat === "webp"
                    ? "New — WebP, no DPI stored"
                    : `New — ${targetDpi} DPI · ${fmt(newFig.size)}`}
                </figcaption>
              </figure>
            )}
          </div>
          {newFig && outFormat !== "webp" && (
            <p className="mt-2 text-xs text-slate-500">
              The two pictures look the same — only the DPI number in the file header
              changed. The new file prints at {fmtIn(inAt(first.w, newDpi))} ×{" "}
              {fmtIn(inAt(first.h, newDpi))} in at {targetDpi} DPI.
            </p>
          )}
        </div>
      )}

      {/* The preview belongs to the DPI/format it was made with — after a
          change, the user previews again instead of seeing a stale result. */}
      {single && previewStale && (
        <p className="mt-6 text-sm font-semibold text-amber-700">
          Settings changed — click Show Preview again to see the new image.
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        {single && (
          <button
            type="button"
            onClick={showPreview}
            disabled={busy}
            className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-bold text-slate-700 shadow-sm transition hover:bg-slate-50 active:scale-95 disabled:opacity-60"
          >
            {busy ? "Making preview…" : "Show Preview"}
          </button>
        )}
        <button
          type="button"
          onClick={allDone ? downloadAgain : applyDpi}
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-xl bg-brand px-7 py-3.5 font-bold text-white shadow-lg shadow-brand/20 transition hover:bg-brand-dark active:scale-95 disabled:opacity-60"
        >
          {busy
            ? "Converting…"
            : allDone
              ? items.length > 1
                ? "Download ZIP again"
                : "Download again"
              : `Set ${targetDpi || "300"} DPI & Download`}
        </button>
        <button
          type="button"
          onClick={reset}
          disabled={busy}
          aria-label="Reset and start over"
          className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-bold text-slate-700 shadow-sm transition hover:bg-slate-50 active:scale-95 disabled:opacity-60"
        >
          Reset
        </button>
      </div>

      <p className="mt-4 text-xs text-slate-500">
        Tip: a DPI number alone does not add detail. If your photo has too few pixels
        for the print size you need, set the DPI first, then check the print size above
        — if it is too small, use the Image Resizer before you print or upload.
      </p>
    </section>
  );
}
