import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const CnicPhotocopyMaker = dynamic(() => import("@/components/CnicPhotocopyMaker"), { ssr: false });

export const metadata: Metadata = {
  title: "CNIC Photocopy Maker — Front & Back on One A4 Page (Free)",
  description:
    "Make a CNIC photocopy online free — front and back on one A4 page at true size (85.6×54 mm), 1, 2, 4 or 8 copies, watermark and print-ready PDF.",
  alternates: { canonical: "/guides/cnic-photocopy-online" },
};

const FAQ: [string, string][] = [
  [
    "How can I make a CNIC photocopy online?",
    "Add a photo of the front and back of your CNIC in the free tool on this page, choose how many copies you need, click Make A4 Sheet, and download the JPG or PDF. Print it on A4 paper at 100% (Actual Size) and your front-and-back copy is ready — no scanner or photocopy shop needed.",
  ],
  [
    "What is the correct size for a CNIC photocopy?",
    "A CNIC copy should be the true card size: 85.6 x 53.98 mm (3.370 x 2.125 inches) per side, placed on an A4 page. When printing, choose A4 and 100% scale — 'Fit to page' changes the size.",
  ],
  [
    "Can I put the CNIC front and back on one page?",
    "Yes. That is exactly what this tool makes: front and back on a single A4 page, each at true card size. One copy is front above back; with 2 or 4 copies the pairs sit side by side, and 8 copies print on two sheets.",
  ],
  [
    "How many copies can I print on one A4 page?",
    "One A4 sheet holds 1, 2 or 4 copies at true size — each copy is a front and a back. Eight copies need two A4 sheets, because 16 true-size cards do not fit on one page.",
  ],
  [
    "Why do banks ask for a CNIC photocopy?",
    "Banks and offices keep a CNIC copy for identity verification and their records — account opening, SIM registration, jobs and admissions. Colour copies are usually preferred because the photo and card details stay clear.",
  ],
  [
    "What is an attested CNIC copy, and when do I need one?",
    "An attested copy is a photocopy that a gazetted officer has signed and stamped to confirm it is a true copy of the original. Some government offices and universities ask for attested copies with admission or job forms. Most banks and SIM shops accept a plain copy. Read the form instructions — if it says 'attested', a plain print will not do.",
  ],
  [
    "Should I write something on my CNIC copy?",
    "Yes — a purpose watermark is a good safety habit, for example 'For Bank Account Only'. It stops the copy being reused for anything else. The tool on this page can print the watermark across both sides for you.",
  ],
  [
    "Is my CNIC uploaded to a server?",
    "No. The tool works entirely in your browser. Your CNIC photos are never uploaded or stored — close the tab and they are gone.",
  ],
  [
    "Can I make a black-and-white photocopy, or must it be colour?",
    "Colour is the safe choice — banks and NADRA-related work expect the photo and card colours to be clear. A black-and-white copy is fine only when the office says so. If the form does not say, print in colour.",
  ],
];

