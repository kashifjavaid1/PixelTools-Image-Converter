import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const PassportPhotoMaker = dynamic(() => import("@/components/PassportPhotoMaker"), { ssr: false });

export const metadata: Metadata = {
  title: "How to Take a Clear Photo for NADRA PakID | PixelTools",
  description:
    "Prepare a clear photo for a NADRA PakID application. Learn the official capture tips, background and face-position guidance, and how to crop an image when the app allows upload.",
  alternates: { canonical: "/guides/how-to-take-a-cnic-photo" },
};

const FAQ: [string, string][] = [
  [
    "Can I take a photo for a NADRA PakID application at home?",
    "The PakID app provides photograph capture guidance and, in some application flows, an option to browse for an existing image. Follow the steps shown for your specific service and app version.",
  ],
  [
    "What background should I use for a NADRA photo?",
    "NADRA's published photograph-capturing guidance says to use a plain background. Avoid visible objects and shadows. Follow any additional instructions displayed in your PakID application.",
  ],
  [
    "Can I wear glasses in a NADRA photo?",
    "NADRA's photograph-capturing guidance says to avoid glasses or anything that obscures the face. Remove glasses for the photo unless the current instructions for your specific application say otherwise.",
  ],
  [
    "Is the NADRA photo size always 35 × 45 mm?",
    "Do not assume that 35 × 45 mm is a universal requirement for all CNIC, NICOP or other PakID services. Use the crop dimensions and file limits shown in your current application. The 35 × 45 mm option in the tool below is a generic preset only.",
  ],
  [
    "What should I do if PakID does not accept my photo?",
    "Read the error message and re-check the exact instructions for that application. Common quality problems include a busy background, shadows, a side-facing pose, a face outside the guide frame or a blurred image. Retake or recrop the image only as the app allows.",
  ],
];

const CHECKLIST = [
  "Read the photo instructions shown in the current PakID application before taking or selecting an image.",
  "Use a plain background and avoid strong shadows on your face.",
  "Face the camera directly and keep your head level.",
  "Keep your eyes and face unobstructed; remove glasses or hats when the instructions require it.",
  "Use even lighting and make sure the photo is sharp rather than blurred.",
  "Keep the phone steady and position your face inside the guide shown on screen.",
  "If the app offers a browse option, use its crop/review screen and check the result before continuing.",
  "Check the displayed file type, pixel dimensions and KB limit before uploading.",
];

