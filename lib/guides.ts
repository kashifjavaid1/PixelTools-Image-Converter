// Guide / how-to articles. These target "how to" long-tail searches that tool
// pages alone do not capture. Each guide links to the tool(s) it explains.
export interface Guide {
  slug: string;
  title: string; // browser/search title (" | PixelTools" is added automatically)
  description: string; // meta description, 120-155 characters
  h1: string;
  intro: string;
}

export const GUIDES: Guide[] = [
  {
    slug: "how-to-compress-image-to-50kb",
    title: "How to Compress an Image to 50KB or Less",
    description:
      "Reduce a JPG, PNG or WebP image to 50KB or less. Learn when a 50KB maximum is appropriate and how to check dimensions, format and output quality.",
    h1: "How to Compress an Image to 50KB or Less",
    intro:
      "Use a 50KB target only when the upload form specifies that maximum. This guide explains file size, pixel dimensions, minimum-size rules and how to inspect the result.",
  },
  {
    slug: "how-to-convert-webp-to-jpg-on-mobile",
    title: "How to Convert WebP to JPG on Mobile (No App Needed)",
    description:
      "Convert WebP to JPG on your phone in the browser — no app install. Fix photos that will not open or upload, in seconds.",
    h1: "How to Convert WebP to JPG on Mobile",
    intro:
      "Downloaded a WebP photo that will not open or upload? Convert it to JPG on your phone, right in the browser.",
  },
  {
    slug: "how-to-resize-photo-for-passport-job",
    title: "How to Resize a Photo for Passport & Job Applications",
    description:
      "Resize a photo to the exact size for passport, ID and job applications. Learn dimensions, file size and common mistakes.",
    h1: "How to Resize a Photo for Passport & Job Applications",
    intro:
      "Passport and job forms often ask for an exact photo size. This guide shows how to get the dimensions and file size right.",
  },
  {
    slug: "jpg-vs-png-vs-webp-which-format",
    title: "JPG vs PNG vs WebP: Which Format Should You Use?",
    description:
      "JPG vs PNG vs WebP explained in plain language: quality, file size, transparency and when to use each format.",
    h1: "JPG vs PNG vs WebP: Which Format Should You Use?",
    intro:
      "JPG, PNG and WebP all look similar, but they behave very differently. Choose the wrong one and your file is too big, blurry or will not upload.",
  },
  {
    slug: "how-to-convert-jpg-to-png-without-losing-quality",
    title: "How to Convert JPG to PNG Without Losing Quality",
    description:
      "Convert JPG to PNG without losing quality. Learn what conversion keeps, what it cannot fix, and when PNG is the right choice.",
    h1: "How to Convert JPG to PNG Without Losing Quality",
    intro:
      "Converting JPG to PNG does not restore lost detail — but it does stop further quality loss. This guide shows how to do it correctly.",
  },
  {
    slug: "how-to-reduce-pixels-of-image-pixel-reducer",
    title: "How to Reduce Pixels of an Image (Pixel Reducer)",
    description:
      "Reduce pixels of an image with a free pixel reducer. Make photos smaller in pixels and file size, without cropping or distortion.",
    h1: "How to Reduce Pixels of an Image (Pixel Reducer)",
    intro:
      "A picture pixel reducer makes an image smaller in pixels — and usually much smaller in file size too. Learn how to do it without stretching.",
  },
  {
    slug: "how-to-compress-image-without-losing-quality",
    title: "How to Compress an Image Without Noticeable Quality Loss",
    description:
      "Learn how image compression affects detail, when to resize first, which format to use and how to compare the result before downloading.",
    h1: "How to Compress an Image Without Noticeable Quality Loss",
    intro:
      "Smaller files are useful, but compression makes trade-offs. Learn how to choose a format, resize only when needed and inspect the result.",
  },
  {
    slug: "webp-to-jxl-what-is-jxl-should-you-use-it",
    title: "JPEG XL (JXL) Explained: Compatibility and Image Conversion",
    description:
      "Learn what JPEG XL is, how it differs from WebP and why you should check the destination's supported file formats before converting.",
    h1: "JPEG XL (JXL): What It Is and When to Use It",
    intro:
      "JPEG XL is a modern image format, but compatibility depends on the browser, app and upload destination. This guide explains the trade-offs.",
  },
  {
    slug: "passport-photo-size-pakistan",
    title: "Pakistan Online Passport Photo Size: DGIP 350x467 Pixels",
    description:
      "DGIP e-Services lists a 350x467 pixel colour JPEG/JPG photo on a white background, up to 3MB, for specified online passport categories. Check your service instructions.",
    h1: "Pakistan Online Passport Photo Size: 350x467 Pixels",
    intro:
      "See the DGIP-published digital photo dimensions, file format, background and maximum file size for the passport-application categories listed in its e-Services guidance.",
  },
  {
    slug: "cnic-photo-size-pakistan",
    title: "CNIC Card Size in Inches, CM & MM (Pakistan)",
    description:
      "Pakistan CNIC card size in inches, cm and mm, plus print pixel calculations and separate NADRA PakID photo guidance. Check official requirements.",
    h1: "CNIC Card Size in Inches, CM and MM",
    intro:
      "The Pakistan CNIC card uses standard ID-1 dimensions. See its exact size and understand why card dimensions and applicant photo requirements are different.",
  },
  {
    slug: "how-to-take-a-cnic-photo",
    title: "How to Take a Clear Photo for NADRA PakID",
    description:
      "Prepare a clear NADRA PakID photo with a plain background, even light and a straight-on pose. Check the current app's crop and upload limits.",
    h1: "How to Take a Clear Photo for NADRA PakID",
    intro:
      "Follow NADRA's published photo-capture advice and the current PakID instructions for your service. Learn how to prepare and review a clear image.",
  },
  {
    slug: "us-visa-photo-size",
    title: "US Visa Digital Photo Requirements: 600–1200 px and 240 KB",
    description:
      "Official digital photo rules: square JPEG from 600 to 1200 pixels, maximum 240 KB, plus appearance rules. Printed 2x2 inch requirements are separate.",
    h1: "US Visa Digital Photo Requirements",
    intro:
      "Learn the Department of State's digital-image specifications and how they differ from printed 2x2 inch photos.",
  },
  {
    slug: "passport-photo-online",
    title: "Passport Photo Online Free: Make Passport Size Photo at Home",
    description:
      "Prepare a document-photo crop in your browser. Choose dimensions that match your current application instructions, preview the result and download a JPG without uploading your photo.",
    h1: "Passport Photo Online Free",
    intro:
      "Prepare a document-photo crop at home without installing an app. Upload a genuine photo, select the dimensions required by your application, and download the JPG.",
  },
  {
    slug: "cnic-photocopy-online",
    title: "CNIC Photocopy Online: Front & Back on One A4 Page (Free)",
    description:
      "Make a CNIC photocopy online free — front and back on one A4 page at true size (85.6x54mm), optional purpose watermark, print-ready PDF. No login, no upload.",
    h1: "CNIC Photocopy Online — Front & Back on One A4 Page",
    intro:
      "Banks and offices ask for a CNIC photocopy again and again. Make one at home in a minute: front and back on one A4 page, at true size, free.",
  },
  {
    slug: "passport-photo-size-india",
    title: "India Passport Photo Requirements: PSK, Minors and Overseas Applications",
    description:
      "Passport Seva guidance: no photo at PSK/POPSK for most applicants; children under 4 bring a 4.5×3.5 cm print. Overseas photo guidance lists 630×810 px.",
    h1: "India Passport Photo Requirements",
    intro:
      "See the official photo process for domestic Passport Seva Kendra appointments, minors under four and applications through Indian missions abroad.",
  },
  {
    slug: "passport-photo-size-uk",
    title: "UK Passport Photo Rules: Digital and Printed Requirements",
    description:
      "Official UK rules: digital images at least 600×750 px and 50KB–10MB; printed photos 45×35mm with separate head-size rules.",
    h1: "UK Passport Photo Rules",
    intro:
      "Understand the different requirements for online digital photos and paper applications, with links to current HM Passport Office guidance.",
  },
  {
    slug: "passport-photo-size-saudi",
    title: "Saudi Passport Photo Requirements: What Absher Publishes",
    description:
      "Absher says the registered photo in Ministry of Interior systems is used for the passport; its public guide does not state universal pixel or mm dimensions.",
    h1: "Saudi Passport Photo Requirements",
    intro:
      "See what Absher actually publishes about the photo used for a Saudi passport and why you should not guess an unsupported crop size.",
  },
  {
    slug: "passport-photo-size-uae",
    title: "UAE Passport Photo Requirements: 3.5 × 4.5 cm",
    description:
      "UAE ICP FAQ lists a 3.5 × 4.5 cm personal photo with a white background for passport issuance. Check service-specific requirements for other documents.",
    h1: "UAE Passport Photo Requirements",
    intro:
      "Learn the passport photo dimensions and quality rules published by the Federal Authority for Identity, Citizenship, Customs & Port Security (ICP).",
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
