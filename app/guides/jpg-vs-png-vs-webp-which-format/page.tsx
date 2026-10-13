import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "JPG vs PNG vs WebP: Which Format Should You Use?",
  description:
    "JPG vs PNG vs WebP explained in plain language: quality, file size, transparency and when to use each format.",
  alternates: { canonical: "/guides/jpg-vs-png-vs-webp-which-format" },
};

const FAQ: [string, string][] = [
  [
    "Which format is best for a website?",
    "For photos, WebP is usually best because it gives the smallest file at good quality. For logos and graphics with transparency, WebP or PNG. For maximum compatibility, JPG still works everywhere.",
  ],
  [
    "Which format keeps transparency?",
    "PNG and WebP keep transparency. JPG does not — transparent areas become white when you convert to JPG.",
  ],
  [
    "Does converting JPG to PNG improve quality?",
    "No. Converting cannot add detail that was lost. A JPG converted to PNG will look the same, but the file will usually be larger.",
  ],
  [
    "Why does my form only accept JPG?",
    "Many older forms, portals and apps only accept JPG because it is the oldest and most widely supported format. Convert your PNG or WebP to JPG before uploading.",
  ],
];

export default function GuidePage() {
  const pageUrl = `${SITE_URL}/guides/jpg-vs-png-vs-webp-which-format`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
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
          { "@type": "ListItem", position: 3, name: "JPG vs PNG vs WebP", item: pageUrl },
        ],
      },
    ],
  };
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <JsonLd data={schema} />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-500">
        <Link href="/" className="hover:text-brand">Home</Link> /{" "}
        <Link href="/tools" className="hover:text-brand">All Tools</Link> / Guide
      </nav>
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
        JPG vs PNG vs WebP: Which Format Should You Use?
      </h1>
      <p className="mt-4 text-lg text-slate-600">
        JPG, PNG and WebP all look similar, but they behave very differently. Choose the wrong one
        and your file is too big, blurry or will not upload. This guide explains each format in
        plain language so you can pick the right one in seconds.
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">The short answer</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
          <li>
            <strong>Use JPG</strong> for photos that need to work everywhere — forms, job portals, email
            and older apps.
          </li>
          <li>
            <strong>Use PNG</strong> for logos, icons, screenshots and any image that needs
            transparency or perfectly sharp text.
          </li>
          <li>
            <strong>Use WebP</strong> for website images when you want the smallest file and your
            audience uses modern browsers.
          </li>
        </ul>
        <p className="mt-3 leading-relaxed text-slate-700">
          If you only remember one rule, remember this: JPG is for compatibility, PNG is for quality
          and transparency, WebP is for small files on the modern web.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">JPG — best for compatibility</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          JPG is the oldest of the three formats and the most widely supported. Almost every form,
          app and device accepts it. JPG uses lossy compression, which means it throws away a little
          detail to make the file smaller. For photos that trade-off is usually worth it — the
          picture still looks good, and the file is much smaller than a PNG. The downsides are that
          JPG cannot store transparency, and re-saving a JPG many times gradually loses quality.
          Convert to JPG with{" "}
          <Link href="/tools/png-to-jpg" className="font-semibold text-brand hover:underline">
            PNG to JPG
          </Link>{" "}
          or{" "}
          <Link href="/tools/webp-to-jpg" className="font-semibold text-brand hover:underline">
            WebP to JPG
          </Link>{" "}
          when a site or form only accepts JPG.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">PNG — best for quality and transparency</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          PNG uses lossless compression, so it keeps every pixel exactly. That makes it ideal for
          graphics with sharp edges, text, logos and screenshots, where even a little blur is
          noticeable. PNG also supports transparency, so a logo can sit on any background. The cost
          is file size: for a photo, a PNG can be several times larger than a JPG or WebP. Do not
          use PNG for large photos unless you need the exact quality. Convert to PNG with{" "}
          <Link href="/tools/jpg-to-png" className="font-semibold text-brand hover:underline">
            JPG to PNG
          </Link>{" "}
          or{" "}
          <Link href="/tools/webp-to-png" className="font-semibold text-brand hover:underline">
            WebP to PNG
          </Link>{" "}
          when you need transparency or sharp edges.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">WebP — best for small files on the modern web</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          WebP is a modern format designed to make files small while still looking good. For photos
          it is typically 25–35% smaller than JPG at the same visual quality, and it also supports
          transparency like PNG. That is why many websites now serve WebP by default. The trade-off
          is compatibility: some older programs, forms and apps still do not accept WebP. If a
          download comes as WebP and will not upload, convert it first. Convert to WebP with{" "}
          <Link href="/tools/jpg-to-webp" className="font-semibold text-brand hover:underline">
            JPG to WebP
          </Link>{" "}
          or{" "}
          <Link href="/tools/png-to-webp" className="font-semibold text-brand hover:underline">
            PNG to WebP
          </Link>{" "}
          when you want a smaller file for a website and your audience uses modern browsers.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Quick comparison</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm text-slate-700">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="py-2 pr-4 font-bold text-slate-900">Format</th>
                <th className="py-2 pr-4 font-bold text-slate-900">File size</th>
                <th className="py-2 pr-4 font-bold text-slate-900">Transparency</th>
                <th className="py-2 font-bold text-slate-900">Best for</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-100">
                <td className="py-2 pr-4 font-semibold">JPG</td>
                <td className="py-2 pr-4">Small</td>
                <td className="py-2 pr-4">No</td>
                <td className="py-2">Photos, forms, everywhere</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-2 pr-4 font-semibold">PNG</td>
                <td className="py-2 pr-4">Large</td>
                <td className="py-2 pr-4">Yes</td>
                <td className="py-2">Logos, screenshots, sharp graphics</td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-semibold">WebP</td>
                <td className="py-2 pr-4">Smallest</td>
                <td className="py-2 pr-4">Yes</td>
                <td className="py-2">Website images, modern browsers</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Common mistakes</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
          <li>Converting JPG to PNG to &quot;improve&quot; quality — it only makes the file larger.</li>
          <li>Converting a transparent PNG to JPG and being surprised the background turns white.</li>
          <li>Uploading a WebP to a form that only accepts JPG, instead of converting first.</li>
          <li>Using PNG for a large photo on a website, which slows the page down.</li>
          <li>Re-saving the same JPG many times — each save loses a little more quality.</li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Frequently asked questions</h2>
        <div className="mt-4 divide-y divide-slate-200 rounded-2xl bg-white ring-1 ring-slate-200">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group p-4">
              <summary className="cursor-pointer font-medium">{q}</summary>
              <p className="mt-2 text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-2xl bg-brand-soft p-6">
        <h2 className="text-xl font-bold">Convert your image now</h2>
        <p className="mt-2 text-slate-700">
          Free, in your browser, no upload. Pick the conversion you need:
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/tools/png-to-jpg" className="rounded-xl bg-brand px-5 py-2.5 font-semibold text-white">
            PNG to JPG →
          </Link>
          <Link href="/tools/webp-to-jpg" className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 font-semibold">
            WebP to JPG →
          </Link>
          <Link href="/tools/jpg-to-webp" className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 font-semibold">
            JPG to WebP →
          </Link>
        </div>
      </section>
    </div>
  );
}
