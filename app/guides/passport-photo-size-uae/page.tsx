import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const PassportPhotoMaker = dynamic(() => import("@/components/PassportPhotoMaker"), { ssr: false });

export const metadata: Metadata = {
  title: "UAE Passport, Emirates ID & Visa Photo Sizes Guide",
  description:
    "UAE photo sizes by document: passport 40x60mm, Emirates ID 35x40mm, visa 43x55mm. Exact sizes in mm, pixels and cm, plus a free maker tool.",
  alternates: { canonical: "/guides/passport-photo-size-uae" },
};

const FAQ: [string, string][] = [
  [
    "What size photo do I need for the UAE?",
    "It depends on the document. A UAE passport photo is 40x60mm, an Emirates ID photo is 35x40mm, and a UAE visa photo is 43x55mm. Do not use one size for all three — use the size your own application asks for.",
  ],
  [
    "What is UAE passport photo size?",
    "A UAE passport photo is 40mm x 60mm (4 x 6 cm, about 1.57 x 2.36 inches, about 472 x 709 pixels at 300 DPI). Always check the exact instructions on your application, because requirements can change.",
  ],
  [
    "What is Emirates ID photo size?",
    "An Emirates ID photo is 35mm x 40mm (about 1.38 x 1.57 inches, about 413 x 472 pixels at 300 DPI). It is a different size from the passport photo, so do not submit a 40x60mm photo for an Emirates ID.",
  ],
  [
    "What is UAE visa photo size?",
    "A UAE visa photo is 43mm x 55mm (about 1.69 x 2.17 inches, about 508 x 650 pixels at 300 DPI). If your visa application asks for a different size, use the size written on your application.",
  ],
  [
    "What background should a UAE photo have?",
    "Use a plain white background with even light and no shadows. A white wall in bright daylight works best. This tool does not remove a busy background, so start with a plain background.",
  ],
  [
    "What are the face rules for a UAE photo?",
    "Face the camera directly with a neutral expression, eyes open and mouth closed. Your face should be centred in the frame with head and shoulders visible. Do not wear glasses or a head covering unless the application rules allow it.",
  ],
  [
    "How recent must a UAE photo be?",
    "Use a recent photo, taken within the last 6 months, that still looks like you. Do not reuse a very old photo if the form asks for a recent one.",
  ],
  [
    "Can I make a UAE passport, Emirates ID or visa photo online free?",
    "Yes. Use the free tool on this page, choose the size for your document — Passport 40x60mm, Emirates ID 35x40mm or Visa 43x55mm — preview the crop, and download the JPG. No login, no watermark, and your photo never leaves your device.",
  ],
];

const STEPS = [
  "Open the Passport Photo Maker tool and drop your photo onto the upload area, or click to choose a file.",
  "Choose the size for your document: Passport 40x60mm for a passport, Emirates ID 35x40mm for an Emirates ID, or Visa 43x55mm for a visa.",
  "Preview the cropped photo and check that your face is centred, with head and shoulders visible and a plain white background.",
  "Click Download Photo to save your JPG. If the form also asks for a small file size, compress it with Compress Image to 100KB or 50KB.",
];

