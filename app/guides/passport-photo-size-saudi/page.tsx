import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const PassportPhotoMaker = dynamic(() => import("@/components/PassportPhotoMaker"), { ssr: false });

export const metadata: Metadata = {
  title: "Saudi Passport Photo Size: 40x60mm (4x6cm) Guide",
  description:
    "Saudi passport photo size is 40x60mm (4x6cm, 472x709 pixels) with a plain white background. Exact size plus a free maker tool.",
  alternates: { canonical: "/guides/passport-photo-size-saudi" },
};

const FAQ: [string, string][] = [
  [
    "What is Saudi passport photo size?",
    "A Saudi passport photo is 40mm x 60mm (4 x 6 cm, about 1.57 x 2.36 inches, about 472 x 709 pixels at 300 DPI). Always check the exact instructions on your application, because requirements can change.",
  ],
  [
    "What is Saudi passport photo size in pixels?",
    "At 300 DPI, a 40x60mm photo is about 472 x 709 pixels. If the form asks for pixels, check what DPI it means, because pixel size depends on DPI.",
  ],
  [
    "What is Saudi passport photo size in inches?",
    "A 40x60mm photo is about 1.57 x 2.36 inches. That is the same as 4 x 6 cm, which is why the size is also written as 4x6cm.",
  ],
  [
    "What background should a Saudi passport photo have?",
    "Use a plain white background with even light and no shadows. A white wall in bright daylight works best. This tool does not remove a busy background, so start with a plain background.",
  ],
  [
    "What are the face rules for a Saudi passport photo?",
    "Face the camera directly with a neutral expression, eyes open and mouth closed. The head height is about 38mm with about 6mm of space above the head. Do not wear glasses or a head covering unless the application rules allow it.",
  ],
  [
    "How recent must a Saudi passport photo be?",
    "Use a recent photo, taken within the last 6 months, that still looks like you. Do not reuse a very old photo if the form asks for a recent one.",
  ],
  [
    "What if the Saudi form also asks for a small file size?",
    "Make the photo first, then compress it with Compress Image to 100KB or 50KB if the form asks for a KB limit. Check the preview before you upload.",
  ],
  [
    "Can I make a Saudi passport photo online free?",
    "Yes. Use the free tool on this page, choose the Passport 40x60mm size, preview the crop, and download the JPG — no login, no watermark, and your photo never leaves your device.",
  ],
];

const STEPS = [
  "Open the Passport Photo Maker tool and drop your photo onto the upload area, or click to choose a file.",
  "Choose Passport 40x60mm for a Saudi passport photo.",
  "Preview the cropped photo and check that your face is centred, with head and shoulders visible and a plain white background.",
  "Click Download Photo to save your JPG. If the form also asks for a small file size, compress it with Compress Image to 100KB or 50KB.",
];

export default function GuidePage() {
  const pageUrl = `${SITE_URL}/guides/passport-photo-size-saudi`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "How to make a Saudi passport photo",
        description: "Make a 40x60mm Saudi passport photo, in your browser.",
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
          { "@type": "ListItem", position: 3, name: "Saudi Passport Photo Size", item: pageUrl },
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
          Saudi Passport Photo Size: 40x60mm
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          Saudi Arabia asks for a 40x60mm passport photo with a plain white background. This guide
          shows the exact size in inches, pixels and cm, plus how to make a Saudi photo online free
          without login.
        </p>
        <p className="mt-3 max-w-2xl text-lg text-white/90">
          Do not use the common 35x45mm size for a Saudi passport photo. The Saudi size is larger:
          40mm wide and 60mm high, which is 4x6cm. The size table below covers it exactly, so you
          can make the right photo the first time.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/tools/passport-photo-maker?size=passport-40x60"
            className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
          >
            Make Your Saudi Photo Now →
          </Link>
          <Link
            href="/guides/passport-photo-size-uae"
            className="inline-block rounded-xl border-2 border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            Passport Photo Size in UAE
          </Link>
        </div>
      </header>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Exact Saudi passport photo size</h2>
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
          Always check the exact passport application instructions before you submit. Requirements can
          change, and some forms also ask for a file size limit such as under 100KB or 50KB, or for a
          JPG file only. This guide gives the commonly used size, not a guarantee for every office.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Make your Saudi photo here — free tool</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          No need to go anywhere else: the free photo maker is right here on this page. Drop
          your photo, choose the <strong>Passport 40x60mm</strong> size, adjust the crop so
          your face is centred, and download the JPG. Everything runs in your browser — your photo
          is never uploaded.
        </p>
        <div className="mt-5">
          <PassportPhotoMaker defaultSize="passport-40x60" />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Step-by-step: make a Saudi photo online</h2>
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
        <h2 className="text-2xl font-bold">Saudi passport photo rules</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          The background must be plain white, the expression neutral, and the photo recent. The head
          height is about 38mm with about 6mm of space above the head, so do not crop the top of the
          head off. Use a fresh, clear photo for the application, and do not reuse a very old photo
          if the form asks for a recent one.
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
        <h2 className="text-2xl font-bold">Make your Saudi photo now</h2>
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
          <Link href="/guides/passport-photo-size-uae" className="font-semibold text-white">
            Passport Photo Size in UAE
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
