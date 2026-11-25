import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const PassportPhotoMaker = dynamic(() => import("@/components/PassportPhotoMaker"), { ssr: false });

export const metadata: Metadata = {
  title: "PPSC Photo Size — Under 25 KB, 413×531 px, JPG | PixelTools",
  description:
    "PPSC photo size: JPG under 25 KB, 3.5×4.5 cm (413×531 px), white background, plus CNIC front. Free PPSC photo maker — no upload, no signup.",
  alternates: { canonical: "/guides/ppsc-photo-size" },
};

const FAQ: [string, string][] = [
  [
    "What is the PPSC photo size?",
    "PPSC asks for a recent, passport-size colour photo, at least 3.5 cm wide x 4.5 cm high, saved as a JPG. For the online form, keep the file under 25 KB. At 300 DPI, 3.5 x 4.5 cm is about 413 x 531 pixels — PPSC itself gives no pixel size, so 413 x 531 is the practical number every tool uses.",
  ],
  [
    "Is the PPSC photo limit 25 KB or 60 KB?",
    "Both numbers come from real PPSC documents. The online application procedure (2022) says the photo and the CNIC front image should each be less than 25 KB. The photograph guidelines (2024) say the JPG should not be more than 60 KB. A file under 25 KB satisfies both documents, so use under 25 KB as your target.",
  ],
  [
    "What is the PPSC photo size in pixels?",
    "PPSC gives no pixel size in its documents. The practical number is 413 x 531 pixels, which is 3.5 x 4.5 cm at 300 DPI. Use the PPSC preset in the tool on this page — it crops your photo to exactly 413 x 531 pixels.",
  ],
  [
    "What is the CNIC front image size for PPSC?",
    "PPSC asks for the front of your CNIC as a JPG, at least 8.6 cm wide x 5.4 cm high (86 x 54 mm), clear and legible. For the online form, keep it under 25 KB too — the same 25 KB upload rule covers the CNIC image.",
  ],
  [
    "Can I use a selfie or a WhatsApp photo for PPSC?",
    "No. PPSC asks for a recent, professionally taken photo on a white background, with your full head, clear face and shoulders visible. A selfie or a group photo can be rejected, and a WhatsApp-forwarded photo is already compressed and blurry — use the original photo from your camera or the studio's digital copy.",
  ],
  [
    "Why was my PPSC photo rejected even though it is under 25 KB?",
    "File size is only one rule. The form also checks the format (JPG only — a PNG or HEIC file renamed to .jpg is still rejected), the background (plain white), and the face (full head, clear face, shoulders, no cap or glasses). Some forms count KB as 1024 bytes, so a file at 24.9 KB can fail — aim for about 23 KB to be safe.",
  ],
  [
    "What is the FPSC photo size?",
    "FPSC asks for a recent passport-size picture in JPG or JPEG format, under 30 KB. FPSC gives no pixel size. Avoid informal pictures. See our FPSC photo size guide for the full rules.",
  ],
  [
    "How do I make a PPSC photo under 25 KB?",
    "Start with a recent photo on a white background. Open the tool on this page, choose the PPSC Photo 413x531 px size, frame your face, and download the JPG. Then check the downloaded file is under 25 KB before you upload it to PPSC — if it is over, compress it with the image compressor first.",
  ],
  [
    "How do I apply for a PPSC job, and what is the fee?",
    "Apply online only at ppsc.gop.pk. Verify your CNIC, email and mobile, then pay with the 17-digit PSID the system creates. The fee is commonly Rs 600 for a one-paper MCQ test and Rs 1,000 for a competitive examination, but fees can change — always check the official PPSC instructions on your own advertisement before you pay.",
  ],
];

const STEPS = [
  "Open the PPSC photo maker tool and drop your photo onto the upload area, or click to choose a file.",
  "Choose PPSC Photo (413x531 px) size.",
  "Preview the cropped photo and check that your face is centred, with your full head and shoulders visible and a plain white background.",
  "Click Download Photo to save your JPG, then check the file is under 25 KB before you upload it to PPSC.",
];

