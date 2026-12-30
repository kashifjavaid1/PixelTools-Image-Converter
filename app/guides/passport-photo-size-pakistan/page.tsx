import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const PassportPhotoMaker = dynamic(() => import("@/components/PassportPhotoMaker"), { ssr: false });

export const metadata: Metadata = {
  title: "Pakistan Online Passport Photo Size: 350 × 467 Pixels | PixelTools",
  description:
    "DGIP e-Services lists a 350 × 467 pixel colour JPEG/JPG photo on a white background, up to 3 MB, for specified online passport categories. Check your service instructions.",
  alternates: { canonical: "/guides/passport-photo-size-pakistan" },
};

const pageUrl = `${SITE_URL}/guides/passport-photo-size-pakistan`;

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "Pakistan Online Passport Photo Size: DGIP 350 × 467 Pixels",
      description:
        "A source-linked explanation of the DGIP online passport photo specifications published on its e-Services page.",
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
        { "@type": "ListItem", position: 3, name: "Pakistan Online Passport Photo Size", item: pageUrl },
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
        <span aria-current="page">Pakistan Online Passport Photo Size</span>
      </nav>

      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
          Pakistan · DGIP online passport application
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
          Pakistan Online Passport Photo Size
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
          The Directorate General of Immigration &amp; Passports (DGIP) e-Services page lists a
          <strong> colour JPEG/JPG photo measuring 350 × 467 pixels</strong>, with a
          <strong> plain white background</strong> and a maximum file size of
          <strong> 3 MB</strong> for the passport-application categories described on that page.
          Use the requirements shown for your own application as the final authority.
        </p>
        <p className="mt-3 text-sm text-slate-500">
          Official source checked: 30 December 2026. Requirements may change.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="https://dgip.gov.pk/eServices/online-passport.php"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
          >
            Check DGIP official instructions
          </a>
          <Link
            href="/tools/passport-photo-maker"
            className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-800 hover:bg-slate-50"
          >
            Open Passport Photo Maker
          </Link>
        </div>
      </header>

      <section className="mt-10 rounded-3xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-slate-950">DGIP digital photo specifications</h2>
        <div className="mt-5 overflow-x-auto rounded-2xl bg-white">
          <table className="w-full border-collapse text-left">
            <tbody className="divide-y divide-slate-100">
              <tr>
                <th scope="row" className="px-4 py-3 font-semibold text-slate-800">Pixel dimensions</th>
                <td className="px-4 py-3 text-slate-700">350 × 467 pixels</td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-semibold text-slate-800">File format</th>
                <td className="px-4 py-3 text-slate-700">JPEG / JPG</td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-semibold text-slate-800">Background</th>
                <td className="px-4 py-3 text-slate-700">Plain white</td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-semibold text-slate-800">Maximum file size</th>
                <td className="px-4 py-3 text-slate-700">3 MB</td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-semibold text-slate-800">Colour</th>
                <td className="px-4 py-3 text-slate-700">Colour photograph</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          These are the specifications stated on DGIP's published e-Services page for the categories
          listed there. Do not assume every passport service or future application uses identical
          upload rules; confirm the requirements shown after selecting your own service.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">Make a 350 × 467 pixel crop</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Select your original photograph below. The tool opens with the DGIP 350 × 467 pixel preset.
          Move the crop area to frame the subject, preview the result and download the JPG. Keep the
          original file in case you need to make another version.
        </p>
        <div className="mt-6" id="photo-tool">
          <PassportPhotoMaker defaultSize="pk-online" />
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          This tool crops and resizes pixels. It does not replace a background, correct lighting,
          verify identity, check every photo-composition rule or guarantee acceptance by DGIP.
          Check the downloaded file format, pixel dimensions and file size before uploading.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">Do not confuse print size with digital upload size</h2>
        <p className="mt-3 leading-7 text-slate-700">
          A printed photograph is described by physical dimensions such as millimetres or inches.
          A digital upload is described by pixel width and height, file format and file size. These
          are related but not interchangeable. The 35 × 45 mm option in our tool is a generic print
          crop; it is not the DGIP digital-upload specification shown above.
        </p>
        <p className="mt-3 leading-7 text-slate-700">
          Also, do not compress every passport photo to 50 KB or 100 KB by default. DGIP's published
          e-Services instructions list a 3 MB maximum for the categories described on that page.
          Use a smaller target only if the specific application you are completing asks for it.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">Before you upload</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-6 leading-7 text-slate-700">
          <li>Open the current DGIP instructions for the exact passport service you are using.</li>
          <li>Use a genuine, clear colour photograph with the required plain background.</li>
          <li>Crop to 350 × 467 pixels only when that is the dimension specified for your application.</li>
          <li>Save the result as JPEG/JPG and confirm the file is within the stated maximum size.</li>
          <li>Review the preview at full size; a correctly sized file can still be unsuitable if the photo itself is unclear.</li>
        </ol>
      </section>

      <section className="mt-10 rounded-2xl border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-950">Official source</h2>
        <p className="mt-2 leading-7 text-slate-700">
          DGIP — Directorate General of Immigration &amp; Passports:
          {" "}
          <a
            href="https://dgip.gov.pk/eServices/online-passport.php"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-700 underline"
          >
            Online passport e-Services and document requirements
          </a>.
        </p>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          PixelTools is an independent image utility and is not affiliated with or endorsed by DGIP.
          The issuing authority makes the final decision on whether a submitted photograph is accepted.
        </p>
      </section>
    </article>
  );
}
