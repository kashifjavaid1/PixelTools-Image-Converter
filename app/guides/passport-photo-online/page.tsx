import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const PassportPhotoMaker = dynamic(() => import("@/components/PassportPhotoMaker"), { ssr: false });

export const metadata: Metadata = {
  title: "Passport Photo Online Free: Make Passport Size Photo at Home",
  description:
    "Make passport photo online free without login. Create passport size photo online — 35x45mm, 2x2 inch — on mobile, in seconds.",
  alternates: { canonical: "/guides/passport-photo-online" },
};

const FAQ: [string, string][] = [
  [
    "Can I make a passport photo online free without login?",
    "Yes. Open the Passport Photo Maker, upload your photo, choose 35x45mm or 2x2 inch, preview it, and download the JPG — no login, no sign-up, no watermark, and no app download.",
  ],
  [
    "How to create a passport photo in mobile?",
    "Open this page on your phone, upload a clear photo taken in front of a plain white wall, choose Pakistan Passport 35x45mm or US Visa 2x2 inch, preview the crop, and download the JPG. No app install is needed.",
  ],
  [
    "Can I make a 2x2 picture online?",
    "Yes. Choose US Visa (2x2 inch) size in the tool. 2x2 inch is 51x51mm, used for US visa and other documents that ask for a square photo.",
  ],
  [
    "Can AI create a passport photo?",
    "AI-generated faces are not accepted for official passport, CNIC or visa documents. Use a real, clear photo of yourself. This tool crops and sizes your real photo — it does not create an AI face.",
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
  "Take a clear photo in bright daylight in front of a plain white wall, camera at eye level about 1 metre away.",
  "Open the Passport Photo Maker on your phone or computer and upload that photo.",
  "Choose your size: Pakistan Passport 35x45mm, Pakistan CNIC 35x45mm, or US Visa 2x2 inch.",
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
          Make a passport photo online free at home — no studio, no app, no login. Upload your photo,
          choose 35x45mm or 2x2 inch, and download the JPG in seconds.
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
            <li>Know your size: Pakistan passport / CNIC is 35x45mm, US visa is 2x2 inch.</li>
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
          No need to go anywhere else: the free photo maker is right here on this page. Drop
          your photo, choose the <strong>35x45mm</strong> size for a passport photo or the <strong>US Visa (2x2 inch)</strong> size for a visa photo, adjust the crop so
          your face is centred, and download the JPG. Everything runs in your browser — your photo
          is never uploaded.
        </p>
        <div className="mt-5">
          <PassportPhotoMaker defaultSize="pk-passport" />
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
            <li><strong>Pakistan passport / CNIC:</strong> 35x45mm — about 1.38 x 1.77 inches, about 413 x 531 pixels at 300 DPI.</li>
            <li><strong>US visa:</strong> 2x2 inch — 51 x 51mm, about 600 x 600 pixels at 300 DPI, square.</li>
            <li><strong>Other forms:</strong> read what the form asks for. Do not guess — using the wrong size is the most common reason a photo is rejected.</li>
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
            <li>Use a plain white wall — the tool does not replace a coloured or busy background.</li>
            <li>No filters, beauty mode or heavy editing. Keep the photo natural and sharp.</li>
            <li>No sunglasses or hat, unless for religious reasons.</li>
            <li>Keep your face in the centre, with head and shoulders visible.</li>
            <li>For printing, use matte photo paper. For online forms, upload the JPG you downloaded.</li>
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
