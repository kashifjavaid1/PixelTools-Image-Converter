import type { Metadata } from "next";
import Link from "next/link";
import ToolsDirectory from "@/components/ToolsDirectory";
import JsonLd from "@/components/JsonLd";
import { SITE_NAME } from "@/lib/site";

const description =
  "Browse every PixelTools tool: compress images to 50KB or 100KB, resize photos, convert JPG, PNG and WebP, and create PDFs. Free and private.";

export const metadata: Metadata = {
  title: "All Image Tools: Compress, Resize, Convert",
  description,
  alternates: { canonical: "/tools" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: "/tools",
    title: `All Image Tools | ${SITE_NAME}`,
    description,
    locale: "en_US",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title: `All Image Tools | ${SITE_NAME}`, description, images: ["/twitter-image"] },
};

const TOOLS_FAQ: [string, string][] = [
  [
    "Are all PixelTools tools free?",
    "Yes. Every tool on this page is free to use, with no account, no sign-up and no watermark.",
  ],
  [
    "Are my images uploaded when I use a tool?",
    "No. Every tool runs inside your browser, so your images and files never leave your device.",
  ],
  [
    "Which tool should I use to make a photo smaller for a form?",
    "Use Compress Image to 50KB, 100KB or 200KB if the form asks for a file size. Use Image Resizer if it asks for exact dimensions in pixels.",
  ],
  [
    "Which tool converts WebP to JPG?",
    "Use WebP to JPG. It turns a downloaded WebP picture into a JPG that opens almost everywhere.",
  ],
  [
    "Can I use these tools on my phone?",
    "Yes. All tools work in modern mobile browsers. Very large images can be slow on older phones.",
  ],
];

const toolsFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: TOOLS_FAQ.map(([q, a]) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <JsonLd data={toolsFaqSchema} />
      <h1 className="text-4xl font-extrabold tracking-tight">All Image Tools</h1>
      <p className="mt-3 mb-8 max-w-3xl text-lg text-slate-600">
        Every PixelTools tool is free and runs inside your browser, so your files are not uploaded. Compress a
        photo to an exact size, resize it, convert it between JPG, PNG and WebP, or turn images and text into a PDF.
      </p>

      <ToolsDirectory />

      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-bold">Which tool should you use?</h2>
        <p className="mt-3 text-slate-700">
          Pick the job first, then the tool. If you are not sure, start with the tool that matches
          what the form, app or website actually asked for — a file size, a pixel size, a format or a PDF.
        </p>
        <div className="mt-6 space-y-5 text-slate-700">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Compress — when the file is too big</h3>
            <p className="mt-1">
              Use the{" "}
              <Link href="/tools/image-compressor" className="font-semibold text-brand hover:underline">
                Image Compressor
              </Link>{" "}
              to make a photo smaller, or{" "}
              <Link href="/tools/compress-image-to-50kb" className="font-semibold text-brand hover:underline">
                Compress Image to 50KB
              </Link>
              ,{" "}
              <Link href="/tools/compress-image-to-100kb" className="font-semibold text-brand hover:underline">
                100KB
              </Link>{" "}
              or{" "}
              <Link href="/tools/compress-image-to-200kb" className="font-semibold text-brand hover:underline">
                200KB
              </Link>{" "}
              when a form asks for an exact size limit.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Resize — when you need exact dimensions</h3>
            <p className="mt-1">
              Use the{" "}
              <Link href="/tools/image-resizer" className="font-semibold text-brand hover:underline">
                Image Resizer
              </Link>{" "}
              when you need an exact width and height in pixels, for example a passport photo, a
              profile picture or a social media preset.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Convert — when the format is wrong</h3>
            <p className="mt-1">
              Use a converter when the file will not open or upload.{" "}
              <Link href="/tools/webp-to-jpg" className="font-semibold text-brand hover:underline">
                WebP to JPG
              </Link>{" "}
              fixes downloaded WebP pictures,{" "}
              <Link href="/tools/png-to-jpg" className="font-semibold text-brand hover:underline">
                PNG to JPG
              </Link>{" "}
              makes a smaller shareable file, and{" "}
              <Link href="/tools/jpg-to-webp" className="font-semibold text-brand hover:underline">
                JPG to WebP
              </Link>{" "}
              makes a smaller file for a website.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">PDF — when you need one document</h3>
            <p className="mt-1">
              Use{" "}
              <Link href="/tools/jpg-to-pdf" className="font-semibold text-brand hover:underline">
                JPG to PDF
              </Link>{" "}
              to combine images into one PDF, or{" "}
              <Link href="/tools/text-to-pdf" className="font-semibold text-brand hover:underline">
                Text to PDF
              </Link>{" "}
              to turn notes, code or HTML into a clean PDF.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-12 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold">Frequently asked questions</h2>
        <div className="mt-4 divide-y divide-slate-200 rounded-2xl bg-white ring-1 ring-slate-200">
          {TOOLS_FAQ.map(([q, a]) => (
            <details key={q} className="group p-4">
              <summary className="cursor-pointer font-medium">{q}</summary>
              <p className="mt-2 text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
