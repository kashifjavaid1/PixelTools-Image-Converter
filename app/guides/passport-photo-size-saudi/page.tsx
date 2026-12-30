import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Saudi Passport Photo Requirements: What Absher Publishes | PixelTools",
  description:
    "Absher's public Saudi passport issuance guide says the registered photo in Ministry of Interior systems is used. It does not publish a universal pixel or mm size on that page.",
  alternates: { canonical: "/guides/passport-photo-size-saudi" },
};

const pageUrl = `${SITE_URL}/guides/passport-photo-size-saudi`;
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: "Saudi Passport Photo Requirements", inLanguage: "en" },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
      { "@type": "ListItem", position: 3, name: "Saudi Passport Photo Requirements", item: pageUrl },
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
        <span aria-current="page">Saudi Passport Photo Requirements</span>
      </nav>
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Saudi Arabia · Absher · Ministry of Interior</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">Saudi Passport Photo Requirements</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
          Absher's public guide for issuing a Saudi passport says the applicant must have a photo and
          fingerprint registered in Ministry of Interior systems, and that the registered photo is
          used in the issued passport. The public page does not state a universal pixel size or
          millimetre crop for applicants to create themselves.
        </p>
        <p className="mt-3 text-sm text-slate-500">Official Absher service guide checked: 30 December 2026.</p>
        <div className="mt-6">
          <a href="https://www.absher.sa/wps/portal/individuals/static/guide/service-contents/%21ut/p/z0/fY3BjoIwFEV_hVmwJO-1CujSoOKoGDdjmG5MRyo-hxRsC5nPlzEsjAt3957cnAsCchBadlRKR7WWVd-_RXRkbD5Z8RS3uJvPMNpguDhMtwxZCGsQ_SBM9snnJBuxdP8VI1_G43USbdIDxv8GbrIkK0E00l0C0ucacqtMRycVlC0VapC8eekldL3dxAzEqdZO_TnIH0E76yPpgjoqWllZTxof1WC3Xtsn7_HxRH1spLVNbVzwgoyzxwFxzqH5FT9hVX7cAfcqBIQ%21/" target="_blank" rel="noopener noreferrer" className="rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800">Official Absher passport service guide</a>
        </div>
      </header>
      <section className="mt-10 rounded-3xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-slate-950">What the public Absher guide says</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-700">
          <li>The applicant's photo and fingerprints must be registered in Ministry of Interior systems.</li>
          <li>The registered photo in those systems is used in the issued passport.</li>
          <li>The applicant must be present in Saudi Arabia when submitting the passport issuance request.</li>
          <li>The guide does not publish a self-service 40 × 60 mm or pixel-dimension specification.</li>
        </ul>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">Should you create a 40 × 60 mm photo?</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Do not assume that 40 × 60 mm is a Saudi passport requirement just because that size appears
          on photo websites. The public Absher passport issuance page does not specify it. Follow any
          current instruction shown inside Absher or given by the relevant Saudi authority. If no
          upload is requested, making a separate file may not be necessary.
        </p>
      </section>
      <section className="mt-10 rounded-2xl border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-950">Official source</h2>
        <p className="mt-3 leading-7 text-slate-700">
          <a className="font-semibold text-blue-700 underline" href="https://www.absher.sa/" target="_blank" rel="noopener noreferrer">Absher — Saudi Ministry of Interior services</a>.
          Open the passport issuance service guide and follow the live instructions for your case.
        </p>
        <p className="mt-4 text-sm leading-6 text-slate-600">PixelTools is independent and is not affiliated with Absher or the Saudi Ministry of Interior.</p>
      </section>
    </article>
  );
}
