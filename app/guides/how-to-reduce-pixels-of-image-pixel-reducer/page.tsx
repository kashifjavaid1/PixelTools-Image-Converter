import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "How to Reduce Pixels of an Image (Pixel Reducer)",
  description:
    "Reduce pixels of an image with a free pixel reducer. Make photos smaller in pixels and file size, without cropping or distortion.",
  alternates: { canonical: "/guides/how-to-reduce-pixels-of-image-pixel-reducer" },
};

const FAQ: [string, string][] = [
  [
    "What is a picture pixel reducer?",
    "A picture pixel reducer makes an image smaller in pixels — for example, from 4000×3000 to 1000×750. Smaller pixels usually mean a much smaller file size too.",
  ],
  [
    "Will reducing pixels make my photo blurry?",
    "Making an image smaller usually looks fine. Making it much larger can look blurry. If you only need a smaller file — not smaller pixels — use the Image Compressor instead.",
  ],
  [
    "Is reducing pixels the same as cropping?",
    "No. Reducing pixels shrinks the whole picture. Cropping cuts away part of the picture. This guide is about shrinking, not cropping.",
  ],
  [
    "Why does my picture look stretched after resizing?",
    "The width and height were changed by different amounts. Keep Lock aspect ratio ticked so the other value updates automatically and the picture does not stretch.",
  ],
];

const STEPS = [
  "Open the Image Resizer tool and drop your image onto the upload area, or click to choose a file.",
  "Enter a smaller width and height. Keep Lock aspect ratio ticked so the picture does not stretch.",
  "Check the preview and the new pixel size. If the picture looks stretched, fix the aspect ratio before downloading.",
  "Click Download to save your resized image. If the file is still too big, run it through the Image Compressor.",
];

export default function GuidePage() {
  const pageUrl = `${SITE_URL}/guides/how-to-reduce-pixels-of-image-pixel-reducer`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "How to reduce pixels of an image",
        description: "Reduce pixels of an image without cropping or distortion, in your browser.",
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
          { "@type": "ListItem", position: 3, name: "Pixel Reducer", item: pageUrl },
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
        How to Reduce Pixels of an Image (Pixel Reducer)
      </h1>
      <p className="mt-4 text-lg text-slate-600">
        People search for “picture pixel reducer” when a photo is too large in pixels — too wide or too tall
        for a form, a website or a chat app. This guide shows how to reduce pixels without cropping or
        stretching the picture.
      </p>
      <section className="mt-10">
        <h2 className="text-2xl font-bold">Pixels vs file size — what are you trying to fix?</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Pixels are the width and height of the picture — for example, 4000×3000. File size is how much
          space it takes — for example, 3MB. Reducing pixels usually makes the file size much smaller too,
          because there is less picture to store.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          If a website asks for exact dimensions (for example, 1000×1000), you need to reduce pixels. If it
          only asks for a file size (for example, under 100KB), you may only need to compress — see{" "}
          <Link href="/guides/how-to-compress-image-without-losing-quality" className="font-semibold text-brand hover:underline">
            How to Compress an Image Without Losing Quality
          </Link>
          . For the smallest result, resize first, then compress.
        </p>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold">Step-by-step: reduce pixels</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-700">
          {STEPS.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <p className="mt-4 leading-relaxed text-slate-700">
          Common sizes: passport and ID photos often need a small exact size — see{" "}
          <Link href="/guides/how-to-resize-photo-for-passport-job" className="font-semibold text-brand hover:underline">
            How to Resize a Photo for Passport &amp; Job Applications
          </Link>
          . Social media presets (Instagram, YouTube, Facebook) are also pixel sizes — the Resizer has them
          as one-click presets.
        </p>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold">Tips to avoid a stretched or blurry photo</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
          <li>Keep Lock aspect ratio ticked unless you need an exact stretched size.</li>
          <li>Type only the width — the height follows automatically when the lock is on.</li>
          <li>Do not enlarge a small photo by a lot. Enlarging makes it blurry.</li>
          <li>Crop to the right shape first if you need a square or wide preset.</li>
          <li>Keep your original file. If you later need a larger version, you will need it.</li>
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
        <h2 className="text-xl font-bold">Reduce pixels now</h2>
        <p className="mt-2 text-slate-700">
          Free, in your browser, no upload and no sign-up. Your photo never leaves your device.
        </p>
        <Link href="/tools/image-resizer" className="mt-4 inline-block rounded-xl bg-brand px-6 py-3 font-semibold text-white">
          Image Resizer / Pixel Reducer →
        </Link>
        <p className="mt-3 text-sm text-slate-600">
          Need a smaller file too? Try{" "}
          <Link href="/tools/image-compressor" className="font-semibold text-brand hover:underline">
            Image Compressor
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
