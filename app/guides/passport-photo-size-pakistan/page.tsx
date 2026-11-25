import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const PassportPhotoMaker = dynamic(() => import("@/components/PassportPhotoMaker"), { ssr: false });

export const metadata: Metadata = {
  title: "Passport Photo Size in Pakistan — Inches, cm, mm and Pixels (2026) | PixelTools",
  description:
    "Passport photo size in Pakistan: 35×45 mm (1.38×1.77 in, 413×531 px), plus the DGIP portal upload size 350×467 px. Free photo maker — no upload, no signup.",
  alternates: { canonical: "/guides/passport-photo-size-pakistan" },
};

const FAQ: [string, string][] = [
  [
    "What is passport photo size in Pakistan?",
    "Pakistan passport photo size is 35mm wide x 45mm high (35x45mm). That is about 1.38 x 1.77 inches, about 3.5 x 4.5 cm, and about 413 x 531 pixels at 300 DPI. Always re-check the official DGIP rules before you submit, because requirements can change.",
  ],
  [
    "What is passport photo size in inches in Pakistan?",
    "Passport photo size in inches in Pakistan is about 1.38 inches wide x 1.77 inches high (35x45mm). If a form asks for inches, use these values.",
  ],
  [
    "What is passport photo size in pixels?",
    "At 300 DPI, passport photo size in pixels is about 413 x 531 pixels for a 35x45mm photo. At 150 DPI it is about 207 x 266 pixels. Always check what DPI or pixel size the form asks for, because pixel size depends on DPI.",
  ],
  [
    "What is passport photo size in cm?",
    "Passport photo size in cm is about 3.5 cm wide x 4.5 cm high (35x45mm).",
  ],
  [
    "Is Pakistan passport photo size the same as CNIC photo size?",
    "CNIC forms commonly ask for the same 35x45mm size, but always check the exact CNIC form instructions. See our CNIC photo size guide for details.",
  ],
  [
    "What is the passport photo size for online application in Pakistan?",
    "The DGIP online passport portal commonly asks for a digital photo of 350 x 467 pixels, in JPEG, on a plain white background, and not more than 3 MB. Portal requirements can change, so always check the size shown on the portal before you apply. The tool on this page has a DGIP online portal 350x467 px size — choose it, make your photo, and download the JPG. If your form also has a KB limit, set Max file size in the tool.",
  ],
  [
    "Do I need to bring a photo to the passport office in Pakistan?",
    "No. At a Regional Passport Office, DGIP staff take your photo at the counter when your token is issued — you do not bring a printed photo. You only need your own photo if you apply through the DGIP online portal, which asks for a 350 x 467 px JPEG upload.",
  ],
  [
    "Can I print my passport photos at home or at a studio?",
    "Yes. Make your photo with the tool on this page, then use the Print Sheet (4x6) button to download a 4x6 inch sheet with copies of your photo. Print it on photo paper at 100% size (Actual Size) at home or at any photo studio, and cut out the copies you need.",
  ],
  [
    "What is the Pakistan visa photo size?",
    "A Pakistan visa photo is 35 x 45 mm on a plain white background, at least 350 x 467 pixels, in JPEG or PNG, and no more than 350 KB. The face must take up 70 to 80% of the photo, with no glasses, and the photo must be taken within the last 6 months. It is the same shape as the passport photo, but a much smaller file — do not upload a 3 MB passport-portal photo to the visa system.",
  ],
];

const STEPS = [
  "Open the Passport Photo Maker tool and drop your photo onto the upload area, or click to choose a file.",
  "Choose Pakistan Passport (35x45mm) size — or the DGIP online portal 350x467 px size if you are uploading to the DGIP portal. If your form also has a KB limit, set Max file size in the tool.",
  "Preview the cropped photo and check that your face is centred, with head and shoulders visible and a plain white background.",
  "Click Download Photo to save your JPG, then upload that file to the form or print it.",
];

