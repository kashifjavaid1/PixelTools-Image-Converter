import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const PassportPhotoMaker = dynamic(() => import("@/components/PassportPhotoMaker"), { ssr: false });

export const metadata: Metadata = {
  title: "US Visa Photo Size: 2x2 Inch (51x51mm) Guide",
  description:
    "US visa photo size is 2x2 inch (51x51mm, 600x600 pixels). Learn exact size, background rules, and how to make a 2x2 photo online free.",
  alternates: { canonical: "/guides/us-visa-photo-size" },
};

const FAQ: [string, string][] = [
  [
    "What is US visa photo size?",
    "US visa photo size is 2 x 2 inches (51 x 51mm, 5.1 x 5.1 cm, about 600 x 600 pixels at 300 DPI). It is square, with a plain white background, full face and front view. Always check the exact embassy / application instructions, because rules can change.",
  ],
  [
    "What is 2x2 photo size in mm and cm?",
    "2x2 inch is 51 x 51mm, which is 5.1 x 5.1 cm.",
  ],
  [
    "What is 2x2 photo size in pixels?",
    "At 300 DPI, a 2x2 inch photo is about 600 x 600 pixels. If the form asks for pixels, check what DPI it means.",
  ],
  [
    "Can I make a 2x2 picture online?",
    "Yes. You can make a 2x2 picture online here — open the Passport Photo Maker, choose US Visa (2x2 inch), preview the crop, and download the JPG. No login and no app is needed.",
  ],
  [
    "What background should a US visa photo have?",
    "A plain white background. Take your photo in front of a plain white wall in bright daylight. This tool does not remove a busy background.",
  ],
];

const STEPS = [
  "Open the Passport Photo Maker tool and drop your photo onto the upload area, or click to choose a file.",
  "Choose US Visa (2x2 inch) size.",
  "Preview the square crop and check that your face is centred, with head and shoulders visible and a plain white background.",
  "Click Download Photo to save your JPG, then upload that file to the visa application.",
];

export default function GuidePage() {
  const pageUrl = `${SITE_URL}/guides/us-visa-photo-size`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "How to make a 2x2 US visa photo",
        description: "Make a 2x2 inch US visa photo, in your browser.",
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
          { "@type": "ListItem", position: 3, name: "US Visa Photo Size", item: pageUrl },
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
          US Visa Photo Size: 2x2 Inch
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          US visa needs a 2x2 inch square photo. This guide shows the exact size in mm, cm and pixels,
          plus how to make a 2x2 passport photo online free in seconds.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="#photo-tool"
            className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
          >
            Make 2x2 Photo Now →
          </Link>
          <Link
            href="/guides/passport-photo-size-pakistan"
            className="inline-block rounded-xl border-2 border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            Passport Photo Size
          </Link>
        </div>
      </header>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Exact size — inches, mm, cm, pixels</h2>
        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Inches</p>
            <p className="mt-2 font-bold text-slate-900">2 × 2</p>
            <p className="mt-1 text-sm text-slate-600">2 x 2 inches</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Millimetres</p>
            <p className="mt-2 font-bold text-slate-900">51 × 51mm</p>
            <p className="mt-1 text-sm text-slate-600">51 x 51mm</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Centimetres</p>
            <p className="mt-2 font-bold text-slate-900">5.1 × 5.1 cm</p>
            <p className="mt-1 text-sm text-slate-600">5.1 x 5.1 cm</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Pixels at 300 DPI</p>
            <p className="mt-2 font-bold text-slate-900">600 × 600</p>
            <p className="mt-1 text-sm text-slate-600">about 600 x 600 pixels</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Shape</p>
            <p className="mt-2 font-bold text-slate-900">Square</p>
            <p className="mt-1 text-sm text-slate-600">square</p>
          </div>
        </div>
        <p className="mt-5 leading-relaxed text-slate-700">
          Do not confuse this with Pakistan passport size (35x45mm, about 1.38 x 1.77 inches), which is
          taller than wide. US visa size is square. Using the wrong size is one of the most common
          reasons a photo is rejected.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Always check the exact embassy / application instructions before you submit. This guide gives
          the commonly used size, not a guarantee for every application.
        </p>
      </section>

      <section id="photo-tool" className="mt-10 scroll-mt-24">
        <h2 className="text-2xl font-bold">Make your US visa photo here — free tool</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          No need to go anywhere else: the free photo maker is right here on this page. Drop
          your photo, choose the <strong>US Visa (2x2 inch)</strong> size, adjust the crop so
          your face is centred, and download the JPG. Everything runs in your browser — your photo
          is never uploaded.
        </p>
        <div className="mt-5">
          <PassportPhotoMaker defaultSize="us-visa" />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Step-by-step: make a 2x2 photo online free</h2>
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
          straight, eyes open, mouth closed, and the camera at eye level. Do not wear sunglasses or a
          hat unless for religious reasons, and do not use filters or beauty mode.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Common mistakes for US visa photos</h2>
        <div className="mt-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
          <ul className="list-disc space-y-2 pl-5 text-slate-700">
            <li>Using a rectangular 35x45mm photo instead of square 2x2 inch.</li>
            <li>Coloured or busy background. Use a plain white wall.</li>
            <li>Head too small, too large, tilted, or cut off. Check the preview — face centred, head and shoulders visible.</li>
            <li>Old photo: use a recent, clear photo that looks like you now.</li>
            <li>AI-generated face: use a real photo of yourself. AI faces are not accepted for official documents.</li>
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
        <h2 className="text-2xl font-bold">Make your 2x2 US visa photo now</h2>
        <p className="mt-2 text-white/90">
          Free, in your browser, no login and no upload. Your photo never leaves your device.
        </p>
        <Link
          href="#photo-tool"
          className="mt-5 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
        >
          Passport Photo Maker →
        </Link>
        <p className="mt-4 text-sm text-white/90">
          Need Pakistan size? See{" "}
          <Link href="/guides/passport-photo-size-pakistan" className="font-semibold text-white">
            Passport Photo Size in Pakistan
          </Link>{" "}
          or{" "}
          <Link href="/guides/passport-photo-online" className="font-semibold text-white">
            Passport Photo Online Free
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
