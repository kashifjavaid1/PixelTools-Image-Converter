import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const PassportPhotoMaker = dynamic(() => import("@/components/PassportPhotoMaker"), { ssr: false });

export const metadata: Metadata = {
  title: "How to Take a CNIC Photo That NADRA Accepts",
  description:
    "Take a CNIC photo at home that NADRA accepts first time: plain background, right light, correct 35x45mm size and the mistakes that cause online rejection.",
  alternates: { canonical: "/guides/how-to-take-a-cnic-photo" },
};

const FAQ: [string, string][] = [
  [
    "What is the size of a CNIC photo?",
    "The standard CNIC photo size is 35mm wide and 45mm tall. In inches that is roughly 1.38 by 1.77 inches. For online applications a digital size of 350 x 467 pixels is commonly used for this photo size. Your head should fill most of the height with a small space above the hair and the shoulders visible at the bottom of the frame.",
  ],
  [
    "Can I take my CNIC photo at home with a phone?",
    "Yes, you can, and after testing this myself I honestly recommend it. A phone photo taken against a plain wall in daylight can be accepted without any trouble. What matters is the setup, not the price of the phone. Plain background. Even light on your face. No filters. Correct 35x45 crop. Get those four right and home photos work perfectly well.",
  ],
  [
    "Does a CNIC photo need a white background?",
    "The background must be plain and light, with nothing else visible in the frame. White is the safest choice because it removes all doubt, and it is what I use for every photo in my house. A very light plain colour can be acceptable, but patterns, tiles, curtains and shadows on the wall are the things that get home photos rejected most often.",
  ],
  [
    "Can I wear glasses in my CNIC photo?",
    "Yes, glasses are allowed in a CNIC photo, as long as your eyes stay fully visible. The problem is glare. If light reflects in your lenses and your eyes disappear behind it, the photo can be rejected. Take the shot in softer light or adjust your angle a little. If your frames are heavy and cover your eyes, it is safer to take the photo without them.",
  ],
  [
    "Why does my CNIC photo keep getting rejected online?",
    "In my experience it is almost always one of four things. A shadow falling on your face or on the wall behind you. A background that is not plain. A beauty filter quietly changing your face. Or an old photo that no longer looks like you. Go through the two-minute check in this guide, fix the one that applies, and take a fresh photo instead of uploading the same file again.",
  ],
];

const HOWTO_STEPS = [
  "Wash your face or wipe it with a damp cloth so forehead shine does not reflect in the photo.",
  "Stand straight with shoulders square to the camera and your head level, not tilted.",
  "Look directly into the camera lens at eye level, not at the screen.",
  "Keep a neutral expression with your mouth closed and your face relaxed.",
  "Keep both eyes fully open and move any hair off your forehead and eyes.",
  "Take five or six photos so you can choose the sharpest one.",
  "Zoom in on each photo and pick the one where both eyes are perfectly sharp.",
  "Save the original file untouched — never run it through a beauty filter or editor.",
];

const STEPS = [
  "First, your face. Splash some water on it. No time for that? A damp cloth dragged across it does the job nearly as well. A shiny forehead photographs badly. The light bounces off it and your skin ends up looking patchy in a way it does not look in real life.",
  "Then your posture. Straight back. Shoulders facing the camera properly, not one shoulder drifting forward. And fight the lean. Almost everybody tips their head a little to one side without knowing. It looks charming in a selfie. Here it just looks wrong.",
  "Look into the lens itself. Not at the screen. Not at the person holding the phone. Into the small black circle of the lens.",
  "Your face itself should do almost nothing. Mouth shut. Nothing forced. People ask me if they should smile a little and my answer is always the same. No. And do not swing the other way into a frown either. Just rest your face and let it be a face.",
  "Eyes open, properly open, the way they are when you are listening to somebody. And push your hair back off your face before the shot, not after. Nothing should cross your eyes or your forehead line.",
  "And do not stop at one photo. Nobody should. Take five. Take six. No two shots come out the same, and standing there you cannot tell which one went wrong. A blink. A shadow moving half an inch. Choice is your friend here.",
  "Afterwards, zoom into each photo on the phone. Pick the sharpest one. Get right into the eyes at full zoom. Blurry eyes, dead photo. It does not matter how nice it looks small.",
  "Last thing. Leave the file alone. Whatever the phone saved is what you keep. Cropping can happen later if it has to. What must never happen is that photo going through a beauty app or getting polished inside some social media editor first. The moment it does, it stops being evidence and starts being artwork.",
];

