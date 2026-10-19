import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "How to Convert WebP to JPG on Mobile (No App Needed)",
  description:
    "Convert WebP to JPG on your phone in the browser — no app install. Fix photos that will not open or upload, in seconds.",
  alternates: { canonical: "/guides/how-to-convert-webp-to-jpg-on-mobile" },
};

const FAQ: [string, string][] = [
  [
    "Why is my downloaded photo a WebP file?",
    "Many websites and apps now save pictures as WebP because the files are smaller and load faster. Your phone can usually show them, but some forms, chat apps and older programs still expect JPG or PNG.",
  ],
  [
    "Will converting WebP to JPG lose quality?",
    "You may lose a tiny amount of quality because JPG uses lossy compression, but for a normal photo the difference is hard to see. The preview lets you check before you download.",
  ],
  [
    "What happens to transparency when I convert to JPG?",
    "Transparent areas become white, because JPG cannot store transparency. If you need to keep transparency, convert to PNG instead with WebP to PNG.",
  ],
  [
    "Does it work for animated WebP?",
    "Only the first frame is converted into a still JPG. If you need the animation, keep the original WebP file.",
  ],
];

const STEPS = [
  "On your phone, open the WebP to JPG tool in Chrome, Safari or your usual mobile browser.",
  "Tap the upload area and pick the WebP photo from your gallery, Files or Downloads.",
  "Wait a moment for the conversion. Check the preview and the new file size.",
  "Tap Download to save the JPG, then open or upload it where the WebP would not work.",
];

export default function GuidePage() {
  const pageUrl = `${SITE_URL}/guides/how-to-convert-webp-to-jpg-on-mobile`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "How to convert WebP to JPG on mobile",
        description: "Turn a WebP photo into a JPG on your phone, in the browser, with no app.",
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
          { "@type": "ListItem", position: 3, name: "WebP to JPG on Mobile", item: pageUrl },
        ],
      },
    ],
  };
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <JsonLd data={schema} />
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">
        <Link href="/" className="rounded-full bg-slate-100 px-3 py-1 hover:text-brand">Home</Link>
        <span>/</span>
        <Link href="/tools" className="rounded-full bg-slate-100 px-3 py-1 hover:text-brand">All Tools</Link>
        <span>/</span>
        <span className="rounded-full bg-slate-100 px-3 py-1">Guide</span>
      </nav>

      <header className="rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 p-8 text-white shadow-xl sm:p-10">
        <span className="inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-semibold">
          Free Guide
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
          How to Convert WebP to JPG on Mobile
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          Downloaded a WebP photo that will not open or upload? Convert it to JPG on your phone, right
          in the browser — no app install, no account, and your photo never leaves your device.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/tools/webp-to-jpg"
            className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
          >
            Convert WebP to JPG Now →
          </Link>
          <Link
            href="/tools/webp-to-png"
            className="inline-block rounded-xl border-2 border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            WebP to PNG
          </Link>
        </div>
      </header>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Why WebP photos cause problems on phones</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          WebP is a modern format that makes smaller files, so many websites now serve pictures as
          WebP. Your browser can usually show them. The trouble starts when you try to use that photo
          somewhere else: a form that only accepts JPG or PNG, a chat app that will not preview it, or
          an older program that does not know WebP at all. The photo looks fine in the browser, but
          the upload fails or the file will not open.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          You do not need to install a converter app for this. A browser tool does the same job in
          seconds, and it does not ask for gallery permission or an account. That matters on a phone,
          where every extra app is another privacy and storage cost.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Step-by-step: WebP to JPG on your phone</h2>
        <div className="mt-5 space-y-4">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-lg font-bold text-white">
                {i + 1}
              </span>
              <p className="leading-relaxed text-slate-700">{s}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 leading-relaxed text-slate-700">
          Tip: if the WebP photo is in your Downloads folder and you cannot find it, open Files or
          Downloads from the picker instead of the gallery. On iPhone, check Recents in Photos, then
          Files if it is not there.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">When to choose JPG and when to choose PNG</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          For most photos, JPG is the right choice: it works almost everywhere and makes a reasonably
          small file. Choose PNG only if you need transparency or lossless quality — for example a
          logo, an icon or a screenshot with sharp text. If your WebP has transparency and you
          convert to JPG, the transparent areas become white. In that case use{" "}
          <Link href="/tools/webp-to-png" className="font-semibold text-brand">
            WebP to PNG
          </Link>{" "}
          instead, which keeps transparency.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Converting WebP to JPG usually makes the file larger, because WebP compresses better than
          JPG. Convert for compatibility, not for size. If the JPG is still too large for a form,
          compress it afterwards with{" "}
          <Link href="/tools/compress-image-to-100kb" className="font-semibold text-brand">
            Compress Image to 100KB
          </Link>{" "}
          or{" "}
          <Link href="/tools/compress-image-to-50kb" className="font-semibold text-brand">
            50KB
          </Link>
          .
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Tips for mobile conversion</h2>
        <div className="mt-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
          <ul className="list-disc space-y-2 pl-5 text-slate-700">
            <li>Use Wi-Fi if you convert many photos — JPG files are usually larger than the original WebP.</li>
            <li>Keep the original WebP until the JPG has uploaded successfully, in case you need it again.</li>
            <li>If a form still rejects the file, check whether it wants a size limit too, not just JPG.</li>
            <li>On older phones, convert one photo at a time. Very large images can be slow.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Frequently asked questions</h2>
        <div className="mt-4 divide-y divide-slate-200 rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group p-5">
              <summary className="cursor-pointer font-medium">{q}</summary>
              <p className="mt-2 text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 p-8 text-white shadow-xl sm:p-10">
        <h2 className="text-2xl font-bold">Convert your WebP to JPG now</h2>
        <p className="mt-2 text-white/90">
          Free, in your mobile browser, no app install. Your photo never leaves your phone.
        </p>
        <Link
          href="/tools/webp-to-jpg"
          className="mt-5 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
        >
          Convert WebP to JPG →
        </Link>
        <p className="mt-4 text-sm text-white/90">
          Need transparency? Use{" "}
          <Link href="/tools/webp-to-png" className="font-semibold text-white">
            WebP to PNG
          </Link>{" "}
          instead.
        </p>
      </section>
    </div>
  );
}
