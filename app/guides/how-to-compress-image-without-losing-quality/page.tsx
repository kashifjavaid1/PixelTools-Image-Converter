import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Compress Image to 50KB Without Losing Quality: Pakistan Guide",
  description:
    "Compress any image to 50KB without losing visible quality. The right order, gentle settings for photos and documents, and the mistakes that ruin sharpness.",
  alternates: { canonical: "/guides/how-to-compress-image-without-losing-quality" },
};

const FAQ: [string, string][] = [
  [
    "Can you really compress an image with no quality loss at all?",
    "Only lossless compression keeps every single pixel and that means PNG for most people. Its savings are real but modest. For photographs the practical answer is lossy compression at a gentle setting where the file drops a lot and no human eye can find the difference. That is what this guide teaches and it is what almost everyone searching this question actually needs.",
  ],
  [
    "What is the best quality setting for compressing photos?",
    "For most photos a slider setting between 80 and 88 is the sweet spot where the file shrinks hard and the picture still looks untouched. Documents and anything with small text are safer between 85 and 92. Screenshots with text are best kept in PNG where no setting is needed at all because nothing is thrown away.",
  ],
  [
    "Why does my photo look fine on my phone and blurry after uploading?",
    "The site you uploaded to probably compressed it again or showed it larger than the size you prepared. Chat apps and social platforms squeeze photos hard to save their own storage. Prepare the photo at the exact size the destination displays and keep a little quality in reserve and the second squeeze has far less to destroy. When you compress an image for WhatsApp yourself before sending it then the app has far less reason to squeeze it again.",
  ],
  [
    "Does converting JPG to PNG bring the quality back?",
    "No. A JPG has already let some detail go and saving it as PNG only preserves what is left at a much bigger file size. PNG is the right choice before the first save and not a repair after it. If quality matters then find the original photo and start the process from that file instead.",
  ],
  [
    "How small can a photo go before quality loss shows?",
    "There is no single number because it depends on the picture. A busy outdoor photo can shrink to a tenth of its size and look clean while a document page shows damage far earlier. The honest test is the three point check in this guide. Fine detail and small text and flat areas will tell you the truth about any file in ten seconds.",
  ],
];

const STEPS: string[] = [
  "Add the original photo. Always start from the original file from the phone or the camera or the scanner. Never start from a photo that was forwarded to you or downloaded from a chat app because those copies are already compressed once.",
  "Crop away anything the destination does not need. Keep a small margin around faces and around document edges so nothing important touches the border.",
  "Resize to the size the destination asks for. If a form gives exact pixel dimensions then use them. If it gives a print size like 35 by 45 millimetres then the tool can work from that instead.",
  "Set the quality slider in the gentle zone. For most photos a setting between 80 and 88 keeps every visible detail and still cuts the file hard. Documents with text are happier between 85 and 92.",
  "Look at the preview before you download. The tool shows the result and the new size together. Zoom in on a face or a line of text and compare it with the original for a few seconds.",
  "Download and check the file size against the limit. If the file is still too big then resize a little further before you touch the quality slider again. Dimensions first and quality second is the rule that protects sharpness.",
];