const STEPS = [
  "Photograph the front of your CNIC straight, in bright light, with the card filling the frame. Add it in the CNIC Front box below.",
  "Photograph the back the same way and add it in the CNIC Back box.",
  "Choose how many copies you need — 1, 2, 4 or 8 — and optionally type a purpose watermark, for example 'For Bank Account Only'.",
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
          CNIC Photocopy Maker — Front &amp; Back on One A4 Page
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          Banks, SIM shops and offices ask for a CNIC photocopy again and again. This guide shows
          how to make one at home — front and back on a single A4 page, at the true card size, with
          1, 2, 4 or 8 copies, free and without a scanner.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="#photocopy-tool"
            className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
          >
            Make Your CNIC Photocopy Now →
          </Link>
          <Link
            href="/guides/cnic-photo-size-pakistan"
            className="inline-block rounded-xl border-2 border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            CNIC Photo Size Guide
          </Link>
        </div>
      </header>

      <p className="mt-4 text-sm text-slate-500">Last checked: 25 November 2026</p>

      <section aria-label="Quick answer" className="mt-6 rounded-3xl bg-blue-50 p-6 ring-1 ring-blue-200 sm:p-8">
        <h2 className="text-xl font-bold text-slate-900">Quick answer</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          A CNIC photocopy puts the <strong>front and back of your card on one A4 page</strong>, each
          side at the true card size of <strong>3.370 x 2.125 inches</strong> (85.60 x 53.98 mm,{" "}
          <strong>1011 x 638 pixels</strong> at 300 DPI). The tool on this page makes{" "}
          <strong>1, 2, 4 or 8 copies</strong> — 8 copies print on two A4 sheets. Print on A4 paper
          at <strong>100% (Actual Size)</strong>, never &ldquo;Fit to page&rdquo;, or the size will
          be wrong.
        </p>
      </section>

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
            <p className="mt-1 text-sm text-slate-600">210 x 297 mm — 1, 2 or 4 copies per sheet, 8 copies on two sheets</p>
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
          for you, tell them clearly: A4 paper, actual size, no scaling. Measure the copy with a
          ruler — the card should be 85.6 mm wide. If it is not, the printer scaled it.
        </p>
      </section>

      <section className="mt-10" id="photocopy-tool">
        <h2 className="text-2xl font-bold">Make your CNIC photocopy here — free tool</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          No need to go anywhere else: the CNIC Photocopy Maker is right here on this page. Add the
          front and back photos of your CNIC, choose how many copies you need, add a watermark if
          you want one, and download your A4 sheet. Your CNIC is processed in your browser and never
          uploaded.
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
          the name, CNIC number and photo should be easy to read before you print. If your photo is
          small or blurry, the tool will warn you — no tool can add detail that was never in the
          photo.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">How many copies fit on one A4 page?</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          One copy is a front and a back — two cards. An A4 page at true size holds 1, 2 or 4
          copies. Eight copies need two sheets, because 16 true-size cards cannot fit on one A4
          page.
        </p>
        <div className="mt-5 overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-5 py-3 font-bold text-slate-900">Copies</th>
                <th className="px-5 py-3 font-bold text-slate-900">Cards on the sheet</th>
                <th className="px-5 py-3 font-bold text-slate-900">Sheets</th>
                <th className="px-5 py-3 font-bold text-slate-900">When you need it</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="px-5 py-3 font-semibold">1 copy</td>
                <td className="px-5 py-3">1 front + 1 back</td>
                <td className="px-5 py-3">1</td>
                <td className="px-5 py-3">One bank visit, one SIM, one form</td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-semibold">2 copies</td>
                <td className="px-5 py-3">2 fronts + 2 backs</td>
                <td className="px-5 py-3">1</td>
                <td className="px-5 py-3">Bank asks for two, or one spare for your own file</td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-semibold">4 copies</td>
                <td className="px-5 py-3">4 fronts + 4 backs</td>
                <td className="px-5 py-3">1</td>
                <td className="px-5 py-3">Job applications, admissions, several offices at once</td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-semibold">8 copies</td>
                <td className="px-5 py-3">8 fronts + 8 backs</td>
                <td className="px-5 py-3">2</td>
                <td className="px-5 py-3">A full set for the family file, or a whole admission round</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-5 leading-relaxed text-slate-700">
          Every copy on the sheet is the same true size — the tool never shrinks a copy to squeeze
          more of them on the page, because a shrunken copy is not a true copy and a bank can refuse
          it. If you need more than 8, print the sheet twice. Cut along the light guide lines and
          each copy comes out clean.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Where you will need a CNIC photocopy</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          The CNIC copy is the one document almost every office in Pakistan asks for. Keep a few
          ready at home.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-slate-700">
          <li>
            <strong>Bank account:</strong> opening an account, updating your record, or applying for
            a debit card. Banks usually want a colour copy, often with a purpose watermark.
          </li>
          <li>
            <strong>SIM and mobile:</strong> a new SIM or a connection transfer. The shop keeps one
            copy for its record.
          </li>
          <li>
            <strong>Jobs:</strong> government and private job forms almost always ask for a CNIC copy
            with the application, and again at the interview.
          </li>
          <li>
            <strong>Admission:</strong> schools, colleges and universities ask for a copy with the
            admission form, and sometimes an attested one — see below.
          </li>
          <li>
            <strong>Passport and visa:</strong> a CNIC copy goes with most passport and visa
            paperwork.
          </li>
          <li>
            <strong>By email or WhatsApp:</strong> many offices now accept a clear scan sent online.
            The PDF from this tool works for that.
          </li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Print settings that keep the size exact</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Most wrong-size copies are a print problem, not a tool problem. These settings keep the
          copy true:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-slate-700">
          <li>
            <strong>Paper:</strong> A4 (210 x 297 mm). Do not use Letter — it is a different size
            and the printer will scale the page to fit.
          </li>
          <li>
            <strong>Scale:</strong> 100%, or &ldquo;Actual Size&rdquo;. Never choose &ldquo;Fit to
            page&rdquo;, &ldquo;Shrink to fit&rdquo; or &ldquo;Scale to fit&rdquo; — each one changes
            the card size.
          </li>
          <li>
            <strong>File:</strong> the PDF is the safest choice, because it is built in exact
            millimetres. The JPG works too, but only if the printer does not resize it.
          </li>
          <li>
            <strong>Colour:</strong> print in colour. A black-and-white copy is fine only when the
            office says so — most banks want colour.
          </li>
          <li>
            <strong>Check with a ruler:</strong> after printing, measure the card on the paper. It
            should be 85.6 mm wide and 54 mm tall. If it is smaller or larger, the scale setting
            was wrong — change it and print again.
          </li>
        </ul>
        <p className="mt-4 leading-relaxed text-slate-700">
          If a shop prints for you, say clearly: &ldquo;A4, actual size, no scaling.&rdquo; Then
          measure the first print before you pay.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Attested copy vs plain copy</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          A plain copy is just the print — good enough for banks, SIM shops and most offices. An
          attested copy is a photocopy that a gazetted officer has signed and stamped, confirming it
          is a true copy of the original card. The officer signs across the copy itself, usually with
          their name, designation and official stamp.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          You need an attested copy only when the form asks for one. Admission forms and some
          government job applications say &ldquo;attested copy&rdquo; clearly. If the form does not
          say attested, a plain copy is fine. To get one attested, take the original CNIC and the
          print to a gazetted officer; they check the original against the copy, then sign and stamp
          it. Never leave your CNIC card with anyone.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Stay safe: put a purpose on your copy</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          A CNIC copy shows your name, photo, CNIC number and family details. Handed over once, it
          can be copied again and used for things you never agreed to. The standard
          protection is simple: write the purpose across the copy — for example{" "}
          <strong>&ldquo;For Bank Account Only&rdquo;</strong> or <strong>&ldquo;For SIM Verification&rdquo;</strong>.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The tool above prints that watermark lightly across both sides, so the copy stays readable
          for its one job and useless for anything else. Leave it empty only when the office
          specifically refuses watermarked copies. Never send an unwatermarked CNIC copy to a
          stranger on WhatsApp or email — once it is out of your hands, you cannot take it back.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Common mistakes</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-slate-700">
          <li>
            <strong>Printing with &ldquo;Fit to page&rdquo;:</strong> the most common mistake. The
            copy comes out smaller than the real card and the bank refuses it. Always use 100%.
          </li>
          <li>
            <strong>A blurry phone photo:</strong> if the original photo is blurry, the print will
            be blurry. Photograph in bright light, hold the phone steady, and fill the frame with
            the card.
          </li>
          <li>
            <strong>Flash glare:</strong> the card surface is shiny, and flash makes a white spot
            over the photo or number. Use daylight or room light, not flash.
          </li>
          <li>
            <strong>Cropped edges:</strong> if a corner is outside the photo, it is missing from the
            copy. Keep all four edges inside the frame.
          </li>
          <li>
            <strong>Wrong paper size:</strong> Letter paper instead of A4 makes the printer scale
            the page. Use A4.
          </li>
          <li>
            <strong>No watermark:</strong> a plain copy with no purpose written on it can be reused
            anywhere. Add the watermark unless the office refuses it.
          </li>
          <li>
            <strong>An old or damaged card photo:</strong> if the card is scratched or faded, the
            copy will be too. Photograph a clean card.
          </li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Make it on your phone</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          You do not need a computer or a scanner. Open this page on your phone, photograph the
          front and back of your CNIC, and add both photos in the tool above. Choose the copies you
          need, tap Make A4 Sheet, and download the PDF. Print it at home, or send the PDF to a
          nearby print shop on WhatsApp — just tell the shop &ldquo;A4, actual size, no
          scaling&rdquo;. Photograph on a plain dark surface so the card edges are easy to see, and
          wipe the card clean first.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Official sources</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Card rules and fees change from time to time, so the final word is always NADRA itself:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-slate-700">
          <li>
            <a
              href="https://www.nadra.gov.pk/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand hover:underline"
            >
              NADRA — National Database &amp; Registration Authority (nadra.gov.pk)
            </a>{" "}
            — NADRA&apos;s official website: identity services, fees and announcements.
          </li>
          <li>
            <a
              href="https://id.nadra.gov.pk/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand hover:underline"
            >
              Pak Identity — NADRA online applications (id.nadra.gov.pk)
            </a>{" "}
            — NADRA&apos;s official online portal for CNIC renewal, modification and NICOP.
          </li>
          <li>
            <a
              href="https://www.nadra.gov.pk/feeStructure"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand hover:underline"
            >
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
