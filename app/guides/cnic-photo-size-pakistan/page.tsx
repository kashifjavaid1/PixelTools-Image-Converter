import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "CNIC Photo Size in Pakistan: 35x45mm Guide",
  description:
    "CNIC photo size in Pakistan is 35x45mm. Learn exact dimensions in inches, pixels and cm, and how to make a CNIC photo online free.",
  alternates: { canonical: "/guides/cnic-photo-size-pakistan" },
};

const FAQ: [string, string][] = [
  [
    "What is CNIC photo size in Pakistan?",
    "CNIC forms commonly ask for a 35mm x 45mm photo (about 1.38 x 1.77 inches, about 3.5 x 4.5 cm, about 413 x 531 pixels at 300 DPI). Always check the exact CNIC form instructions, because requirements can change.",
  ],
  [
    "Is CNIC photo size the same as passport photo size?",
    "In Pakistan both commonly use 35x45mm, but they are for different documents. Use the size the form asks for, and re-check official NADRA rules before you submit.",
  ],
  [
    "What is CNIC photo size in pixels?",
    "At 300 DPI, a 35x45mm CNIC photo is about 413 x 531 pixels. If the form asks for pixels, check what DPI it means, because pixel size depends on DPI.",
  ],
  [
    "What background should a CNIC photo have?",
    "Use a plain white background — a white wall in bright daylight works best. This tool does not remove a busy background, so start with a plain background.",
  ],
  [
    "Can I make a CNIC photo online free?",
    "Yes. Open the Passport Photo Maker, choose 35x45mm size, preview the crop, and download the JPG — no login, no watermark, and your photo never leaves your device.",
  ],
];

const STEPS = [
  "Open the Passport Photo Maker tool and drop your photo onto the upload area, or click to choose a file.",
  "Choose 35x45mm size (Pakistan CNIC).",
  "Preview the cropped photo and check that your face is centred, with head and shoulders visible and a plain white background.",
  "Click Download Photo to save your JPG. If the form also asks for a small file size, compress it with Compress Image to 100KB or 50KB.",
];

export default function GuidePage() {
  const pageUrl = `${SITE_URL}/guides/cnic-photo-size-pakistan`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "How to make a CNIC size photo in Pakistan",
        description: "Make a 35x45mm CNIC photo for Pakistan, in your browser.",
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
          { "@type": "ListItem", position: 3, name: "CNIC Photo Size Pakistan", item: pageUrl },
        ],
      },
    ],
  };
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <JsonLd data={schema} />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-500">
        <Link href="/" className="hover:text-brand">Home</Link> /{" "}
        <Link href="/tools" className="hover:text-brand">All Tools</Link> / Guide
      </nav>
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
        CNIC Photo Size in Pakistan
      </h1>
      <p className="mt-4 text-lg text-slate-600">
        CNIC forms ask for a 35x45mm photo. This guide shows the exact CNIC photo size in inches,
        pixels and cm, plus how to make a CNIC photo online free without login.
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Exact CNIC photo size</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
          <li><strong>Millimetres:</strong> 35mm wide x 45mm high (35x45mm)</li>
          <li><strong>Inches:</strong> about 1.38 x 1.77 inches</li>
          <li><strong>Centimetres:</strong> about 3.5 x 4.5 cm</li>
          <li><strong>Pixels at 300 DPI:</strong> about 413 x 531 pixels</li>
        </ul>
        <p className="mt-3 leading-relaxed text-slate-700">
          Always check the exact CNIC form or NADRA instructions before you submit. Requirements can
          change, and some forms also ask for a file size limit such as under 100KB or 50KB, or for a
          JPG file only. This guide gives the commonly used size, not a guarantee for every office.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Step-by-step: make a CNIC photo online</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-700">
          {STEPS.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <p className="mt-4 leading-relaxed text-slate-700">
          Take your photo in bright, even daylight in front of a plain white wall. Keep your face
          straight, eyes open, mouth closed, and the camera at eye level about 1 metre away. Do not
          use filters or beauty mode. This tool crops and sizes your photo, but it does not fix a
          blurry photo or remove a busy background.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">CNIC vs passport photo — what is different?</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          The size is commonly the same (35x45mm), but the use is different. A passport photo is for
          a passport application, a CNIC photo is for your national ID card. Use a fresh, clear photo
          for each application, and do not reuse a very old photo if the form asks for a recent one.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          If the CNIC form asks for a small file size, make the 35x45mm photo first, then compress it
          with{" "}
          <Link href="/tools/compress-image-to-100kb" className="font-semibold text-brand hover:underline">
            Compress Image to 100KB
          </Link>{" "}
          or{" "}
          <Link href="/tools/compress-image-to-50kb" className="font-semibold text-brand hover:underline">
            Compress Image to 50KB
          </Link>
          . Check the preview before you upload.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Frequently asked questions</h2>
        <div className="mt-4 divide-y divide-slate-200 rounded-2xl bg-white ring-1 ring-slate-200">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group p-4">
              <summary className="cursor-pointer font-medium">{q}</summary>
              <p className="mt-2 text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-2xl bg-brand-soft p-6">
        <h2 className="text-xl font-bold">Make your CNIC photo now</h2>
        <p className="mt-2 text-slate-700">
          Free, in your browser, no login and no upload. Your photo never leaves your device.
        </p>
        <Link
          href="/tools/passport-photo-maker"
          className="mt-4 inline-block rounded-xl bg-brand px-6 py-3 font-semibold text-white"
        >
          Passport Photo Maker →
        </Link>
        <p className="mt-3 text-sm text-slate-600">
          Also see{" "}
          <Link href="/guides/passport-photo-size-pakistan" className="font-semibold text-brand hover:underline">
            Passport Photo Size in Pakistan
          </Link>{" "}
          and{" "}
          <Link href="/guides/us-visa-photo-size" className="font-semibold text-brand hover:underline">
            US Visa Photo Size (2x2 inch)
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
