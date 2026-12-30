import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { bySlug } from "@/lib/tools";
import { SITE_URL } from "@/lib/site";

const ToolWorkspace = dynamic(() => import("@/components/ToolWorkspace"), { ssr: false });
const tool = bySlug("compress-image-to-50kb");

export const metadata: Metadata = {
  title: "How to Compress an Image to 50KB or Less | PixelTools",
  description:
    "Reduce a JPG, PNG or WebP image to 50KB or less in your browser. Learn when a 50KB maximum is appropriate, what compression changes and how to check the result.",
  alternates: { canonical: "/guides/how-to-compress-image-to-50kb" },
};

const pageUrl = `${SITE_URL}/guides/how-to-compress-image-to-50kb`;
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: "How to Compress an Image to 50KB or Less", inLanguage: "en" },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
      { "@type": "ListItem", position: 3, name: "Compress an Image to 50KB", item: pageUrl },
    ]},
  ],
};

const faqs: [string, string][] = [
  ["Does this make the file exactly 50KB?", "No. It targets 50KB or less. The result may be smaller, especially if the original image is already small."],
  ["Is 50KB a universal photo requirement?", "No. It is only the right target when your upload form specifies a 50KB maximum. Requirements vary by organisation, service and application."],
  ["What if the form requires a file between 20KB and 50KB?", "This tool targets a maximum and does not enforce a minimum. Check the downloaded file size. If it is below the permitted range, use a different source image or adjust the custom target where possible."],
  ["Does compression change pixel dimensions?", "The tool first tries to reduce JPEG quality. If that is not enough to meet the target, it may reduce pixel dimensions. Check the output dimensions shown with the result."],
  ["What format does the tool download?", "The target-size tool saves a JPG. Transparent areas in an image are flattened against white."],
  ["Will a 50KB file always be accepted?", "No. A form may also require exact pixel dimensions, a specific format, a minimum file size, a particular background or other photo rules. This tool only helps with file size."],
];

export default function GuidePage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:py-12">
      <JsonLd data={schema} />
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">
        <Link href="/" className="hover:text-brand">Home</Link><span>/</span>
        <Link href="/guides" className="hover:text-brand">Guides</Link><span>/</span>
        <span aria-current="page">Compress to 50KB</span>
      </nav>
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Image compression · Practical guide</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">How to Compress an Image to 50KB or Less</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
          Use a 50KB target only when the upload form says the file must be no larger than 50KB.
          A file-size limit is only one part of an upload requirement: pixel dimensions, format,
          minimum size and photo composition may be checked separately.
        </p>
      </header>
      <section className="mt-10 rounded-3xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-slate-950">Before you compress</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-6 leading-7 text-slate-700">
          <li>Read the exact upload instructions and note the maximum file size.</li>
          <li>Check whether the form also requires a minimum file size or a permitted range.</li>
          <li>Note the required pixel width and height, file format and background rules.</li>
          <li>Keep an untouched copy of the original image.</li>
        </ol>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">Compress the image to 50KB or less</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Add the original image below. The tool searches for a JPG quality setting that fits under
          50KB and may reduce pixel dimensions if quality adjustment alone is not enough. Preview
          the result before downloading.
        </p>
        <div className="mt-6 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-7">
          {tool ? <ToolWorkspace tool={tool} /> : null}
        </div>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">File size is not the same as pixel dimensions</h2>
        <p className="mt-3 leading-7 text-slate-700">
          File size is measured in bytes or KB. Pixel dimensions describe the image width and height,
          such as 800 × 1000 pixels. Compression can make a file smaller without changing its dimensions,
          while resizing changes the pixel count. Some upload forms specify both, so match both
          requirements rather than assuming a 50KB file is automatically correct.
        </p>
        <p className="mt-3 leading-7 text-slate-700">
          If the form specifies exact pixel dimensions, resize the image to those dimensions first,
          then compress it to the allowed file size. Do not stretch the image or crop out required
          parts of a face or document just to make the file smaller.
        </p>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">How to avoid a blurry result</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-700">
          <li>Start with the original camera photo or scan, not a repeatedly forwarded copy.</li>
          <li>Remove unnecessary empty margins only when cropping is allowed.</li>
          <li>Resize to the required pixel dimensions before applying heavy compression.</li>
          <li>Inspect small text, signatures and facial details at full size.</li>
          <li>Keep the original so you can make a higher-quality version if the form allows a larger file.</li>
        </ul>
      </section>
      <section className="mt-10 rounded-2xl border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-950">Important: maximum vs permitted range</h2>
        <p className="mt-3 leading-7 text-slate-700">
          “Under 50KB” means the file must not exceed 50KB. “Between 20KB and 50KB” means the file
          must stay inside that range. “At least 50KB” means the file must not be smaller than 50KB.
          These are different instructions. The tool targets a maximum of 50KB; it does not certify
          compliance with a minimum-size requirement.
        </p>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">Frequently asked questions</h2>
        <div className="mt-5 space-y-6">
          {faqs.map(([q, a]) => <div key={q}><h3 className="text-lg font-semibold">{q}</h3><p className="mt-2 leading-relaxed text-slate-700">{a}</p></div>)}
        </div>
      </section>
      <section className="mt-10">
        <h2 className="text-xl font-bold text-slate-950">Related tools and guides</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-7">
          <li><Link href="/tools/compress-image-to-50kb" className="text-blue-700 underline">Compress Image to 50KB</Link></li>
          <li><Link href="/tools/image-resizer" className="text-blue-700 underline">Image Resizer</Link></li>
          <li><Link href="/guides/how-to-compress-image-without-losing-quality" className="text-blue-700 underline">How to Compress an Image Without Losing Quality</Link></li>
        </ul>
      </section>
    </article>
  );
}
