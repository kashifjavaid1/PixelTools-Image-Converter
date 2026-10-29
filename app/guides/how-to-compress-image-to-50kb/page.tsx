import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";
import { bySlug } from "@/lib/tools";

const ToolWorkspace = dynamic(() => import("@/components/ToolWorkspace"), { ssr: false });

const tool = bySlug("compress-image-to-50kb");

export const metadata: Metadata = {
  title: "How to Compress an Image to 50KB or Less for Online Forms",
  description:
    "Learn how to reduce an image to 50KB for online forms. Follow simple steps to resize and compress photos while preserving as much detail as possible at home.",
  alternates: { canonical: "/guides/how-to-compress-image-to-50kb" },
};

const FAQ: [string, string][] = [
  [
    "How do I compress an image to exactly 50KB?",
    "Open a free compress to 50KB tool in your browser and add your original photo. Set the target to 50KB and press compress. If the result looks rough then the photo was probably too big in pixels and the blurry section above walks through that fix. Download the file and confirm the size in the file details before uploading. Remember the form wants 50KB or less. Landing anywhere between 45KB and 50KB is a sensible target on a 50KB limit.",
  ],
  [
    "Why is my photo still over 50KB after compressing it?",
    "This usually happens when the photo is very large in pixels or saved as a PNG. A 4000 pixel wide phone photo carries far more data than a form photo needs. Save it as JPG and resize it down first. Somewhere near the dimensions your form asks for is enough. After that the same compression usually brings it under 50KB without drama and the photo stays sharper as a bonus.",
  ],
  [
    "Does compressing a photo to 50KB make it blurry?",
    "It can. But it does not have to. Blur comes from squeezing a huge photo into a small file without resizing it first. Resize the photo to a sensible width and then compress it. Done in that order a 50KB photo usually stays clear enough that faces and text stay easy to read. Faces and ID photos and even signatures survive 50KB well when the order is right. What ruins them is repeated compression and starting from an already squeezed WhatsApp copy.",
  ],
  [
    "Should a 50KB photo be JPG or PNG?",
    "JPG. Almost every time. JPG was built for photographs and it reaches 50KB while keeping faces looking natural. PNG keeps every pixel exactly. That is wonderful for a logo and terrible for a photo file size. A photo saved as PNG can be five to ten times heavier than the same photo as JPG with no visible difference on a form. One exception though. If a form names the format it wants then follow the form. The form is the boss.",
  ],
  [
    "Can I compress an image to 50KB on my phone without installing an app?",
    "Yes. Browser tools do this without any install. Open the compress to 50KB tool on your phone and add the photo and set the target size and download the result. Your photo is processed on the phone itself and is not uploaded to a server. That is the safer way to handle ID photos and signatures. The whole thing takes about a minute on an ordinary phone.",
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
  "Open the free Compress Image to 50KB tool in your browser. The photo is processed on your own device. It is not uploaded anywhere. That matters when the photo is your CNIC picture or your signature.",
  "Add your photo. Use the original file we talked about. The cropped one if you cropped it.",
  "Set the target to 50KB. If your form asked for a different limit then type that number instead. The same tool takes custom sizes.",
  "Press compress and look at two things. The new size and the preview. Size first. Is it under the limit with a little margin? Then the preview. Zoom in. Does the face still look like the person?",
  "Download the compressed file and check its size once in your file manager or photo details. Trust the file itself. Not your memory of the screen.",
];

const MISTAKES: [string, string][] = [
  [
    "Compressing a WhatsApp photo.",
    "The quality left before you started. No tool can bring it back. Always find the original.",
  ],
  [
    "Saving a photo as PNG.",
    "PNG is a fine format for logos and screenshots. For a photograph it keeps the file fat for no benefit. Photos belong in JPG when the choice is yours. If your form demands PNG then PNG it is and no arguing.",
  ],
  [
    "Hunting for exactly 50.0KB.",
    "It is a ceiling. Not a bullseye. Land a little under the limit and stop polishing. On a 50KB form that means landing at 45 to 50KB. A habit. Not a guarantee.",
  ],
  [
    "Compressing the same file again and again.",
    "Every round eats more quality. If a compressed file still is not right then throw it away and start from the original.",
  ],
  [
    "Forgetting the pixel rule.",
    "Some forms set dimensions as well as KB. A file can be 48KB and still get rejected for being the wrong shape.",
  ],
  [
    "Uploading without a final look.",
    "Five seconds in your file manager shows the real size. Five seconds of zoom shows the real quality. Skipping both is how people end up a hair over the limit without ever knowing.",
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
          How to Compress an Image to 50KB or Less for Online Forms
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

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <p className="leading-relaxed text-slate-700">
          Admission season in my family always brings the same phone call. It comes late at night. A
          cousin in full panic. His PPSC application was closing the next morning and the portal kept
          throwing his photo back. File too large. The photo on his phone sat at 180KB. The form
          wanted 50KB or less.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          He had already tried two apps. The first one got the photo down to 40KB and turned his face
          into soup. The second one worked but stamped a watermark across the corner. A watermark on
          a job application photo. Wonderful.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          On the night I am thinking of we fixed it on my laptop in about four minutes. No app. No
          watermark. No soup face. The photo went through on the first upload after that and he sat
          there staring at the screen like it had performed a magic trick.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          It was not magic. Nobody waved a wand. Getting a photo down to 50KB is honestly easy work
          once somebody shows you the order. Most people do them in the wrong order. Then they blame
          the tool. This article is the right order. Written down the way I explained it to him on
          one of those nights.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Why Forms Ask for 50KB in the First Place</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          I used to think the limit was just there to annoy us. Then I thought about it for five
          minutes one day. It is not personal at all and the portal is not your enemy.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          A busy portal receives lakhs of applications in a few weeks. Every application carries a
          photo. Many carry a signature and documents as well. If every photo arrived at 3 or 4 MB
          the servers would crawl and the storage bill would be silly. Small files keep the whole
          system moving. That is the entire reason. The limit is about their server. It says nothing
          about you.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The limit is not the same everywhere. One form says 50KB. Another says 100KB. A university
          portal might allow 200KB. NADRA and PPSC and FPSC and NTS and the boards all set their own
          numbers and they do change them from time to time. So the first skill is boring but real.
          Read the exact line written next to the upload button on your form and work to that
          number. Not to a number your friend used last year on a different portal.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Some forms also give a size in pixels next to the KB limit. Both rules apply at the same
          time. Plenty of files pass the KB test with room to spare and still get thrown out on the
          pixel rule. That one comes back to bite people in the mistakes section.
        </p>
        <h3 className="mt-6 text-xl font-bold">Will These Limits Ever Grow?</h3>
        <p className="mt-3 leading-relaxed text-slate-700">
          People ask me this every season. Storage gets cheaper every year. So surely the limits
          will rise and this whole problem will die. My honest guess is no. Phone cameras are
          running the other way. A photo from a new phone can be 5 or 8 MB without trying. Portals
          know that if they raise the limit to 500KB then applicants will upload the full 8 MB file
          anyway and blame the site when it crawls. So small fixed limits will probably stay small
          for a long while yet. Learning to hit one takes a minute and the skill will keep paying
          you back for years.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">The Truth About Exactly 50KB</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Here is something nobody tells you. The portal does not want exactly 50KB. It wants 50KB
          or less.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Read that again. A photo at 47KB passes. A photo at 49KB passes. A photo at 50.4KB sits
          over the line and most portals will throw it back without telling you which decimal killed
          it. The error message just says file too large. People sit there trying to land on exactly
          50.0 like it is a bullseye. It is not a bullseye. It is a ceiling. Stay under the ceiling
          and you are fine.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          So aim a little under on purpose. On a 50KB limit my target is always somewhere between
          45KB and 50KB. That small gap protects you from rounding games. Your phone might show a
          file as 50KB when the real size is a hair above it. The portal reads the real size. Some
          systems even count a KB as 1000 bytes and some count it as 1024 and that quiet difference
          has failed more files than bad cameras have. And the habit matters more than the number.
          If your form allows 100KB then aim just under 100KB instead. Same trick. Different
          ceiling. No range is a promise though. Portals read file sizes in their own way and the
          only real safety is sitting clearly under the number your own form printed. Give yourself
          the margin and the margin will save you at midnight before a deadline.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Before You Compress: Start With the Right Photo</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Compression cannot save a bad starting photo. It can only shrink the photo you give it.
          Give it the wrong file and you will polish a problem.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Use the original photo from your camera. The full file. Not the version somebody forwarded
          you on WhatsApp. WhatsApp squeezes photos hard before sending them. A big share of the
          fine detail is already gone by the time the photo lands on your phone. Squeeze it again
          and faces just give up. They go to mush. I see this mistake in my own family group chat
          photos every single month.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Not a screenshot either. A screenshot drags the whole screen along with it. Bars and
          borders and wasted space. And whatever photo sits inside it has usually been squeezed once
          already before you ever touch it. Your starting detail is half gone and you have done
          nothing yet.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Then crop before you compress. Cropping is free in a way compression is not. It does not
          squeeze a single pixel. It just cuts away the parts of the picture you do not need and the
          part that stays keeps its full detail. Half the photos I get sent are a whole room with a
          tiny person lost somewhere in the middle of it. Crop the room away. Just the face and a
          bit of shoulder left. That kind of photo shrinks down happily. The room photo never does.
          It fights you the whole way. Two minutes of cropping can do what ten rounds of compression
          cannot.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">How to Compress Image to 50KB Step by Step</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          This is the exact process we used. It works on a phone too. Nothing here needs installing.
        </p>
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
          Here is how the numbers move on a typical photo so this feels less abstract. A photo comes
          in at 2.4 MB and 4000 pixels wide. Crop the spare room away and resize it to 800 pixels
          wide and the file is already down near 300KB before any compression happens. Set the
          target to 50KB and compress and it lands around 48KB with the face still clear at full
          zoom. Skip the resize and the same photo still lands at 50KB but the face turns to soup.
          Same limit. Same tool. Different order. Those numbers came from one real photo I tested
          myself. Your photo will land a little differently because every picture carries different
          detail. The order is what transfers from my test to yours. Not the exact numbers.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          You can use the free tool right here on this page — it is embedded just below this
          section. It runs in your browser and your photo stays on your device. It also lives on
          its own page as the{" "}
          <Link href="/tools/compress-image-to-50kb" className="font-semibold text-blue-700 underline">
            Compress Image to 50KB tool
          </Link>{" "}
          if you want it on a full screen.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          That is the whole process. Ninety seconds when the starting photo is right.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Working to a 100KB limit instead? The same order works there too. Use the{" "}
          <Link href="/tools/compress-image-to-100kb" className="font-semibold text-blue-700 underline">
            Compress Image to 100KB tool
          </Link>{" "}
          and aim just under 100KB.
        </p>
      </section>

      <section id="compress-tool" className="mt-10 scroll-mt-24 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Compress Your Photo to 50KB Here</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Add your original photo and set the target to 50KB. The tool works in your browser and
          your photo is never uploaded anywhere.
        </p>
        <div className="mt-5">
          {tool ? <ToolWorkspace tool={tool} /> : null}
        </div>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Your 50KB Photo Looks Blurry? Read This First</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          This is the section that actually matters. Because almost every blurry 50KB photo in the
          world was made the same wrong way.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          A phone photo today can be 4000 pixels wide. That is a poster. When you squeeze a poster
          into 50KB without changing its size in pixels then every pixel gets a tiny share of those
          50KB. Faces go soft. Text melts. The photo looks like it was taken through steam.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The fix is order. Resize first. Then compress. Simple. Almost annoying how simple it is
          once somebody shows you.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          If the form gives pixel dimensions then resize the photo to those dimensions. If it gives
          none then a normal photo can usually come down to somewhere around 600 to 1000 pixels
          wide. The numbers on your form always win. That 600 to 1000 range is only for forms that
          say nothing about pixels at all. And whatever width you pick keep the shape of the photo
          the same so the face does not stretch. Now compress that smaller photo to 50KB. The same
          50KB is suddenly plenty. Each pixel gets a fair share and the photo stays sharp. I tested
          this both ways on the same photo one evening because I did not fully believe it myself.
          The resized one looked clean. The other one looked like a photocopy of a photocopy.
        </p>
        <h3 className="mt-6 text-xl font-bold">The Quality Setting in Plain Words</h3>
        <p className="mt-3 leading-relaxed text-slate-700">
          One more knob worth knowing. Quality settings. On most tools a quality around 70 to 85
          keeps a photo looking honest while cutting the size hard. Pushing quality to the maximum
          fights the KB limit. Dropping it too low buys size with your face as payment. Stay in the
          middle band and let the resize do the heavy work. Every tool draws its scale a little
          differently though. So treat those numbers as a starting zone and not a law. Your eyes on
          the preview are the final judge.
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
        <h2 className="text-2xl font-bold">Photos and Signatures and Documents Are Three Different Jobs</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Forms rarely ask for just one file. People compress all three the same way and then wonder
          why one of them failed. They are different jobs.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Your photo is a face. It is colour. JPG format handles it best and it forgives compression
          kindly. Unless the form names a different format. Then the form wins. Always follow the
          form.
        </p>
        <h3 className="mt-6 text-xl font-bold">Signatures and Documents Need a Different Hand</h3>
        <p className="mt-3 leading-relaxed text-slate-700">
          Your signature is a different animal. Sign on plain white paper with a dark pen.
          Photograph it straight from above in good light. Then crop tightly around the signature
          itself. Most rejected signatures I have seen were photos of a whole notebook page with a
          small signature lost in the middle of it. The portal wants the signature. Not your desk.
          A tight crop also makes the file tiny without any fight.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Documents like a CNIC scan or a result card carry text. Text is fragile. It needs a
          gentler hand than a face does. Scan it or photograph it straight and keep the edges inside
          the frame and compress lightly. If the words stay readable at full zoom then you are done.
          If they fuzz then start again from the original with a resize instead of more compression.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Mistakes That Waste Your Attempts</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          It got to the point where I wrote these down too. Same mistakes. Different relatives.
          Every admission season.
        </p>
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
        <h2 className="text-2xl font-bold">A Quick Check Before You Upload</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Run this before the file leaves your phone or laptop. It takes less than a minute.
        </p>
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
          from fixing it at home for free instead of reading a rejection on the last day.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Final Thoughts</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          50KB is not your enemy. The wrong order is. Crop first. Resize second. Compress last.
          That one sequence is the difference between my cousin panicking at eleven at night and
          the same photo sailing through on the first upload.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          And keep the original photo safe somewhere. Forms come back every season of your life.
          Jobs. Exams. Admissions. The person who keeps clean originals never has to start from
          zero. After one of those nights I made my cousin save his in a folder named Form Photos.
          He laughed at the name. He has used it four times since. And now when a new form shows up
          anywhere in the family nobody calls a photo studio and nobody panics at midnight. They
          take the photo properly and compress it in a minute and upload it. That is what learning
          the order once does for you. It quietly removes a whole category of stress from your life.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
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
        <h2 className="text-2xl font-bold">Related Topics You Might Like</h2>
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
