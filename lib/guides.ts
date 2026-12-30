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
    title: "How to Compress an Image to 50KB or Less for Online Forms",
    description:
      "Learn how to reduce an image to 50KB or less for online forms. Simple steps to resize and compress photos while keeping the detail readable.",
    h1: "How to Compress an Image to 50KB or Less for Online Forms",
    intro:
      "Many forms reject a photo that is over 50KB. This guide shows the order that works: crop first, resize second, compress last.",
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
    title: "Compress Image to 50KB Without Losing Quality: Pakistan Guide",
    description:
      "Compress any image to 50KB without losing visible quality. The right order, gentle settings for photos and documents, and the mistakes that ruin sharpness.",
    h1: "Compress Image to 50KB Without Losing Quality: Pakistan Guide",
    intro:
      "A form throws your photo back for being too large and the quick fix ruins its quality. This guide shows how to reach the limit and stay sharp.",
  },
  {
    slug: "webp-to-jxl-what-is-jxl-should-you-use-it",
    title: "WebP to JXL in Pakistan: Should You Convert or Wait?",
    description:
      "WebP to JXL explained: what JPEG XL is, why most apps do not support it yet, and why WebP to JPG is still the safe choice today.",
    h1: "WebP to JXL in Pakistan: Should You Convert or Wait?",
    intro:
      "People search for WebP to JXL — but JXL is not yet supported by most apps. This guide explains when JXL matters and what to use instead today.",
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
      "Make passport photo online free without login. Create passport size photo online — 35x45mm, 2x2 inch — on mobile, in seconds.",
    h1: "Passport Photo Online Free",
    intro:
      "Make a passport photo online free at home — no studio, no app. Upload your photo, choose 35x45mm or 2x2 inch, and download the JPG.",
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
    title: "Passport & Visa Photo Size in India: 35x45mm and 2x2 Inch Guide",
    description:
      "India passport photo size is 35x45mm and India visa photo is 2x2 inch (51x51mm). Exact sizes in mm, inches, pixels, plus a free maker tool.",
    h1: "Passport & Visa Photo Size in India",
    intro:
      "India asks for a 35x45mm passport photo and a 2x2 inch visa photo. This guide shows both sizes in mm, inches and pixels, plus how to make one free.",
  },
  {
    slug: "passport-photo-size-uk",
    title: "UK Passport Photo Size: 35x45mm Rules, Background & Head Size",
    description:
      "UK passport photo size is 35x45mm with a light grey or cream background and 29-34mm head height. Exact rules plus a free photo maker tool.",
    h1: "UK Passport Photo Size: 35x45mm",
    intro:
      "UK passport photos must be 35x45mm with a plain light grey or cream background. This guide shows the exact rules and how to make one free.",
  },
  {
    slug: "passport-photo-size-saudi",
    title: "Saudi Passport Photo Size: 40x60mm (4x6cm) Guide",
    description:
      "Saudi passport photo size is 40x60mm (4x6cm, 472x709 pixels) with a plain white background. Exact size plus a free maker tool.",
    h1: "Saudi Passport Photo Size: 40x60mm",
    intro:
      "Saudi passport photos must be 40x60mm with a plain white background. This guide shows the exact size in inches, pixels and cm, plus how to make one free.",
  },
  {
    slug: "passport-photo-size-uae",
    title: "UAE Passport, Emirates ID & Visa Photo Sizes Guide",
    description:
      "UAE photo sizes by document: passport 40x60mm, Emirates ID 35x40mm, visa 43x55mm. Exact sizes in mm, pixels and cm, plus a free maker tool.",
    h1: "UAE Passport, Emirates ID & Visa Photo Sizes",
    intro:
      "UAE photo size depends on the document: passport 40x60mm, Emirates ID 35x40mm, visa 43x55mm. This guide shows each size in mm, pixels and cm, plus how to make one free.",
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
