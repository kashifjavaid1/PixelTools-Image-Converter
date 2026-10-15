import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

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
    <div className="mx-auto max-w-3xl px-4 py-12">
      <JsonLd data={schema} />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-500">
        <Link href="/" className="hover:text-brand">Home</Link> /{" "}
        <Link href="/tools" className="hover:text-brand">All Tools</Link> / Guide
      </nav>
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
        US Visa Photo Size: 2x2 Inch
      </h1>
      <p className="mt-4 text-lg text-slate-600">
        US visa needs a 2x2 inch square photo. This guide shows the exact size in mm, cm and pixels,
        plus how to make a 2x2 passport photo online free in seconds.
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Exact size — inches, mm, cm, pixels</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
          <li><strong>Inches:</strong> 2 x 2 inches</li>
          <li><strong>Millimetres:</strong> 51 x 51mm</li>
          <li><strong>Centimetres:</strong> 5.1 x 5.1 cm</li>
          <li><strong>Pixels at 300 DPI:</strong> about 600 x 600 pixels</li>
          <li><strong>Shape:</strong> square</li>
        </ul>
        <p className="mt-3 leading-relaxed text-slate-700">
          Do not confuse this with Pakistan passport size (35x45mm, about 1.38 x 1.77 inches), which is
          taller than wide. US visa size is square. Using the wrong size is one of the most common
          reasons a photo is rejected.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Always check the exact embassy / application instructions before you submit. This guide gives
          the commonly used size, not a guarantee for every application.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Step-by-step: make a 2x2 photo online free</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-700">
          {STEPS.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <p className="mt-4 leading-relaxed text-slate-700">
          Take your photo in bright, even daylight in front of a plain white wall. Keep your face
          straight, eyes open, mouth closed, and the camera at eye level. Do not wear sunglasses or a
          hat unless for religious reasons, and do not use filters or beauty mode.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Common mistakes for US visa photos</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
          <li>Using a rectangular 35x45mm photo instead of square 2x2 inch.</li>
          <li>Coloured or busy background. Use a plain white wall.</li>
          <li>Head too small, too large, tilted, or cut off. Check the preview — face centred, head and shoulders visible.</li>
          <li>Old photo: use a recent, clear photo that looks like you now.</li>
          <li>AI-generated face: use a real photo of yourself. AI faces are not accepted for official documents.</li>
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
        <h2 className="text-xl font-bold">Make your 2x2 US visa photo now</h2>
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
          Need Pakistan size? See{" "}
          <Link href="/guides/passport-photo-size-pakistan" className="font-semibold text-brand hover:underline">
            Passport Photo Size in Pakistan
          </Link>{" "}
          or{" "}
          <Link href="/guides/passport-photo-online" className="font-semibold text-brand hover:underline">
            Passport Photo Online Free
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
