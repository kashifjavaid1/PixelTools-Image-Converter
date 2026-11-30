import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";
import { bySlug } from "@/lib/tools";

const ToolWorkspace = dynamic(() => import("@/components/ToolWorkspace"), { ssr: false });

const tool = bySlug("compress-image-to-50kb");

export const metadata: Metadata = {
  title: "Compress Image to 50KB for Online Forms (Free) | PixelTools",
  description:
    "Compress image to 50KB online free: reduce a photo to 50KB for IBPS, RBI and other online forms. Steps, size table, and honest quality rules.",
  alternates: { canonical: "/guides/how-to-compress-image-to-50kb" },
};

const FAQ: [string, string][] = [
  [
    "How do I compress an image to exactly 50KB?",
    "Open the free compress to 50KB tool in your browser and add your original photo. Set the target to 50KB and press compress. Download the file and confirm the size. Aim for 45KB to 50KB — the form wants 50KB or less.",
  ],
  [
    "Which forms ask for a 50KB photo?",
    "IBPS, SBI and RBI bank exam forms ask for a photo of 200 x 230 pixels between 20KB and 50KB. NTA forms (NEET and JEE) allow 10KB to 200KB. India Post GDS asks for up to 50KB. Do not use 50KB for every form: PPSC asks for under 25KB, FPSC for under 30KB, NTS allows up to 5MB. Read the exact line next to the upload button.",
  ],
  [
    "Why is my photo still over 50KB after compressing it?",
    "This usually happens when the photo is very large in pixels or saved as a PNG. A 4000 pixel wide phone photo carries far more data than a form photo needs. Save it as JPG and resize it down first, near the dimensions your form asks for. Then the same compression usually brings it under 50KB.",
  ],
  [
    "Does compressing a photo to 50KB make it blurry?",
    "It can, but it does not have to. Blur comes from squeezing a huge photo into a small file without resizing it first. Resize it to a sensible width, then compress it — done in that order a 50KB photo usually stays clear. What ruins photos is repeated compression and starting from a squeezed WhatsApp copy.",
  ],
  [
    "Does this tool change the pixels of my photo?",
    "Only if it has to. It first lowers the JPG quality, keeping it at 60% or higher, then makes the photo a little smaller, 15% at a time, down to an 80 pixel short side. A small photo usually reaches 50KB without any change in pixels; a very large photo will shrink and lose some detail.",
  ],
  [
    "Should a 50KB photo be JPG or PNG?",
    "JPG, almost every time. It reaches 50KB while keeping faces looking natural. PNG keeps every pixel exactly — wonderful for a logo, terrible for a photo file size. A photo saved as PNG can be five to ten times heavier than the same photo as JPG. If a form names a format, follow the form.",
  ],
  [
    "What if my photo is already under 50KB?",
    "Then nothing happens to it. The tool returns your original file unchanged, byte for byte. It never enlarges a small file to reach 50KB.",
  ],
  [
    "Can I compress many photos at once?",
    "Not with this tool — it handles one photo at a time. Some other tools offer batch compression with a ZIP download — this one keeps it simple.",
  ],
  [
    "Can I compress an image to 50KB on my phone without installing an app?",
    "Yes. Open the compress to 50KB tool on your phone, add the photo, set the target and download the result. Your photo is processed on the phone itself, not uploaded anywhere.",
  ],
];

const STEPS = [
  "Open the free Compress Image to 50KB tool in your browser. Your photo is processed on your own device and is not uploaded anywhere.",
  "Add your photo — the original file, or the cropped version if you cropped it first.",
  "Set the target to 50KB. If your form asked for a different limit, type that number instead. The tool takes custom sizes.",
  "Press compress and check two things: the new size, which should sit under your limit with a little margin, and the preview, where the face should still look like the person at full zoom.",
  "Download the compressed file and check its size once in your file manager or photo details before uploading.",
];

