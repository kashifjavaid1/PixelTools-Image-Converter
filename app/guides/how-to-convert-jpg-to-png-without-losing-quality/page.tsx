import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "How to Convert JPG to PNG Without Losing Quality",
  description:
    "Convert JPG to PNG without losing quality. Learn what conversion keeps, what it cannot fix, and when PNG is the right choice.",
  alternates: { canonical: "/guides/how-to-convert-jpg-to-png-without-losing-quality" },
};

const FAQ: [string, string][] = [
  [
    "Will converting JPG to PNG improve quality?",
    "No. It will look the same. PNG stops further quality loss, but it cannot restore detail the JPG already lost when it was first saved.",
  ],
  [
    "Why is my PNG bigger than my JPG?",
    "PNG stores image data without lossy compression, so files are often larger, especially for photos. Convert to PNG for editing or sharp graphics — not for a smaller file.",
  ],
  [
    "Can I make the background transparent by converting to PNG?",
    "No. A JPG has no transparency, so the PNG keeps the same solid background. You need a background-removal tool first, then save as PNG to keep transparency.",
  ],
  [
    "When should I use PNG instead of JPG?",
    "Use PNG for logos, icons, screenshots, diagrams and images with sharp text or flat colours. For photos you only need to share, JPG or WebP gives a much smaller file with no visible difference.",
  ],
];

const STEPS = [
  "Open the JPG to PNG tool and drop your JPG photo onto the upload area, or click to choose a file.",
  "Wait a moment while it converts. The tool does not re-compress the image, so it does not lose more quality.",
  "Check the file size — PNG files are often larger than the original JPG, especially for photos.",
  "Click Download to save your PNG, and keep your original JPG as a backup.",
];

export default function GuidePage() {
  const pageUrl = `${SITE_URL}/guides/how-to-convert-jpg-to-png-without-losing-quality`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "How to convert JPG to PNG without losing quality",
        description: "Convert a JPG to PNG without losing more quality, in your browser.",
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
          { "@type": "ListItem", position: 3, name: "JPG to PNG Without Losing Quality", item: pageUrl },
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
          How to Convert JPG to PNG Without Losing Quality
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          People search for “convert JPG to PNG without losing quality” because they want a PNG that looks
          exactly like their JPG — no blur, no new artefacts. The good news: converting JPG to PNG does not
          lose more quality. The honest limit: it cannot restore detail the JPG already lost.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/tools/jpg-to-png"
            className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
          >
            Convert JPG to PNG Now →
          </Link>
          <Link
            href="/tools/jpg-to-webp"
            className="inline-block rounded-xl border-2 border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            JPG to WebP
          </Link>
        </div>
      </header>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">What “without losing quality” really means</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          JPG is lossy: when a photo is first saved as JPG, some detail is thrown away to make the file
          small. That detail is gone. PNG is lossless: once you convert to PNG, saving again does not throw
          away more detail. So converting JPG to PNG preserves what you have — it does not improve it.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Convert from the sharpest JPG you have. Do not convert the same file back and forth between JPG
          and PNG — each JPG save loses a little more. Convert once, then edit the PNG if you need to.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Step-by-step: JPG to PNG</h2>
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
          If the PNG is too large to upload, that is normal — PNG files are often larger than JPG files for
          photos. If you need a smaller file, use{" "}
          <Link href="/tools/image-compressor" className="font-semibold text-brand">
            Image Compressor
          </Link>{" "}
          or{" "}
          <Link href="/tools/jpg-to-webp" className="font-semibold text-brand">
            JPG to WebP
          </Link>{" "}
          instead. Only use PNG when you need lossless quality or sharp edges.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">When PNG is the right choice</h2>
        <div className="mt-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
          <ul className="list-disc space-y-2 pl-5 text-slate-700">
            <li>Logos, icons, diagrams and screenshots with sharp text or flat colours.</li>
            <li>Images you will edit further — PNG will not lose more quality when saved again.</li>
            <li>Images that need transparency — but only if the original already had it. Converting a JPG does not create transparency.</li>
            <li>Do not use PNG just to make a photo smaller. For photos, JPG or WebP is smaller with no visible difference.</li>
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
        <h2 className="text-2xl font-bold">Convert JPG to PNG now</h2>
        <p className="mt-2 text-white/90">
          Free, in your browser, no upload and no sign-up. Your photo never leaves your device.
        </p>
        <Link
          href="/tools/jpg-to-png"
          className="mt-5 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
        >
          JPG to PNG Converter →
        </Link>
        <p className="mt-4 text-sm text-white/90">
          Need a smaller file instead? Try{" "}
          <Link href="/tools/image-compressor" className="font-semibold text-white">
            Image Compressor
          </Link>{" "}
          or{" "}
          <Link href="/tools/jpg-to-webp" className="font-semibold text-white">
            JPG to WebP
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
