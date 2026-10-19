import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "How to Resize a Photo for Passport & Job Applications",
  description:
    "Resize a photo to the exact size for passport, ID and job applications. Learn dimensions, file size and common mistakes.",
  alternates: { canonical: "/guides/how-to-resize-photo-for-passport-job" },
};

const FAQ: [string, string][] = [
  [
    "What size should a passport photo be?",
    "It depends on the country and the form. Many ask for 35mm × 45mm (about 413 × 531 pixels at 300 DPI) or 2 × 2 inches. Always check the exact requirement on the form itself — do not guess, because a wrong size is a common reason for rejection.",
  ],
  [
    "Is resizing the same as compressing?",
    "No. Resizing changes the width and height in pixels. Compressing changes the file size in KB without necessarily changing the dimensions. A form can ask for one, the other or both — check which one it asks for.",
  ],
  [
    "Will resizing make my photo blurry?",
    "Making a photo smaller is usually safe. Making a small photo much larger will make it blurry, because the tool cannot add detail that was not there. Start with the largest, sharpest original you have.",
  ],
  [
    "What file format should I upload?",
    "Most forms want JPG. If your photo is PNG, convert it to JPG first, then resize it. Keep a white or light background unless the form says otherwise.",
  ],
];

const STEPS = [
  "Read the form carefully and note the exact width and height in pixels (or mm/inches), the file format and the maximum file size.",
  "Open the Image Resizer, upload your sharpest original photo, and enter the exact width and height.",
  "Preview the result. Check that the face is centred, the background is plain, and nothing important is cut off.",
  "Download the resized photo. If the file is still over the size limit, compress it to 50KB or 100KB afterwards.",
];

export default function GuidePage() {
  const pageUrl = `${SITE_URL}/guides/how-to-resize-photo-for-passport-job`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "How to resize a photo for passport and job applications",
        description: "Resize a photo to the exact dimensions and file size a form asks for.",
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
          { "@type": "ListItem", position: 3, name: "Resize for Passport & Jobs", item: pageUrl },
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
          How to Resize a Photo for Passport &amp; Job Applications
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          Passport and job forms often ask for an exact photo size. This guide shows how to get the
          dimensions and file size right — and avoid the mistakes that get photos rejected.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/tools/image-resizer"
            className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
          >
            Resize Photo Now →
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
        <h2 className="text-2xl font-bold">First: read the requirement, not just the size</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Most rejections are not about the photo itself, but about not matching the requirement. A
          form can ask for up to four things at once: a width and height in pixels or mm, a file
          format (usually JPG), a maximum file size (for example 50KB or 100KB), and a background
          colour (usually white or light). Write all four down before you start. If the form gives
          dimensions in mm, convert them to pixels at the DPI it asks for — or use the resizer&apos;s
          preset if it matches.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Do not crop your face too tightly. Passport and ID photos usually need the full head and
          shoulders, with the face centred and looking at the camera. If you crop first and then
          resize, you can lose the framing the form expects. Resize first, check the preview, then
          crop only if the form asks for it.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Step-by-step: resize your photo</h2>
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
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Dimensions vs file size — do not confuse them</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          A photo can be the right dimensions but still too large in KB, or the right file size but
          the wrong dimensions. They are two separate controls. Resize for dimensions first. Then,
          if the file is over the limit, compress it. For example, resize to the exact pixels the
          form wants, then use{" "}
          <Link href="/tools/compress-image-to-50kb" className="font-semibold text-brand">
            Compress Image to 50KB
          </Link>{" "}
          or{" "}
          <Link href="/tools/compress-image-to-100kb" className="font-semibold text-brand">
            100KB
          </Link>{" "}
          to hit the size limit without changing the dimensions more than necessary.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Common mistakes that get photos rejected</h2>
        <div className="mt-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
          <ul className="list-disc space-y-2 pl-5 text-slate-700">
            <li>Using a screenshot or a cropped WhatsApp photo instead of the original — the quality is already too low.</li>
            <li>Stretching the photo to fit a ratio instead of resizing with the correct proportions.</li>
            <li>A busy or dark background when the form asks for white or light.</li>
            <li>Shadows, glare from glasses, or a tilted head.</li>
            <li>Uploading a PNG when the form only accepts JPG.</li>
            <li>Compressing a blurry photo and hoping it becomes sharp — it will not.</li>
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
        <h2 className="text-2xl font-bold">Resize your photo now</h2>
        <p className="mt-2 text-white/90">
          Set the exact width and height in your browser. No upload, no sign-up, free.
        </p>
        <Link
          href="/tools/image-resizer"
          className="mt-5 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
        >
          Open Image Resizer →
        </Link>
        <p className="mt-4 text-sm text-white/90">
          File still too large? Compress it to{" "}
          <Link href="/tools/compress-image-to-50kb" className="font-semibold text-white">
            50KB
          </Link>{" "}
          or{" "}
          <Link href="/tools/compress-image-to-100kb" className="font-semibold text-white">
            100KB
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
