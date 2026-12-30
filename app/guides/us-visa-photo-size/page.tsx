import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const PassportPhotoMaker = dynamic(() => import("@/components/PassportPhotoMaker"), { ssr: false });

export const metadata: Metadata = {
  title: "US Visa Digital Photo Requirements: 600–1200 px, 240 KB | PixelTools",
  description:
    "Official US Department of State digital photo rules: square JPEG, 600–1200 pixels, maximum 240 KB, colour sRGB. Printed 2×2 inch rules are separate.",
  alternates: { canonical: "/guides/us-visa-photo-size" },
};

const pageUrl = `${SITE_URL}/guides/us-visa-photo-size`;
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "US Visa Digital Photo Requirements",
      description: "Officially sourced US visa digital image and printed photo requirements.",
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
        { "@type": "ListItem", position: 3, name: "US Visa Photo Requirements", item: pageUrl },
      ],
    },
  ],
};

export default function GuidePage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:py-12">
      <JsonLd data={schema} />
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">
        <Link href="/" className="hover:text-brand">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/guides" className="hover:text-brand">Guides</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">US Visa Photo Requirements</span>
      </nav>

      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">United States · Department of State</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
          US Visa Digital Photo Requirements
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
          For visa categories that require a digital image, the US Department of State specifies a
          square colour JPEG between <strong>600 × 600</strong> and <strong>1200 × 1200 pixels</strong>,
          with a maximum file size of <strong>240 KB</strong>. The photo must also meet composition
          and appearance rules. A correctly sized square crop alone does not guarantee acceptance.
        </p>
        <p className="mt-3 text-sm text-slate-500">Official source checked: 30 December 2026. Always follow the instructions for your visa category and consular post.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos/digital-image-requirements.html" target="_blank" rel="noopener noreferrer" className="rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800">
            Official digital image requirements
          </a>
          <a href="https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos.html" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-800 hover:bg-slate-50">
            Full photo requirements
          </a>
        </div>
      </header>

      <section className="mt-10 rounded-3xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-slate-950">Digital image specifications</h2>
        <div className="mt-5 overflow-x-auto rounded-2xl bg-white">
          <table className="w-full border-collapse text-left">
            <tbody className="divide-y divide-slate-100">
              <tr><th scope="row" className="px-4 py-3 font-semibold">Shape</th><td className="px-4 py-3">Square (equal width and height)</td></tr>
              <tr><th scope="row" className="px-4 py-3 font-semibold">Dimensions</th><td className="px-4 py-3">Minimum 600 × 600 px; maximum 1200 × 1200 px</td></tr>
              <tr><th scope="row" className="px-4 py-3 font-semibold">File format</th><td className="px-4 py-3">JPEG</td></tr>
              <tr><th scope="row" className="px-4 py-3 font-semibold">File size</th><td className="px-4 py-3">240 KB or less</td></tr>
              <tr><th scope="row" className="px-4 py-3 font-semibold">Colour</th><td className="px-4 py-3">24-bit colour in sRGB</td></tr>
              <tr><th scope="row" className="px-4 py-3 font-semibold">Compression</th><td className="px-4 py-3">Compression ratio no greater than 20:1</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          These specifications apply to the digital-image categories described by the Department of State.
          Your DS-160, DS-1648 or other application instructions determine which submission method applies.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">Appearance and composition</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-700">
          <li>Use a colour photo taken within the last six months that reflects your current appearance.</li>
          <li>Use a plain white or off-white background with even lighting.</li>
          <li>Face the camera directly with a neutral expression and both eyes open.</li>
          <li>The head should occupy 50% to 69% of the image height, measured from the top of the hair to the bottom of the chin.</li>
          <li>Do not use filters or digitally alter your appearance. Glasses are generally not allowed except for limited medical circumstances described by the Department of State.</li>
        </ul>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          Review the official photo examples and the full rules before submitting. The embassy or consulate
          makes the final decision about whether a photo is acceptable.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">Make a square crop</h2>
        <p className="mt-3 leading-7 text-slate-700">
          The tool below starts with a 600 × 600 pixel square crop, which is the minimum digital dimension
          listed in the official guidance. It only crops and resizes; it does not check head height,
          lighting, background, facial expression or the 240 KB limit.
        </p>
        <div className="mt-6">
          <PassportPhotoMaker defaultSize="us-visa" />
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          After downloading, confirm that the file is JPEG, square, within the permitted pixel range and
          no larger than 240 KB. If you need a larger square image within the allowed range, use the
          Image Resizer after making the crop.
        </p>
      </section>

      <section className="mt-10 rounded-2xl border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-950">Digital image vs printed photo</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Do not confuse the digital upload with a printed photograph. The Department of State says that
          an existing photo being scanned for a digital application must also be 2 × 2 inches and scanned
          at 300 pixels per inch. Certain immigrant-visa interview processes require two printed
          2 × 2 inch photos. These are not a replacement for the digital-image pixel and file-size rules.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-slate-950">Official sources</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-blue-700">
          <li><a className="underline" href="https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos/digital-image-requirements.html" target="_blank" rel="noopener noreferrer">Digital Image Requirements</a></li>
          <li><a className="underline" href="https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos.html" target="_blank" rel="noopener noreferrer">US Visa Photo Requirements</a></li>
          <li><a className="underline" href="https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos/photo-composition-template.html" target="_blank" rel="noopener noreferrer">Photo Composition Template</a></li>
        </ul>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          PixelTools is an independent image utility and is not affiliated with the US Department of State.
          The tool does not certify visa-photo compliance or guarantee acceptance.
        </p>
      </section>
    </article>
  );
}