export default function Page() {
  const pageUrl = `${SITE_URL}/guides/how-to-compress-image-without-losing-quality`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "How to compress an image to 50KB without losing quality",
        description: "Compress an image to 50KB without losing visible quality, in your browser.",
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
          { "@type": "ListItem", position: 3, name: "Compress to 50KB Without Losing Quality", item: pageUrl },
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
          Compress Image to 50KB Without Losing Quality: Pakistan Guide
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          Somebody sends you a photo for an online form and the form throws it back. File too large. So you
          compress it and the face turns soft and the text on the document turns to mush and now the form
          accepts the size and rejects the photo. If that circle sounds familiar then this guide is the way
          out of it.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/tools/image-compressor"
            className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
          >
            Compress Image Now →
          </Link>
          <Link
            href="/tools/compress-image-to-50kb"
            className="inline-block rounded-xl border-2 border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            Compress to 50KB
          </Link>
        </div>
      </header>

      <section className="mt-10 rounded-3xl bg-blue-50 p-6 ring-1 ring-blue-100 sm:p-8">
        <h2 className="text-2xl font-bold">Quick answer</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          To compress an image to 50KB without losing quality you crop first and resize second and compress
          last with a gentle quality setting between 80 and 88. Exact dimensions do most of the work and the
          slider only finishes the job. The photo stays sharp because no single step ever takes more than it
          has to.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The honest truth first. A photo can be made much smaller without any loss that your eyes can catch.
          It cannot be made smaller with zero loss of data unless you stay inside lossless formats and accept
          a modest saving. What people actually want is the first thing. A file that is light enough for the
          form and sharp enough for the officer or the employer or the family member looking at it. That is
          very achievable once you know the order of the steps and the two or three settings that matter.
          Every step below has been tested on the free compressor on this site with real photos and real
          document scans. Recently updated.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">What losing quality actually means</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          An image file holds far more detail than a screen ever shows. A phone photo might hold twelve
          million pixels and a soft blur of colour information inside every block of the picture. Compression
          works by deciding which of that detail your eye will never miss and letting it go. When the decision
          is gentle the file shrinks a lot and the picture looks the same. When the decision is rough the file
          shrinks a little more and the picture starts to show it.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          You see the damage in predictable places. Straight edges grow a faint fuzz. Smooth skies break into
          visible bands and blocks. Small text loses its clean corners first. Faces lose the fine detail in
          hair and eyes before anything else goes. Compression damage almost never shows in the middle of a
          busy scene. It shows at edges and in flat areas and in text. That is why a document scan suffers
          sooner than a busy street photo at the exact same setting.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          There are two families of compression and the difference matters. The lossy vs lossless choice sits
          under every decision in this guide. Lossy compression throws detail away for good and gives the
          biggest savings. JPG and WebP work this way. Lossless compression keeps every pixel exactly as it
          was and only packs the file smarter. PNG works this way and the saving is smaller. Neither family is
          better in general. The right choice depends on what the picture is and where it has to go. The rest
          of this guide is mostly about using lossy compression gently enough that nobody can tell.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">The order that works: crop first and resize second and compress last</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Most people open a compressor and drag the quality slider down until the size fits. That single
          habit causes most of the mush. The slider is the last step of a good process and not the first.
          When you crop and resize before you compress you remove whole areas of the picture that compression
          would have spent its budget describing. The compressor then keeps more detail where it matters with
          the same file size.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Crop first. If the form wants a face and shoulders then the garden behind the person is dead weight.
          Cutting it away can remove half the file before any quality setting is touched and the face keeps
          every pixel it had. The same goes for documents. Trim the desk and the shadows around the page so
          the page fills the frame.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Resize second. A photo that is 4000 pixels wide does not need to stay 4000 pixels wide for a form
          that shows it at 600. Bringing the dimensions down to what the destination actually displays is the
          single biggest safe saving there is. A passport style photo often needs only a few hundred pixels in
          each direction. A website banner needs its exact display width and nothing more. Resizing to the
          real need is not losing quality. It is removing pixels nobody was ever going to see.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Compress last. Now the quality slider has an easy job. The file is already much smaller from the
          first two steps so a gentle setting finishes it. A photo that needed a harsh squeeze at full size
          often lands under the limit at a mild setting after a crop and a resize. That gap between harsh and
          mild is exactly where visible quality lives.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">How to compress an image without losing quality step by step</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Open the{" "}
          <Link href="/tools/image-compressor" className="font-semibold text-brand">
            free image compressor
          </Link>{" "}
          on this site. The tool runs inside your browser and your photo is never uploaded to a server. That
          matters when the photo is an identity document or a family picture you do not want floating around
          the internet.
        </p>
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
          The whole process takes under a minute once you have done it twice. The preview step is the one
          people skip and it is the one that catches every problem while the problem is still free to fix.
        </p>
        <p className="mt-5 leading-relaxed text-slate-700">
          If a form asks for an exact file size — for example, under 50KB — do not guess. Use a target-size
          tool:{" "}
          <Link href="/tools/compress-image-to-50kb" className="font-semibold text-brand">
            Compress Image to 50KB
          </Link>
          ,{" "}
          <Link href="/tools/compress-image-to-100kb" className="font-semibold text-brand">
            Compress Image to 100KB
          </Link>{" "}
          or{" "}
          <Link href="/tools/compress-image-to-200kb" className="font-semibold text-brand">
            Compress Image to 200KB
          </Link>
          . Those tools find the best quality that still fits under the limit.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">The best settings for faces and documents and screenshots</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          One setting does not fit every picture. The three kinds of image people compress most behave very
          differently and each has a zone where quality holds.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Faces and portraits forgive a lot in skin and punish a lot in eyes and hair. A quality setting
          around 82 to 86 keeps skin smooth and natural while the file drops fast. Watch the hairline and the
          eyes in the preview because that is where a portrait shows damage first. If the photo is for an
          identity card or a visa then stay at the careful end of the range and let the dimensions do more of
          the work. The exact size the authority asks for matters more than squeezing the last few kilobytes
          out.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Documents and scans are the opposite. A page of text is nothing but edges and flat areas and those
          are the first things rough compression eats. Anyone learning how to compress a CNIC scan in Pakistan
          is really learning this document rule because an identity card scan is nothing but edges and small
          print. Keep documents between 85 and 92 and never resize a document below the size where the
          smallest text stays readable on a phone screen. A signed form or a certificate also carries thin
          lines and stamps and those thin lines break up early. When a document must also meet a small size
          limit for a portal then crop tight to the page and resize with care before lowering quality at all.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Screenshots and images with text or logos behave more like documents than like photos. If the
          screenshot can stay in PNG then keep it in PNG because PNG holds text perfectly and a simple
          screenshot is often small anyway. If the screenshot is a busy photo-like screen and the size matters
          then JPG at 85 or above is fine as long as you check any small text in the preview. Graphics with a
          few flat colours should almost never go to JPG. They belong in PNG where they stay clean and often
          end up smaller too.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Which format keeps quality best: JPG or PNG or WebP</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Format choice is a quality choice. The same picture saved three ways can look identical and weigh
          three different amounts or look different at the same weight.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          JPG is the workhorse for photographs. It has no lossless mode so every save costs a little detail
          and that is fine when the picture is a photo and the setting is gentle. Its weakness is edges and
          text and flat colour. If your picture has any of those then JPG needs a careful eye.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          PNG is lossless. Every pixel survives the save exactly and the file is the honest weight of the
          picture. PNG is the right home for screenshots and documents you must keep perfect and graphics with
          text. Its weakness is photographs. A photo in PNG can weigh five to ten times its JPG twin with no
          visible gain at all. This is also the honest answer behind the search to compress PNG without losing
          quality. A PNG shrinks by packing smarter and by trimming colours it barely uses and every pixel
          still survives the save.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          WebP is the modern middle path. It compresses photos tighter than JPG at the same visible quality
          and it handles edges better. Most browsers and phones read it happily now. The catch is older
          software and some upload forms that still ask for JPG or PNG by name. When a form names its formats
          then the form wins. When nothing is named and the picture is a photo then WebP usually gives the
          smallest file that still looks untouched.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          A simple rule covers almost everything. Photos go to JPG or WebP at a gentle setting. Text and
          screenshots and graphics stay in PNG. And no picture should ever be converted back and forth between
          formats more than once because every lossy save takes its quiet cut. The full breakdown lives in
          our{" "}
          <Link href="/guides/jpg-vs-png-vs-webp-which-format" className="font-semibold text-brand">
            JPG vs PNG vs WebP guide
          </Link>{" "}
          if you want the deeper version.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">How to compress a photo for online forms and portals</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          The toughest quality fights happen at upload forms. A portal sets a hard limit like 50 KB or{" "}
          <Link href="/tools/compress-image-to-100kb" className="font-semibold text-brand">
            100 KB
          </Link>{" "}
          or 200 KB and the photo has to fit under it and still pass a human or a machine checking faces and
          details. This is where the method in this guide earns its keep because brute force with the quality
          slider alone will fit the size and fail the check.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The same method answers the compress image to 200KB problem and the 100 KB problem and the strict
          50 KB problem because only the target number changes. Start with the exact dimensions the portal
          asks for. Many portals publish a pixel size for the photo and meeting it exactly removes the biggest
          waste. A photo that is far larger than the box it will be shown in is carrying thousands of pixels
          that only exist to be thrown away by compression. Set the dimensions first and the remaining squeeze
          is small.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Then work the quality slider down slowly and watch the face in the preview at full zoom. Portals
          that check identity photos care about a clear face and a plain background and clean edges around the
          head and shoulders. Those survive a gentle squeeze easily. What fails photos is usually a smeared
          face from a harsh squeeze or a photo that was already compressed twice before it reached the portal.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          If the limit is very small then let the format help. A WebP at the same visible quality is often a
          quarter lighter than its JPG twin. When the portal accepts WebP that swap alone can end the fight.
          When the portal wants JPG only then a tight crop and exact dimensions and a patient slider will
          still get a clear photo under almost any limit used in real forms. The dedicated guides on this site
          for the{" "}
          <Link href="/guides/how-to-compress-image-to-50kb" className="font-semibold text-brand">
            50 KB limit
          </Link>{" "}
          and for{" "}
          <Link href="/guides/how-to-take-a-cnic-photo" className="font-semibold text-brand">
            CNIC photos
          </Link>{" "}
          walk through those exact cases with their exact numbers.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Email is the quieter version of the same fight. Mail apps warn or refuse when attachments grow too
          large and the person reading the mail often opens the photo on a phone. Compress an image for email
          the same way. Resize it for a screen and set a gentle quality and it arrives fast and still looks
          like itself.
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Pakistan government portal size limits</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          In Pakistan the limit depends on the portal and the season. NADRA and PPSC and FPSC and NTS and the
          education boards and the universities all run their own forms and every form sets its own number.
          One form asks for 50 KB or less. Another allows 100 KB. A university portal might allow 200 KB. The
          numbers also change from time to time so the exact figure written on your form today is the only one
          that counts. Anyone who promises you one fixed number for every portal is guessing.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The searches change with the season. In application season people hunt for how to compress an image
          for the NTS portal in Pakistan or for a university portal in Pakistan the week the admissions open.
          The night before a deadline the same person is searching image too large for form Pakistan because
          the portal just threw the photo back for the third time. Different words and the same problem every
          time. A good photo that is simply too heavy for the box it has to fit in.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The good news is that the method never changes with the portal. Whatever the number on your form is
          you crop first and resize second and compress last and the photo lands under the limit with its face
          and its details intact. The goal is a compress photo without blur result that a checker accepts at a
          glance and that a human officer can read without squinting. For the strict 50 KB case the dedicated
          50 KB guide on this site walks through the exact steps with the exact settings. For every other
          limit the same order works because only the target number changes.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Mistakes that quietly destroy quality</h2>
        <div className="mt-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
          <ul className="list-disc space-y-2 pl-5 text-slate-700">
            <li>
              <strong>Compressing twice.</strong> Every lossy save takes a cut of the detail. A photo that was
              compressed by a chat app and then compressed again by you carries both cuts forever. Always return
              to the original file and compress once.
            </li>
            <li>
              <strong>Starting from a forwarded photo.</strong> Pictures that arrive through chat apps have
              already been squeezed by the app. Ask for the original by email or cable or cloud link whenever
              the photo matters.
            </li>
            <li>
              <strong>Dragging the slider to the smallest size.</strong> The bottom of the slider exists for
              thumbnails and previews and not for photos people will look at. If the file fits at a gentle
              setting then going lower only spends quality for nothing.
            </li>
            <li>
              <strong>Resizing up after resizing down.</strong> Making a small picture big again does not bring
              detail back. It only invents blurry pixels. Keep the original dimensions safe in the original file
              and make each small version from it.
            </li>
            <li>
              <strong>Saving a document as a low quality JPG.</strong> Text hates JPG at low settings more than
              any other content. Documents belong at high quality or in PNG and the difference is visible to
              anyone who reads them.
            </li>
            <li>
              <strong>Judging the preview at thumbnail size.</strong> Everything looks sharp when it is small.
              Zoom to full size and look at the places compression hurts first. Ten seconds of zoom saves a
              rejected form.
            </li>
          </ul>
        </div>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">How to check the quality after compressing</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          A compressed photo should pass a simple three point check before it goes anywhere.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          First look at the finest detail. Hair and fabric and grass and the small print on a document. If the
          fine detail still reads as itself and not as smudge then the squeeze was gentle enough.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Second look at the flattest area. A sky or a wall or a plain background should stay smooth. If you
          see blocks or bands or a faint checkerboard then the setting went too far and the next save should
          be gentler.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Third look at the sharpest edge. Text or the outline of a face against its background should stay
          clean with no halo and no fuzz. Edges are the confession of every compressor and they never lie.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          If all three pass then the file is honest. Send it or upload it and keep the original somewhere safe
          because the original is the only version you can ever make a different size from.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Quality loss in image compression is not a mystery and it is not luck. It comes from a rough order
          and a harsh slider and a bad starting file. Fix the order and the starting file and the slider almost
          takes care of itself. Crop first and resize second and compress last and check the result in the
          three places damage always shows. Do that and your photos will reach any portal and any inbox and any
          family chat at a fraction of their weight with their faces and their words and their edges exactly
          where you left them.
        </p>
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

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">Related guides</h2>
        <ul className="mt-4 space-y-2 text-slate-700">
          <li>
            <Link href="/guides/how-to-compress-image-to-50kb" className="font-semibold text-brand">
              How to Compress an Image to 50KB for Online Forms
            </Link>{" "}
            — the strict portal limit handled step by step with exact settings.
          </li>
          <li>
            <Link href="/guides/how-to-take-a-cnic-photo" className="font-semibold text-brand">
              How to Take a CNIC Photo That NADRA Accepts
            </Link>{" "}
            — the background and the light and the size for identity photos.
          </li>
          <li>
            <Link href="/guides/jpg-vs-png-vs-webp-which-format" className="font-semibold text-brand">
              JPG vs PNG vs WebP: Which Format Should You Use?
            </Link>{" "}
            — the full format breakdown behind the choices in this guide.
          </li>
        </ul>
      </section>

      <section className="mt-12 rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 p-8 text-white shadow-xl sm:p-10">
        <h2 className="text-2xl font-bold">Compress your image now</h2>
        <p className="mt-2 text-white/90">
          Free, in your browser, no upload and no sign-up. Your photo never leaves your device.
        </p>
        <Link
          href="/tools/image-compressor"
          className="mt-5 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
        >
          Image Compressor →
        </Link>
        <p className="mt-4 text-sm text-white/90">
          Need an exact size? Try{" "}
          <Link href="/tools/compress-image-to-50kb" className="font-semibold text-white">
            Compress Image to 50KB
          </Link>{" "}
          or resize first with the{" "}
          <Link href="/tools/image-resizer" className="font-semibold text-white">
            Image Resizer
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