const BODY_STEPS = [
  "Open the free Compress Image to 50KB tool in your browser. The photo is processed on your own device, never uploaded.",
  "Add your photo. Use the original file. The cropped one if you cropped it.",
  "Set the target to 50KB. If your form asked for a different limit then type that number instead.",
  "Press compress and check two things: the new size, and the preview at full zoom. Is the size under the limit? Does the face still look like the person?",
  "Download the compressed file and check its size once in your file manager or photo details.",
];

const MISTAKES: [string, string][] = [
  [
    "Compressing a WhatsApp photo.",
    "The quality left before you started. No tool can bring it back. Always find the original.",
  ],
  [
    "Saving a photo as PNG.",
    "PNG is fine for logos and screenshots. For a photograph it keeps the file fat for no benefit. Photos belong in JPG.",
  ],
  [
    "Hunting for exactly 50.0KB.",
    "It is a ceiling, not a bullseye. Land a little under the limit. On a 50KB form that means 45 to 50KB.",
  ],
  [
    "Compressing the same file again and again.",
    "Every round eats more quality. If a compressed file still is not right then throw it away and start from the original.",
  ],
  [
    "Forgetting the pixel rule.",
    "Some forms set dimensions as well as KB. A 48KB file can still be rejected for being the wrong shape.",
  ],
  [
    "Uploading without a final look.",
    "Five seconds in your file manager shows the real size. Five seconds of zoom shows the real quality. Skipping both is how people end up a hair over the limit without knowing.",
  ],
];

const CHECKLIST = [
  "Is the size at or under 50KB in the file details with a little margin?",
  "Does the face or the text stay sharp when you zoom right in?",
  "Is the file a JPG?",
  "Do the pixel dimensions match what the form asked for if it asked?",
  "Is this the compressed copy and not the original by mistake?",
];

