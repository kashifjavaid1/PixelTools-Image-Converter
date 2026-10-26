import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const PassportPhotoMaker = dynamic(() => import("@/components/PassportPhotoMaker"), { ssr: false });

export const metadata: Metadata = {
  title: "Passport & Visa Photo Size in India: 35x45mm and 2x2 Inch Guide",
  description:
    "India passport photo size is 35x45mm and India visa photo is 2x2 inch (51x51mm). Exact sizes in mm, inches, pixels, plus a free maker tool.",
  alternates: { canonical: "/guides/passport-photo-size-india" },
};

const FAQ: [string, string][] = [
  [
    "What is passport photo size in India?",
    "For an Indian passport, the commonly used photo size is 35mm x 45mm (about 1.38 x 1.77 inches, about 3.5 x 4.5 cm, about 413 x 531 pixels at 300 DPI). Always check the exact instructions on your application, because requirements can change.",
  ],
  [
    "What is India visa photo size?",
    "Indian visa and OCI applications commonly ask for a 2 x 2 inch square photo (51 x 51mm, about 600 x 600 pixels at 300 DPI). That is a different size from the passport photo, so use the size your own application asks for.",
  ],
  [
    "Is India passport photo 35x45mm or 2x2 inch?",
    "Both sizes are used in India, but for different documents. The passport photo is commonly 35x45mm, while visa and OCI photos are commonly 2x2 inch. Never guess: use the size written on your application form.",
  ],
  [
    "What is India passport photo size in pixels?",
    "At 300 DPI, a 35x45mm photo is about 413 x 531 pixels, and a 2x2 inch photo is about 600 x 600 pixels. If the form asks for pixels, check what DPI it means, because pixel size depends on DPI.",
  ],
  [
    "What background should an India passport or visa photo have?",
    "Use a plain white background with even light and no shadows. A white wall in bright daylight works best. This tool does not remove a busy background, so start with a plain background.",
  ],
  [
    "What are the face rules for an India photo?",
    "Face the camera directly with a neutral expression, eyes open and mouth closed. Your face should fill about 70 to 80 percent of the frame. Do not wear glasses or a head covering unless the application rules allow it.",
  ],
  [
    "How recent must an India passport or visa photo be?",
    "Use a recent photo, taken within the last 6 months, that still looks like you. Do not reuse a very old photo if the form asks for a recent one.",
  ],
  [
    "Can I make an India passport or visa photo online free?",
    "Yes. Use the free tool on this page, choose the 35x45mm size for a passport photo or the 2x2 inch size for a visa photo, preview the crop, and download the JPG — no login, no watermark, and your photo never leaves your device.",
  ],
];

const STEPS = [
  "Open the Passport Photo Maker tool and drop your photo onto the upload area, or click to choose a file.",
  "Choose 35x45mm for an India passport photo, or 2x2 inch for an India visa photo.",
  "Preview the cropped photo and check that your face is centred, with head and shoulders visible and a plain white background.",
  "Click Download Photo to save your JPG. If the form also asks for a small file size, compress it with Compress Image to 100KB or 50KB.",
];

export default function GuidePage() {
  const pageUrl = `${SITE_URL}/guides/passport-photo-size-india`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "How to make an India passport or visa photo",
        description: "Make a 35x45mm India passport photo or a 2x2 inch India visa photo, in your browser.",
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
          { "@type": "ListItem", position: 3, name: "India Passport and Visa Photo Size", item: pageUrl },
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
          Passport and Visa Photo Size in India
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          India asks for a 35x45mm passport photo and a 2x2 inch visa photo. This guide shows both
          sizes in inches, pixels and cm, plus how to make an India photo online free without login.
        </p>
        <p className="mt-3 max-w-2xl text-lg text-white/90">
          Do not mix the two sizes up: the passport photo is commonly 35x45mm, while visa and OCI
          photos are commonly 2x2 inch. The size tables below cover both, so you can pick the one
          your application asks for.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/tools/passport-photo-maker?size=pk-passport"
            className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
          >
            Make Your India Photo Now →
          </Link>
          <Link
            href="/guides/passport-photo-size-pakistan"
            className="inline-block rounded-xl border-2 border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            Passport Photo Size in Pakistan
          </Link>
        </div>
      </header>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Exact India passport photo size</h2>
        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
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
        </div>
        <p className="mt-5 leading-relaxed text-slate-700">
          Always check the exact passport application instructions before you submit. Requirements can
          change, and some forms also ask for a file size limit such as under 100KB or 50KB, or for a
          JPG file only. This guide gives the commonly used size, not a guarantee for every office.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Exact India visa photo size</h2>
        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Millimetres</p>
            <p className="mt-2 font-bold text-slate-900">51mm × 51mm</p>
            <p className="mt-1 text-sm text-slate-600">51mm wide x 51mm high (square)</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Inches</p>
            <p className="mt-2 font-bold text-slate-900">2 × 2</p>
            <p className="mt-1 text-sm text-slate-600">2 x 2 inches square</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Centimetres</p>
            <p className="mt-2 font-bold text-slate-900">5.1 × 5.1 cm</p>
            <p className="mt-1 text-sm text-slate-600">about 5.1 x 5.1 cm</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Pixels at 300 DPI</p>
            <p className="mt-2 font-bold text-slate-900">600 × 600</p>
            <p className="mt-1 text-sm text-slate-600">about 600 x 600 pixels</p>
          </div>
        </div>
        <p className="mt-5 leading-relaxed text-slate-700">
          The 2x2 inch size is the square visa format used by Indian visa and OCI applications. It is
          the same square size used by US visa photos, which is why the tool on this page offers it
          as a 2x2 inch option. Pick this size only when your application asks for a visa photo.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Make your India photo here — free tool</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          No need to go anywhere else: the free photo maker is right here on this page. Drop
          your photo, choose the <strong>35x45mm</strong> size for a passport photo or the{" "}
          <strong>2x2 inch</strong> size for a visa photo, adjust the crop so
          your face is centred, and download the JPG. Everything runs in your browser — your photo
          is never uploaded.
        </p>
        <div className="mt-5">
          <PassportPhotoMaker defaultSize="pk-passport" />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Step-by-step: make an India photo online</h2>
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
        <h2 className="text-2xl font-bold">Passport photo vs visa photo — what is different?</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          The size is different, and the use is different. A passport photo is for a passport
          application, a visa photo is for a visa or OCI application. Use a fresh, clear photo
          for each application, and do not reuse a very old photo if the form asks for a recent one.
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
        <h2 className="text-2xl font-bold">Make your India photo now</h2>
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
          Also see{" "}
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
