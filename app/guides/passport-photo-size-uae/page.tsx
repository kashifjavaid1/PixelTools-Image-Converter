import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "UAE Passport Photo Requirements: 3.5 × 4.5 cm | PixelTools",
  description:
    "UAE ICP FAQ lists a 3.5 × 4.5 cm personal photo with a white background for passport issuance. Learn the official photo-quality rules and check your service.",
  alternates: { canonical: "/guides/passport-photo-size-uae" },
};

const pageUrl = `${SITE_URL}/guides/passport-photo-size-uae`;
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: "UAE Passport Photo Requirements", inLanguage: "en" },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
      { "@type": "ListItem", position: 3, name: "UAE Passport Photo Requirements", item: pageUrl },
    ]},
  ],
};

export default function GuidePage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:py-12">
      <JsonLd data={schema} />
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">
        <Link href="/" className="hover:text-brand">Home</Link><span>/</span>
        <Link href="/guides" className="hover:text-brand">Guides</Link><span>/</span>
        <span aria-current="page">UAE Passport Photo Requirements</span>
      </nav>
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">United Arab Emirates · ICP</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">UAE Passport Photo Requirements</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
          The UAE Federal Authority for Identity, Citizenship, Customs &amp; Port Security (ICP) FAQ
          lists a personal photo measuring <strong>3.5 × 4.5 cm</strong> with a <strong>white background</strong>
          for the passport issuance service. It also says the photo must be recent and comply with ICAO
          photo standards.
        </p>
        <p className="mt-3 text-sm text-slate-500">Official ICP FAQ checked: 30 December 2026.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="https://icp.gov.ae/en/faq/" target="_blank" rel="noopener noreferrer" className="rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800">Official ICP FAQ</a>
          <Link href="/tools/passport-photo-maker" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-800 hover:bg-slate-50">Open photo crop tool</Link>
        </div>
      </header>
      <section className="mt-10 rounded-3xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-slate-950">Photo size listed by ICP</h2>
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-5"><p className="text-sm text-slate-500">Width</p><p className="mt-2 text-xl font-bold">3.5 cm</p></div>
          <div className="rounded-2xl bg-white p-5"><p className="text-sm text-slate-500">Height</p><p className="mt-2 text-xl font-bold">4.5 cm</p></div>
          <div className="rounded-2xl bg-white p-5"><p className="text-sm text-slate-500">Background</p><p className="mt-2 text-xl font-bold">White</p></div>
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          This size is listed in the ICP FAQ under passport issuance. Do not assume it is the correct
          crop for every UAE visa, Emirates ID or other service; check the requirements for that exact
          transaction in the ICP portal or app.
        </p>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">Photo quality rules</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-700">
          <li>Use a recent photo that follows ICAO standards.</li>
          <li>Keep the background white and the image clear and high quality.</li>
          <li>Show the face straight-on with a neutral expression and visible eyes.</li>
          <li>Avoid shadows, reflections, hats and sunglasses; ICP notes an exception for medical glasses.</li>
          <li>Do not use a photo with facial distortion or obscured features.</li>
        </ul>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">Prepare a 35 × 45 mm crop</h2>
        <p className="mt-3 leading-7 text-slate-700">
          The Passport Photo Maker includes a generic 35 × 45 mm crop. It can set the frame size, but it
          does not remove backgrounds, verify ICAO composition or guarantee that ICP will accept the
          result. Use it only when the exact service you are applying for asks for this size.
        </p>
        <div className="mt-5"><Link href="/tools/passport-photo-maker" className="font-semibold text-blue-700 underline">Open Passport Photo Maker</Link></div>
      </section>
      <section className="mt-10 rounded-2xl border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-950">Official source</h2>
        <p className="mt-3 leading-7 text-slate-700">
          <a className="font-semibold text-blue-700 underline" href="https://icp.gov.ae/en/faq/" target="_blank" rel="noopener noreferrer">
            ICP — Frequently Asked Questions
          </a>. See the questions about passport issuance and approved photo standards.
        </p>
        <p className="mt-4 text-sm leading-6 text-slate-600">PixelTools is independent and is not affiliated with ICP or the UAE government.</p>
      </section>
    </article>
  );
}