export default function GuidePage() {
  const pageUrl = `${SITE_URL}/guides/how-to-compress-image-to-50kb`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "How to compress an image to 50KB or less",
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
          Compress Image to 50KB
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          A form wants your photo at 50KB or less and the portal keeps throwing it back. This guide
          gives you the order that works: crop first, resize second, compress last — all in your
          browser, with your photo never uploaded anywhere.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="#compress-tool"
            className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
          >
            Compress Image to 50KB Now →
          </Link>
          <Link
            href="/tools/compress-image-to-100kb"
            className="inline-block rounded-xl border-2 border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            Compress to 100KB
          </Link>
        </div>
      </header>

      <p className="mt-4 text-sm text-slate-500">Last checked: 28 November 2026.</p>

      <section className="mt-6 rounded-3xl bg-emerald-50 p-6 shadow-sm ring-1 ring-emerald-200 sm:p-8">
        <h2 className="text-xl font-bold text-emerald-900">Quick answer</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          To compress an image to 50KB, crop the photo first, resize it to the size your form asks
          for, then compress it to 50KB with the free tool on this page. Aim for 45KB to 50KB, not
          exactly 50.0KB. IBPS, SBI and RBI forms ask for 200 x 230 pixels between 20KB and 50KB.
          A photo already under 50KB is returned unchanged, never enlarged.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <p className="leading-relaxed text-slate-700">
          Admission season in my family always brings the same phone call. A cousin in full panic
          the night before his IBPS bank exam form closed — the portal kept throwing his 180KB
          photo back, and the form wanted 200 x 230 pixels between 20KB and 50KB. We fixed it on
          my laptop in about four minutes.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Which forms actually ask for 50KB?</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Not every form wants 50KB. The table below lists the ones people ask about most. Read the
          exact line next to the upload button on your own form first — that line always wins.
          Portals ask for small files because they receive lakhs of applications; small files keep
          the system moving.
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm sm:text-base">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="py-3 pr-4 font-bold">Form</th>
                <th className="py-3 pr-4 font-bold">Photo size</th>
                <th className="py-3 font-bold">File size</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4">IBPS, SBI and RBI bank exams — photo</td>
                <td className="py-3 pr-4">200 x 230 pixels</td>
                <td className="py-3">20KB to 50KB</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4">IBPS, SBI and RBI — signature</td>
                <td className="py-3 pr-4">140 x 60 pixels</td>
                <td className="py-3">10KB to 20KB</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4">IBPS — left thumb impression</td>
                <td className="py-3 pr-4">240 x 240 pixels</td>
                <td className="py-3">20KB to 50KB</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4">IBPS — handwritten declaration</td>
                <td className="py-3 pr-4">800 x 400 pixels</td>
                <td className="py-3">50KB to 100KB</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4">NTA — NEET and JEE photo</td>
                <td className="py-3 pr-4">No fixed pixels</td>
                <td className="py-3">10KB to 200KB</td>
              </tr>
              <tr>
                <td className="py-3 pr-4">India Post GDS — photo</td>
                <td className="py-3 pr-4">No fixed pixels</td>
                <td className="py-3">Up to 50KB</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 leading-relaxed text-slate-700">
          And the forms that are <strong>not</strong> 50KB forms: PPSC asks for under 25KB, FPSC
          asks for under 30KB, and NTS allows up to 5MB. Do not use the 50KB target for those — for
          PPSC or FPSC, use the{" "}
          <Link href="/tools/compress-image-to-20kb" className="font-semibold text-blue-700 underline">
            Compress Image to 20KB tool
          </Link>{" "}
          instead.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">The truth about exactly 50KB</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          The portal does not want exactly 50KB. It wants 50KB or less. A photo at 47KB passes. A
          photo at 50.4KB sits over the line and most portals will throw it back without telling you
          why. It is not a bullseye. It is a ceiling.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          So aim a little under on purpose: on a 50KB limit my target is always 45KB to 50KB. That
          small gap protects you from rounding games. Some systems count a KB as 1000 bytes and
          some as 1024. This tool counts 1 KB as 1000 bytes, so its 50KB target is 50,000 bytes —
          a portal that counts 1024 reads that as about 48.8KB, which still passes.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Before you compress: start with the right photo</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Compression cannot save a bad starting photo. Use the original photo from your camera,
          not the version somebody forwarded you on WhatsApp. WhatsApp squeezes photos hard before
          sending them, and much of the fine detail is already gone by the time the photo lands on
          your phone. Not a screenshot either — it drags the whole screen along with it.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Then crop before you compress. Cropping is free in a way compression is not — it does not
          squeeze a single pixel, it just cuts away the parts you do not need. Half the photos I
          get sent are a whole room with a tiny person lost in the middle. Crop the room away. Two
          minutes of cropping can do what ten rounds of compression cannot.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">How to compress image to 50KB step by step</h2>
        <div className="mt-5 space-y-4">
          {BODY_STEPS.map((s, i) => (
            <div key={s} className="flex items-start gap-4 rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 font-bold text-white">
                {i + 1}
              </span>
              <p className="leading-relaxed text-slate-700">{s}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 leading-relaxed text-slate-700">
          Here is how the numbers move. A photo comes in at 2.4 MB and 4000 pixels wide. Crop the
          spare room away, resize it to 800 pixels wide, and the file is already down near 300KB
          before any compression happens. Set the target to 50KB and it lands around 48KB with the
          face still clear. Skip the resize and the same photo still lands at 50KB but the face
          turns to soup.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The free tool is embedded just below this section, and it also lives on its own page as
          the{" "}
          <Link href="/tools/compress-image-to-50kb" className="font-semibold text-blue-700 underline">
            Compress Image to 50KB tool
          </Link>
          . Working to a 100KB limit instead? Use the{" "}
          <Link href="/tools/compress-image-to-100kb" className="font-semibold text-blue-700 underline">
            Compress Image to 100KB tool
          </Link>{" "}
          and aim just under 100KB.
        </p>
      </section>

      <section id="compress-tool" className="mt-10 scroll-mt-24 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Compress your photo to 50KB here</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Add your original photo and set the target to 50KB. It handles one photo at a time, in
          your browser, and your photo is never uploaded anywhere.
        </p>
        <div className="mt-5">
          {tool ? <ToolWorkspace tool={tool} /> : null}
        </div>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Your 50KB photo looks blurry? Read this first</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Almost every blurry 50KB photo was made the same wrong way. A phone photo today can be
          4000 pixels wide. Squeeze a poster into 50KB without changing its size in pixels and
          every pixel gets a tiny share of those 50KB. Faces go soft. Text melts. The fix is
          order. Resize first, then compress. If the form gives pixel dimensions, resize to those.
          If it gives none, a normal photo can usually come down to around 600 to 1000 pixels
          wide. Keep the shape the same so the face does not stretch.
        </p>
        <h3 className="mt-6 text-xl font-bold">What this tool actually does to your photo</h3>
        <p className="mt-3 leading-relaxed text-slate-700">
          Here is the honest version. The tool first lowers the JPG quality, keeping it at 60% or
          higher, and only then makes the photo a little smaller, 15% at a time, down to an 80
          pixel short side. A small photo usually reaches 50KB without any change in pixels. A
          very large photo will shrink and lose some detail, and the result shows you the real
          quality and dimensions. If the photo is already under 50KB it is returned unchanged. If
          even the smallest version cannot fit, the tool tells you and blocks the download.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          If keeping quality matters more than hitting one exact size then read the companion
          guide:{" "}
          <Link href="/guides/how-to-compress-image-without-losing-quality" className="font-semibold text-blue-700 underline">
            How to Compress an Image Without Losing Quality
          </Link>
          .
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Photos and signatures and documents are three different jobs</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Your photo is a face. It is colour. JPG handles it best. Unless the form names a
          different format — then the form wins. Your signature is a different animal. Sign on
          plain white paper with a dark pen, photograph it straight from above in good light, then
          crop tightly around the signature itself. Most rejected signatures were photos of a whole
          notebook page with a small signature lost in the middle. Documents like a CNIC scan
          carry text, and text is fragile. Scan it straight, keep the edges inside the frame, and
          compress lightly. If the words stay readable at full zoom then you are done.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Mistakes that waste your attempts</h2>
        <div className="mt-5 space-y-4">
          {MISTAKES.map(([lead, rest], i) => (
            <div key={lead} className="flex items-start gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 font-bold text-slate-700">
                {i + 1}
              </span>
              <p className="leading-relaxed text-slate-700">
                <strong>{lead}</strong> {rest}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">A quick check before you upload</h2>
        <ul className="mt-4 space-y-3">
          {CHECKLIST.map((c) => (
            <li key={c} className="flex items-start gap-3 leading-relaxed text-slate-700">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700">
                ✓
              </span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 leading-relaxed text-slate-700">
          Five yes answers and you can upload with a quiet mind. One no and you are a minute away
          from fixing it at home for free. And keep the original photo safe somewhere — forms come
          back every season of your life.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Frequently asked questions</h2>
        <div className="mt-5 space-y-6">
          {FAQ.map(([q, a]) => (
            <div key={q}>
              <h3 className="text-lg font-semibold">{q}</h3>
              <p className="mt-2 leading-relaxed text-slate-700">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Related topics you might like</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <Link
            href="/guides/how-to-compress-image-without-losing-quality"
            className="rounded-2xl bg-white p-5 font-semibold shadow-sm ring-1 ring-slate-200 hover:text-brand"
          >
            How to Compress an Image Without Losing Quality
          </Link>
          <Link
            href="/tools/compress-image-to-100kb"
            className="rounded-2xl bg-white p-5 font-semibold shadow-sm ring-1 ring-slate-200 hover:text-brand"
          >
            Compress Image to 100KB for University and Job Applications
          </Link>
          <Link
            href="/guides/how-to-reduce-pixels-of-image-pixel-reducer"
            className="rounded-2xl bg-white p-5 font-semibold shadow-sm ring-1 ring-slate-200 hover:text-brand"
          >
            How to Reduce Pixels of an Image (Pixel Reducer)
          </Link>
        </div>
      </section>
    </div>
  );
}
