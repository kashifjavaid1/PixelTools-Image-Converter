import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { bySlug } from "@/lib/tools";
import { SITE_URL } from "@/lib/site";

const ToolWorkspace = dynamic(() => import("@/components/ToolWorkspace"), { ssr: false });
const tool = bySlug("image-compressor");

export const metadata: Metadata = {
  title: "How to Compress an Image Without Noticeable Quality Loss | PixelTools",
  description:
    "Learn how image compression affects detail, when to resize first, which format to use and how to compare the result before downloading.",
  alternates: { canonical: "/guides/how-to-compress-image-without-losing-quality" },
};

const pageUrl = `${SITE_URL}/guides/how-to-compress-image-without-losing-quality`;
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: "How to Compress an Image Without Noticeable Quality Loss", inLanguage: "en" },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
      { "@type": "ListItem", position: 3, name: "Compress Without Noticeable Quality Loss", item: pageUrl },
    ]},
  ],
};

const faqs: [string, string][] = [
  ["Can an image be compressed with absolutely no quality loss?", "It depends on the format and method. Lossless compression preserves the image data but may not reduce a photographic image as much. Lossy compression can reduce file size more, but discards some information."],
  ["What quality setting should I use?", "There is no setting that works for every image. Start with a moderate quality setting, compare the preview at full size and increase quality if fine details, text or edges look damaged."],
  ["Should I resize before compressing?", "If the destination specifies pixel dimensions, resize to those dimensions first. If it only specifies a file-size limit, compression may be enough. Do not reduce dimensions without checking the destination's requirements."],
  ["Is JPG or PNG better?", "JPG is usually efficient for photographs. PNG is useful for screenshots, logos and graphics where sharp edges or transparency matter. Choose the format accepted by the destination."],
  ["Does converting JPG to PNG restore lost detail?", "No. PNG can preserve the data it receives, but it cannot restore detail that was discarded when the original JPG was compressed."],
  ["How can I tell if the result is still clear?", "Compare the original and result at the same zoom level. Inspect text, hair, facial features, thin lines and edges, not just the thumbnail."],
];

export default function GuidePage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:py-12">
      <JsonLd data={schema} />
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">
        <Link href="/" className="hover:text-brand">Home</Link><span>/</span>
        <Link href="/guides" className="hover:text-brand">Guides</Link><span>/</span>
        <span aria-current="page">Compress Without Noticeable Quality Loss</span>
      </nav>
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Image compression · Quality guide</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">How to Compress an Image Without Noticeable Quality Loss</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
          Smaller files are useful for websites, messages and uploads, but every compression method
          makes trade-offs. The goal is not to promise zero quality loss; it is to choose a suitable
          format, avoid unnecessary pixels and inspect the result before using it.
        </p>
      </header>
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">1. Decide what the destination requires</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Check the required file format, maximum file size and pixel dimensions first. A form may
          specify only a maximum size, or it may require exact width and height as well. Some forms
          also specify a minimum size or permitted range. Do not assume a smaller file is always better.
        </p>
      </section>
      <section className="mt-8">
        <h2 className="text-2xl font-bold text-slate-950">2. Resize only when it is useful</h2>
        <p className="mt-3 leading-7 text-slate-700">
          A large camera photo may contain more pixels than a website or form needs. If the destination
          gives exact dimensions, resize to those dimensions while keeping the aspect ratio correct.
          If it does not, avoid arbitrary resizing that could remove detail the user needs.
        </p>
      </section>
      <section className="mt-8">
        <h2 className="text-2xl font-bold text-slate-950">3. Choose a format for the image type</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-700">
          <li><strong>JPG:</strong> generally efficient for photographs, but repeated lossy saves can reduce detail.</li>
          <li><strong>PNG:</strong> useful for screenshots, text, logos and transparency; photographic files may be larger.</li>
          <li><strong>WebP:</strong> can provide efficient web delivery, but confirm that the destination accepts it.</li>
        </ul>
      </section>
      <section className="mt-8">
        <h2 className="text-2xl font-bold text-slate-950">4. Compress gradually and inspect the preview</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Start with a moderate quality setting and compare the result with the original at the same
          zoom level. Look closely at hair, eyes, small text, thin lines and high-contrast edges.
          If artifacts are visible, raise the quality or use a larger file size.
        </p>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">Try the image compressor</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Use the browser-based compressor below, compare the preview and download only when the
          result is acceptable. Your image is processed locally in your browser.
        </p>
        <div className="mt-6 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-7">
          {tool ? <ToolWorkspace tool={tool} /> : null}
        </div>
      </section>
      <section className="mt-10 rounded-2xl border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-950">Frequently asked questions</h2>
        <div className="mt-5 space-y-6">
          {faqs.map(([q, a]) => <div key={q}><h3 className="text-lg font-semibold">{q}</h3><p className="mt-2 leading-relaxed text-slate-700">{a}</p></div>)}
        </div>
      </section>
      <section className="mt-10">
        <h2 className="text-xl font-bold text-slate-950">Related tools</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-7">
          <li><Link href="/tools/compress-image-to-50kb" className="text-blue-700 underline">Compress Image to 50KB</Link></li>
          <li><Link href="/tools/compress-image-to-100kb" className="text-blue-700 underline">Compress Image to 100KB</Link></li>
          <li><Link href="/tools/image-resizer" className="text-blue-700 underline">Image Resizer</Link></li>
        </ul>
      </section>
    </article>
  );
}
