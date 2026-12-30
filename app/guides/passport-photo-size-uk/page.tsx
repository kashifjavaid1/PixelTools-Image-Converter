import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "UK Passport Photo Rules: Digital and Printed Requirements | PixelTools",
  description:
    "Official UK passport photo rules: digital images at least 600×750 px and 50KB–10MB; printed photos 45×35mm with separate head-size rules.",
  alternates: { canonical: "/guides/passport-photo-size-uk" },
};

const pageUrl = `${SITE_URL}/guides/passport-photo-size-uk`;
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: "UK Passport Photo Rules: Digital and Printed Requirements", inLanguage: "en" },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
      { "@type": "ListItem", position: 3, name: "UK Passport Photo Rules", item: pageUrl },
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
        <span aria-current="page">UK Passport Photo Rules</span>
      </nav>
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">United Kingdom · HM Passport Office</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">UK Passport Photo Rules</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
          UK online passport applications use a digital photo. Paper applications use two printed
          photographs. The requirements are not identical, so do not treat 35 × 45 mm as the digital
          upload dimensions.
        </p>
        <p className="mt-3 text-sm text-slate-500">Official GOV.UK guidance checked: 30 December 2026. Rules can change.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="https://www.gov.uk/photos-for-passports" target="_blank" rel="noopener noreferrer" className="rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800">Official digital photo rules</a>
          <a href="https://www.gov.uk/photos-for-passports/photo-requirements" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-800 hover:bg-slate-50">Printed photo requirements</a>
        </div>
      </header>
      <section className="mt-10 rounded-3xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-slate-950">Digital photo for an online application</h2>
        <div className="mt-5 overflow-x-auto rounded-2xl bg-white">
          <table className="w-full border-collapse text-left"><tbody className="divide-y divide-slate-100">
            <tr><th className="px-4 py-3">Minimum dimensions</th><td className="px-4 py-3">600 × 750 pixels</td></tr>
            <tr><th className="px-4 py-3">File size</th><td className="px-4 py-3">At least 50 KB and no more than 10 MB</td></tr>
            <tr><th className="px-4 py-3">Format</th><td className="px-4 py-3">Colour digital photo; follow the application upload instructions</td></tr>
            <tr><th className="px-4 py-3">Background</th><td className="px-4 py-3">Plain, light-coloured background</td></tr>
            <tr><th className="px-4 py-3">Recency</th><td className="px-4 py-3">Taken within the last month</td></tr>
          </tbody></table>
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          GOV.UK also says the digital photo must be clear, in focus, in colour and unaltered. Include
          your head, shoulders and upper body; do not crop the digital photo yourself because the
          application process will crop it.
        </p>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">Printed photo for a paper application</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-700">
          <li>Two identical printed photos are required for a paper application.</li>
          <li>Each photo must be 45 mm high × 35 mm wide.</li>
          <li>The head, from crown to chin, must measure 29–34 mm.</li>
          <li>The photo must have been taken within the last month.</li>
          <li>Use a plain light-coloured background and high-quality photo paper.</li>
        </ul>
        <p className="mt-3 leading-7 text-slate-700">
          These are printed-photo requirements. Do not resize a digital application photo to 35 × 45 mm
          simply because that is the printed size.
        </p>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">Photo composition checklist</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-700">
          <li>Face the camera directly, with a plain expression and mouth closed.</li>
          <li>Keep eyes open and visible; avoid glare or reflections on glasses.</li>
          <li>Use even lighting with no shadows on the face or behind you.</li>
          <li>Do not use filters, beauty effects or software edits that alter the image.</li>
          <li>Keep the background plain, light-coloured and free of objects or patterns.</li>
        </ul>
      </section>
      <section className="mt-10 rounded-2xl border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-950">Official sources</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-blue-700">
          <li><a className="underline" href="https://www.gov.uk/photos-for-passports" target="_blank" rel="noopener noreferrer">GOV.UK — digital passport photos</a></li>
          <li><a className="underline" href="https://www.gov.uk/photos-for-passports/photo-requirements" target="_blank" rel="noopener noreferrer">GOV.UK — printed photo requirements</a></li>
          <li><a className="underline" href="https://www.passport.service.gov.uk/help/photo-rules" target="_blank" rel="noopener noreferrer">HM Passport Office — digital photo rules</a></li>
        </ul>
        <p className="mt-4 text-sm leading-6 text-slate-600">PixelTools is independent and is not affiliated with HM Passport Office. The issuing authority makes the final decision.</p>
      </section>
    </article>
  );
}