export default function GuidePage() {
  const pageUrl = SITE_URL + "/guides/how-to-take-a-cnic-photo";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "How to Take a Clear Photo for NADRA PakID",
        url: pageUrl,
        dateModified: "2026-12-01",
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
          { "@type": "ListItem", position: 2, name: "Guides", item: SITE_URL + "/guides" },
          { "@type": "ListItem", position: 3, name: "NADRA PakID Photo Guide", item: pageUrl },
        ],
      },
    ],
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:py-12">
      <JsonLd data={schema} />

      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">
        <Link href="/" className="hover:text-brand">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/guides" className="hover:text-brand">Guides</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">NADRA PakID Photo Guide</span>
      </nav>

      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Pakistan · NADRA · PakID</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
          How to Take a Clear Photo for NADRA PakID
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
          A clear identity photo starts with good light, a plain background and a straight-on view
          of your face. This guide explains NADRA's published capture advice and what to check when
          PakID lets you review, recapture or select a photo.
        </p>
        <p className="mt-3 text-sm text-slate-500">Reviewed: 1 December 2026 · Based on NADRA's published PakID user guides.</p>
      </header>

      <section className="mt-8 rounded-3xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
        <h2 className="text-xl font-bold text-slate-950">First, follow the instructions in your own PakID application</h2>
        <p className="mt-3 leading-7 text-slate-700">
          PakID services and app screens can differ. NADRA's current renewal guide shows a
          photograph screen where an applicant can recapture a photo or browse for an existing
          image, followed by a crop/review step. Other flows may guide you through live camera
          capture. The app's current on-screen instructions take priority over a general online guide.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">NADRA photo capturing guidelines</h2>
        <p className="mt-3 leading-7 text-slate-700">
          NADRA's published photograph-capturing document gives the following basic instructions.
          They are practical checks to help the camera see your face clearly:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-700">
          <li>Stand against a plain background.</li>
          <li>Look straight into the camera.</li>
          <li>Avoid shadows on your face.</li>
          <li>Keep hair away from your eyes and do not let anything block your face.</li>
          <li>Avoid hats, glasses or anything else that obscures your face, as instructed by NADRA.</li>
        </ul>
        <p className="mt-4 leading-7 text-slate-700">
          The guidance also illustrates taking the photo at home with space between you and the
          background and with the photographer far enough away to frame your face properly.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">Set up your phone photo at home</h2>
        <ol className="mt-5 space-y-4">
          <li className="rounded-2xl border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900">1. Choose a plain background</h3>
            <p className="mt-2 leading-7 text-slate-700">Use a plain wall or another uncluttered background. Keep other people, furniture and distracting objects out of the frame.</p>
          </li>
          <li className="rounded-2xl border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900">2. Use even lighting</h3>
            <p className="mt-2 leading-7 text-slate-700">Face a soft light source. Avoid a bright window behind you, harsh flash glare or a strong shadow across one side of your face.</p>
          </li>
          <li className="rounded-2xl border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900">3. Keep the camera at face level</h3>
            <p className="mt-2 leading-7 text-slate-700">Look directly at the camera and keep your head level. Avoid selfies from above, below or at an angle.</p>
          </li>
          <li className="rounded-2xl border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900">4. Keep the face unobstructed</h3>
            <p className="mt-2 leading-7 text-slate-700">Make sure your eyes and facial features are visible. Remove glasses, hats or other obstructions where the app's instructions require it.</p>
          </li>
          <li className="rounded-2xl border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900">5. Hold still and check sharpness</h3>
            <p className="mt-2 leading-7 text-slate-700">Keep the phone steady. Review the image before continuing and recapture it if your face is blurred, too dark or outside the on-screen guide.</p>
          </li>
        </ol>
      </section>

      <section className="mt-10 rounded-3xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-slate-950">Is 35 × 45 mm the official size for every NADRA photo?</h2>
        <p className="mt-3 leading-7 text-slate-700">
          No universal size should be assumed for every CNIC or NICOP application. Some online
          photo tools label a 35 × 45 mm preset as a “NADRA photo”, but that label alone does not
          prove the dimensions are required by NADRA for your particular service. Check the
          dimensions and upload limit shown in your PakID app or official instructions.
        </p>
        <p className="mt-3 leading-7 text-slate-700">
          A 35 × 45 mm crop is available below as a generic preset. Use it only when the form or
          application specifically asks for that ratio.
        </p>
      </section>

      <section id="photo-tool" className="mt-10 scroll-mt-24 rounded-3xl border border-slate-200 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-slate-950">Crop your photo online</h2>
        <p className="mt-3 leading-7 text-slate-700">
          This free tool crops an image to the selected dimensions and exports a JPEG in your
          browser. Choose the 35 × 45 mm crop only if your current application asks for it. The
          tool does not remove a non-plain background, verify identity-photo compliance or
          guarantee acceptance by NADRA.
        </p>
        <div className="mt-5">
          <PassportPhotoMaker defaultSize="pk-cnic" />
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          The image is processed on your device. After downloading, compare the file with the
          upload instructions in your PakID application.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">Before you submit: photo checklist</h2>
        <ul className="mt-4 space-y-3">
          {CHECKLIST.map((item) => (
            <li key={item} className="flex items-start gap-3 rounded-xl bg-slate-50 p-4 leading-7 text-slate-700">
              <span aria-hidden="true" className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-800">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">If PakID rejects your photo</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Do not repeatedly upload the same file without checking the reason. Read the app's
          message, compare your photo with the displayed guidance and correct the relevant issue.
          If the app gives a pixel or KB limit, use that exact limit rather than a number copied
          from an unrelated website or a different NADRA service.
        </p>
        <p className="mt-3 leading-7 text-slate-700">
          If the photo appears correct but the app still rejects it, contact NADRA through the
          support options shown in PakID or on the official website.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">Official NADRA references</h2>
        <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-slate-700">
          <li>
            <a href="https://www.nadra.gov.pk/assests/downloadsPdf/renewal-guidelines.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 underline">
              NADRA PakID Renewal User Guide (version 5.8.2)
            </a>
            {" "}— shows the applicant photograph review, recapture/browse and crop screens.
          </li>
          <li>
            <a href="https://visa.nadra.gov.pk/wp-content/uploads/2025/01/visa_photgraph_guidelines_v3.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 underline">
              NADRA Photograph Capturing Guidelines
            </a>
            {" "}— gives plain-background, straight-on pose and face-visibility advice.
          </li>
          <li>
            <a href="https://www.nadra.gov.pk/identityDocument/cnic" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 underline">
              NADRA CNIC service page
            </a>
            {" "}— official application process and service information.
          </li>
          <li>
            <a href="https://www.nadra.gov.pk/aboutPakID" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 underline">
              About the PakID mobile app
            </a>
            {" "}— official overview of identity services and live photo capture.
          </li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-950">Frequently asked questions</h2>
        <div className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group p-5">
              <summary className="cursor-pointer font-semibold text-slate-900">{q}</summary>
              <p className="mt-3 leading-7 text-slate-700">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-12 border-t border-slate-200 pt-6">
        <h2 className="text-lg font-bold text-slate-950">Related guides and tools</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-7">
          <li><Link href="/guides/cnic-photo-size-pakistan" className="font-semibold text-blue-700 underline">CNIC card size in inches, cm and mm</Link></li>
          <li><Link href="/guides/passport-photo-size-pakistan" className="font-semibold text-blue-700 underline">Pakistan passport photo size</Link></li>
          <li><Link href="/tools/compress-image-to-100kb" className="font-semibold text-blue-700 underline">Compress an image to 100 KB</Link></li>
          <li><Link href="/tools/compress-image-to-50kb" className="font-semibold text-blue-700 underline">Compress an image to 50 KB</Link></li>
        </ul>
      </section>

      <footer className="mt-10 text-sm leading-6 text-slate-500">
        This is an independent informational guide, not an official NADRA publication. Requirements
        can differ by service and app version. Always follow the instructions shown in your current
        PakID application. Last reviewed: 1 December 2026.
      </footer>
    </article>
  );
}