const SETUP_POINTS = [
  "The lens gets a wipe, usually with the edge of my shirt. You would be surprised how many blurry photos are nothing but a thumbprint sitting on the glass.",
  "Turn off beauty mode and every filter. Fully off. Not on low.",
  "Switch off the flash. Window light is softer and far more honest.",
];

const MISTAKES: [string, string][] = [
  [
    "The selfie angle.",
    "Camera low, chin down or head tipped back. Identity photos are taken straight on, at eye level. No exceptions.",
  ],
  [
    "Beauty filters.",
    "They smooth your skin and quietly reshape your face. The system compares real features. A filtered face is a different face.",
  ],
  [
    "An old photo.",
    "A photo from five years and ten kilos ago invites trouble at every counter where your card is checked. Take a fresh one. It takes ten minutes.",
  ],
  [
    "One-sided light.",
    "A lamp or window lighting half your face leaves the other half in shade. Even light is the whole game in these photos.",
  ],
  [
    "A busy background.",
    "Somebody's drawing room sitting right there behind your head for the whole world to see. Plain wall. Nothing else. I will keep saying it because it keeps mattering.",
  ],
  [
    "A photo of a photo.",
    "Yes, I already said this one. It gets a line of its own anyway, because half the advice in this country comes from a shop counter or an uncle, and both of them push this idea hard. Never.",
  ],
  [
    "The big smile.",
    "A full wedding smile, eyes squeezed half shut with it. Bank photos are not wedding photos. Let your face sit still. Your future self at a bank counter will thank you.",
  ],
  [
    "The head cut wrong.",
    "Either you look like a postage stamp lost in a huge frame, or the crop shaves the top of your hair clean off. Fill the frame the way the size section describes.",
  ],
  [
    "Dark glasses and heavy frames.",
    "If your eyes cannot be clearly seen, the photo is not an identity photo. It is a portrait.",
  ],
];

const CHECKLIST = [
  "Zoom right in. Are both eyes sharp and clearly open?",
  "Look at the four corners. Is the background plain in every corner, with nothing sneaking in?",
  "Compare both cheeks. Is the light roughly even on both sides of your face?",
  "Is your head in the middle, with a small space above it and shoulders showing below?",
  "Is the shape 35 by 45, not square and not stretched?",
  "Does the person in the photo look like you on an ordinary day this year?",
];

