import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "India Passport Photo Requirements: PSK, Minors and Overseas Applications | PixelTools",
  description:
    "Official Passport Seva guidance: no photo is required at PSK/POPSK for most applicants; children under 4 bring a 4.5×3.5 cm print. Overseas photo guidance lists 630×810 px.",
  alternates: { canonical: "/guides/passport-photo-size-india" },
};

const pageUrl = `${SITE_URL}/guides/passport-photo-size-india`;
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: "India Passport Photo Requirements", inLanguage: "en" },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
      { "@type": "ListItem", position: 3, name: "India Passport Photo Requirements", item: pageUrl },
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
        <span aria-current="page">India Passport Photo Requirements</span>
      </nav>
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">India · Passport Seva · Ministry of External Affairs</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">India Passport Photo Requirements</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
          The photo process depends on where and how you apply. For most applications submitted at a
          Passport Seva Kendra (PSK) or Post Office Passport Seva Kendra (POPSK), a separate photograph
          is not required. Children below four years old must bring a recent printed photo.
        </p>
        <p className="mt-3 text-sm text-slate-500">Official Passport Seva sources checked: 30 December 2026.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="https://www.passportindia.gov.in/psp/GettingStarted" target="_blank" rel="noopener noreferrer" className="rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800">Passport Seva — getting started</a>
          <a href="https://mportal.passportindia.gov.in/pdf/Guidelines_for_ICAO_Compliant_Photographs_for_Passport_Applications.pdf" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-800 hover:bg-slate-50">Official photo guidelines PDF</a>
        </div>
      </header>
      <section className="mt-10 rounded-3xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-slate-950">Applying at a PSK or POPSK in India</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Passport Seva says a photograph is not required for applications submitted at a Passport Seva
          Kendra or Post Office Passport Seva Kendra. The applicant is photographed at the centre.
        </p>
        <h3 className="mt-6 text-lg font-bold text-slate-950">Children below four years</h3>
        <p className="mt-2 leading-7 text-slate-700">
          Carry a recent passport-size colour photograph measuring <strong>4.5 × 3.5 cm</strong> with a
          white background. This is a printed photo requirement for the stated minor-applicant case.
        </p>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">Applications through Indian missions abroad</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Passport Seva at Indian Embassies and Consulates publishes ICAO-compliant photo guidance.
          Its official guidance specifies a colour image measuring <strong>630 × 810 pixels</strong>,
          a white background and an unaltered photograph. It also describes full-face framing, natural
          skin tones, even lighting and visible eyes.
        </p>
        <p className="mt-3 leading-7 text-slate-700">
          Do not assume that the overseas digital-photo instructions apply to a domestic PSK appointment.
          Follow the instructions of the mission or application portal handling your case.
        </p>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">Photo preparation checklist</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-700">
          <li>Use a recent, genuine colour photograph.</li>
          <li>Face the camera directly; keep eyes open and face fully visible.</li>
          <li>Use even lighting and avoid shadows, glare and red-eye.</li>
          <li>Do not apply filters or digitally alter the photo.</li>
          <li>Check the exact instructions for your application channel before printing or uploading.</li>
        </ul>
      </section>
      <section className="mt-10 rounded-2xl border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-950">Official sources</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-blue-700">
          <li><a className="underline" href="https://www.passportindia.gov.in/psp/GettingStarted" target="_blank" rel="noopener noreferrer">Passport Seva — Getting Started</a></li>
          <li><a className="underline" href="https://services1.passportindia.gov.in/psp/Apply" target="_blank" rel="noopener noreferrer">Passport Seva — Apply</a></li>
          <li><a className="underline" href="https://mportal.passportindia.gov.in/mission/BeforeYouApply" target="_blank" rel="noopener noreferrer">Passport Seva at Indian Embassies and Consulates</a></li>
          <li><a className="underline" href="https://mportal.passportindia.gov.in/pdf/Guidelines_for_ICAO_Compliant_Photographs_for_Passport_Applications.pdf" target="_blank" rel="noopener noreferrer">ICAO-compliant photograph guidelines</a></li>
        </ul>
        <p className="mt-4 text-sm leading-6 text-slate-600">PixelTools is independent and is not affiliated with Passport Seva or the Government of India.</p>
      </section>
    </article>
  );
}