export default function GuidePage() {
  const pageUrl = `${SITE_URL}/guides/passport-photo-size-pakistan`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "How to make a passport size photo in Pakistan",
        description: "Make a 35x45mm passport photo for Pakistan, in your browser.",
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
          { "@type": "ListItem", position: 3, name: "Passport Photo Size Pakistan", item: pageUrl },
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
          Passport Photo Size in Pakistan
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          Pakistan passport photo size is 35x45mm. This guide shows the exact size in inches, pixels and
          cm, plus the online portal upload size of 350x467 px — and how to make a passport photo online
          free in seconds, without going to a studio.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="#photo-tool"
            className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
          >
            Make Passport Photo Now →
          </Link>
          <Link
            href="/guides/cnic-photo-size-pakistan"
            className="inline-block rounded-xl border-2 border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            CNIC Photo Size
          </Link>
        </div>
      </header>

      <p className="mt-4 text-sm text-slate-500">
        Last checked: 26 November 2026 — sizes and fees verified against DGIP pages.
      </p>

      <section aria-label="Quick answer" className="mt-8 rounded-3xl bg-blue-50 p-6 ring-1 ring-blue-200 sm:p-8">
        <h2 className="text-xl font-bold text-slate-900">Quick answer</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          The printed passport photo in Pakistan is <strong>35 x 45mm</strong> (about 1.38 x 1.77
          inches). The DGIP online portal asks for a digital upload of <strong>350 x 467 pixels</strong>,
          in JPEG, on a plain white background, and not more than 3 MB. If you go to a passport office
          in person, you bring no photo at all — staff take it at the counter.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Exact size — mm, inches, cm, pixels</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          If a form asks for passport photo size in Pakistan, use this one size in every unit:
        </p>
        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-3">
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
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Ratio</p>
            <p className="mt-2 font-bold text-slate-900">7 : 9</p>
            <p className="mt-1 text-sm text-slate-600">about 7:9 (taller than wide)</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Online portal upload</p>
            <p className="mt-2 font-bold text-slate-900">350 × 467 px</p>
            <p className="mt-1 text-sm text-slate-600">JPEG, white background, up to 3 MB</p>
          </div>
        </div>
        <p className="mt-5 leading-relaxed text-slate-700">
          Pixel size depends on DPI. A form that asks for passport photo size in pixels usually means
          300 DPI, which gives 413 x 531 pixels. If the form asks for a different DPI, the pixel numbers
          change even though the physical size stays 35x45mm. Always read what the form asks for.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The head in the photo matters too. DGIP asks for the head to measure 29 to 34 mm from chin to
          crown — that is most of the photo height, so your face should fill the frame from the top of
          the head to the shoulders, without a lot of empty space above.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Always re-check the official DGIP rules before you submit, because requirements can change.
          This guide gives the commonly used size, not a guarantee that every office will accept it
          without checking.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">The DGIP online portal: 350 x 467 pixels</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          The printed size and the portal size are two different things, and mixing them up is the most
          common reason a passport upload fails. The 35x45mm size is for a printed photo. The DGIP
          online portal — the e-Services portal at onlinemrp.dgip.gov.pk — asks for a digital file
          instead: a colour picture, 350 x 467 pixels, in JPEG, on a plain white background, and not
          more than 3 MB.
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm sm:text-base">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="py-3 pr-4 font-semibold text-slate-900">Portal requirement</th>
                <th className="py-3 font-semibold text-slate-900">What DGIP asks for</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">Pixel size</td>
                <td className="py-3">350 x 467 pixels</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">File format</td>
                <td className="py-3">JPEG / JPG only — a PNG or HEIC file renamed to .jpg is rejected</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">File size</td>
                <td className="py-3">Not more than 3 MB (keep it under 3,000,000 bytes to be safe)</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">Background</td>
                <td className="py-3">Plain white, with no shadows</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">Photo age</td>
                <td className="py-3">Taken within the last 6 months</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">Head height</td>
                <td className="py-3">29 to 34 mm from chin to crown</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium">Editing</td>
                <td className="py-3">No filters, beauty mode or retouching — the picture must not be edited in software</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 leading-relaxed text-slate-700">
          One thing to know before you upload: two DGIP pages give different file-size limits. The
          online passport service page says not more than 3 MB, while the photo-requirements page on
          the portal says not more than 5 MB. A file under 3 MB satisfies both, so keep yours under
          3 MB and you do not have to worry about which page the portal is following that day.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Inside Pakistan, the online portal handles renewals — your old passport must have expired or
          have less than a year left. A first adult passport still means visiting a Regional Passport
          Office, where DGIP staff take your photo at the counter. Overseas Pakistanis use the same
          portal for renewals and for newborn applications. The portal also asks for a scanned fingerprint form. Download the form from your account
          after you log in, capture your prints on it, and upload a scan at 600 dpi in grayscale —
          a phone photo of the form is not a scan. Keep the form ready before you start the online
          application, because the portal will not let you finish without it.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The tool on this page has the DGIP online portal 350x467 px size built in — it is the
          first size in the list. Choose it, and the tool crops your photo to exactly 350 x 467
          pixels and saves a JPEG — you do not have to guess the numbers yourself.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Visa photo: same size, a much smaller file</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Visitors to Pakistan apply through the Pakistan Online Visa System (visa.nadra.gov.pk),
          and its photo rule is easy to mix up with the passport portal rule. The shape is the
          same — 35 x 45 mm, plain white background, face 70 to 80% of the frame, no glasses,
          taken within 6 months — but the file limit is far smaller: the photo must be
          <strong>no more than 350 KB</strong>, at least 350 x 467 pixels, in JPEG or PNG. The
          passport portal allows up to 3 MB; the visa system does not.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Make the photo here with the DGIP online portal 350x467 px size, then set Max file size
          to 350 KB in the tool — it lowers the JPG quality until the file fits under 350 KB, and
          shows the real file size before you download.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Children and B-Form: who brings a photo</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          In Pakistan, and at Pakistan missions abroad, children do not bring a photo — the
          official takes it at the counter, just like an adult&apos;s. The one exception is a
          newborn applying from abroad through the online portal: for a baby up to 2 years old,
          the parent uploads a colour photo on a white background, 350 x 467 pixels, in JPEG, and
          not more than 3 MB. DGIP publishes no special baby rules — no allowance for closed eyes
          or a baby that will not look at the camera — so follow the adult rules.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The B-Form (Child Registration Certificate) has its own rule. NADRA photographs the child
          from age 3, with iris scans, and adds fingerprints from age 10. Under 3, no biometrics
          are needed — but a photo is still required on the B-Form when it will be used for a
          passport, and the parent can capture or upload it in the PakID app (upload is only for
          under-3s). NADRA publishes no size for B-Form photos. For a passport, a child under 10
          needs the original B-Form or Family Registration Certificate; from 10 to 17, an updated
          B-Form with photo and fingerprints, or a Juvenile Card.
        </p>
      </section>

      <section id="photo-tool" className="mt-10 scroll-mt-24">
        <h2 className="text-2xl font-bold">Make your passport photo here — free tool</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          The free passport photo maker is right here on this page. Drop your photo, choose{" "}
          <strong>Pakistan Passport 35x45mm</strong> (or the DGIP online portal 350x467 px size
          for online forms), adjust the crop so your face is centred, and download the JPG. If your
          form also has a file-size limit, set Max file size — 20, 25 or 50 KB, or your own
          number — and the tool lowers the JPG quality until the file fits under your limit, then
          shows the real file size before you download. You can also download a 4x6 inch print
          sheet with copies of your photo. Everything runs in your browser — your photo is never
          uploaded.
        </p>
        <div className="mt-5">
          <PassportPhotoMaker defaultSize="pk-passport" />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Step-by-step: make a 35x45mm photo online</h2>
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
          straight, eyes open, mouth closed, and the camera at eye level about 1 metre away. This tool
          crops and sizes your photo, but it does not remove a busy background — a plain white wall
          gives a white background.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">اردو میں طریقہ</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-slate-700">
          <li>اپنی تصویر منتخب کریں — سامنے سے لی گئی، سادہ سفید دیوار کے سامنے۔</li>
          <li>سائز منتخب کریں — پاکستان پاسپورٹ 35×45 ملی میٹر، یا آن لائن پورٹل کے لیے 350×467 پکسل۔</li>
          <li>تصویر کو کھینچ کر چہرہ گائیڈ کے اندر رکھیں۔</li>
          <li>اگر فارم میں فائل سائز کی حد ہے تو Max file size میں وہ عدد لکھیں، مثلاً 25 KB۔</li>
          <li>Make Photo دبائیں اور تصویر ڈاؤن لوڈ کریں۔</li>
        </ol>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Passport photo size in pixels — full table</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Forms and portals often ask for the photo in pixels instead of millimetres. Use this
          table — 300 DPI is the standard for printing, 600 DPI is extra sharp.
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm sm:text-base">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="py-3 pr-4 font-semibold text-slate-900">Document</th>
                <th className="py-3 pr-4 font-semibold text-slate-900">Size</th>
                <th className="py-3 pr-4 font-semibold text-slate-900">Pixels at 300 DPI</th>
                <th className="py-3 font-semibold text-slate-900">Pixels at 600 DPI</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">Pakistan Passport / CNIC</td>
                <td className="py-3 pr-4">35 x 45 mm (1.38 x 1.77 in)</td>
                <td className="py-3 pr-4">413 x 531 px</td>
                <td className="py-3">827 x 1063 px</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">US Visa</td>
                <td className="py-3 pr-4">51 x 51 mm (2 x 2 in)</td>
                <td className="py-3 pr-4">600 x 600 px</td>
                <td className="py-3">1200 x 1200 px</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium">DGIP online portal</td>
                <td className="py-3 pr-4">Digital upload</td>
                <td className="py-3 pr-4">350 x 467 px</td>
                <td className="py-3">—</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 leading-relaxed text-slate-700">
          The online application size (350 x 467 px) is what the portal commonly asks for today —
          always check the portal before applying, because requirements can change.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Inches, cm and pixels — how the numbers convert</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          The same photo has a different number in every unit, and that is where most people get
          confused. Millimetres and centimetres never change: 35mm is always 3.5 cm, and 45mm is
          always 4.5 cm. Inches are just millimetres divided by 25.4, so 35mm works out to about
          1.38 inches and 45mm to about 1.77 inches.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Pixels are the only number that moves. Pixels depend on DPI — dots per inch. The maths is
          simple: inches x DPI = pixels. So a 35x45mm photo is 207 x 266 pixels at 150 DPI, 413 x 531
          pixels at 300 DPI, and 827 x 1063 pixels at 600 DPI. The photo itself never changes size;
          only the pixel count does. Most forms that ask for pixels mean 300 DPI, so 413 x 531 is the
          number to remember for printing — and 350 x 467 is the number to remember for the DGIP
          online portal, which fixes its own pixel size.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Why passport photos get rejected</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Most rejections are not about the size at all. They are about the picture itself. These are
          the reasons that come up again and again:
        </p>
        <div className="mt-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
          <ul className="list-disc space-y-3 pl-5 text-slate-700">
            <li>
              <strong>Wrong size for the wrong place.</strong> Using a 2x2 inch (51x51mm) photo for a
              Pakistan passport form — that is the US visa size, not the Pakistan size. Or uploading
              a 413 x 531 print-size photo to the portal, which wants exactly 350 x 467 pixels.
            </li>
            <li>
              <strong>Coloured or busy background.</strong> The portal wants plain white, with no
              shadows on the wall behind you. A light grey wall in a phone photo often reads as grey,
              not white — stand close to the wall and light it well, or get the photo taken at a studio.
            </li>
            <li>
              <strong>An old photo.</strong> DGIP wants a photo taken within the last 6 months. A
              picture from two years ago, even if the size is right, can be refused.
            </li>
            <li>
              <strong>Edited or cropped from a larger picture.</strong> The portal asks that the photo
              is not edited in software such as Photoshop, and not cut down from a bigger image. Take
              the photo upright, close to the right shape, and do not retouch it.
            </li>
            <li>
              <strong>Wrong file type.</strong> The portal only accepts JPEG. A PNG or HEIC file
              renamed to .jpg is still rejected, because the file inside is not a JPEG at all.
            </li>
            <li>
              <strong>Glasses with glare, or hair over the eyes.</strong> Glasses are allowed only if
              your eyes are fully visible, with no glare and no tint. No sunglasses, and no hair
              covering your eyes.
            </li>
            <li>
              <strong>Filters, beauty mode or heavy editing.</strong> Keep the photo natural and sharp.
              The portal wants to see your real face, not a smoothed one.
            </li>
            <li>
              <strong>A blurry or dark photo.</strong> A blurry photo stays blurry — no tool can fix it.
              Start with a clear, bright photo and check it zoomed in before you upload.
            </li>
            <li>
              <strong>Forgetting file size.</strong> If the form also asks for under 50KB or 100KB, set
              Max file size in the tool on this page — it lowers the JPG quality until the file fits.
              For the DGIP portal itself, do not over-compress — it allows up to 3 MB, and a 350 x 467
              JPEG is small anyway.
            </li>
          </ul>
        </div>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Passport photo vs CNIC photo — same size, different use</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          In Pakistan both documents commonly use the same 35x45mm photo, which is why people mix them
          up. The size is the same, but the use is different. A passport photo is for a passport
          application, a CNIC photo is for your national ID card. Use a fresh, clear photo for each
          application, and do not reuse a very old photo if the form asks for a recent one. The full
          CNIC sizes — card and photo, in inches, mm, cm and pixels — are in our{" "}
          <Link href="/guides/cnic-photo-size-pakistan" className="font-semibold text-brand">
            CNIC photo size guide
          </Link>
          .
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Passport fees (e-passport)</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Since October 2026 Pakistan issues only e-passports — new machine-readable passports
          (MRPs) are no longer issued. These are the DGIP e-passport fees for applying inside
          Pakistan:
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm sm:text-base">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="py-3 pr-4 font-semibold text-slate-900">Pages</th>
                <th className="py-3 pr-4 font-semibold text-slate-900">Validity</th>
                <th className="py-3 pr-4 font-semibold text-slate-900">Normal</th>
                <th className="py-3 font-semibold text-slate-900">Urgent</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">36 pages</td>
                <td className="py-3 pr-4">5 years</td>
                <td className="py-3 pr-4">Rs 9,000</td>
                <td className="py-3">Rs 15,000</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">36 pages</td>
                <td className="py-3 pr-4">10 years</td>
                <td className="py-3 pr-4">Rs 13,500</td>
                <td className="py-3">Rs 22,500</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">72 pages</td>
                <td className="py-3 pr-4">5 years</td>
                <td className="py-3 pr-4">Rs 16,500</td>
                <td className="py-3">Rs 27,000</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium">72 pages</td>
                <td className="py-3 pr-4">10 years</td>
                <td className="py-3 pr-4">Rs 24,750</td>
                <td className="py-3">Rs 40,500</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 leading-relaxed text-slate-700">
          Normal processing takes about 21 days, urgent about 5 days. Applying online adds about
          Rs 1,000 in service charges. Children under 15 get a 5-year passport only. Fees change
          from time to time, so check the total on dgip.gov.pk before you pay.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Official sources</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Passport rules change, so check the official pages before you apply. These are the
          Directorate General of Immigration &amp; Passports pages that set the sizes on this page:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
          <li>
            <a
              href="https://onlinemrp.dgip.gov.pk/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand"
            >
              DGIP e-Services Portal (onlinemrp.dgip.gov.pk)
            </a>{" "}
            — the official online passport portal: register, renew, and upload your photo.
          </li>
          <li>
            <a
              href="https://onlinemrp.dgip.gov.pk/photo-requirements"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand"
            >
              DGIP photo requirements (onlinemrp.dgip.gov.pk/photo-requirements)
            </a>{" "}
            — the portal&apos;s own photo rules: size, background, and file limits.
          </li>
          <li>
            <a
              href="https://dgip.gov.pk/eServices/online-passport.php"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand"
            >
              DGIP online passport service (dgip.gov.pk)
            </a>{" "}
            — the Directorate&apos;s online passport page, with the 350 x 467 px upload size.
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
        <h2 className="text-2xl font-bold">Make your 35x45mm passport photo now</h2>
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
          Need a different size? See{" "}
          <Link href="/guides/us-visa-photo-size" className="font-semibold text-white">
            US Visa Photo Size (2x2 inch)
          </Link>{" "}
          or{" "}
          <Link href="/guides/cnic-photo-size-pakistan" className="font-semibold text-white">
            CNIC Photo Size in Pakistan
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
