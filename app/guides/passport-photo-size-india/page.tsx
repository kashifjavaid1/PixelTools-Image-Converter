import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const PassportPhotoMaker = dynamic(() => import("@/components/PassportPhotoMaker"), { ssr: false });

export const metadata: Metadata = {
  title: "Passport Photo Size India — 35x45mm Print & 630x810 Upload | PixelTools",
  description:
    "Passport photo size India: 35x45mm print, 630x810 px JPEG upload up to 250KB. Visa, e-Visa and OCI are square — comparison table, steps and a free maker.",
  alternates: { canonical: "/guides/passport-photo-size-india" },
};

const FAQ: [string, string][] = [
  [
    "What is passport photo size in India?",
    "For an Indian passport, the photo is 35mm x 45mm (about 1.38 x 1.77 inches, 3.5 x 4.5 cm) on a plain white background. For a digital upload through an Indian mission abroad it must be exactly 630 x 810 pixels as a JPEG of up to 250KB. Inside India the photo is captured live at the Passport Seva Kendra — no upload needed. Always check the exact instructions on your application.",
  ],
  [
    "What is the 630x810 passport photo size?",
    "630 x 810 pixels is the exact digital size for an Indian passport photo upload through an Indian mission abroad, on the Global Passport Seva portal. It is the same 35 x 45mm photo, just in pixels: a JPEG, plain white background, face 80 to 85% of the frame, up to 250KB. The portal checks the pixels exactly, so 629 or 631 pixels wide will be rejected. 413 x 531 pixels is the 300 DPI print size, not the upload size.",
  ],
  [
    "Is India passport photo 35x45mm or 2x2 inch?",
    "Both sizes are used in India, but for different documents. The passport photo is 35x45mm, a rectangle. Visa, e-Visa and OCI photos are square, 2 x 2 inch (51 x 51mm). A square photo will be rejected for a passport upload, and a rectangular photo for a visa. Use the size on your form.",
  ],
  [
    "What is India visa photo size?",
    "A regular Indian visa photo is square, 2 x 2 inch (51 x 51mm). For the digital upload it must be a square JPEG between 350 x 350 and 1000 x 1000 pixels, 10KB to 300KB. Plain white or light coloured background, full front view, eyes open, head height 25 to 35mm. Check indianvisaonline.gov.in for your own application.",
  ],
  [
    "What is the India e-Visa photo size?",
    "The e-Visa photo is a square JPEG between 10KB and 1MB, with no fixed pixel size — height and width must simply be equal. Full front view, eyes open, plain light coloured or white background, no shadows, no borders. No glasses. Apply only on the official e-Visa portal.",
  ],
  [
    "What is the OCI photo size?",
    "An OCI photo is a square JPEG or JPG between 200 x 200 and 900 x 900 pixels, up to 200KB. The face should fill about 80% of the frame. The background is plain light coloured, not white — different from the passport photo. Check ociservices.gov.in.",
  ],
  [
    "Do I upload a photo for an Indian passport, or is it taken at the centre?",
    "Inside India, the photo is captured live at the Passport Seva Kendra or Post Office Passport Seva Kendra when you attend your appointment. No photo is needed and there is no upload step. The one exception is a child under 4, for whom you bring a recent 35 x 45mm colour print on a white background. Through a mission abroad, you upload it yourself as a 630 x 810 pixel JPEG.",
  ],
  [
    "What background and face rules apply to an India passport photo?",
    "Use a plain white background, even light, no shadows. Face the camera directly, neutral expression, eyes open, mouth closed. Your face should fill 80 to 85% of the frame. No glasses of any kind — since September 2025, glasses are not allowed in Indian passport photos, prescription glasses included. No filters, beauty mode, retouching, or background swaps. The photo must be recent, taken within the last 6 months.",
  ],
  [
    "Can I make an India passport or visa photo online free?",
    "Yes. Use the free tool on this page, choose 35x45mm for a passport photo or 2x2 inch for a visa photo, preview the crop, and download the JPG — no login, no watermark, nothing leaves your device. For the 630 x 810 upload, make the 35x45mm photo here first, then resize it to exactly 630 x 810 with the Image Resizer.",
  ],
];

