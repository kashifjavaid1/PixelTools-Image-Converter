import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "WebP to JXL: What Is JXL and Should You Use It?",
  description:
    "WebP to JXL explained: what JPEG XL is, why most apps do not support it yet, and why WebP to JPG is still the safe choice today.",
  alternates: { canonical: "/guides/webp-to-jxl-what-is-jxl-should-you-use-it" },
};

const FAQ: [string, string][] = [
  [
    "What is JXL (JPEG XL)?",
    "JXL is a newer image format designed to replace JPG. It can compress better than JPG and WebP and supports transparency and high quality. It is promising, but most phones, editors and forms do not support it yet.",
  ],
  [
    "Can I convert WebP to JXL on PixelTools?",
    "Not yet. Because most apps cannot open JXL files, converting to JXL would make your file harder to use. For compatibility today, convert WebP to JPG or WebP to PNG instead.",
  ],
  [
    "Is JXL better than WebP?",
    "On paper, JXL can compress better than WebP at the same quality. In practice, WebP works almost everywhere today, while JXL does not. Until support improves, WebP and JPG are the safe choices.",
  ],
  [
    "What should I use instead of JXL today?",
    "Use JPG for photos you need to share or upload. Use PNG if you need transparency or lossless quality. Use WebP if you need the smallest file for a website that supports it.",
  ],
];

export default function GuidePage() {
  const pageUrl = `${SITE_URL}/guides/webp-to-jxl-what-is-jxl-should-you-use-it`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
          { "@type": "ListItem", position: 3, name: "WebP to JXL", item: pageUrl },
        ],
      },
    ],
  };
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <JsonLd data={schema} />
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">
        <Link href="/" className="rounded-full bg-slate-100 px-3 py-1 hover:text-brand">Home</Link>
        <span>/</span>
        <Link href="/tools" className="rounded-full bg-slate-100 px-3 py-1 hover:text-brand">All Tools</Link>
        <span>/</span>
        <span className="rounded-full bg-slate-100 px-3 py-1">Guide</span>
      </nav>

      <header className="rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 p-8 text-white shadow-xl sm:p-10">
        <span className="inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-semibold">
          Free Guide
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
          WebP to JXL: What Is JXL and Should You Use It?
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          People search for “WebP to JXL” because they heard JXL is the next format after WebP. This guide
          explains what JXL really is, why converting to JXL today is usually a mistake, and what to use instead.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/tools/webp-to-jpg"
            className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
          >
            Convert WebP to JPG →
          </Link>
          <Link
            href="/tools/webp-to-png"
            className="inline-block rounded-xl border-2 border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            WebP to PNG
          </Link>
        </div>
      </header>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">What is JXL?</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          JXL stands for JPEG XL. It is a newer image format designed to replace JPG. It can store photos at
          high quality in smaller files than JPG, and it supports transparency like PNG. On paper, it is better
          than both JPG and WebP.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The problem is support. Most phones, photo editors, chat apps and upload forms cannot open JXL files
          yet. A file that no one can open is not useful, no matter how good its compression is. That is why
          PixelTools does not offer a WebP to JXL converter yet — it would make your files harder to use, not easier.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">What to use instead of JXL today</h2>
        <div className="mt-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
          <ul className="list-disc space-y-2 pl-5 text-slate-700">
            <li><strong>JPG</strong> — for photos you need to share, upload or print. Opens almost everywhere.</li>
            <li><strong>PNG</strong> — for transparency, logos, screenshots and lossless quality. Files are larger for photos.</li>
            <li><strong>WebP</strong> — for the smallest file on a website that supports it. Good for web, bad for forms that only accept JPG/PNG.</li>
            <li><strong>JXL</strong> — wait until your apps and forms support it. Do not convert important photos to a format you cannot open.</li>
          </ul>
          <p className="mt-4 leading-relaxed text-slate-700">
            If you ended up with a WebP file that will not open or upload, the fix today is not JXL — it is JPG.
            Convert WebP to JPG with the tool below, and your file will work in almost every app and form.
          </p>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Frequently asked questions</h2>
        <div className="mt-4 divide-y divide-slate-200 rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group p-5">
              <summary className="cursor-pointer font-medium">{q}</summary>
              <p className="mt-2 text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 p-8 text-white shadow-xl sm:p-10">
        <h2 className="text-2xl font-bold">Convert WebP to JPG instead — works everywhere today</h2>
        <p className="mt-2 text-white/90">
          Free, in your browser, no upload and no sign-up. Your photo never leaves your device.
        </p>
        <Link
          href="/tools/webp-to-jpg"
          className="mt-5 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
        >
          WebP to JPG Converter →
        </Link>
        <p className="mt-4 text-sm text-white/90">
          Need transparency? Try{" "}
          <Link href="/tools/webp-to-png" className="font-semibold text-white">
            WebP to PNG
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
