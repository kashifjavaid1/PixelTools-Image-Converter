import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const PassportPhotoMaker = dynamic(() => import("@/components/PassportPhotoMaker"), { ssr: false });

export const metadata: Metadata = {
  title: "Passport Photo Online Free: Make Passport Size Photo at Home",
  description:
    "Prepare a document-photo crop in your browser. Choose dimensions that match your current application instructions, preview the result and download a JPG without uploading your photo.",
  alternates: { canonical: "/guides/passport-photo-online" },
};

const FAQ: [string, string][] = [
  [
    "Can I make a passport photo online free without login?",
    "Yes. Open the Passport Photo Maker, upload a genuine photo, select a crop preset that matches your document instructions, preview it and download the JPG. No login or app is needed.",
  ],
  [
    "How to create a passport photo in mobile?",
    "Open this page on your phone, upload a clear photo and choose the pixel dimensions specified by your application. Preview the crop and download the JPG. The tool does not verify official photo acceptance.",
  ],
  [
    "Can I make a 2x2 picture online?",
    "Yes. The tool includes a square crop preset. A square crop is not by itself proof that a photo meets a particular visa or passport authority's digital or printed requirements.",
  ],
  [
    "Can AI create a passport photo?",
    "Use a genuine, current photograph and do not digitally alter your appearance. This tool only crops and resizes an image; it does not create a face or validate official acceptance.",
  ],
  [
    "Will this tool change my photo background to white?",
    "No. This tool does not remove or replace a busy background. For a white background, take your photo in front of a plain white wall in bright daylight.",
  ],
  [
    "Is my photo uploaded to a server?",
    "No. The photo is processed inside your browser, so it never leaves your device.",
  ],
];

const STEPS = [
  "Start with a genuine, clear photo taken in even light. Check the authority's required background and composition rules before using it.",
  "Open the Passport Photo Maker on your phone or computer and upload that photo.",
  "Choose the crop dimensions that match the current instructions for your document. The DGIP online-upload preset is 350 × 467 pixels for the categories listed in its e-Services guidance; other presets are generic crops.",
  "Preview the crop, check that your face is centred with head and shoulders visible, then click Download Photo to save your JPG.",
];

export default function GuidePage() {
  const pageUrl = `${SITE_URL}/guides/passport-photo-online`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "How to make a passport photo online free",
        description: "Make a passport size photo online free, at home, in your browser.",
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
          { "@type": "ListItem", position: 3, name: "Passport Photo Online", item: pageUrl },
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
          Passport Photo Online Free
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          Prepare a document-photo crop at home without installing an app. Upload a genuine photo, select
          the dimensions required by your application, and download the JPG.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="#photo-tool"
            className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
          >
            Make Passport Photo Now →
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
        <h2 className="text-2xl font-bold">What you need before you start</h2>
        <div className="mt-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
          <ul className="list-disc space-y-2 pl-5 text-slate-700">
            <li>A phone or computer with a browser — no app install needed.</li>
            <li>A plain white wall and bright, even daylight.</li>
            <li>A clear, recent photo of yourself: face straight, eyes open, mouth closed.</li>
            <li>Know the exact requirements: digital pixel dimensions, printed dimensions, file type, file size and background may differ.</li>
          </ul>
          <p className="mt-3 leading-relaxed text-slate-700">
            This is a passport photo maker online free without login tool. Your photo is processed in
            your browser and never uploaded, so it stays private. It crops and sizes your real photo —
            it does not create an AI face, and it does not remove a busy background.
          </p>
        </div>
      </section>

      <section id="photo-tool" className="mt-10 scroll-mt-24">
        <h2 className="text-2xl font-bold">Make your passport photo here — free tool</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          The photo maker is embedded below. Select a crop preset that matches your document's current
          instructions, adjust the frame and download the JPG. The tool crops and resizes pixels; it
          does not validate background, face position, recency or other official photo rules.
        </p>
        <div className="mt-5">
          <PassportPhotoMaker defaultSize="pk-online" />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Step-by-step: create passport size photo online free</h2>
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
          If the form also asks for a small file size, make the photo here first, then use{" "}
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
        <h2 className="text-2xl font-bold">Which size should you choose?</h2>
        <div className="mt-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
          <ul className="list-disc space-y-2 pl-5 text-slate-700">
            <li><strong>DGIP online passport categories:</strong> DGIP's e-Services page lists a 350 × 467 pixel JPEG/JPG photo on a white background, up to 3 MB, for the categories described there.</li>
            <li><strong>US digital visa photo:</strong> square JPEG, 600 × 600 to 1200 × 1200 pixels, up to 240 KB for the digital-image categories described by the Department of State. Printed 2 × 2 inch rules are separate.</li>
            <li><strong>Other documents:</strong> check the current authority instructions. A generic 35 × 45 mm crop is not a universal passport or ID-photo requirement.</li>
          </ul>
          <p className="mt-3 leading-relaxed text-slate-700">
            Always re-check the official rules of the office or embassy you are applying to, because
            requirements can change.
          </p>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Tips for a photo that gets accepted</h2>
        <div className="mt-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
          <ul className="list-disc space-y-2 pl-5 text-slate-700">
            <li>Follow the issuing authority's required background and lighting rules.</li>
            <li>Do not use filters or edits that change your appearance.</li>
            <li>Check face position, expression, headwear and glasses rules for the specific document.</li>
            <li>Keep the entire face visible and inspect the result at full size.</li>
            <li>For digital uploads, match the required pixel dimensions, format and file-size limit.</li>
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
        <h2 className="text-2xl font-bold">Make your passport photo online now</h2>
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
          Need exact sizes? See{" "}
          <Link href="/guides/passport-photo-size-pakistan" className="font-semibold text-white">
            Passport Photo Size in Pakistan
          </Link>{" "}
          and{" "}
          <Link href="/guides/us-visa-photo-size" className="font-semibold text-white">
            US Visa Photo Size (2x2 inch)
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
