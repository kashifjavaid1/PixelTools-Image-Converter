import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Passport Photo Size in Pakistan: 35x45mm, Inches, Pixels & Cm",
  description:
    "Passport photo size in Pakistan is 35x45mm (1.38x1.77 inches, 413x531 pixels, 3.5x4.5 cm). Learn exact size + how to make it online free.",
  alternates: { canonical: "/guides/passport-photo-size-pakistan" },
};

const FAQ: [string, string][] = [
  [
    "What is passport photo size in Pakistan?",
    "Pakistan passport photo size is 35mm wide x 45mm high (35x45mm). That is about 1.38 x 1.77 inches, about 3.5 x 4.5 cm, and about 413 x 531 pixels at 300 DPI. Always re-check the official NADRA / passport office rules before you submit, because requirements can change.",
  ],
  [
    "What is passport photo size in inches in Pakistan?",
    "Passport photo size in inches in Pakistan is about 1.38 inches wide x 1.77 inches high (35x45mm). If a form asks for inches, use these values.",
  ],
  [
    "What is passport photo size in pixels?",
    "At 300 DPI, passport photo size in pixels is about 413 x 531 pixels for a 35x45mm photo. At 150 DPI it is about 207 x 266 pixels. Always check what DPI or pixel size the form asks for, because pixel size depends on DPI.",
  ],
  [
    "What is passport photo size in cm?",
    "Passport photo size in cm is about 3.5 cm wide x 4.5 cm high (35x45mm).",
  ],
  [
    "Is Pakistan passport photo size the same as CNIC photo size?",
    "CNIC forms commonly ask for the same 35x45mm size, but always check the exact CNIC form instructions. See our CNIC photo size guide for details.",
  ],
];

const STEPS = [
  "Open the Passport Photo Maker tool and drop your photo onto the upload area, or click to choose a file.",
  "Choose Pakistan Passport (35x45mm) size.",
  "Preview the cropped photo and check that your face is centred, with head and shoulders visible and a plain white background.",
  "Click Download Photo to save your JPG, then upload that file to the form or print it.",
];

export default function GuidePage() {
  const pageUrl = `${SITE_URL}/guides/passport-photo-size-pakistan`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "How to make a passport size photo in Pakistan",
        description: "Make a 35x45mm passport photo for Pakistan, in your browser.",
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
          { "@type": "ListItem", position: 3, name: "Passport Photo Size Pakistan", item: pageUrl },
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
        Passport Photo Size in Pakistan
      </h1>
      <p className="mt-4 text-lg text-slate-600">
        Pakistan passport photo size is 35x45mm. This guide shows the exact size in inches, pixels and
        cm, plus how to make a passport photo size photo online free in seconds — without going to a studio.
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Exact size — mm, inches, cm, pixels</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          If a form asks for passport photo size in Pakistan, use this one size in every unit:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
          <li><strong>Millimetres:</strong> 35mm wide x 45mm high (35x45mm)</li>
          <li><strong>Inches:</strong> about 1.38 x 1.77 inches</li>
          <li><strong>Centimetres:</strong> about 3.5 x 4.5 cm</li>
          <li><strong>Pixels at 300 DPI:</strong> about 413 x 531 pixels</li>
          <li><strong>Ratio:</strong> about 7:9 (taller than wide)</li>
        </ul>
        <p className="mt-3 leading-relaxed text-slate-700">
          Pixel size depends on DPI. A form that asks for passport photo size in pixels usually means
          300 DPI, which gives 413 x 531 pixels. If the form asks for a different DPI, the pixel numbers
          change even though the physical size stays 35x45mm. Always read what the form asks for.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Always re-check the official NADRA / passport office rules before you submit, because
          requirements can change. This guide gives the commonly used size, not a guarantee that every
          office will accept it without checking.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Step-by-step: make a 35x45mm photo online</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-700">
          {STEPS.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <p className="mt-4 leading-relaxed text-slate-700">
          Take your photo in bright, even daylight in front of a plain white wall. Keep your face
          straight, eyes open, mouth closed, and the camera at eye level about 1 metre away. This tool
          crops and sizes your photo, but it does not remove a busy background — a plain white wall
          gives a white background.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Common mistakes</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
          <li>Using a 2x2 inch (51x51mm) photo for a Pakistan passport form — that is the US visa size, not the Pakistan size.</li>
          <li>Uploading a photo with a coloured or busy background. Use a plain white wall.</li>
          <li>Using filters, beauty mode or heavy editing. Keep the photo natural and sharp.</li>
          <li>Uploading a blurry or dark photo and hoping the tool will fix it. Start with a clear photo.</li>
          <li>Forgetting file size: if the form also asks for under 50KB or 100KB, make the photo here first, then use Compress Image to 50KB or 100KB.</li>
        </ul>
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
        <h2 className="text-xl font-bold">Make your 35x45mm passport photo now</h2>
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
          Need a different size? See{" "}
          <Link href="/guides/us-visa-photo-size" className="font-semibold text-brand hover:underline">
            US Visa Photo Size (2x2 inch)
          </Link>{" "}
          or{" "}
          <Link href="/guides/cnic-photo-size-pakistan" className="font-semibold text-brand hover:underline">
            CNIC Photo Size in Pakistan
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