export default function GuidePage() {
  const pageUrl = `${SITE_URL}/guides/how-to-take-a-cnic-photo`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "How to take a CNIC photo at home",
        description: "Take a CNIC photo at home with a phone that NADRA accepts: setup, light, background, steps and checks.",
        step: HOWTO_STEPS.map((s, i) => ({ "@type": "HowToStep", position: i + 1, text: s })),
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
          { "@type": "ListItem", position: 3, name: "How to Take a CNIC Photo", item: pageUrl },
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
          How to Take a CNIC Photo That NADRA Accepts
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          A CNIC photo taken at home can pass NADRA checks the first time — if the light, the
          background and the crop are right. This guide shows how to take one with a phone, step by
          step, and the mistakes that get photos rejected.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="#photo-tool"
            className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
          >
            Make Your CNIC Photo Now →
          </Link>
          <Link
            href="/guides/cnic-photo-size-pakistan"
            className="inline-block rounded-xl border-2 border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            CNIC Photo Size Guide
          </Link>
        </div>
      </header>

      <section className="mt-10">
        <p className="leading-relaxed text-slate-700">
          My younger cousin had his CNIC photo rejected twice in one week. The first time he
          uploaded it himself on the Pak ID app and it came back within days. Photo rejected. No
          clear reason given. Just rejected.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          So he did what most of us do. He went to the photo shop near the NADRA office. The man
          took his picture against a grey wall and charged him 300 rupees for it. That photo got
          rejected too.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The third time we did it at home. My phone. A plain wall in our house. Ten minutes of
          care. That photo went through in one go and his card is printed with it now.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          That day I sat down and worked out what NADRA actually checks in a photo. It is not magic
          and it is not about having an expensive phone. It comes down to a short list of simple
          things. Light. Background. Framing. A recent photo that honestly looks like you. This
          guide is that list, written the way I wish somebody had written it for us before we wasted
          a week.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">What NADRA Actually Looks For in a CNIC Photo</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          A CNIC photo is not a normal photo. It stays on your card for years. Banks match your face
          against it. SIM verification uses it. Exam halls check it. So NADRA does not judge it like
          a family picture. They judge it like an identity document.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Based on my experience the checks are simple. Your full face must be visible and in the
          middle of the frame. Both eyes open. Looking straight at the camera. The background plain
          and light. The light even on both sides of your face. Nothing covering your face. And the
          photo must be recent, so the person in it looks like the person holding the card.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The standard size for a CNIC photo is 35x45mm. I have written the full numbers in inches,
          centimetres and pixels in my{" "}
          <Link href="/guides/cnic-photo-size-pakistan" className="font-semibold text-brand">
            CNIC photo size guide
          </Link>
          , and this article stays with the taking part. Size matters at the end. Light and framing
          matter first.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Here is the thing most people miss. Most rejections are not about the camera at all. A five
          year old phone can take a photo NADRA accepts if the setup is right. A brand new phone
          will fail in a dark room with a patterned curtain behind you. I have seen both happen in my
          own family, so I say this with some feeling.
        </p>
        <h3 className="mt-6 text-xl font-bold">Why Rejections Happen So Often</h3>
        <p className="mt-3 leading-relaxed text-slate-700">
          People treat a CNIC photo like a selfie. That is the whole problem in one line. Selfie
          habits are exactly the habits that fail here. Camera held low, looking up at your face.
          Beauty mode smoothing your skin. Room light coming from one side. A bookshelf or a door
          frame behind your head.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          An identity photo wants the opposite of a selfie. Straight. Plain. Honest. Once you
          understand that, the rest of this guide is just details.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Set Up at Home First: Light, Wall and Distance</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Good CNIC photos are made before the shutter is pressed. The setup does the heavy work.
          Shooting the photo takes one minute. Setting up takes five. Spend the five.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          I always do these in the daytime when I can manage it. Face the window and let that light
          land on your face properly, both sides of it, not one cheek lit up and the other one lost.
          Never stand with the window behind you. Your face will go dark and the photo is finished
          before it starts.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Pick your wall with care. You want a plain wall in white or a very light colour. No
          patterns. No hanging frames in the shot. No door edges cutting through the background.
          Stand about one step away from that wall. This one detail kills the shadow that ruins most
          home photos. Stand against the wall and your shadow sits on the wall with you. Step forward
          and it falls away behind you.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The phone should sit at your eye level. Not below your chin. Not above your forehead. Eye
          level. A stack of books on a table works fine as a stand. A family member holding the phone
          steady works even better, because you can concentrate on sitting straight.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          I do three tiny things before the first shot. Every single time:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-700">
          {SETUP_POINTS.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>
        <p className="mt-3 leading-relaxed text-slate-700">
          In our house the wall next to the front door gets clean morning light. That is my CNIC
          photo studio now. Every family member gets photographed against that wall. It has not
          failed us once since we started doing it this way.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Taking the Photo Step by Step</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          With the setup done the taking part is short. Honestly it is the easy part. A few minutes
          of this and you will have something usable sitting in your phone.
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
          One honest note from my own attempts. The first photo is almost never the best one.
          Something loosens up around the third or fourth try. Your shoulders come down from around
          your ears. Your face stops performing. Suddenly it looks like a person standing there
          instead of somebody posing for a document. Take the extras. They cost nothing.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">The Background: Plain, Light and Shadow-Free</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          If I had to pick the one thing that gets home photos rejected more than anything else, it
          is the background. Not the face. The wall behind the face.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          White is the safest choice. Light plain colours can work, but white removes all doubt, so
          I always tell people to use white when they can. What fails is everything else. Patterned
          curtains. Tiles. A wardrobe door with a handle in the frame. Another family member walking
          through the back of the shot. It sounds like a joke until your photo comes back rejected
          for it.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Shadows are the quiet killer. A hard shadow of your head sitting on the wall behind you
          makes the outline of your face muddy, and muddy outlines get flagged. The fix is the one I
          mentioned before. Step away from the wall. One step is enough for most rooms. Soft daylight
          from the front does the rest.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          If your house has no plain light wall, hang a plain white bedsheet on the wall and use
          that. But iron it first. I learned this the annoying way. My first sheet attempt had a
          crease running right across the middle and the photo looked like it was taken in front of a
          folded flag. Two minutes with an iron fixed what an hour of shooting could not.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Stand still for a second as well and let the person with the phone check the four corners
          of the frame before pressing. If all four corners show plain wall and nothing else, your
          background is done.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Glasses, Caps and Head Coverings</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Glasses, caps, head coverings. This is the part where people get tangled up, so here it is
          without the tangle.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Glasses are allowed. Plenty of people wear them in their CNIC photo. The danger is glare.
          If the light reflects in your lenses, your eyes disappear behind two white patches, and
          eyes that cannot be seen are a rejection waiting to happen. You can see it happening on the
          screen before you even take the shot. Two white patches where your eyes should be. When I
          see that I move a step sideways or wait for softer light and it usually dies down. And if
          your frames are the thick kind that slice right across your eyes, honestly, take the photo
          without them. You can put them straight back on. Anything tinted is out. Sunglasses too. Do
          not even test it.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Caps and hats are not allowed. Take them off for the photo, however attached you are to
          them. Head coverings worn for religious reasons are a different matter and are allowed. The
          rule there is about the face. Your full face must be visible, from the hairline down to the
          chin, with both sides of the face clear. Nothing should shadow or cover any part of it.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Two smaller things that catch people out. Headphones and earbuds must come out before the
          photo. And hair matters more than men expect. Fringe hanging over your forehead? Sweep it
          back. One strand lying across an eye is enough to cause trouble out of all proportion to
          its size. The face in the photo should be the face a bank officer can match at a counter in
          five seconds.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          One last thing and then I am done with rules. They do change these things from time to
          time. If your situation is a bit unusual, open the Pak ID app and read what it says this
          month before you settle on a photo. Sixty seconds of reading. It beats a rejection and a
          second attempt.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Getting the Size and Crop Right</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Now for the numbers, because a beautifully lit photo in the wrong crop is still a rejected
          photo.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          A CNIC photo is 35mm wide and 45mm tall. Your head should fill most of that height. Leave
          a small space above your hair. Show the top of your shoulders at the bottom. Do not crop at
          the neck either. Cut there and your head just floats in the frame like a balloon on a
          string. Funny for a second. Fatal for the photo.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Here is how I do the crop myself. I open the photo, hit edit, and go hunting for the little
          ratio button before I change a single thing. Thirty five by forty five goes in. Then I drag
          the frame around inside that shape until my head sits where it should. Your phone almost
          certainly has that custom ratio box hiding in there somewhere. They all do these days. And
          whatever you do, do not crop it square because square looks tidy. Tidy means nothing to the
          upload system. It will pull your face out of shape or throw the file back at you, and a
          stretched face helps nobody.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          For online applications the commonly used digital size for this photo family is 350 x 467
          pixels. My{" "}
          <Link href="/guides/cnic-photo-size-pakistan" className="font-semibold text-brand">
            size guide
          </Link>{" "}
          has the full table with inches and centimetres and the print sizes, and the free tool below
          has a ready 35x45 preset that crops your photo to this shape in the browser. Printing at a
          shop instead? I have started doing something slightly rude there. I say the size slowly,
          like I am talking to a small child. Thirty. Five. By forty. Five. Millimetres. Then I stand
          there and actually look at the print before a single rupee comes out of my pocket. Shops
          sometimes print passport photos at a slightly different crop out of habit. Habits are not
          your problem until they become your rejection.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          One more warning, and I give it because I have watched it happen. Never take a photo of a
          printed photo and submit that. Shine across it. Little dots everywhere. Everything slightly
          soft, like you shot it through fog. Anybody can tell in two seconds that it is a photograph
          of a photograph. Always submit the original digital file from the phone.
        </p>
      </section>

      <section id="photo-tool" className="mt-10 scroll-mt-24">
        <h2 className="text-2xl font-bold">Crop your photo to 35x45mm — free tool</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Taken your photo the way this guide describes? Finish the job here. Drop the photo below,
          choose the <strong>Pakistan CNIC 35x45mm</strong> size, centre your face in the crop and
          download the JPG. Everything runs in your browser — your photo is never uploaded.
        </p>
        <div className="mt-5">
          <PassportPhotoMaker defaultSize="pk-cnic" />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Mistakes That Get CNIC Photos Rejected</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          After testing this myself and fixing photos for half my family, the same mistakes keep
          appearing. It got to the point where I wrote them down. This is that list, worst offenders
          first.
        </p>
        <div className="mt-5 space-y-4">
          {MISTAKES.map(([lead, text], i) => (
            <div key={lead} className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-lg font-bold text-white">
                {i + 1}
              </span>
              <p className="leading-relaxed text-slate-700">
                <strong>{lead}</strong> {text}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-5 leading-relaxed text-slate-700">
          Notice something about this list. Not one item on it needs money to fix. Every single one
          is about care, not cost. That is honestly the most encouraging thing about CNIC photos once
          you see it clearly.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Once your photo is accepted, you may also need a copy of the card itself for a bank or an
          office. Make one at home with the{" "}
          <Link href="/tools/cnic-photocopy-maker" className="font-semibold text-brand">
            CNIC Photocopy Maker
          </Link>
          .
        </p>
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-2xl font-bold">A Two-Minute Check Before You Submit</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Before the photo leaves your phone, run this check. It takes two minutes and it has saved
          my family a second trip more than once.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-slate-700">
          {CHECKLIST.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-4 leading-relaxed text-slate-700">
          If every answer is yes, submit it and relax. If one answer is no, you are ten minutes away
          from fixing it at home for free. That is a far better deal than a rejection letter and a
          paid trip back to the photo shop.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Final Thoughts</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          You do not need a studio for a CNIC photo. You need a plain wall, honest daylight and ten
          quiet minutes. The first time my family tried it at home we failed twice and learned from
          both failures. Nobody in the house has had a photo rejected since.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          If your photo has already come back rejected, do not pay a shop again before you try this
          list at home. Read the rejection as information. Shadow, background, glare, old photo. One
          of those four is almost always the culprit, and all four live within your control.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          Take the photo once, take it properly, and let it sit proudly on your card for the next ten
          years.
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

      <section className="mt-12 rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 p-8 text-white shadow-xl sm:p-10">
        <h2 className="text-2xl font-bold">Make your CNIC photo now</h2>
        <p className="mt-2 text-white/90">
          Free, in your browser, no login and no upload. Your photo never leaves your device.
        </p>
        <Link
          href="#photo-tool"
          className="mt-5 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-blue-50"
        >
          Passport Photo Maker →
        </Link>
        <p className="mt-4 text-sm text-white/90">
          Also see{" "}
          <Link href="/guides/cnic-photo-size-pakistan" className="font-semibold text-white">
            CNIC Photo Size in Pakistan
          </Link>
          ,{" "}
          <Link href="/guides/cnic-photocopy-online" className="font-semibold text-white">
            CNIC Photocopy Online
          </Link>{" "}
          and{" "}
          <Link href="/guides/passport-photo-size-pakistan" className="font-semibold text-white">
            Passport Photo Size in Pakistan
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