const STEPS = [
  "Open the Passport Photo Maker tool and drop your photo onto the upload area, or click to choose a file.",
  "Choose 35x45mm for an India passport photo, or 2x2 inch for an India visa photo.",
  "Preview the cropped photo and check that your face is centred, with head and shoulders visible and a plain white background.",
  "Click Download Photo to save your JPG. If the form also asks for a small file size, compress it with Compress Image to 100KB or 50KB.",
  "For the 630 x 810 upload, resize the 35x45mm photo you just made to exactly 630 x 810 pixels with the Image Resizer tool, then check it is a JPEG under 250KB.",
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
          Passport Photo Size India
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          India asks for a 35x45mm passport photo and a 2x2 inch visa photo. This guide shows both
          sizes in inches, pixels and cm, the 630x810 upload size that rejects most photos, and how
          to make an India photo online free.
        </p>
        <p className="mt-3 max-w-2xl text-lg text-white/90">
          Do not mix the two sizes up: the passport photo is a 35x45mm rectangle, while visa, e-Visa
          and OCI photos are square. The tables below cover each document.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="#photo-tool"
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

      <p className="mt-4 text-sm text-slate-500">Last checked: 28 November 2026.</p>

      <section className="mt-6 rounded-3xl bg-emerald-50 p-6 shadow-sm ring-1 ring-emerald-200 sm:p-8">
        <h2 className="text-xl font-bold text-emerald-900">Quick answer</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          An Indian passport photo is <strong>35 x 45mm</strong>, a rectangle. The digital upload
          through an Indian mission abroad must be exactly <strong>630 x 810 pixels</strong>, a JPEG
          of up to 250KB, with the face filling 80 to 85% of the frame. Visa, e-Visa and OCI photos
          are <strong>square, 2 x 2 inch</strong> — a different shape entirely. Inside India your
          photo is captured live at the Passport Seva Kendra, so you do not upload anything at all,
          except for a child under 4, who brings a 35 x 45mm print.
        </p>
      </section>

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
          Always check the exact instructions before you submit. Requirements can change, and some
          forms also ask for a file size limit or a JPG file only. This guide gives the commonly
          used size, not a guarantee for every office.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">The 630x810 upload — the number that rejects most photos</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          The printed photo and the uploaded photo are two different things, and mixing them up is
          the most common reason an Indian passport upload fails. The print is 35 x 45mm; the
          digital upload through an Indian mission abroad must be exactly 630 x 810 pixels — 629
          or 631 pixels wide is rejected on the spot.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The full rule: a JPEG file, exactly 630 x 810 pixels, plain white background, face 80 to
          85% of the frame, up to 250KB. Aim for 20KB to 200KB. Do not upload a 413 x 531 pixel file
          here — that is the print size at 300 DPI, not the upload size. JPEG only, no PNG or WebP.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          One honest note: the tool on this page makes the 35 x 45mm photo, the print size — not a
          630 x 810 file. So make your 35 x 45mm photo here first, then resize it to exactly
          630 x 810 pixels with the{" "}
          <Link href="/tools/image-resizer" className="font-semibold text-blue-700 underline">
            Image Resizer tool
          </Link>
          , and check it is a JPEG under 250KB.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Do you upload a photo, or is it taken at the centre?</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Inside India, you do not prepare a passport photo at all. Fill in the form online, book
          an appointment, and go to a Passport Seva Kendra or a Post Office Passport Seva Kendra.
          Your photograph and fingerprints are captured there, at the counter — the official booklet
          says plainly that a photograph is not required.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The one exception is a child under 4. For a child below 4, bring a recent colour print
          of 35 x 45mm on a white background, face filling 80 to 85% of the picture. Print it on
          real photo paper — a printout on plain computer paper is not accepted. From the age of 4,
          the centre captures the photo.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The rule flips if you apply through an Indian mission abroad: there you upload the photo
          yourself, a 630 x 810 pixel JPEG of up to 250KB. Paper forms handed in through a District
          Passport Cell, a Speed Post Centre or a Citizen Service Centre still need one printed
          35 x 45mm photo on photo paper.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Passport vs visa vs e-Visa vs OCI — the comparison table</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          India uses a different photo for each document. One file does not fit all — find your
          document in this table and use only its row.
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm sm:text-base">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="py-3 pr-4 font-bold">Document</th>
                <th className="py-3 pr-4 font-bold">Shape</th>
                <th className="py-3 pr-4 font-bold">Size</th>
                <th className="py-3 font-bold">File</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4">Passport (mission abroad upload)</td>
                <td className="py-3 pr-4">Rectangle</td>
                <td className="py-3 pr-4">35 x 45mm print, exactly 630 x 810 px</td>
                <td className="py-3">JPEG, up to 250KB</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4">Regular visa</td>
                <td className="py-3 pr-4">Square</td>
                <td className="py-3 pr-4">2 x 2 inch (51 x 51mm), 350–1000 px square</td>
                <td className="py-3">JPEG, 10KB–300KB</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4">e-Visa</td>
                <td className="py-3 pr-4">Square</td>
                <td className="py-3 pr-4">Square, no fixed pixels, height = width</td>
                <td className="py-3">JPEG, 10KB–1MB</td>
              </tr>
              <tr>
                <td className="py-3 pr-4">OCI card</td>
                <td className="py-3 pr-4">Square</td>
                <td className="py-3 pr-4">2 x 2 inch (51 x 51mm), 200–900 px square</td>
                <td className="py-3">JPEG, up to 200KB</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 leading-relaxed text-slate-700">
          Two details catch people out. First, the OCI background is plain light coloured, not
          white — the opposite of the passport photo. Second, the e-Visa sets no fixed pixel size,
          only a square shape and a file size window, so a 600 x 600 pixel square JPEG is safe.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Face and background rules</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          The size is only half the rule. The face has to follow the rules too, and the portal
          checks them before any person looks at your application. Use a plain white background
          with even light and no shadows. Face the camera directly, neutral expression, eyes open,
          mouth closed. Your face should fill 80 to 85% of the frame, with head and shoulders
          visible.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          No glasses of any kind. Since September 2025, glasses are not allowed in Indian passport
          photos — prescription glasses included, because glare triggers automatic rejection. No
          filters, beauty mode, retouching, or background swaps. The photo must be recent — within
          the last 6 months.
        </p>
      </section>

      <section id="photo-tool" className="mt-10 scroll-mt-24">
        <h2 className="text-2xl font-bold">Make your India photo here — free tool</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          The free photo maker is right here on this page. Drop your photo, choose the{" "}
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
          straight, eyes open, mouth closed, camera at eye level about 1 metre away. No filters or
          beauty mode. This tool crops and sizes your photo, but it does not fix a blurry photo or
          remove a busy background.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Mistakes that get an India photo rejected</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Most rejections come from the same short list — check yours against it before you upload.
        </p>
        <ul className="mt-4 space-y-3">
          <li className="flex items-start gap-3 leading-relaxed text-slate-700">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-sm font-bold text-red-700">✕</span>
            <span><strong>Using a square photo for the passport.</strong> The upload is a 35 x 45mm rectangle at exactly 630 x 810 pixels — a 2 x 2 inch square will be rejected.</span>
          </li>
          <li className="flex items-start gap-3 leading-relaxed text-slate-700">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-sm font-bold text-red-700">✕</span>
            <span><strong>Uploading 413 x 531 pixels.</strong> That is the print size at 300 DPI, not the upload size — the portal wants exactly 630 x 810.</span>
          </li>
          <li className="flex items-start gap-3 leading-relaxed text-slate-700">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-sm font-bold text-red-700">✕</span>
            <span><strong>Wearing glasses.</strong> No glasses of any kind are allowed in Indian passport photos since September 2025.</span>
          </li>
          <li className="flex items-start gap-3 leading-relaxed text-slate-700">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-sm font-bold text-red-700">✕</span>
            <span><strong>Uploading a PNG or WebP.</strong> The passport portal takes JPEG only — convert first.</span>
          </li>
          <li className="flex items-start gap-3 leading-relaxed text-slate-700">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-sm font-bold text-red-700">✕</span>
            <span><strong>Reusing an old photo.</strong> The photo must be recent, taken within the last 6 months.</span>
          </li>
          <li className="flex items-start gap-3 leading-relaxed text-slate-700">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-sm font-bold text-red-700">✕</span>
            <span><strong>A computer printout for a child under 4.</strong> The print must be on real photo paper.</span>
          </li>
        </ul>
        <p className="mt-4 leading-relaxed text-slate-700">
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

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Official sources</h2>
        <ul className="mt-4 space-y-3 leading-relaxed text-slate-700">
          <li>
            <a href="https://www.passportindia.gov.in" target="_blank" rel="noopener" className="font-semibold text-blue-700 underline">
              Passport Seva — passportindia.gov.in
            </a>{" "}
            — the official Indian passport portal: applications, appointments and photo guidance.
          </li>
          <li>
            <a href="https://indianvisaonline.gov.in" target="_blank" rel="noopener" className="font-semibold text-blue-700 underline">
              Indian Visa Online — indianvisaonline.gov.in
            </a>{" "}
            — the official portal for regular visa and e-Visa applications and photo instructions.
          </li>
          <li>
            <a href="https://ociservices.gov.in" target="_blank" rel="noopener" className="font-semibold text-blue-700 underline">
              OCI Services — ociservices.gov.in
            </a>{" "}
            — the official portal for Overseas Citizen of India card applications and photo rules.
          </li>
        </ul>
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
          href="#photo-tool"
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
