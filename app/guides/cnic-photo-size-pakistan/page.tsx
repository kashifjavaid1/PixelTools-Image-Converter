import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const PassportPhotoMaker = dynamic(() => import("@/components/PassportPhotoMaker"), { ssr: false });

export const metadata: Metadata = {
  title: "CNIC & NIC Card Size in Inches, CM & MM | PixelTools",
  description:
    "Find the Pakistan CNIC card size in inches, cm, mm and pixels. See the standard ID-1 dimensions, print-size calculations and NADRA PakID photo guidance.",
  alternates: { canonical: "/guides/cnic-photo-size-pakistan" },
};

const FAQ: [string, string][] = [
  [
    "What is the CNIC card size in inches in Pakistan?",
    "The standard ID-1 card dimensions are 3.370 inches wide by 2.125 inches high (85.60 × 53.98 mm). These are the physical dimensions of the card, not the size of a photo file.",
  ],
  [
    "What is NIC size in inches?",
    "If you mean the current plastic CNIC/NIC card, its nominal ID-1 size is 3.370 × 2.125 inches (85.60 × 53.98 mm). Older paper NIC formats may differ, so do not assume every historical identity document has the same dimensions.",
  ],
  [
    "What is the CNIC card size in cm?",
    "The ID-1 card is 8.56 cm wide and 5.398 cm high (usually rounded to 5.40 cm).",
  ],
  [
    "What is the CNIC card size in pixels?",
    "A physical card does not have one fixed pixel size. For a print layout, 3.370 × 2.125 inches is approximately 1011 × 638 pixels at 300 DPI. The pixel dimensions change with the print resolution.",
  ],
  [
    "Is the NADRA photo size always 35 × 45 mm?",
    "Do not assume that 35 × 45 mm is a universal requirement for every CNIC or NICOP application. PakID guides show an in-app photograph capture or browse-and-crop flow, and the requirements can depend on the service and current instructions. Follow the dimensions and file limits shown in your own application.",
  ],
  [
    "What are the NADRA photo background requirements?",
    "NADRA's published photograph-capturing guidance says to use a plain background, face the camera straight on, avoid shadows on the face, keep hair away from the eyes and avoid glasses, hats or anything that obscures the face. Follow the current on-screen instructions for your application.",
  ],
  [
    "What is the NADRA photo upload size in KB?",
    "There is no single file-size limit that should be assumed for every NADRA service. Check the upload screen or the current PakID guidance for your specific application before compressing the image.",
  ],
  [
    "Can I use this tool to make a NADRA photo?",
    "You can use the browser-based tool to crop an image to a selected size and download a JPEG. The 35 × 45 mm option is a generic crop preset, not a statement that every NADRA application requires that size. The tool does not remove a background or guarantee NADRA acceptance.",
  ],
  [
    "What is the difference between CNIC card size and CNIC photo size?",
    "The card is the physical plastic ID-1 card (85.60 × 53.98 mm). A photograph is a separate image used during an application. Do not confuse the card dimensions with a photo's crop, pixel dimensions or upload limit.",
  ],
];