export default function GuidePage() {
  const pageUrl = `${SITE_URL}/guides/passport-photo-size-uae`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "How to make a UAE passport, Emirates ID or visa photo",
        description: "Make a 40x60mm UAE passport photo, a 35x40mm Emirates ID photo or a 43x55mm UAE visa photo, in your browser.",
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
          { "@type": "ListItem", position: 3, name: "UAE Passport, Emirates ID & Visa Photo Sizes", item: pageUrl },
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
          UAE Passport, Emirates ID &amp; Visa Photo Sizes
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          The UAE does not use one photo size for everything. A passport photo is 40x60mm, an
          Emirates ID photo is 35x40mm, and a visa photo is 43x55mm. This guide shows each size in
          inches, pixels and cm, plus how to make a UAE photo online free without login.
        </p>
        <p className="mt-3 max-w-2xl text-lg text-white/90">
          Using the wrong size is the most common reason a UAE application photo gets rejected. Pick
          the size for your document from the tables below, make it with the free tool on this page,
          and check the exact instructions on your application before you submit.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/tools/passport-photo-maker?size=passport-40x60"
            className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
          >
            Make Your UAE Photo Now →
          </Link>
          <Link
            href="/guides/passport-photo-size-saudi"
            className="inline-block rounded-xl border-2 border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            Passport Photo Size in Saudi Arabia
          </Link>
        </div>
      </header>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">UAE passport photo size: 40x60mm</h2>
        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Millimetres</p>
            <p className="mt-2 font-bold text-slate-900">40mm × 60mm</p>
            <p className="mt-1 text-sm text-slate-600">40mm wide x 60mm high (40x60mm)</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Inches</p>
            <p className="mt-2 font-bold text-slate-900">1.57 × 2.36</p>
            <p className="mt-1 text-sm text-slate-600">about 1.57 x 2.36 inches</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Centimetres</p>
            <p className="mt-2 font-bold text-slate-900">4 × 6 cm</p>
            <p className="mt-1 text-sm text-slate-600">about 4 x 6 cm</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Pixels at 300 DPI</p>
            <p className="mt-2 font-bold text-slate-900">472 × 709</p>
            <p className="mt-1 text-sm text-slate-600">about 472 x 709 pixels</p>
          </div>
        </div>
        <p className="mt-5 leading-relaxed text-slate-700">
          The UAE passport photo uses the same 40x60mm size as the Saudi passport photo. In the tool
          below, choose the Passport 40x60mm size for a UAE passport photo.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Emirates ID photo size: 35x40mm</h2>
        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Millimetres</p>
            <p className="mt-2 font-bold text-slate-900">35mm × 40mm</p>
            <p className="mt-1 text-sm text-slate-600">35mm wide x 40mm high (35x40mm)</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Inches</p>
            <p className="mt-2 font-bold text-slate-900">1.38 × 1.57</p>
            <p className="mt-1 text-sm text-slate-600">about 1.38 x 1.57 inches</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Centimetres</p>
            <p className="mt-2 font-bold text-slate-900">3.5 × 4 cm</p>
            <p className="mt-1 text-sm text-slate-600">about 3.5 x 4 cm</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Pixels at 300 DPI</p>
            <p className="mt-2 font-bold text-slate-900">413 × 472</p>
            <p className="mt-1 text-sm text-slate-600">about 413 x 472 pixels</p>
          </div>
        </div>
        <p className="mt-5 leading-relaxed text-slate-700">
          The Emirates ID photo is smaller and squarer than the passport photo. In the tool below,
          choose the Emirates ID 35x40mm size for an Emirates ID photo. Do not submit a passport
          size photo for an Emirates ID.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">UAE visa photo size: 43x55mm</h2>
        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Millimetres</p>
            <p className="mt-2 font-bold text-slate-900">43mm × 55mm</p>
            <p className="mt-1 text-sm text-slate-600">43mm wide x 55mm high (43x55mm)</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Inches</p>
            <p className="mt-2 font-bold text-slate-900">1.69 × 2.17</p>
            <p className="mt-1 text-sm text-slate-600">about 1.69 x 2.17 inches</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Centimetres</p>
            <p className="mt-2 font-bold text-slate-900">4.3 × 5.5 cm</p>
            <p className="mt-1 text-sm text-slate-600">about 4.3 x 5.5 cm</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Pixels at 300 DPI</p>
            <p className="mt-2 font-bold text-slate-900">508 × 650</p>
            <p className="mt-1 text-sm text-slate-600">about 508 x 650 pixels</p>
          </div>
        </div>
        <p className="mt-5 leading-relaxed text-slate-700">
          The UAE visa photo is 43x55mm. In the tool below, choose the Visa 43x55mm size for a visa
          photo. If your visa application asks for a different size, use the size written on your
          application.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Make your UAE photo here — free tool</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          No need to go anywhere else: the free photo maker is right here on this page. Drop
          your photo, choose the <strong>Passport 40x60mm</strong> size for a passport,{" "}
          <strong>Emirates ID 35x40mm</strong> for an Emirates ID, or{" "}
          <strong>Visa 43x55mm</strong> for a visa, adjust the crop so
          your face is centred, and download the JPG. Everything runs in your browser — your photo
          is never uploaded.
        </p>
        <div className="mt-5">
          <PassportPhotoMaker defaultSize="passport-40x60" />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Step-by-step: make a UAE photo online</h2>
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
          Take your photo in bright, even daylight in front of a plain white wall. Keep your face
          straight, eyes open, mouth closed, and the camera at eye level about 1 metre away. Do not
          use filters or beauty mode. This tool crops and sizes your photo, but it does not fix a
          blurry photo or remove a busy background.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">One size does not fit all documents</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          This is the mistake that gets UAE photos rejected most often: one photo size used for every
          document. A passport photo, an Emirates ID photo and a visa photo are three different
          sizes. Always read what your application asks for, pick that exact size in the tool, and
          check the preview before you upload.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          If the form asks for a small file size, make the photo first, then compress it
          with{" "}
          <Link href="/tools/compress-image-to-100kb" className="font-semibold text-brand">
            Compress Image to 100KB
          </Link>{" "}
          or{" "}
          <Link href="/tools/compress-image-to-50kb" className="font-semibold text-brand">
            Compress Image to 50KB
          </Link>
          . Check the preview before you upload.
        </p>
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
        <h2 className="text-2xl font-bold">Make your UAE photo now</h2>
        <p className="mt-2 text-white/90">
          Free, in your browser, no login and no upload. Your photo never leaves your device.
        </p>
        <Link
          href="/tools/passport-photo-maker?size=passport-40x60"
          className="mt-5 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
        >
          Passport Photo Maker →
        </Link>
        <p className="mt-4 text-sm text-white/90">
          Also see{" "}
          <Link href="/guides/passport-photo-size-saudi" className="font-semibold text-white">
            Passport Photo Size in Saudi Arabia
          </Link>{" "}
          and{" "}
          <Link href="/guides/passport-photo-size-pakistan" className="font-semibold text-white">
            Passport Photo Size in Pakistan
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
