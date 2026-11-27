import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
const ToolWorkspace = dynamic(() => import("@/components/ToolWorkspace"), { ssr: false });
const ImagesToPdf = dynamic(() => import("@/components/ImagesToPdf"), { ssr: false });
const PassportPhotoMaker = dynamic(() => import("@/components/PassportPhotoMaker"), { ssr: false });
const CnicPhotocopyMaker = dynamic(() => import("@/components/CnicPhotocopyMaker"), { ssr: false });
const PhotoEditor = dynamic(() => import("@/components/PhotoEditor"), { ssr: false });
const BackgroundRemover = dynamic(() => import("@/components/BackgroundRemover"), { ssr: false });
const ImageCropper = dynamic(() => import("@/components/ImageCropper"), { ssr: false });
const DpiChanger = dynamic(() => import("@/components/DpiChanger"), { ssr: false });
import ToolCard from "@/components/ToolCard";
import JsonLd from "@/components/JsonLd";
import { TOOLS, bySlug } from "@/lib/tools";
import { CONTENT } from "@/lib/content";
import { FORMAT_LABEL } from "@/lib/image";
import { SITE_URL, SITE_NAME, CONTENT_UPDATED } from "@/lib/site";

export const generateStaticParams = () => TOOLS.map((t) => ({ slug: t.slug }));