export default function GuidePage() {
  const pageUrl = SITE_URL + "/guides/cnic-photo-size-pakistan";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "CNIC Card Size in Inches, CM and MM in Pakistan",
        url: pageUrl,
        dateModified: "2026-12-01",
        about: ["Pakistan CNIC card dimensions", "NADRA PakID photograph guidance"],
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
          { "@type": "ListItem", position: 2, name: "Guides", item: SITE_URL + "/guides" },
          { "@type": "ListItem", position: 3, name: "CNIC Card Size in Pakistan", item: pageUrl },
        ],
      },
    ],
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:py-12">
      <JsonLd data={schema} />

      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">
        <Link href="/" className="hover:text-brand">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/guides" className="hover:text-brand">Guides</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">CNIC Card Size</span>
      </nav>

      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Pakistan ID card dimensions</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
          CNIC Card Size in Inches, CM and MM
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
          The Pakistan CNIC card uses the standard ID-1 format: <strong>3.370 × 2.125 inches</strong>,
          or <strong>85.60 × 53.98 mm</strong>. This guide explains the physical card dimensions,
          print-size pixel calculations and the separate photograph guidance used in NADRA's PakID process.
        </p>
        <p className="mt-3 text-sm text-slate-500">Reviewed: 1 December 2026 · Measurements cross-checked against ISO/IEC 7810 and official NADRA guidance.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="#card-size" className="rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800">
            View CNIC card dimensions
          </Link>
          <Link href="#photo-guidance" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-800 hover:bg-slate-50">
            NADRA photo guidance
          </Link>
        </div>
      </header>

      <section id="card-size" className="mt-10 scroll-mt-24 rounded-3xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-slate-950">Quick answer: Pakistan CNIC card size</h2>
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-2xl bg-white p-4">
            <p className="text-sm text-slate-500">Inches</p>
            <p className="mt-1 text-xl font-bold text-slate-950">3.370 × 2.125</p>
          </div>
          <div className="rounded-2xl bg-white p-4">
            <p className="text-sm text-slate-500">Millimetres</p>
            <p className="mt-1 text-xl font-bold text-slate-950">85.60 × 53.98</p>
          </div>
          <div className="rounded-2xl bg-white p-4">
            <p className="text-sm text-slate-500">Centimetres</p>
            <p className="mt-1 text-xl font-bold text-slate-950">8.56 × 5.398</p>
          </div>
          <div className="rounded-2xl bg-white p-4">
            <p className="text-sm text-slate-500">Thickness</p>
            <p className="mt-1 text-xl font-bold text-slate-950">0.76 mm</p>
          </div>
        </div>
        <p className="mt-5 leading-7 text-slate-700">
          These are the nominal dimensions of an ISO/IEC 7810 ID-1 identification card. They describe
          the plastic card itself, not a scanned CNIC image, photocopy layout or applicant photograph.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">CNIC card dimensions in inches, mm and cm</h2>
        <p className="mt-3 leading-7 text-slate-700">
          The ID-1 format is the familiar bank-card size. Use the table below when you need the
          physical dimensions for a design, print layout or size comparison.
        </p>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[420px] text-left text-sm sm:text-base">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 font-semibold">Measurement</th>
                <th className="px-4 py-3 font-semibold">Width</th>
                <th className="px-4 py-3 font-semibold">Height</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr><td className="px-4 py-3 font-medium">Inches</td><td className="px-4 py-3">3.370 in</td><td className="px-4 py-3">2.125 in</td></tr>
              <tr><td className="px-4 py-3 font-medium">Millimetres</td><td className="px-4 py-3">85.60 mm</td><td className="px-4 py-3">53.98 mm</td></tr>
              <tr><td className="px-4 py-3 font-medium">Centimetres</td><td className="px-4 py-3">8.56 cm</td><td className="px-4 py-3">5.398 cm</td></tr>
              <tr><td className="px-4 py-3 font-medium">Pixels at 300 DPI</td><td className="px-4 py-3">about 1011 px</td><td className="px-4 py-3">about 638 px</td></tr>
              <tr><td className="px-4 py-3 font-medium">Pixels at 600 DPI</td><td className="px-4 py-3">about 2022 px</td><td className="px-4 py-3">about 1276 px</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          Pixel figures are calculated for printing at the stated DPI. They are not a required upload
          resolution for NADRA or PakID.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">NIC size in inches: is it the same as CNIC?</h2>
        <p className="mt-3 leading-7 text-slate-700">
          If you are using “NIC” to mean the current plastic national identity card, the nominal
          ID-1 dimensions are 3.370 × 2.125 inches (85.60 × 53.98 mm). Older paper NIC formats
          may have different dimensions, so check the physical document rather than applying the
          modern plastic-card measurement to every historical card.
        </p>
      </section>

      <section className="mt-10 rounded-3xl border border-slate-200 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-slate-950">How many pixels is a CNIC card?</h2>
        <p className="mt-3 leading-7 text-slate-700">
          A physical card does not have a fixed pixel count. Pixels depend on the resolution used
          when a card is scanned or prepared for printing. For example, multiplying the card's
          dimensions in inches by 300 gives approximately 1011 × 638 pixels at 300 DPI.
        </p>
        <p className="mt-3 leading-7 text-slate-700">
          If you are making a CNIC photocopy, do not stretch the image to an arbitrary pixel size.
          Keep the original proportions and print at 100% / Actual Size when an exact-size copy is required.
          See our <Link href="/guides/cnic-photocopy-online" className="font-semibold text-blue-700 underline">CNIC photocopy guide</Link>.
        </p>
      </section>

      <section id="photo-guidance" className="mt-12 scroll-mt-24">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Separate from card dimensions</p>
        <h2 className="mt-2 text-2xl font-bold text-slate-950">NADRA photo requirements and PakID photo guidelines</h2>
        <p className="mt-3 leading-7 text-slate-700">
          A CNIC card's physical size is not the same thing as the applicant's photograph size.
          NADRA's PakID process includes an applicant-photo step. Depending on the service and app
          flow, the user may be guided to capture a new photo or select an existing image and adjust
          its crop. Always follow the current instructions displayed in your own application.
        </p>
        <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <h3 className="font-bold text-slate-950">Important: is 35 × 45 mm a compulsory NADRA size?</h3>
          <p className="mt-2 leading-7 text-slate-700">
            Do not treat 35 × 45 mm, 413 × 531 pixels, 50 KB or 100 KB as universal NADRA rules.
            A 35 × 45 mm crop is a common photo format, but the exact dimensions and file limit must
            come from the current PakID screen or the specific application instructions.
          </p>
        </div>

        <h3 className="mt-7 text-xl font-bold text-slate-950">Photo-capturing checklist</h3>
        <p className="mt-3 leading-7 text-slate-700">
          NADRA's published photograph-capturing guidance includes these practical points:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-700">
          <li>Use a plain, uncluttered background.</li>
          <li>Look straight into the camera rather than turning your face sideways.</li>
          <li>Avoid shadows on your face and keep your eyes clearly visible.</li>
          <li>Keep hair and other objects away from your eyes and face.</li>
          <li>Remove glasses and hats where the application instructions require it.</li>
          <li>Keep the phone steady and position your face inside the on-screen guide.</li>
        </ul>
        <p className="mt-4 leading-7 text-slate-700">
          NADRA's current renewal guide also shows a photograph review step with options to
          re-capture or browse for an image, followed by a crop/edit screen. The exact steps may
          differ by application type and app version.
        </p>
        <div className="mt-5 flex flex-col gap-2 rounded-2xl bg-slate-50 p-5 text-sm">
          <p><strong>Official reference:</strong> <a className="font-semibold text-blue-700 underline" href="https://www.nadra.gov.pk/assests/downloadsPdf/renewal-guidelines.pdf" target="_blank" rel="noopener noreferrer">NADRA PakID Renewal User Guide (version 5.8.2)</a></p>
          <p><strong>Photo-capturing instructions:</strong> <a className="font-semibold text-blue-700 underline" href="https://visa.nadra.gov.pk/wp-content/uploads/2025/01/visa_photgraph_guidelines_v3.pdf" target="_blank" rel="noopener noreferrer">NADRA Photograph Capturing Guidelines</a></p>
          <p><strong>Application process:</strong> <a className="font-semibold text-blue-700 underline" href="https://www.nadra.gov.pk/identityDocument/cnic" target="_blank" rel="noopener noreferrer">NADRA CNIC service page</a></p>
        </div>
      </section>

      <section id="photo-tool" className="mt-12 scroll-mt-24 rounded-3xl border border-slate-200 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-slate-950">Crop a photo online</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Use the free browser-based photo maker to crop an image and download a JPEG. Select
          35 × 45 mm only when that exact crop is requested by your form. This preset does not
          represent a universal NADRA requirement, does not remove a non-white background and
          cannot guarantee that an application will accept the result.
        </p>
        <div className="mt-5">
          <PassportPhotoMaker defaultSize="pk-cnic" />
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          Image processing runs in your browser. Check the downloaded image and the upload
          instructions in PakID before submitting it.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-slate-950">CNIC card size vs CNIC photo size</h2>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[440px] text-left text-sm sm:text-base">
            <thead className="bg-slate-50">
              <tr><th className="px-4 py-3 font-semibold">Item</th><th className="px-4 py-3 font-semibold">What it describes</th><th className="px-4 py-3 font-semibold">Dimensions</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr><td className="px-4 py-3 font-medium">CNIC card</td><td className="px-4 py-3">Physical plastic card</td><td className="px-4 py-3">85.60 × 53.98 mm</td></tr>
              <tr><td className="px-4 py-3 font-medium">Applicant photo</td><td className="px-4 py-3">Photo used in an application</td><td className="px-4 py-3">Follow the current PakID instructions</td></tr>
              <tr><td className="px-4 py-3 font-medium">Digital upload</td><td className="px-4 py-3">Image file submitted online</td><td className="px-4 py-3">Follow the displayed pixel and KB limits</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-slate-950">Related PixelTools guides</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-7">
          <li><Link href="/guides/how-to-take-a-cnic-photo" className="font-semibold text-blue-700 underline">How to prepare a clear CNIC application photo</Link></li>
          <li><Link href="/guides/passport-photo-size-pakistan" className="font-semibold text-blue-700 underline">Pakistan passport photo size guide</Link></li>
          <li><Link href="/guides/cnic-photocopy-online" className="font-semibold text-blue-700 underline">How to make a CNIC photocopy online</Link></li>
          <li><Link href="/tools/compress-image-to-100kb" className="font-semibold text-blue-700 underline">Compress an image to 100 KB</Link></li>
          <li><Link href="/tools/compress-image-to-50kb" className="font-semibold text-blue-700 underline">Compress an image to 50 KB</Link></li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-slate-950">Frequently asked questions</h2>
        <div className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group p-5">
              <summary className="cursor-pointer font-semibold text-slate-900">{q}</summary>
              <p className="mt-3 leading-7 text-slate-700">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="mt-12 border-t border-slate-200 pt-6 text-sm leading-6 text-slate-500">
        This guide is informational and is not an official NADRA publication. NADRA's live app
        instructions and the requirements shown for your specific application take priority.
        Last reviewed: 1 December 2026.
      </footer>
    </article>
  );
}