export default function GuidePage() {
  const pageUrl = `${SITE_URL}/guides/ppsc-photo-size`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "How to make a PPSC photo under 25 KB",
        description: "Make a 413x531 px PPSC photo under 25 KB, in your browser.",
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
          { "@type": "ListItem", position: 3, name: "PPSC Photo Size", item: pageUrl },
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
          PPSC Photo Size
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          PPSC asks for a small photo file and a clear face. This guide gives you the exact size,
          the 25 KB rule, and a free tool to make the photo yourself — no upload, no signup.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="#photo-tool"
            className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
          >
            Make Your PPSC Photo Now →
          </Link>
          <Link
            href="/guides/fpsc-photo-size"
            className="inline-block rounded-xl border-2 border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            FPSC Photo Size
          </Link>
        </div>
      </header>

      <p className="mt-4 text-sm text-slate-500">
        Last checked: 25 November 2026 — PPSC can change its rules, so always check the official
        PPSC instructions on your own advertisement before you apply.
      </p>

      <section aria-label="Quick answer" className="mt-8 rounded-3xl bg-blue-50 p-6 ring-1 ring-blue-200 sm:p-8">
        <h2 className="text-xl font-bold text-slate-900">Quick answer</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Make your PPSC photo a <strong>JPG under 25 KB</strong>, at least{" "}
          <strong>3.5 x 4.5 cm</strong> (about <strong>413 x 531 pixels</strong>), on a plain white
          background. Upload the front of your CNIC too, also as a JPG under 25 KB. Two PPSC
          documents give different file limits — 25 KB in the online application procedure and 60
          KB in the photograph guidelines. A file under 25 KB satisfies both, so that is the target.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Exact PPSC photo size</h2>
        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Millimetres</p>
            <p className="mt-2 font-bold text-slate-900">35mm × 45mm</p>
            <p className="mt-1 text-sm text-slate-600">3.5 cm wide x 4.5 cm high, minimum</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Inches</p>
            <p className="mt-2 font-bold text-slate-900">1.38 × 1.77</p>
            <p className="mt-1 text-sm text-slate-600">about 1.38 x 1.77 inches</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">File size</p>
            <p className="mt-2 font-bold text-slate-900">Under 25 KB</p>
            <p className="mt-1 text-sm text-slate-600">JPG only, for the online form</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Pixels at 300 DPI</p>
            <p className="mt-2 font-bold text-slate-900">413 × 531</p>
            <p className="mt-1 text-sm text-slate-600">practical equivalent — PPSC gives no pixel size</p>
          </div>
        </div>
        <p className="mt-5 leading-relaxed text-slate-700">
          PPSC gives no pixel size in its documents. 413 x 531 pixels is the practical equivalent
          of 3.5 x 4.5 cm at 300 DPI, and it is the number every photo tool uses for a PPSC photo.
          Your own advertisement and upload screen are the final word.
        </p>
      </section>

      <section id="photo-tool" className="mt-10 scroll-mt-24">
        <h2 className="text-2xl font-bold">Make your PPSC photo here — free tool</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          No need to go anywhere else: the free PPSC photo maker is right here on this page. Drop
          your photo, choose the <strong>PPSC Photo 413x531 px</strong> size, adjust the crop so
          your face is centred, and download the JPG. Everything runs in your browser — your photo
          is never uploaded.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The preset sets the photo to 413 x 531 pixels. The file size depends on your photo, so
          check the downloaded file is under 25 KB before you upload it to PPSC. If it is over 25
          KB, compress it with the{" "}
          <Link href="/tools/image-compressor" className="font-semibold text-brand">
            image compressor
          </Link>{" "}
          first.
        </p>
        <div className="mt-5">
          <PassportPhotoMaker defaultSize="ppsc" />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Step-by-step: make a PPSC photo under 25 KB</h2>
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
          Take your photo in bright daylight in front of a plain white wall, face straight, camera
          at eye level about 1 metre away. No filters or beauty mode. Start from the original photo
          from your camera or the studio&apos;s digital copy — not a photo someone sent you on
          WhatsApp, which is already compressed and blurry. The tool crops and sizes your photo,
          but it cannot fix a blurry photo or a busy background.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">25 KB or 60 KB — which PPSC limit is right?</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          This is the question that confuses almost every PPSC candidate, because both numbers come
          from real PPSC documents. They are two documents written for two different steps of the
          same application.
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm sm:text-base">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="py-3 pr-4 font-semibold text-slate-900">Document</th>
                <th className="py-3 pr-4 font-semibold text-slate-900">What it says</th>
                <th className="py-3 font-semibold text-slate-900">What to do with it</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">Online Application Procedure (2022)</td>
                <td className="py-3 pr-4">Photo and CNIC front image, each less than 25 KB</td>
                <td className="py-3">Use this for the upload — the form refuses bigger files</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium">Photograph Guidelines (2024)</td>
                <td className="py-3 pr-4">JPG, min 3.5 x 4.5 cm, not more than 60 KB</td>
                <td className="py-3">Use this for the photo rules — background, face, format</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 leading-relaxed text-slate-700">
          The safe target is <strong>under 25 KB</strong>. A JPG under 25 KB passes the upload
          rule and stays inside the 60 KB guideline at the same time, so you do not have to choose
          between the two documents. Aim a little under the limit — about 23 KB — because some
          forms count 1 KB as 1024 bytes and others as 1000 bytes, and a file at 24.9 KB can fail
          on the stricter count.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Some guides say 25 KB is out of date and only 60 KB counts. That is wrong for the online
          form: the application procedure still says less than 25 KB, and the form will not accept
          a bigger file. Follow the 60 KB guideline for how the photo should look, and the 25 KB
          rule for how big the file can be.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">What your PPSC photo must look like</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          File size is only half the rule. PPSC&apos;s photograph guidelines also say how the photo
          itself must look — and a photo that breaks these rules can stop you sitting the exam,
          even if the form accepted the file.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-slate-700">
          <li>
            <strong>Recent and professionally taken</strong> — a fresh photo, not one from years
            ago. It should look like you on the test day.
          </li>
          <li>
            <strong>Colour, on a plain white background</strong> — with clear contrast between your
            face and the wall behind you.
          </li>
          <li>
            <strong>Full head, clear face and shoulders</strong> — looking straight at the camera,
            neutral expression, only you in the picture.
          </li>
          <li>
            <strong>No covered face, no cap, no glasses</strong> — PPSC lists these as not
            acceptable. Hair over the eyes is a problem too.
          </li>
          <li>
            <strong>Not cut from a larger picture</strong> — do not crop your face out of a group
            photo. Take a proper portrait, close to the right shape.
          </li>
        </ul>
        <p className="mt-4 leading-relaxed text-slate-700">
          If your photo breaks a rule, retake it. No tool can add a white background, remove
          glasses or a cap, or make a blurry photo sharp. A clear photo in daylight in front of a
          white wall takes two minutes and saves a rejected application.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">CNIC front image for PPSC</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          PPSC asks for two uploads, not one: your photograph and the front of your CNIC. The CNIC
          image has its own rules, and candidates often get the photo right and the CNIC wrong.
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm sm:text-base">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="py-3 pr-4 font-semibold text-slate-900">Rule</th>
                <th className="py-3 font-semibold text-slate-900">What PPSC asks for</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">Size</td>
                <td className="py-3">At least 8.6 cm wide x 5.4 cm high (86 x 54 mm)</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">Format</td>
                <td className="py-3">JPG</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">File size</td>
                <td className="py-3">Under 25 KB for the online form (60 KB max in the guideline)</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium">Quality</td>
                <td className="py-3">Properly scanned, clear and legible — every number readable</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 leading-relaxed text-slate-700">
          Photograph the card on a plain surface in daylight, flash off, phone held directly above
          the card so it is not at an angle. Check every number is readable at full zoom before you
          upload.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Why PPSC photos get rejected</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Most rejections are not about the size at all. They are about the file or the picture
          itself. These are the reasons that come up again and again:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-slate-700">
          <li>
            <strong>Wrong format.</strong> PPSC asks for JPG. A PNG or HEIC file renamed to .jpg is
            still rejected, because the file inside is not a JPG at all.
          </li>
          <li>
            <strong>Over the limit, even by 1 KB.</strong> The form refuses a 26 KB file the same
            way it refuses a 2 MB file.
          </li>
          <li>
            <strong>KB counted differently.</strong> Some forms count 1 KB as 1024 bytes, others as
            1000. A file at 24.9 KB can fail on the stricter count — aim for about 23 KB.
          </li>
          <li>
            <strong>WhatsApp photo.</strong> A photo received on WhatsApp is already compressed and
            blurry. Use the original from your camera or the studio&apos;s digital copy.
          </li>
          <li>
            <strong>Old photo.</strong> PPSC asks for a recent photo. A picture from years ago can
            be refused even if the size is right.
          </li>
          <li>
            <strong>Selfie or group photo.</strong> A selfie, or a face cut out of a group photo, is
            not a professionally taken portrait.
          </li>
          <li>
            <strong>Cap, glasses or covered face.</strong> PPSC lists these as not acceptable. No
            sunglasses, and no hair covering your eyes.
          </li>
          <li>
            <strong>Busy or coloured background.</strong> The guideline wants a plain white
            background with clear contrast.
          </li>
          <li>
            <strong>Blurry or dark photo.</strong> A blurry photo stays blurry — no tool can fix it.
            Check it zoomed in before you upload.
          </li>
        </ul>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">PPSC vs FPSC vs NTS — photo size compared</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Every body sets its own rule, and the numbers are close enough to mix up. This table keeps
          them apart. Always read the line on your own advertisement or upload screen first — it can
          differ from the general guideline.
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm sm:text-base">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="py-3 pr-4 font-semibold text-slate-900">Body</th>
                <th className="py-3 pr-4 font-semibold text-slate-900">File size</th>
                <th className="py-3 font-semibold text-slate-900">Size and look</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">PPSC (Punjab)</td>
                <td className="py-3 pr-4">JPG under 25 KB (60 KB max in guideline)</td>
                <td className="py-3">Min 3.5 x 4.5 cm, colour, white background</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">FPSC (Federal)</td>
                <td className="py-3 pr-4">JPG or JPEG under 30 KB</td>
                <td className="py-3">Passport size; no pixel size given</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium">NTS</td>
                <td className="py-3 pr-4">Up to 5 MB</td>
                <td className="py-3">Passport size, white or blue background</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 leading-relaxed text-slate-700">
          The same photo will not work for every form. A 24 KB JPG is right for PPSC, but FPSC
          allows up to 30 KB and NTS up to 5 MB — and each body checks the picture itself, not just
          the file size. Make the photo for the form you are applying to. For the federal rules, see
          the{" "}
          <Link href="/guides/fpsc-photo-size" className="font-semibold text-brand">
            FPSC photo size
          </Link>{" "}
          guide. No Pakistani body publishes a signature size, so do not trust a page that claims
          an official signature size.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">How to apply for a PPSC job</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          The photo is one step of the application. The rest works like this: apply online only at
          ppsc.gop.pk — a paper form will not do. Verify your CNIC, email and mobile, then pay with
          the 17-digit PSID the system creates. The fee is commonly Rs 600 for a one-paper MCQ test
          and Rs 1,000 for a competitive examination, but fees can change, so check the official
          PPSC instructions on your own advertisement before you pay. Then upload your photo and
          the CNIC front image, add your qualifications, and submit. Save the application number
          and token the system gives you.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Official sources</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          PPSC rules change, so check the official pages before you apply. These are the PPSC pages
          that set the sizes on this page:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-slate-700">
          <li>
            <a href="https://ppsc.gop.pk/" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand">
              PPSC — Punjab Public Service Commission (ppsc.gop.pk)
            </a>{" "}
            — the official PPSC website: jobs, Apply Online, and the official documents.
          </li>
          <li>
            <a href="https://ppsc.gop.pk/Misc_Uploading/PPSC%20Online%20Application%20Procedure.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand">
              PPSC Online Application Procedure (PDF)
            </a>{" "}
            — the 25 KB upload rule for the photograph and the CNIC front image.
          </li>
          <li>
            <a href="https://fpsc.gov.pk/" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand">
              FPSC — Federal Public Service Commission (fpsc.gov.pk)
            </a>{" "}
            — the federal commission&apos;s website, for the FPSC photo rules in the comparison
            table.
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
        <h2 className="text-2xl font-bold">Make your PPSC photo now</h2>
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
          </Link>
          ,{" "}
          <Link href="/guides/cnic-photo-size-pakistan" className="font-semibold text-white">
            CNIC Photo Size in Pakistan
          </Link>{" "}
          and{" "}
          <Link href="/guides/fpsc-photo-size" className="font-semibold text-white">
            FPSC Photo Size
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