type Params = Promise<{ slug: string }> | { slug: string };

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const resolvedParams = await params;
  const t = bySlug(resolvedParams.slug);
  if (!t) return {};
  const c = CONTENT[t.slug];
  const title = c?.title ?? t.h1;
  const description = c?.description ?? t.meta;
  const path = `/tools/${t.slug}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url: path,
      title: `${title} | ${SITE_NAME}`,
      description,
      locale: "en_US",
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: ["/twitter-image"],
    },
  };
}

export default async function ToolPage({ params }: { params: Params }) {
  const resolvedParams = await params;
  const t = bySlug(resolvedParams.slug);
  if (!t) notFound();

  const c = CONTENT[t.slug];
  const isTextTool = t.slug === "text-to-pdf";
  const isPdfImages = t.mode === "images-to-pdf";

  const formatAnswer = isPdfImages
    ? "JPG, PNG and WebP images up to 25 MB each, and up to 30 images at a time."
    : t.from
    ? `This tool accepts ${FORMAT_LABEL[t.from] ?? "image"} files up to 25 MB.`
    : "JPG, PNG and WebP are supported, up to 25 MB. Other formats work if your browser can open them.";

  // General questions. Tool-specific ones from lib/content.ts come first.
  // Free + mobile answers are tool-specific so the FAQ section is not identical
  // across every tool page (less boilerplate duplication for SEO).
  const freeAnswer: Record<string, string> = {
    "image-compressor": "Yes — compress as many images as you need, free, with no account, no sign-up and no watermark.",
    "compress-image-to-20kb": "Yes — shrink as many photos as you need to 20KB or less, free, with no sign-up.",
    "compress-image-to-10kb": "Yes — shrink as many photos as you need to 10KB or less, free, with no sign-up.",
    "compress-image-to-50kb": "Yes — shrink as many photos as you need to 50KB or less, free, with no sign-up.",
    "compress-image-to-100kb": "Yes — shrink as many photos as you need to 100KB or less, free, with no sign-up.",
    "compress-image-to-200kb": "Yes — shrink as many photos as you need to 200KB or less, free, with no sign-up.",
    "image-resizer": "Yes — resize as many images as you need to any size, free, with no account.",
    "passport-photo-maker": "Yes — make as many passport photos as you need, free, with no account, no sign-up and no watermark.",
    "jpg-to-png": "Yes — convert as many JPG images to PNG as you need, free, with no account.",
    "png-to-jpg": "Yes — convert as many PNG images to JPG as you need, free, with no account.",
    "webp-to-jpg": "Yes — convert as many WebP images to JPG as you need, free, with no account.",
    "webp-to-png": "Yes — convert as many WebP images to PNG as you need, free, with no account.",
    "jpg-to-webp": "Yes — convert as many JPG images to WebP as you need, free, with no account.",
    "png-to-webp": "Yes — convert as many PNG images to WebP as you need, free, with no account.",
    "jpg-to-pdf": "Yes — combine as many images into PDFs as you need, free, with no account.",
    "text-to-pdf": "Yes — create as many PDFs from text as you need, free, with no account.",
    "pixel-reducer": "Yes — reduce the pixels of as many images as you need, free, with no account.",
    "png-to-pdf": "Yes — combine as many PNG images into PDFs as you need, free, with no account.",
    "cnic-photocopy-maker": "Yes — make as many CNIC photocopies as you need, free, with no account, no sign-up and no watermark.",
    "wish-card-maker": "Yes — make as many cards as you need, free, with no account, no sign-up and no watermark.",
    "background-remover": "Yes — remove backgrounds from as many photos as you need, free, with no account, no sign-up and no watermark.",
    "image-cropper": "Yes — crop as many photos as you need, free, with no account and no sign-up.",
    "dpi-changer": "Yes — check and change the DPI of as many images as you need, free, with no account, no sign-up and no watermark.",
  };
  const mobileAnswer: Record<string, string> = {
    "image-compressor": "Yes. It works in modern mobile browsers. On a phone, start with a photo under 25 MB — very large photos can be slow on older phones.",
    "compress-image-to-20kb": "Yes. Open this page on your phone, pick a photo and download the under-20KB result. It is the fastest way to fix a strict form upload that keeps rejecting your photo.",
    "compress-image-to-10kb": "Yes. Open this page on your phone, pick a photo and download the under-10KB result. It is the fastest way to fix a signature upload that keeps getting rejected.",
    "compress-image-to-50kb": "Yes. Open this page on your phone, pick a photo and download the under-50KB result. It is the fastest way to fix a form upload that keeps rejecting your photo.",
    "compress-image-to-100kb": "Yes. It works in modern mobile browsers and is commonly used for profile and ID photos that must stay under 100KB.",
    "compress-image-to-200kb": "Yes. It works in modern mobile browsers and is handy when a portal allows up to 200KB and you want to keep more detail.",
    "image-resizer": "Yes. Set the exact width and height on your phone, preview the result and download it — no app install needed.",
    "passport-photo-maker": "Yes. Upload your photo on your phone, choose Pakistan Passport 35x45mm or US Visa 2x2 inch, crop it and download — no app install needed.",
    "jpg-to-png": "Yes. Convert JPG to PNG on your phone in the browser. PNG files are larger, so download on Wi-Fi if you convert many images.",
    "png-to-jpg": "Yes. Convert PNG to JPG on your phone to get a smaller file that is easier to share on WhatsApp and email.",
    "webp-to-jpg": "Yes. This is one of the most common phone uses: a downloaded WebP photo that will not open or upload becomes a JPG that works everywhere.",
    "webp-to-png": "Yes. Convert WebP to PNG on your phone when you need to keep transparency.",
    "jpg-to-webp": "Yes. Convert JPG to WebP on your phone to get a smaller file for a website or a message.",
    "png-to-webp": "Yes. Convert PNG to WebP on your phone to get a much smaller file that still keeps transparency.",
    "jpg-to-pdf": "Yes. Pick up to 30 images on your phone, order them and download one PDF.",
    "text-to-pdf": "Yes. Paste or type text on your phone, choose a layout and download the PDF.",
    "pixel-reducer": "Yes. Reduce an image's pixels on your phone — set the exact width or percentage and download, no app install needed.",
    "png-to-pdf": "Yes. Pick PNG images on your phone, order them and download one PDF.",
    "cnic-photocopy-maker": "Yes. Photograph your CNIC front and back on your phone and make the A4 sheet right here — no scanner and no app install needed.",
    "wish-card-maker": "Yes. Design the card on your phone — add a photo, write the wish and download the HD card, ready to send on WhatsApp. No app install needed.",
    "background-remover": "Yes. Remove a photo background right on your phone and download the result — no app install needed.",
    "image-cropper": "Yes. Crop photos on your phone with touch — drag the crop box with your finger and download. No app install needed.",
    "dpi-changer": "Yes. Open this page on your phone, pick a photo to check its DPI, set 300 DPI and download — no app install needed.",
  };
  const baseFaq: [string, string][] = [
    ["Is this tool free?", freeAnswer[t.slug] ?? "Yes. It is free to use and needs no account or registration."],
    ...(isTextTool
      ? []
      : ([
          [
            "Are my images uploaded to a server?",
            "No. Processing happens inside your browser, so your image never leaves your device.",
          ],
          ["What image formats are supported?", formatAnswer],
        ] as [string, string][])),
    [
      "Can I use this tool on mobile?",
      mobileAnswer[t.slug] ?? "Yes. It works in modern mobile browsers, though very large files may be slow on older phones.",
    ],
  ];

  const faq: [string, string][] = [...(c?.faq ?? []), ...baseFaq];

  const steps = c?.steps ?? ["Add your file.", "Adjust the settings.", "Download the result."];
  const why = c?.why ?? ["Files stay on your device.", "No sign-up and no watermark."];

  const related = (c?.related ?? [])
    .map((slug) => bySlug(slug))
    .filter((x): x is NonNullable<typeof x> => Boolean(x) && x !== t)
    .slice(0, 3);

  const pageUrl = `${SITE_URL}/tools/${t.slug}`;
  const heading = c?.h1 ?? t.h1;
  const description = c?.description ?? t.meta;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${pageUrl}#app`,
        name: t.name,
        url: pageUrl,
        description,
        applicationCategory: isTextTool || isPdfImages ? "UtilitiesApplication" : "MultimediaApplication",
        operatingSystem: "Any (runs in a web browser)",
        browserRequirements: "Requires a modern web browser with JavaScript enabled",
        inLanguage: "en",
        isAccessibleForFree: true,
        dateModified: CONTENT_UPDATED,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        isPartOf: { "@id": `${SITE_URL}/#website` },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
      {
        "@type": "HowTo",
        name: `How to use ${t.name}`,
        description,
        step: steps.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          text: s,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "All Tools", item: `${SITE_URL}/tools` },
          { "@type": "ListItem", position: 3, name: t.name, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <JsonLd data={schema} />

      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-500">
        <Link href="/" className="hover:text-brand">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/tools" className="hover:text-brand">
          All Tools
        </Link>{" "}
        / {t.name}
      </nav>

      <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{heading}</h1>
      <p className="mt-3 text-xl font-semibold text-slate-700">{t.desc}</p>
      <div className="mb-8 mt-3 space-y-3 text-lg text-slate-600">
        {c ? c.intro.map((p) => <p key={p}>{p}</p>) : <p>{t.meta}</p>}
      </div>

      {isPdfImages ? <ImagesToPdf tool={t} /> : t.mode === "passport-photo" ? <PassportPhotoMaker /> : t.mode === "cnic-photocopy" ? <CnicPhotocopyMaker /> : t.mode === "wish-card-maker" ? <PhotoEditor /> : t.mode === "background-remover" ? <BackgroundRemover /> : t.mode === "image-cropper" ? <ImageCropper /> : t.mode === "dpi-changer" ? <DpiChanger /> : <ToolWorkspace tool={t} />}

      <section className="mt-16">
        <h2 className="text-2xl font-bold">How to use {t.name}</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-700">
          {steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Why use {t.name}</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
          {why.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      </section>

      {c?.guide.map((g) => (
        <section key={g.heading} className="mt-12">
          <h2 className="text-2xl font-bold">{g.heading}</h2>
          <div className="mt-4 space-y-3 leading-relaxed text-slate-700">
            {g.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {g.table && (
            <table className="mt-4 w-full border-collapse overflow-hidden rounded-xl text-left text-slate-700 ring-1 ring-slate-200">
              <thead>
                <tr className="bg-slate-100">
                  {g.table.headers.map((h) => (
                    <th key={h} className="border-b border-slate-200 px-4 py-2 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {g.table.rows.map((row) => (
                  <tr key={row.join("|")} className="border-b border-slate-100 last:border-0">
                    {row.map((cell) => (
                      <td key={cell} className="px-4 py-2">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      ))}

      {c?.sources && c.sources.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Official sources</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
            {c.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {c && c.tips.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Tips for best results</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
            {c.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Frequently asked questions</h2>
        <div className="mt-4 divide-y divide-slate-200 rounded-2xl bg-white ring-1 ring-slate-200">
          {faq.map(([q, a]) => (
            <details key={q} className="group p-4">
              <summary className="cursor-pointer font-medium">{q}</summary>
              <p className="mt-2 text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {c?.seeAlso && c.seeAlso.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">See also</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
            {c.seeAlso.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="font-semibold text-brand hover:underline">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Related tools</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <ToolCard key={r.slug} tool={r} />
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-600">
            Looking for something else?{" "}
            <Link href="/tools" className="font-semibold text-brand hover:underline">
              Browse all PixelTools
            </Link>
            .
          </p>
        </section>
      )}
    </div>
  );
}

