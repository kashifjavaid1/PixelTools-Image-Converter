import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "PixelTools offers free image tools that run privately in your browser. Learn what we build, how it works and why your files never leave your device.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">
        <Link href="/" className="rounded-full bg-slate-100 px-3 py-1 hover:text-brand">Home</Link>
        <span>/</span>
        <Link href="/tools" className="rounded-full bg-slate-100 px-3 py-1 hover:text-brand">All Tools</Link>
        <span>/</span>
        <span className="rounded-full bg-slate-100 px-3 py-1">About</span>
      </nav>

      <header className="rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 p-8 text-white shadow-xl sm:p-10">
        <span className="inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-semibold">
          About Us
        </span>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">About PixelTools</h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          Free image tools that run privately in your browser. No upload, no account, no watermark — you
          open the page, use the tool and leave.
        </p>
        <div className="mt-6 flex flex-wrap gap-2 text-sm font-semibold">
          <span className="rounded-full bg-white/15 px-4 py-1.5">21 free tools</span>
          <span className="rounded-full bg-white/15 px-4 py-1.5">18 step-by-step guides</span>
          <span className="rounded-full bg-white/15 px-4 py-1.5">Files never uploaded</span>
          <span className="rounded-full bg-white/15 px-4 py-1.5">No sign-up</span>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/tools"
            className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
          >
            Browse All Tools →
          </Link>
          <Link
            href="/guides"
            className="inline-block rounded-xl border-2 border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            Read the Guides
          </Link>
        </div>
      </header>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <div className="space-y-4 text-lg leading-relaxed text-slate-700">
          <p>
            PixelTools is a small and independent project that makes free tools for everyday image jobs:
            compressing photos, resizing pictures, converting between JPG and PNG and WebP, making
            passport and ID photos to exact sizes, and creating PDF files from images. It is built and
            maintained by one person who kept running into the same problem: a form that only accepted a
            photo under 50KB, or a WebP image that would not open anywhere, or an ID photo that came back
            rejected because the size was wrong by a few millimetres.
          </p>
          <p>
            We built PixelTools because many online image tools ask you to upload your files to a server,
            show pop-ups, hide the good settings behind a paywall, or want you to create an account
            first. PixelTools works differently. Every tool runs inside your own browser, so your images
            stay on your device.
          </p>
          <p>
            The tools are designed for real and everyday moments: a job or university form that needs a
            photo under a size limit, a profile picture that must be exact pixels, a downloaded picture
            that needs to become a JPG, or a set of scans that need to become one PDF. If a tool does not
            do what you need then we would rather say so honestly on the page than let you waste time.
          </p>
        </div>
      </section>

      <section className="mt-10 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200">
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-4 sm:px-8">
          <h2 className="text-2xl font-bold text-white">Who builds PixelTools</h2>
        </div>
        <div className="flex flex-col gap-5 p-6 sm:flex-row sm:p-8">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-2xl font-extrabold text-white shadow">
            MK
          </div>
          <div>
            <p className="text-lg font-bold text-slate-900">Muhammad Kashif</p>
            <p className="text-sm font-medium text-slate-500">Developer · Faisalabad, Pakistan</p>
            <p className="mt-3 leading-relaxed text-slate-700">
              My name is Muhammad Kashif. I am a developer from Faisalabad, Pakistan. I built PixelTools
              after spending two hours trying to compress a photo for a government portal that kept
              rejecting it. Every tool I tried either uploaded my CNIC scan to an unknown server or hid
              the real settings behind a paywall. I built the tool I wanted and put it here for anyone
              who needs it.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Why this site exists</h2>
        <p className="mt-4 leading-relaxed text-slate-700">
          The idea started with online forms. In Pakistan a government job application or a university
          admission or an ID card renewal can depend on one small photo that has to fit a strict size
          limit and an exact dimension. NADRA and PPSC and FPSC and NTS and the education boards all run
          their own portals and every portal sets its own rules. People lose hours and sometimes lose
          the application itself because a portal kept throwing a good photo back. A tool that compresses
          a photo to an exact limit and a guide that explains the exact size a portal wants can save
          that application. That problem is not only Pakistani. Students and workers and families in
          many countries meet the same wall in their own portals and in visa applications and in job
          forms, so the tools and the guides on this site are written for anyone who hits it.
        </p>
        <p className="mt-4 leading-relaxed text-slate-700">
          The second reason is privacy. The photos people fix on sites like this are often the most
          personal files they own: identity cards and family pictures and signed documents. Sending
          those files to a stranger server just to make them smaller never felt right. Modern browsers
          are powerful enough to do the whole job on the device itself. So that is how every tool here
          works.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">What you can do</h2>
        <p className="mt-4 leading-relaxed text-slate-700">
          The site carries 21 free tools and a growing library of step by step guides. The tools fall
          into a few families.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
          <li>Make photos smaller so they upload and load faster.</li>
          <li>Compress an image to 50 KB or 100 KB or 200 KB for forms and portals.</li>
          <li>Resize images to exact dimensions or to social media presets.</li>
          <li>Convert between JPG and PNG and WebP.</li>
          <li>
            Make passport and ID photos to the exact size a country asks for, including a{" "}
            <Link href="/tools/cnic-photocopy-maker" className="font-semibold text-brand hover:underline">
              CNIC photocopy maker
            </Link>{" "}
            for printing identity cards at home.
          </li>
          <li>Combine JPG and PNG pictures into one PDF.</li>
          <li>
            Design greeting cards with your own photo and name in the{" "}
            <Link href="/tools/wish-card-maker" className="font-semibold text-brand hover:underline">
              Wish Card Maker
            </Link>
            .
          </li>
        </ul>
        <p className="mt-4 leading-relaxed text-slate-700">
          If a form rejects your photo then start with the{" "}
          <Link href="/tools/image-compressor" className="font-semibold text-brand hover:underline">
            Image Compressor
          </Link>{" "}
          or with the exact size tools that match your limit. If you need a passport or ID photo then the{" "}
          <Link href="/tools/passport-photo-maker" className="font-semibold text-brand hover:underline">
            Passport Photo Maker
          </Link>{" "}
          sets the exact size for the country you choose.
        </p>
        <p className="mt-4 leading-relaxed text-slate-700">
          Every tool shows you what it is doing. You see the dimensions and the file size before and
          after, and you control the settings yourself instead of trusting a black box. The{" "}
          <Link href="/guides" className="font-semibold text-brand hover:underline">
            guides
          </Link>{" "}
          explain the jobs behind the tools: how to compress a photo without losing quality, what size a
          CNIC photo must be, how passport photo rules differ between India and the UK and Saudi Arabia
          and the UAE, and which image format fits which job. A guide that a tool depends on is linked
          from the tool itself so help is one click away at the moment you need it.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">How it works</h2>
        <p className="mt-4 leading-relaxed text-slate-700">
          Your browser does the processing using its built-in image features. There is no account and
          no database and no server copy of anything you open. You can confirm this yourself: open your
          browser network tab while using a tool and you will see that your image is not uploaded. This
          design has three real consequences. The tools are fast because nothing travels anywhere. The
          tools are private because your files never leave your device. And the tools have limits that a
          giant server would not have, because a phone browser has less memory than a server. A very
          large batch of huge photos can strain an old phone. When a limit like that exists we say so on
          the tool page itself.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">How we test the tools</h2>
        <p className="mt-4 leading-relaxed text-slate-700">
          Before a tool is published we test it with real files: phone photos, screenshots, scanned
          documents and graphics with transparency. We check the output size and the preview quality and
          whether the result opens in common apps. We test on a modest phone as well as on a desktop
          because most of the people who need these tools reach them from a phone. When a tool has a
          limit then we say so on the tool page itself. For example a PDF made from pictures is a picture
          of the pages rather than selectable text, and the page tells you that before you rely on it.
          The guides are tested the same way. The steps in a guide are the steps the tool on this site
          actually takes, in the order the tool takes them, checked against real forms and real portal
          rules.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">What it costs</h2>
        <p className="mt-4 leading-relaxed text-slate-700">
          Every tool and every guide on this site is free. There is no premium tier and no locked
          setting and no watermark on anything you download. Running the site costs money for hosting
          and for the domain, and the plan for covering those costs is advertising shown on the site
          pages. Ads never sit inside your files and they never change what a tool does. If that ever
          changes then this page and the privacy policy will say so plainly.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-blue-50 p-6 ring-1 ring-blue-100 sm:p-8">
        <h2 className="text-2xl font-bold">Our privacy promise</h2>
        <p className="mt-4 leading-relaxed text-slate-700">
          Privacy is not a feature we added later. It is how the site is built. Because everything runs
          locally we never see your photos or your documents or your text. We use Google Analytics only
          to understand which tools people use and which guides people read, and we describe exactly
          what it collects in our{" "}
          <Link href="/privacy" className="font-semibold text-brand hover:underline">
            Privacy Policy
          </Link>
          . If we ever add advertising we will disclose it there too.
        </p>
      </section>

      <section className="mt-12 rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 p-8 text-white shadow-xl sm:p-10">
        <h2 className="text-2xl font-bold">Get in touch</h2>
        <p className="mt-3 leading-relaxed text-white/90">
          Found a bug or have an idea for a new tool? Visit our{" "}
          <Link href="/contact" className="font-semibold text-white hover:underline">
            contact page
          </Link>
          . You can also browse{" "}
          <Link href="/tools" className="font-semibold text-white hover:underline">
            all tools
          </Link>{" "}
          or read the{" "}
          <Link href="/guides" className="font-semibold text-white hover:underline">
            guides
          </Link>
          . Every message is read by the person who builds the site, and the tools that readers ask for
          most are the tools that get built next.
        </p>
        <p className="mt-3 text-white/90">
          You can also email us directly at{" "}
          <a href="mailto:gmdcf797@gmail.com" className="font-semibold text-white hover:underline">
            gmdcf797@gmail.com
          </a>
          .
        </p>
        <p className="mt-3 text-white/90">
          By using this site you agree to our{" "}
          <Link href="/terms" className="font-semibold text-white hover:underline">
            Terms of Service
          </Link>
          .
        </p>
        <p className="mt-5 text-sm text-white/70">
          <em>Recently updated</em>
        </p>
      </section>
    </div>
  );
}
