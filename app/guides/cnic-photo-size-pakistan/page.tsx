import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const PassportPhotoMaker = dynamic(() => import("@/components/PassportPhotoMaker"), { ssr: false });

export const metadata: Metadata = {
  title: "CNIC Size in Inches, mm, cm and Pixels — Card & Photo Size | PixelTools",
  description:
    "CNIC size in inches: card 3.370 × 2.125 in and photo 35×45 mm — all sizes in mm, cm and pixels, plus a free CNIC photo maker. No upload, no signup.",
  alternates: { canonical: "/guides/cnic-photo-size-pakistan" },
};

const FAQ: [string, string][] = [
  [
    "What is CNIC size in inches?",
    "The CNIC card itself is 3.370 x 2.125 inches (85.60 x 53.98 mm) — the standard ID-1 size, the same size as a bank debit or credit card. This is the size of the plastic card. The photo printed on it and asked on CNIC forms is a separate size: 35 x 45mm.",
  ],
  [
    "What is CNIC photo size in Pakistan?",
    "CNIC forms commonly ask for a 35mm x 45mm photo (about 1.38 x 1.77 inches, about 3.5 x 4.5 cm, about 413 x 531 pixels at 300 DPI). Always check the exact CNIC form instructions, because requirements can change.",
  ],
  [
    "Is CNIC photo size the same as passport photo size?",
    "In Pakistan both commonly use 35x45mm, but they are for different documents. Use the size the form asks for, and re-check official NADRA rules before you submit.",
  ],
  [
    "What is CNIC photo size in pixels?",
    "At 300 DPI, a 35x45mm CNIC photo is about 413 x 531 pixels. If the form asks for pixels, check what DPI it means, because pixel size depends on DPI.",
  ],
  [
    "What background should a CNIC photo have?",
    "Use a plain white background — a white wall in bright daylight works best. This tool does not remove a busy background, so start with a plain background.",
  ],
  [
    "Can I make a CNIC photo online free?",
    "Yes. Use the free tool on this page (or open the Passport Photo Maker), choose the Pakistan CNIC 35x45mm size, preview the crop, and download the JPG — no login, no watermark, and your photo never leaves your device.",
  ],
  [
    "What is CNIC size in cm and mm?",
    "The CNIC card is 8.56 x 5.40 cm, which is 85.60 x 53.98 mm. At 300 DPI print quality that is 1011 x 638 pixels, and at 600 DPI it is 2022 x 1276 pixels.",
  ],
  [
    "Is a Smart CNIC the same size as the old NIC card?",
    "Yes. The old NIC, the Smart CNIC and the NICOP all use the same standard card size: 85.60 x 53.98 mm (3.370 x 2.125 inches). Only the chip and printed features differ, not the card dimensions.",
  ],
  [
    "What file size should my CNIC photo be for an online form?",
    "It depends on the form. Many online forms ask for a small file, often under 100KB or under 50KB, and a JPG file only. Make the 35x45mm photo first, then compress it to the size the form asks for — the free tools on this site can do both. Always read the form's own instructions before you upload.",
  ],
];

const STEPS = [
  "Open the Passport Photo Maker tool and drop your photo onto the upload area, or click to choose a file.",
  "Choose 35x45mm size (Pakistan CNIC).",
  "Preview the cropped photo and check that your face is centred, with head and shoulders visible and a plain white background.",
  "Click Download Photo to save your JPG. If the form also asks for a small file size, compress it with Compress Image to 100KB or 50KB.",
];

