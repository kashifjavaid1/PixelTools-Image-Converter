import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "How to Compress an Image to 50KB for Online Forms",
  description:
    "Learn how to compress an image to 50KB for online forms without losing readability. Free, in your browser, no upload and no sign-up.",
  alternates: { canonical: "/guides/how-to-compress-image-to-50kb" },
};

const FAQ: [string, string][] = [
  [
    "Will my photo still be readable at 50KB?",
    "Usually yes, if the original photo is sharp and well lit. Plain backgrounds and simple documents compress best. If the text looks blurry, start with a cleaner, brighter photo rather than compressing a dark or blurry one further.",
  ],
  [
    "What if my photo is still over 50KB after compressing?",
    "Resize it to smaller dimensions first, then compress again. A photo that is 3000 pixels wide does not need to stay that large for a small form upload — resizing is often what finally gets it under 50KB.",
  ],
  [
    "Does compressing to 50KB change the dimensions?",
    "The tool only reduces dimensions if it has to. If the picture is so large that even the lowest quality is still too big, it makes the image a little smaller in pixels and tries again. The result panel shows the final pixel size.",
  ],
  [
    "Is it safe to compress an ID or document photo online?",
    "With PixelTools, yes — the work happens in your browser and your photo is never uploaded. You can verify this in your browser's network tab while using the tool.",
  ],
];

const STEPS = [
  "Open the Compress Image to 50KB tool and drop your JPG, PNG or WebP photo onto the upload area, or click to choose a file.",
  "Wait a moment while the tool tests different quality levels to find the highest quality that still fits under 50KB.",
  "Check the preview and the result size. A green message means the file is under 50KB.",
  "Click Download Image to save your JPG, then upload that file to the form.",
];

export default function GuidePage() {
  const pageUrl = `${SITE_URL}/guides/how-to-compress-image-to-50kb`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "How to compress an image to 50KB",
        description: "Shrink a photo to 50KB or less for an online form, in your browser.",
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
          { "@type": "ListItem", position: 3, name: "Compress to 50KB", item: pageUrl },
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
        How to Compress an Image to 50KB for Online Forms
      </h1>
      <p className="mt-4 text-lg text-slate-600">
        Many application forms, exam portals and upload pages only accept a photo or document scan under
        50KB. This guide shows how to shrink your image to 50KB or less in under a minute — without
        guessing a quality setting and without uploading your photo anywhere.
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Why forms ask for 50KB</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          A 50KB limit keeps uploads fast and storage small for the website. The problem is that a
          normal phone photo is often 2MB to 8MB — forty to one hundred times larger. You do not need
          that much quality for a small upload box. A well-compressed 50KB photo is usually sharp
          enough for a form, an ID preview or a document check, as long as the original photo was clear.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The most common mistake is to keep re-saving the same photo in a photo editor and hoping it
          lands under 50KB. That wastes time and often makes the photo blurry. A target-size tool does
          the search for you: it tests quality levels until it finds the best one that still fits.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Step-by-step: compress to 50KB</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-700">
          {STEPS.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <p className="mt-4 leading-relaxed text-slate-700">
          For 50KB we count 1KB as 1,000 bytes, so the file is under 50KB whether a website counts in
          1,000 or 1,024 bytes. The tool always saves a JPG, which is what most forms want. If your
          image had a transparent background, that area becomes white.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">When 50KB is not enough — check dimensions too</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Some forms ask for both a file size and exact dimensions in pixels — for example, a signature
          that must be a certain width and height. Compressing only controls the file size. If you also
          need exact dimensions, resize the image first with the{" "}
          <Link href="/tools/image-resizer" className="font-semibold text-brand hover:underline">
            Image Resizer
          </Link>
          , then compress it here. Always read what the form asks for before you upload: JPG only,
          maximum dimensions, and whether a white background is required.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Tips for a readable 50KB photo</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
          <li>Photograph or scan in good light, straight from above. Sharp originals stay readable at small sizes.</li>
          <li>Crop out empty background before compressing — less background means more quality for the subject.</li>
          <li>If the photo is already under 50KB, do not compress it again. Re-saving only loses quality.</li>
          <li>Keep your original file. If a form later asks for a larger photo, you will need it.</li>
          <li>If 50KB looks too blurry for your document, check whether the form also accepts 100KB — many do.</li>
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
        <h2 className="text-xl font-bold">Compress your photo to 50KB now</h2>
        <p className="mt-2 text-slate-700">
          Free, in your browser, no upload and no sign-up. Your photo never leaves your device.
        </p>
        <Link
          href="/tools/compress-image-to-50kb"
          className="mt-4 inline-block rounded-xl bg-brand px-6 py-3 font-semibold text-white"
        >
          Compress Image to 50KB →
        </Link>
        <p className="mt-3 text-sm text-slate-600">
          Need a different limit? Try{" "}
          <Link href="/tools/compress-image-to-100kb" className="font-semibold text-brand hover:underline">
            Compress Image to 100KB
          </Link>{" "}
          or resize first with the{" "}
          <Link href="/tools/image-resizer" className="font-semibold text-brand hover:underline">
            Image Resizer
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
