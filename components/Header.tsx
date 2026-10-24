"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { TOOLS, type Tool } from "@/lib/tools";
import ToolIcon from "./ToolIcon";

// Desktop shows the main tools; the mobile menu and /tools list all of them.
interface MenuGroup { title: string; tools: Tool[] }
interface Menu { label: string; align: "center" | "right"; groups: MenuGroup[] }

const MENU: Menu[] = [
  {
    label: "Image Tools",
    align: "center",
    groups: [
      { title: "Compress", tools: TOOLS.filter((t) => t.category === "Compress") },
      { title: "Resize", tools: TOOLS.filter((t) => t.category === "Resize") },
      { title: "Photo Tools", tools: TOOLS.filter((t) => t.category === "Photo") },
    ],
  },
  {
    label: "Converters",
    align: "right",
    groups: [
      { title: "Image Converters", tools: TOOLS.filter((t) => t.category === "Convert" && !t.slug.endsWith("-to-pdf")).slice(0, 3) },
      { title: "More Converters", tools: TOOLS.filter((t) => t.category === "Convert" && !t.slug.endsWith("-to-pdf")).slice(3) },
      { title: "PDF Makers", tools: TOOLS.filter((t) => t.category === "Convert" && t.slug.endsWith("-to-pdf")) },
    ],
  },
];

const CAT_ORDER = ["Compress", "Resize", "Photo", "Convert"] as const;


export default function Header() {
  const [open, setOpen] = useState(false);
  const [closedMenu, setClosedMenu] = useState<string | null>(null);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl transition-all">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Custom Purpose-Driven Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 border border-slate-800 shadow-inner group-hover:border-cyan-500/50 transition-all duration-300">
            {/* Backlight Glow */}
            <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 opacity-25 blur-md group-hover:opacity-75 transition duration-300"></div>

            {/* Image + Conversion Sync Icon */}
            <svg
              className="relative h-6 w-6 text-cyan-400 transition-transform duration-300 group-hover:rotate-180"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Outer Circular Conversion Arrows */}
              <path
                d="M4 12a8 8 0 0 1 13.66-5.66M20 12a8 8 0 0 1-13.66 5.66"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <polyline
                points="18 3 18 7 14 7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polyline
                points="6 21 6 17 10 17"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Inner Photo Frame Symbol */}
              <rect
                x="8.5"
                y="8.5"
                width="7"
                height="7"
                rx="1.5"
                className="fill-cyan-500/20 stroke-cyan-400"
                strokeWidth="1.2"
              />
              <circle cx="10.5" cy="10.5" r="0.75" className="fill-cyan-300" />
              <path
                d="M15.5 13.5l-2-2-3 3"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tight text-white leading-none">
              Pixel<span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-400 bg-clip-text text-transparent">Tools</span>
            </span>
            <span className="text-[10px] font-bold tracking-widest uppercase text-cyan-400/80 mt-0.5">Image Converter</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 ${
              pathname === "/"
                ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/30 shadow-sm shadow-cyan-500/10"
                : "border-transparent text-slate-400 hover:text-white hover:bg-slate-900"
            }`}
          >
            Home
          </Link>

          {MENU.map((m) => {
            const active = m.groups.some((g) => g.tools.some((t) => pathname === `/tools/${t.slug}`));
            return (
              <div key={m.label} className="group relative" onMouseLeave={() => setClosedMenu(null)}>
                <button
                  type="button"
                  aria-haspopup="true"
                  className={`flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                    active
                      ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/30 shadow-sm shadow-cyan-500/10"
                      : "border-transparent text-slate-400 hover:text-white hover:bg-slate-900"
                  }`}
                >
                  {m.label}
                  <svg className="h-3 w-3 transition-transform duration-200 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {closedMenu !== m.label && (
                <div
                  className={`invisible absolute top-full z-50 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 ${
                    m.align === "right" ? "left-1/2 w-[40rem] -translate-x-[58%]" : "left-1/2 w-[40rem] -translate-x-1/2"
                  }`}
                >
                  <div className="overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-2xl shadow-black/60">
                    <div className={m.groups.length === 3 ? "grid grid-cols-3 gap-6" : "grid grid-cols-2 gap-6"}>
                      {m.groups.map((g) => (
                        <div key={g.title}>
                          <p className="text-[10px] font-black uppercase tracking-widest text-cyan-400/80">{g.title}</p>
                          <ul className="mt-3 space-y-0.5">
                            {g.tools.map((t) => (
                              <li key={t.slug}>
                                <Link
                                  href={`/tools/${t.slug}`}
                                  onClick={() => setClosedMenu(m.label)}
                                  className={`flex items-center gap-3 rounded-xl px-2 py-2 transition hover:bg-slate-800/80 ${
                                    pathname === `/tools/${t.slug}` ? "bg-cyan-500/10" : ""
                                  }`}
                                >
                                  <span className="shrink-0 [&>*]:origin-left [&>*]:scale-[0.82]">
                                    <ToolIcon tool={t} />
                                  </span>
                                  <span className="text-[13px] font-semibold leading-tight text-slate-200">{t.name}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <Link href="/tools" onClick={() => setClosedMenu(m.label)} className="mt-5 block border-t border-slate-800 pt-4 text-center text-xs font-bold text-cyan-400 transition hover:text-cyan-300">
                      View all {TOOLS.length} tools →
                    </Link>
                  </div>
                </div>
                )}
              </div>
            );
          })}

          <Link
            href="/guides"
            className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 ${
              pathname === "/guides" || pathname.startsWith("/guides/")
                ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/30 shadow-sm shadow-cyan-500/10"
                : "border-transparent text-slate-400 hover:text-white hover:bg-slate-900"
            }`}
          >
            Guides
          </Link>

          <Link
            href="/tools"
            className="ml-3 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-cyan-500/25 transition-all duration-200 hover:brightness-110 hover:shadow-cyan-500/40 active:scale-95"
          >
            <span>All Tools</span>
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="rounded-xl border border-slate-800 p-2 text-slate-400 hover:text-white hover:bg-slate-900 lg:hidden"
          aria-expanded={open}
          aria-controls="mnav"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mnav" aria-label="Mobile" className="max-h-[75vh] overflow-y-auto border-t border-slate-800 bg-slate-950 p-4 lg:hidden">
          <Link href="/" onClick={() => setOpen(false)} className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-300 hover:bg-slate-900 hover:text-cyan-400">
            Home
          </Link>
          {CAT_ORDER.map((cat) => (
            <div key={cat} className="mt-3">
              <p className="px-4 text-[10px] font-black uppercase tracking-widest text-cyan-400/70">
                {cat === "Photo" ? "Photo Tools" : cat === "Convert" ? "Converters" : cat}
              </p>
              <div className="mt-1 flex flex-col gap-1">
                {TOOLS.filter((t) => t.category === cat).map((t) => (
                  <Link
                    key={t.slug}
                    href={`/tools/${t.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-300 hover:bg-slate-900 hover:text-cyan-400"
                  >
                    <span className="shrink-0 [&>*]:origin-left [&>*]:scale-[0.82]">
                      <ToolIcon tool={t} />
                    </span>
                    {t.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <Link
            href="/tools"
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3 text-center text-sm font-bold text-white shadow-md shadow-cyan-500/20"
          >
            All Tools
          </Link>
        </nav>
      )}
    </header>
  );
}