export default function GuidePage() {
  const pageUrl = `${SITE_URL}/guides/cnic-photo-size-pakistan`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "How to make a CNIC size photo in Pakistan",
        description: "Make a 35x45mm CNIC photo for Pakistan, in your browser.",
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
          { "@type": "ListItem", position: 3, name: "CNIC Size in Inches", item: pageUrl },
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
          CNIC Size in Inches (Card and Photo)
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          Two numbers, that is all you need. The CNIC card is 3.370 x 2.125 inches, and the photo
          that goes on CNIC forms is 35 x 45mm. This guide gives you both sizes in inches, mm, cm
          and pixels, plus a free tool to make the photo yourself.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="#photo-tool"
            className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
          >
            Make Your CNIC Photo Now →
          </Link>
          <Link
            href="/guides/passport-photo-size-pakistan"
            className="inline-block rounded-xl border-2 border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            Passport Photo Size
          </Link>
        </div>
      </header>

      <section aria-label="Quick answer" className="mt-8 rounded-3xl bg-blue-50 p-6 ring-1 ring-blue-200 sm:p-8">
        <h2 className="text-xl font-bold text-slate-900">Quick answer</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          The CNIC <strong>card</strong> is <strong>3.370 x 2.125 inches</strong> (85.60 x 53.98 mm)
          — the same size as a bank card. The CNIC <strong>photo</strong> is <strong>35 x 45mm</strong>{" "}
          (about 1.38 x 1.77 inches, about 413 x 531 pixels at 300 DPI). If a form asks for a photo,
          it means the 35x45mm photo. If it asks for the card size, it means the 3.370 x 2.125 inch
          card.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Exact CNIC photo size</h2>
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
          Check the exact CNIC form or NADRA instructions before you submit — requirements can
          change, and some forms also ask for a file size limit such as under 100KB or 50KB, or a
          JPG file only.
        </p>
      </section>

      <section id="photo-tool" className="mt-10 scroll-mt-24">
        <h2 className="text-2xl font-bold">Make your CNIC photo here — free tool</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          No need to go anywhere else: the free CNIC photo maker is right here on this page. Drop
          your photo, choose the <strong>Pakistan CNIC 35x45mm</strong> size, adjust the crop so
          your face is centred, and download the JPG. Everything runs in your browser — your photo
          is never uploaded.
        </p>
        <div className="mt-5">
          <PassportPhotoMaker defaultSize="pk-cnic" />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Step-by-step: make a CNIC photo online</h2>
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
          Take your photo in bright daylight in front of a plain white wall, face straight, camera at
          eye level about 1 metre away. No filters or beauty mode. The tool crops and sizes your
          photo, but it cannot fix a blurry photo or a busy background.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Why the CNIC size confuses everyone</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          People search for “CNIC size in inches” and get two different answers, and both are right.
          One is the size of the plastic card. The other is the size of the photo. The rule is
          simple: a form asking for a photo wants the 35x45mm picture of your face, and a bank
          asking for a CNIC photocopy wants the card, full size, front and back, at 3.370 x 2.125
          inches.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Pakistani CNIC card size in inches</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          The CNIC card itself — the plastic card — is <strong>3.370 x 2.125 inches</strong>. That
          is the standard ID-1 card size used all over the world, exactly the same size as a bank
          debit or credit card. The old NIC, the Smart CNIC and the NICOP all share this same size.
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm sm:text-base">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="py-3 pr-4 font-semibold text-slate-900">Unit</th>
                <th className="py-3 pr-4 font-semibold text-slate-900">Width</th>
                <th className="py-3 font-semibold text-slate-900">Height</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">Inches</td>
                <td className="py-3 pr-4">3.370 in</td>
                <td className="py-3">2.125 in</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">Millimetres</td>
                <td className="py-3 pr-4">85.60 mm</td>
                <td className="py-3">53.98 mm</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">Centimetres</td>
                <td className="py-3 pr-4">8.56 cm</td>
                <td className="py-3">5.40 cm</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">Pixels at 72 DPI (screen)</td>
                <td className="py-3 pr-4">243 px</td>
                <td className="py-3">153 px</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">Pixels at 300 DPI (print)</td>
                <td className="py-3 pr-4">1011 px</td>
                <td className="py-3">638 px</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium">Pixels at 600 DPI (sharp print)</td>
                <td className="py-3 pr-4">2022 px</td>
                <td className="py-3">1276 px</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 leading-relaxed text-slate-700">
          The card corners are rounded, with a corner radius of about 3.18 mm. If you print a CNIC
          copy or design at home, always print at <strong>100% (Actual Size)</strong> — if the
          printer scales it even a little, the copy will not match the real card size and banks can
          reject it. If you need both sides of the card on one page, use the{" "}
          <Link href="/guides/cnic-photocopy-online" className="font-semibold text-brand">
            CNIC photocopy guide
          </Link>{" "}
          — it shows how to put the front and back on one A4 page at the right size.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">NIC Size in Inches (Old NIC and Smart CNIC Are the Same Size)</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          If you still have the old paper-style NIC, or your parents do, you might wonder whether
          its size is different from the new Smart CNIC. It is not. The old NIC, the Smart CNIC and
          the NICOP for overseas Pakistanis are all the same card: 3.370 x 2.125 inches, or 85.60 x
          53.98 mm. What changed is what is on the card, not how big it is — the Smart CNIC added a
          chip and newer security features, and the NICOP is for Pakistanis living abroad. NADRA kept
          the card to the same international ID-1 standard, so it still fits the same wallets, card
          readers and bank machines.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          So if a form says “NIC size” instead of “CNIC size”, do not worry. Same card, same
          numbers: 3.370 x 2.125 inches for the card, 35x45mm for the photo.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">CNIC photo size in pixels — what DPI means</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          A photo that is 35x45mm on paper does not have one fixed pixel size. Pixels depend on DPI
          — dots per inch. The millimetres never change. The pixels do. The maths is simple: inches
          × DPI = pixels.
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm sm:text-base">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="py-3 pr-4 font-semibold text-slate-900">DPI</th>
                <th className="py-3 pr-4 font-semibold text-slate-900">Width</th>
                <th className="py-3 font-semibold text-slate-900">Height</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">150 DPI (screen / low print)</td>
                <td className="py-3 pr-4">about 207 px</td>
                <td className="py-3">about 266 px</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">300 DPI (standard print)</td>
                <td className="py-3 pr-4">about 413 px</td>
                <td className="py-3">about 531 px</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium">600 DPI (sharp print)</td>
                <td className="py-3 pr-4">about 826 px</td>
                <td className="py-3">about 1062 px</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 leading-relaxed text-slate-700">
          Most forms that ask for pixels mean 300 DPI, so 413 x 531 is the number to remember.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">What file size do online CNIC forms ask for?</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Size in millimetres is only half the story for an online form. The form also cares how big
          the file is — and that limit changes from one form to another. Some ask for under 100KB,
          some for under 50KB, so always read the upload instructions on the form itself.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The order of work matters. First make the photo the right size — 35x45mm, about 413 x 531
          pixels. Then shrink the file to the size the form asks for, with{" "}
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

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Where you will need these sizes</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          The CNIC is the one document almost every Pakistani adult needs. NADRA asks for the photo
          when you apply for or renew a card. Banks ask for a CNIC photocopy when you open an
          account. Mobile companies ask for it for a SIM. Schools, colleges and employers ask for a
          CNIC copy with admission and job forms, and job portals are the strictest about file size.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">CNIC vs passport photo — what is different?</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          The size is commonly the same (35x45mm), but the use is different. A passport photo is for
          a passport application, a CNIC photo is for your national ID card. Use a fresh, clear photo
          for each application, and do not reuse a very old photo if the form asks for a recent one.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          If the CNIC form asks for a small file size, make the 35x45mm photo first, then compress it
          with{" "}
          <Link href="/tools/compress-image-to-100kb" className="font-semibold text-brand">
            Compress Image to 100KB
          </Link>{" "}
          or{" "}
          <Link href="/tools/compress-image-to-50kb" className="font-semibold text-brand">
            Compress Image to 50KB
          </Link>
          . For passport rules, see the{" "}
          <Link href="/guides/passport-photo-size-pakistan" className="font-semibold text-brand">
            passport photo size in Pakistan
          </Link>{" "}
          guide — the size is the same, but the portal rules are worth checking separately.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Official sources</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Card rules and fees change from time to time, so the final word is always NADRA itself:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-slate-700">
          <li>
            <a href="https://www.nadra.gov.pk/" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand">
              NADRA — National Database &amp; Registration Authority (nadra.gov.pk)
            </a>{" "}
            — NADRA&apos;s official website: identity services, fees and announcements.
          </li>
          <li>
            <a href="https://id.nadra.gov.pk/" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand">
              Pak Identity — NADRA online applications (id.nadra.gov.pk)
            </a>{" "}
            — NADRA&apos;s official online portal for CNIC renewal, modification and NICOP.
          </li>
          <li>
            <a href="https://www.nadra.gov.pk/feeStructure" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand">
              NADRA fee structure (nadra.gov.pk/feeStructure)
            </a>{" "}
            — the official processing fees and timelines for CNIC, Smart NIC and NICOP.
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
        <h2 className="text-2xl font-bold">Make your CNIC photo now</h2>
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
          <Link href="/guides/how-to-take-a-cnic-photo" className="font-semibold text-white">
            How to Take a CNIC Photo That NADRA Accepts
          </Link>
          ,{" "}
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
