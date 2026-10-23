import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { GUIDES } from "@/lib/guides";
import { SITE_NAME } from "@/lib/site";

const description =
  "Browse every PixelTools guide: CNIC and passport photo sizes in inches, mm and pixels, how to compress a photo to 50KB, convert formats and make a CNIC photocopy online — free, step by step.";

export const metadata: Metadata = {
  title: "All Image Guides: Photo Sizes, Formats & How-Tos",
  description,
  alternates: { canonical: "/guides" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: "/guides",
    title: `All Image Guides | ${SITE_NAME}`,
    description,
    locale: "en_US",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title: `All Image Guides | ${SITE_NAME}`, description, images: ["/twitter-image"] },
};

const GUIDES_FAQ: [string, string][] = [
  [
    "Are these guides free to read?",
    "Yes. Every guide on this page is free, and the tool linked inside each guide is free to use with no account and no sign-up.",
  ],
  [
    "Which guide do I need for a CNIC or passport photo?",
    "Start with the CNIC Photo Size guide or the Passport Photo Size guide — both give the exact dimensions in inches, mm, cm and pixels, and include the free maker tool on the same page.",
  ],
  [
    "Do the tools in these guides upload my photos?",
    "No. Every PixelTools tool runs inside your browser, so your photos and files never leave your device.",
  ],
];

const guidesFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: GUIDES_FAQ.map(([q, a]) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <JsonLd data={guidesFaqSchema} />
      <h1 className="text-4xl font-extrabold tracking-tight">All Image Guides</h1>
      <p className="mt-3 mb-8 max-w-3xl text-lg text-slate-600">
        Exact photo sizes, step-by-step how-tos and honest format advice — every guide includes the free tool on
        the same page, so you can read the sizes and make your photo in one place. No uploads, no sign-up.
      </p>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {GUIDES.map((g) => (
          <Link
            key={g.slug}
            href={`/guides/${g.slug}`}
            className="group flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md hover:ring-brand/40"
          >
            <h2 className="text-lg font-bold leading-snug text-slate-900 group-hover:text-brand">{g.h1}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{g.intro}</p>
            <span className="mt-4 text-sm font-semibold text-brand">Read the guide →</span>
          </Link>
        ))}
      </div>

      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-bold">Guides FAQ</h2>
        <div className="mt-4 divide-y divide-slate-200 rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
          {GUIDES_FAQ.map(([q, a]) => (
            <details key={q} className="group p-5">
              <summary className="cursor-pointer font-medium">{q}</summary>
              <p className="mt-2 text-slate-600">{a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-slate-600">
          Looking for the tools themselves?{" "}
          <Link href="/tools" className="font-semibold text-brand hover:underline">
            Browse all PixelTools tools →
          </Link>
        </p>
      </section>
    </div>
  );
}
