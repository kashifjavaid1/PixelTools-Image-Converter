import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "How to Compress an Image Without Losing Quality",
  description:
    "Compress an image without losing visible quality. Learn the right quality setting, when to resize first, and when to stop.",
  alternates: { canonical: "/guides/how-to-compress-image-without-losing-quality" },
};

const FAQ: [string, string][] = [
  [
    "What quality setting should I use?",
    "Start around 80%. For most photos, 70-80% looks the same as the original but is much smaller. Go below 60% only if you must hit a small file size and can accept visible softening.",
  ],
  [
    "Does compressing always lose quality?",
    "JPG and WebP use lossy compression, so some detail is simplified. At moderate settings the change is hard to see. PNG is lossless, but PNG files are usually larger for photos.",
  ],
  [
    "Should I resize before compressing?",
    "Yes, if the photo is very large in pixels. A 4000-pixel-wide photo does not need to stay that large for a small upload. Resize first with the Image Resizer, then compress — you will get a smaller file with better quality than compressing alone.",
  ],
  [
    "Why did my compressed file get bigger?",
    "Files that are already well optimized can grow slightly when saved again. If that happens, try a lower quality setting or keep your original.",
  ],
];

const STEPS = [
  "Open the Image Compressor tool and drop your JPG, PNG or WebP photo onto the upload area.",
  "Set quality to around 80% and check the preview. Compare it with the original.",
  "Lower quality step by step only until you can see a difference — then go one step back up.",
  "Check the new file size, then click Download Image to save the compressed file.",
];

export default function GuidePage() {
  const pageUrl = `${SITE_URL}/guides/how-to-compress-image-without-losing-quality`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "How to compress an image without losing quality",
        description: "Compress an image without losing visible quality, in your browser.",
        step: STEPS.map((s, i) => ({ "@type": "HowToStep", position: i + 1, text: s })),
      },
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
          { "@type": "ListItem", position: 3, name: "Compress Without Losing Quality", item: pageUrl },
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
          How to Compress an Image Without Losing Quality
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          “Compress image” is the most common search on this site — but most people compress too much and end
          up with a blurry photo. This guide shows how to shrink a photo without losing visible quality.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/tools/image-compressor"
            className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
          >
            Compress Image Now →
          </Link>
          <Link
            href="/tools/compress-image-to-50kb"
            className="inline-block rounded-xl border-2 border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            Compress to 50KB
          </Link>
        </div>
      </header>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">The rule: compress only as much as you need</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Every JPG or WebP save simplifies the picture a little. At 80% quality, most photos look the same
          as the original. At 40%, you will see softness, blocky areas and fuzzy text. The right setting is
          the highest quality that still gives you the file size you need — not the lowest quality the tool
          allows.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Always check the preview at full size before downloading. If text looks fuzzy or faces look soft,
          go one step back up in quality. A slightly larger file that looks good is better than a tiny file
          that looks broken.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Step-by-step: compress without visible loss</h2>
        <div className="mt-5 space-y-4">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-lg font-bold text-white">
                {i + 1}
              </span>
              <p className="leading-relaxed text-slate-700">{s}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 leading-relaxed text-slate-700">
          If a form asks for an exact file size — for example, under 50KB — do not guess. Use a target-size
          tool:{" "}
          <Link href="/tools/compress-image-to-50kb" className="font-semibold text-brand">
            Compress Image to 50KB
          </Link>
          ,{" "}
          <Link href="/tools/compress-image-to-100kb" className="font-semibold text-brand">
            Compress Image to 100KB
          </Link>{" "}
          or{" "}
          <Link href="/tools/compress-image-to-200kb" className="font-semibold text-brand">
            Compress Image to 200KB
          </Link>
          . Those tools find the best quality that still fits under the limit.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Three mistakes that ruin quality</h2>
        <div className="mt-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
          <ul className="list-disc space-y-2 pl-5 text-slate-700">
            <li>Compressing the same photo again and again. Each JPG save loses a little more. Compress once from the original.</li>
            <li>Compressing a dark or blurry original and expecting it to become sharp. Start with a clean, bright photo.</li>
            <li>Compressing when you actually need to resize. If the photo is 4000 pixels wide, resize first — see the Pixel Reducer guide — then compress.</li>
          </ul>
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
        <h2 className="text-2xl font-bold">Compress your image now</h2>
        <p className="mt-2 text-white/90">
          Free, in your browser, no upload and no sign-up. Your photo never leaves your device.
        </p>
        <Link
          href="/tools/image-compressor"
          className="mt-5 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
        >
          Image Compressor →
        </Link>
        <p className="mt-4 text-sm text-white/90">
          Need an exact size? Try{" "}
          <Link href="/tools/compress-image-to-50kb" className="font-semibold text-white">
            Compress Image to 50KB
          </Link>{" "}
          or resize first with the{" "}
          <Link href="/tools/image-resizer" className="font-semibold text-white">
            Image Resizer
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
