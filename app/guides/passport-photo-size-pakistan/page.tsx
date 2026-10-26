import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const PassportPhotoMaker = dynamic(() => import("@/components/PassportPhotoMaker"), { ssr: false });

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
  [
    "What is the passport photo size for online application in Pakistan?",
    "The online passport application portal commonly asks for a digital photo of 350 x 467 pixels. Portal requirements can change, so always check the size shown on the portal before you apply. The tool on this page has a Pakistan Online Application 350x467 px size — choose it, make your photo, and download the JPG.",
  ],
  [
    "Can I print my passport photos at home or at a studio?",
    "Yes. Make your photo with the tool on this page, then use the Print Sheet (4x6) button to download a 4x6 inch sheet with copies of your photo. Print it on photo paper at 100% size (Actual Size) at home or at any photo studio, and cut out the copies you need.",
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
          Passport Photo Size in Pakistan
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          Pakistan passport photo size is 35x45mm. This guide shows the exact size in inches, pixels and
          cm, plus how to make a passport photo size photo online free in seconds — without going to a studio.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/tools/passport-photo-maker?size=pk-passport"
            className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
          >
            Make Passport Photo Now →
          </Link>
          <Link
            href="/guides/cnic-photo-size-pakistan"
            className="inline-block rounded-xl border-2 border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            CNIC Photo Size
          </Link>
        </div>
      </header>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Exact size — mm, inches, cm, pixels</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          If a form asks for passport photo size in Pakistan, use this one size in every unit:
        </p>
        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Millimetres</p>
            <p className="mt-2 font-bold text-slate-900">35mm × 45mm</p>
            <p className="mt-1 text-sm text-slate-600">35mm wide x 45mm high (35x45mm)</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Inches</p>
            <p className="mt-2 font-bold text-slate-900">1.38 × 1.77</p>
            <p className="mt-1 text-sm text-slate-600">about 1.38 x 1.77 inches</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Centimetres</p>
            <p className="mt-2 font-bold text-slate-900">3.5 × 4.5 cm</p>
            <p className="mt-1 text-sm text-slate-600">about 3.5 x 4.5 cm</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Pixels at 300 DPI</p>
            <p className="mt-2 font-bold text-slate-900">413 × 531</p>
            <p className="mt-1 text-sm text-slate-600">about 413 x 531 pixels</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Ratio</p>
            <p className="mt-2 font-bold text-slate-900">7 : 9</p>
            <p className="mt-1 text-sm text-slate-600">about 7:9 (taller than wide)</p>
          </div>
        </div>
        <p className="mt-5 leading-relaxed text-slate-700">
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
        <h2 className="text-2xl font-bold">Make your passport photo here — free tool</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          The free passport photo maker is right here on this page. Drop your photo, choose{" "}
          <strong>Pakistan Passport 35x45mm</strong> (or the Pakistan Online Application 350x467 px
          size for online forms), adjust the crop so your face is centred, and download the JPG.
          You can also download a 4x6 inch print sheet with copies of your photo. Everything runs
          in your browser — your photo is never uploaded.
        </p>
        <div className="mt-5">
          <PassportPhotoMaker defaultSize="pk-passport" />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Step-by-step: make a 35x45mm photo online</h2>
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
          straight, eyes open, mouth closed, and the camera at eye level about 1 metre away. This tool
          crops and sizes your photo, but it does not remove a busy background — a plain white wall
          gives a white background.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Passport photo size in pixels — full table</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Forms and portals often ask for the photo in pixels instead of millimetres. Use this
          table — 300 DPI is the standard for printing, 600 DPI is extra sharp.
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm sm:text-base">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="py-3 pr-4 font-semibold text-slate-900">Document</th>
                <th className="py-3 pr-4 font-semibold text-slate-900">Size</th>
                <th className="py-3 pr-4 font-semibold text-slate-900">Pixels at 300 DPI</th>
                <th className="py-3 font-semibold text-slate-900">Pixels at 600 DPI</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">Pakistan Passport / CNIC</td>
                <td className="py-3 pr-4">35 x 45 mm (1.38 x 1.77 in)</td>
                <td className="py-3 pr-4">413 x 531 px</td>
                <td className="py-3">827 x 1063 px</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">US Visa</td>
                <td className="py-3 pr-4">51 x 51 mm (2 x 2 in)</td>
                <td className="py-3 pr-4">600 x 600 px</td>
                <td className="py-3">1200 x 1200 px</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium">Pakistan Online Application</td>
                <td className="py-3 pr-4">Digital upload</td>
                <td className="py-3 pr-4">350 x 467 px</td>
                <td className="py-3">—</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 leading-relaxed text-slate-700">
          The online application size (350 x 467 px) is what the portal commonly asks for today —
          always check the portal before applying, because requirements can change.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Common mistakes</h2>
        <div className="mt-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
          <ul className="list-disc space-y-2 pl-5 text-slate-700">
            <li>Using a 2x2 inch (51x51mm) photo for a Pakistan passport form — that is the US visa size, not the Pakistan size.</li>
            <li>Uploading a photo with a coloured or busy background. Use a plain white wall.</li>
            <li>Using filters, beauty mode or heavy editing. Keep the photo natural and sharp.</li>
            <li>Uploading a blurry or dark photo and hoping the tool will fix it. Start with a clear photo.</li>
            <li>Forgetting file size: if the form also asks for under 50KB or 100KB, make the photo here first, then use Compress Image to 50KB or 100KB.</li>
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
        <h2 className="text-2xl font-bold">Make your 35x45mm passport photo now</h2>
        <p className="mt-2 text-white/90">
          Free, in your browser, no login and no upload. Your photo never leaves your device.
        </p>
        <Link
          href="/tools/passport-photo-maker?size=pk-passport"
          className="mt-5 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
        >
          Passport Photo Maker →
        </Link>
        <p className="mt-4 text-sm text-white/90">
          Need a different size? See{" "}
          <Link href="/guides/us-visa-photo-size" className="font-semibold text-white">
            US Visa Photo Size (2x2 inch)
          </Link>{" "}
          or{" "}
          <Link href="/guides/cnic-photo-size-pakistan" className="font-semibold text-white">
            CNIC Photo Size in Pakistan
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
