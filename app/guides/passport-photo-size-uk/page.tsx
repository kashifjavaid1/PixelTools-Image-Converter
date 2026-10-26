import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const PassportPhotoMaker = dynamic(() => import("@/components/PassportPhotoMaker"), { ssr: false });

export const metadata: Metadata = {
  title: "UK Passport Photo Size: 35x45mm Rules, Background & Head Size",
  description:
    "UK passport photo size is 35x45mm with a light grey or cream background and 29-34mm head height. Exact rules plus a free photo maker tool.",
  alternates: { canonical: "/guides/passport-photo-size-uk" },
};

const FAQ: [string, string][] = [
  [
    "What is UK passport photo size?",
    "UK passport photos must be 35mm x 45mm (about 1.38 x 1.77 inches, about 3.5 x 4.5 cm, about 413 x 531 pixels at 300 DPI). Always check the exact official guidance before you submit, because requirements can change.",
  ],
  [
    "What background should a UK passport photo have?",
    "A plain light grey or cream background. The background must be plain, with no patterns, objects or shadows. This is different from countries that ask for pure white, so do not assume a white wall photo will pass without checking the background shade.",
  ],
  [
    "What is the head size for a UK passport photo?",
    "Your head, from chin to the top of your head, must be 29mm to 34mm high in the photo. Keep your whole head and the top of your shoulders in the frame, with your face centred and upright.",
  ],
  [
    "How recent must a UK passport photo be?",
    "The photo must be taken within the last month, and it must still look like you. Do not reuse an old photo for a UK passport application.",
  ],
  [
    "Can I wear glasses in a UK passport photo?",
    "Glasses are permitted only without tint, and your eyes must be clearly visible with no glare or shadow. If in doubt, take the photo without glasses.",
  ],
  [
    "What are the face rules for a UK passport photo?",
    "Face the camera directly with a neutral expression, eyes open and mouth closed. Your face should fill about 70 to 80 percent of the frame, with no smile, no shadows and no filters.",
  ],
  [
    "What is UK passport photo size in pixels?",
    "At 300 DPI, a 35x45mm photo is about 413 x 531 pixels. If the form asks for pixels, check what DPI it means, because pixel size depends on DPI.",
  ],
  [
    "Can I make a UK passport photo online free?",
    "Yes. Use the free tool on this page, choose the 35x45mm size, preview the crop, and download the JPG — no login, no watermark, and your photo never leaves your device.",
  ],
];

const STEPS = [
  "Open the Passport Photo Maker tool and drop your photo onto the upload area, or click to choose a file.",
  "Choose 35x45mm for a UK passport photo.",
  "Preview the cropped photo and check that your face is centred, with head and shoulders visible and a plain light grey or cream background.",
  "Click Download Photo to save your JPG. If the form also asks for a small file size, compress it with Compress Image to 100KB or 50KB.",
];

export default function GuidePage() {
  const pageUrl = `${SITE_URL}/guides/passport-photo-size-uk`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "How to make a UK passport photo",
        description: "Make a 35x45mm UK passport photo, in your browser.",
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
          { "@type": "ListItem", position: 3, name: "UK Passport Photo Size", item: pageUrl },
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
          UK Passport Photo Size: 35x45mm
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          UK passport photos must be 35x45mm with a plain light grey or cream background. This guide
          shows the exact size in inches, pixels and cm, plus the head size and recency rules, and how
          to make a UK photo online free without login.
        </p>
        <p className="mt-3 max-w-2xl text-lg text-white/90">
          The UK rules are stricter than most countries on two points: the background shade and the
          head height (29 to 34mm). Both are covered below, so your photo is not rejected on a
          technical detail.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/tools/passport-photo-maker?size=pk-passport"
            className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
          >
            Make Your UK Photo Now →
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
        <h2 className="text-2xl font-bold">Exact UK passport photo size</h2>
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
          Always check the exact official UK guidance before you submit. Requirements can
          change, and some forms also ask for a file size limit such as under 100KB or 50KB, or for a
          JPG file only. This guide gives the commonly used size, not a guarantee for every office.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Make your UK photo here — free tool</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          No need to go anywhere else: the free photo maker is right here on this page. Drop
          your photo, choose the <strong>35x45mm</strong> size, adjust the crop so
          your face is centred, and download the JPG. Everything runs in your browser — your photo
          is never uploaded.
        </p>
        <div className="mt-5">
          <PassportPhotoMaker defaultSize="pk-passport" />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Step-by-step: make a UK photo online</h2>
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
          Take your photo in bright, even daylight in front of a plain light grey or cream wall.
          Keep your face straight, eyes open, mouth closed, and the camera at eye level about 1 metre
          away. Do not use filters or beauty mode. This tool crops and sizes your photo, but it does
          not fix a blurry photo or change your background shade.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">UK rules that are different</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Three UK rules catch people out. First, the background must be plain light grey or cream,
          not pure white and not patterned. Second, your head height must be 29mm to 34mm — too small
          or too large, and the application can be rejected. Third, the photo must be taken within
          the last month, which is stricter than the 6 month rule many other countries use.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          If the form asks for a small file size, make the 35x45mm photo first, then compress it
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
        <h2 className="text-2xl font-bold">Make your UK photo now</h2>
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
          <Link href="/guides/passport-photo-size-india" className="font-semibold text-white">
            Passport and Visa Photo Size in India
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
