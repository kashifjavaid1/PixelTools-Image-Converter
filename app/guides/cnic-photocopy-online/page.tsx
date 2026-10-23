import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const CnicPhotocopyMaker = dynamic(() => import("@/components/CnicPhotocopyMaker"), { ssr: false });

export const metadata: Metadata = {
  title: "CNIC Photocopy Online: Front & Back on One A4 Page (Free)",
  description:
    "Make a CNIC photocopy online free — front and back on one A4 page at true size (85.6x54mm), with an optional purpose watermark and print-ready PDF. No login, no upload.",
  alternates: { canonical: "/guides/cnic-photocopy-online" },
};

const FAQ: [string, string][] = [
  [
    "How can I make a CNIC photocopy online?",
    "Add a photo of the front and back of your CNIC in the free tool on this page, click Make A4 Sheet, and download the JPG or PDF. Print it on A4 paper at 100% (Actual Size) and your front-and-back copy is ready — no scanner or photocopy shop needed.",
  ],
  [
    "What is the correct size for a CNIC photocopy?",
    "A CNIC copy should be the true card size: 85.6 x 53.98 mm (3.370 x 2.125 inches) per side, placed on an A4 page. This tool sets that size automatically. When printing, choose A4 and 100% scale — 'Fit to page' changes the size.",
  ],
  [
    "Can I put the CNIC front and back on one page?",
    "Yes. That is exactly what this tool makes: front and back on a single A4 page, one below the other, each at true card size.",
  ],
  [
    "Why do banks ask for a CNIC photocopy?",
    "Banks and offices keep a CNIC copy for identity verification and their records — account opening, SIM registration, jobs and admissions. Colour copies are usually preferred because the photo and card details stay clear.",
  ],
  [
    "Should I write something on my CNIC copy?",
    "Yes — a purpose watermark is a good safety habit, for example 'For Bank Account Only'. It stops the copy being reused for anything else. The tool on this page can print the watermark across both sides for you.",
  ],
  [
    "Is my CNIC uploaded to a server?",
    "No. The tool works entirely in your browser. Your CNIC photos are never uploaded or stored — close the tab and they are gone.",
  ],
];

const STEPS = [
  "Photograph the front of your CNIC straight, in bright light, with the card filling the frame. Add it in the CNIC Front box above.",
  "Photograph the back the same way and add it in the CNIC Back box.",
  "Optionally type a purpose watermark, for example 'For Bank Account Only'.",
  "Click Make A4 Sheet, then download the JPG — or the PDF for an exact-size print. Print on A4 at 100% (Actual Size).",
];

export default function GuidePage() {
  const pageUrl = `${SITE_URL}/guides/cnic-photocopy-online`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "How to make a CNIC photocopy online",
        description: "Put CNIC front and back on one A4 page at true size, in your browser.",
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
          { "@type": "ListItem", position: 3, name: "CNIC Photocopy Online", item: pageUrl },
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
          CNIC Photocopy Online — Front &amp; Back on One A4 Page
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          Banks, SIM shops and offices ask for a CNIC photocopy again and again. This guide shows how
          to make one at home — front and back on a single A4 page, at the true card size, free and
          without a scanner.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/tools/cnic-photocopy-maker"
            className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
          >
            Open the CNIC Photocopy Maker →
          </Link>
          <Link
            href="/guides/cnic-photo-size-pakistan"
            className="inline-block rounded-xl border-2 border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            CNIC Photo Size Guide
          </Link>
        </div>
      </header>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">The sizes that matter</h2>
        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">CNIC card size</p>
            <p className="mt-2 font-bold text-slate-900">85.6 × 54 mm</p>
            <p className="mt-1 text-sm text-slate-600">85.60 x 53.98 mm — each copy is printed at this true size</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">In inches</p>
            <p className="mt-2 font-bold text-slate-900">3.370 × 2.125</p>
            <p className="mt-1 text-sm text-slate-600">the standard ID card size, same as a bank card</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Page size</p>
            <p className="mt-2 font-bold text-slate-900">A4</p>
            <p className="mt-1 text-sm text-slate-600">210 x 297 mm — front and back on one sheet</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Print scale</p>
            <p className="mt-2 font-bold text-slate-900">100%</p>
            <p className="mt-1 text-sm text-slate-600">choose Actual Size — never Fit to Page</p>
          </div>
        </div>
        <p className="mt-5 leading-relaxed text-slate-700">
          A photocopy only matches the real card when the print scale is right. The PDF from this
          tool is built in exact millimetres, so it is the safest file to print. If a shop prints
          for you, tell them clearly: A4 paper, actual size, no scaling.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Make your CNIC photocopy here — free tool</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          No need to go anywhere else: the CNIC Photocopy Maker is right here on this page. Add the
          front and back photos of your CNIC, add a watermark if you want one, and download your A4
          sheet. Your CNIC is processed in your browser and never uploaded.
        </p>
        <div className="mt-5">
          <CnicPhotocopyMaker />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Step-by-step</h2>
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
          Photograph each side straight from above, in bright even light, with all four edges of the
          card inside the frame. Avoid flash glare on the shiny card surface, and check the preview:
          the name, CNIC number and photo should be easy to read before you print.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Stay safe: put a purpose on your copy</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          A CNIC copy shows your name, photo, CNIC number and family details. A plain copy handed
          over once can be photocopied again and used for things you never agreed to. The standard
          protection is simple: write the purpose across the copy — for example{" "}
          <strong>&ldquo;For Bank Account Only&rdquo;</strong> or <strong>&ldquo;For SIM Verification&rdquo;</strong>.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The tool above prints that watermark lightly across both sides, so the copy stays readable
          for its one job and useless for anything else. Leave it empty only when the office
          specifically refuses watermarked copies.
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
        <h2 className="text-2xl font-bold">Make your CNIC photocopy now</h2>
        <p className="mt-2 text-white/90">
          Free, in your browser, no login and no upload. Your CNIC never leaves your device.
        </p>
        <Link
          href="/tools/cnic-photocopy-maker"
          className="mt-5 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
        >
          CNIC Photocopy Maker →
        </Link>
        <p className="mt-4 text-sm text-white/90">
          Also see{" "}
          <Link href="/guides/cnic-photo-size-pakistan" className="font-semibold text-white">
            CNIC Photo Size in Pakistan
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
