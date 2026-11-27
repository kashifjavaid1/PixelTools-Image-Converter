// SEO copy for each tool page. Every statement here is written to match what the
// tool really does, so visitors and Google get accurate information.
export interface ToolContent {
  title: string; // browser/search title (" | PixelTools" is added automatically)
  description: string; // meta description, kept to roughly 120-155 characters
  h1: string;
  intro: string[]; // paragraphs shown under the H1
  steps: string[]; // "How to use" list
  why: string[]; // short benefit bullets
  guide: { heading: string; paragraphs: string[]; table?: { headers: string[]; rows: string[][] } }[]; // deeper explanation sections (a section may carry one small table)
  tips: string[]; // helpful tips
  faq: [string, string][]; // tool-specific questions
  related: string[]; // slugs of related tools (internal links)
  seeAlso?: { label: string; href: string }[]; // in-content contextual links (rendered as "See also")
  sources?: { label: string; href: string }[]; // official sources, rendered as clickable links
}

export const CONTENT: Record<string, ToolContent> = {
  "image-compressor": {
    title: "Image Compressor: Reduce Photo Size Online",
    description:
      "Reduce image file size without losing visible quality. Compress JPG, PNG and WebP in your browser. Free, private, no upload and no sign-up.",
    h1: "Free Image Compressor: Make Your Photos Smaller",
    intro: [
      "Large photos fail to upload, slow down websites and fill up your storage. This image compressor reduces the file size of your pictures while keeping them looking good.",
      "Everything happens in your browser. Your image is never uploaded to a server.",
    ],
    steps: [
      "Drop your image onto the upload area, or click to choose one.",
      "Move the Compression Quality slider. Lower quality means a smaller file.",
      "Compare the original and the result, and check the new file size.",
      "Click Download Image to save the compressed file.",
    ],
    why: [
      "Faster websites: smaller images load faster, which helps visitors and search engines.",
      "Easier sharing: many email services, forms and apps limit file size.",
      "Saves space on your phone and computer.",
      "Private: your photo stays on your device.",
    ],
    guide: [
      {
        heading: "How image compression works",
        paragraphs: [
          "JPG and WebP use lossy compression. They store a slightly simplified version of the picture, and a lower quality setting simplifies it more. That is why the file gets smaller. At moderate settings the change is hard to notice, and the preview lets you check before you download.",
          "PNG uses lossless compression, which keeps every pixel but usually makes larger files for photos. That is why this tool saves a JPG as a JPG, and saves other images, such as a PNG, as a WebP.",
        ],
      },
      {
        heading: "Need an exact file size?",
        paragraphs: [
          "If a form asks for a photo under a certain size, use one of our target-size tools: Compress Image to 50KB, Compress Image to 100KB or Compress Image to 200KB. They find the best quality that still fits under the limit for you.",
        ],
      },
    ],
    tips: [
      "Start around 80% quality and lower it until you can see a difference in the preview.",
      "Photos usually compress better than screenshots or graphics with sharp text.",
      "Making the picture smaller in pixels also reduces file size. Try the Image Resizer first for very large photos.",
      "Keep your original file in case you need the full quality later.",
    ],
    faq: [
      [
        "Will compression reduce the quality of my image?",
        "A little, depending on the quality you choose. At moderate settings the difference is usually hard to see, and the preview lets you check before you download.",
      ],
      [
        "Why did my file get bigger?",
        "Files that are already well optimized can grow slightly when they are saved again. If that happens, try a lower quality setting or keep your original.",
      ],
      [
        "What format will my compressed image be?",
        "A JPG stays a JPG. Other images, such as PNG files, are saved as WebP. If you need a different format, use one of the converters.",
      ],
      [
        "Why does it say my browser can't create that format?",
        "Some browsers, especially older versions of Safari, cannot create WebP files. Try a current version of Chrome, Edge or Firefox, or compress a JPG instead.",
      ],
      [
        "How do I compress an image without losing quality?",
        "Start around 80% quality and check the preview. For most photos, 70-80% looks the same as the original but is much smaller. If you need an exact file size, use a target-size tool like Compress Image to 50KB, 100KB or 200KB instead of guessing.",
      ],
      [
        "What is pixel compress?",
        "Pixel compress is a short name people use for making an image smaller — either by reducing pixels with the Image Resizer or by compressing the file with the Image Compressor. For the smallest file, resize first, then compress.",
      ],
    ],
    related: ["compress-image-to-100kb", "image-resizer", "jpg-to-webp"],
    seeAlso: [{"label": "Compress Image to 100KB", "href": "/tools/compress-image-to-100kb"}, {"label": "Image Resizer", "href": "/tools/image-resizer"}, {"label": "JPG to WebP", "href": "/tools/jpg-to-webp"}],
  },

  "compress-image-to-50kb": {
    title: "Compress Image to 50KB Online (Free)",
    description:
      "Compress a photo to 50KB or less online, free — for NADRA Pak-Identity, PPSC, FBISE, NTS and FPSC application photos. JPG, PNG, WebP. No upload, no sign-up.",
    h1: "Compress Image to 50KB Online",
    intro: [
      "Many application forms, exam portals and upload pages only accept a photo or document scan under 50 KB. This tool shrinks your image to 50 KB or less, right in your browser.",
      "You do not need to guess a quality setting. The tool searches for the highest quality that still fits under the limit. Your image is never uploaded.",
      "In Pakistan, this 50 KB limit most often comes from online application portals — NADRA Pak-Identity, PPSC, FBISE, NTS, FPSC, and board and university admission forms. If the form rejected your photo for being too large, this is the tool that brings it under the limit.",
    ],
    steps: [
      "Drop your JPG, PNG or WebP image onto the upload area, or click to choose a file.",
      "Wait a moment while the tool finds the best quality that fits under 50 KB.",
      "Check the file size and the preview. A green message means the file is under 50 KB.",
      "Click Download Image to save your JPG.",
    ],
    why: [
      "A result under 50 KB, without trial and error.",
      "Highest possible quality for that size.",
      "Works on phone and computer, with no account and no watermark.",
      "Your photo never leaves your device.",
    ],
    guide: [
      {
        heading: "How the 50 KB target is reached",
        paragraphs: [
          "The tool saves your picture as a JPG and tests different quality levels until it finds the best one that is still under the limit. For 50 KB we count 1 KB as 1,000 bytes, so the file is under 50 KB whether a website counts in 1,000 or 1,024 bytes.",
          "If the picture is so large that even the lowest quality is still too big, the tool also makes it a little smaller in pixels and tries again. The result panel shows the final pixel size.",
        ],
      },
      {
        heading: "Photo size, signature size and dimensions",
        paragraphs: [
          "Some forms ask for both a file size and exact dimensions in pixels. This tool controls the file size. If you also need exact dimensions, resize the image first with the Image Resizer, then compress it here.",
          "Always check what the website asks for. Some portals want JPG only, and this tool always saves a JPG. If your image has a transparent background, the transparent area becomes white.",
        ],
      },
      {
        heading: "The 50 KB limit on Pakistan application portals",
        paragraphs: [
          "Most Pakistan job and exam portals set a maximum photo size, and 50 KB is one of the most common limits. PPSC and FPSC job applications, NTS tests, FBISE and board forms, and NADRA Pak-Identity uploads all ask for a small JPG photo. The exact limit and dimensions can change with each advertisement, so always read the form instructions first, then compress your photo here to match.",
          "Portals usually ask for two files: your photo and your signature scan. Both have size limits. Compress each one separately with this tool, and keep the original scans saved — if a form asks for a different size later, you can make a new copy without scanning again.",
        ],
      },
    ],
    tips: [
      "If your file is already under 50 KB, you do not need to compress it.",
      "Plain backgrounds and simple pictures compress best. Detailed photos lose more quality at this size.",
      "Scan or photograph documents in good light. Sharp, clean images stay readable at a small size.",
      "Keep your original image in case you need a larger version later.",
    ],
    faq: [
      [
        "Will the picture still look good at 50 KB?",
        "For passport-style photos, signatures and simple documents, usually yes. Very detailed or very large photos lose more detail. Check the preview before you download.",
      ],
      [
        "Does the tool change the width and height of my image?",
        "Only if it has to. It first reduces the quality. If that is not enough, it makes the picture slightly smaller. The final size in pixels is shown under the result.",
      ],
      [
        "What if the tool cannot reach 50 KB?",
        "That is rare, but it can happen with extremely large or very detailed images. The tool then shows the smallest version it could make. Resize the image with the Image Resizer first and try again.",
      ],
      [
        "What format is the result?",
        "Always JPG, because JPG lets us choose the exact quality needed to reach the size. Transparent areas turn white.",
      ],
      [
        "How do I resize an image into 50KB?",
        "You do not need a separate resizer. Drop the image into this tool and it automatically reduces the file to 50 KB or less — first by adjusting quality, and only by shrinking pixels if that is not enough. Download the JPG when the green message shows it is under the limit.",
      ],
      [
        "How can I make my photo size less than 50KB for an application form?",
        "Upload your photo here, wait while the tool finds the best quality under 50 KB, check the preview, and click Download Image. The downloaded JPG is the file you upload to the form.",
      ],
      [
        "Can I use this for NADRA, PPSC, FBISE, NTS or FPSC photo upload?",
        "Yes — this tool is made for exactly that. These portals commonly ask for a JPG photo under a set size such as 50 KB. Check the exact limit in your form or advertisement, compress your photo to that size here, and upload the result. Your photo is processed in your browser and never uploaded to us.",
      ],
      [
        "Can I compress an image to a different size, like 20KB, 40KB, 150KB or 300KB?",
        "Yes. Type your own size in the 'Or enter your own size (KB)' box on this page and the tool re-compresses your image to that exact limit. Portals and forms use many different limits — you are not stuck with only 50KB.",
      ],
    ],
    related: ["compress-image-to-100kb", "image-resizer", "image-compressor"],
    seeAlso: [{"label": "Compress Image to 100KB", "href": "/tools/compress-image-to-100kb"}, {"label": "Image Resizer", "href": "/tools/image-resizer"}, {"label": "Image Compressor", "href": "/tools/image-compressor"}],
  },

  "compress-image-to-10kb": {
    title: "Compress Image to 10KB Online (Free)",
    description:
      "Compress a photo or signature to 10KB or less online, free — for exam and job form signature boxes. JPG, PNG, WebP. No upload, no sign-up.",
    h1: "Compress Image to 10KB Online",
    intro: [
      "Yes — drop your image here and download it at 10 KB or less. The tool finds the highest quality that still fits under the limit, so your signature or small photo stays clear and your upload is accepted.",
      "You do not need to guess a quality setting or try again and again. Upload a JPG, PNG or WebP, and the tool does the work in your browser — your photo is never uploaded.",
      "Ten KB is the most common signature limit on exam and job forms. In India, many exam portals cap a signature at 10 KB — but be careful: some Indian exams, like NEET UG, JEE Main and CUET UG, ask for a photo of at least 10 KB, so a file under 10 KB would be rejected there. Always read whether your form wants under 10 KB or at least 10 KB. Last checked: 27 November 2026.",
    ],
    steps: [
      "Drop your JPG, PNG or WebP image onto the upload area, or click to choose a file.",
      "Wait a moment while the tool finds the best quality that fits under 10 KB.",
      "Check the file size and the preview. A green message means the file is under 10 KB, and the real size is shown.",
      "Click Download Image to save your JPG, then upload it to your form.",
    ],
    why: [
      "A result under 10 KB, without trial and error.",
      "Highest possible quality for that size — the tool searches quality levels instead of guessing.",
      "Works on phone and computer, with no account and no watermark.",
      "Your photo never leaves your device.",
    ],
    guide: [
      {
        heading: "How the 10 KB target is reached",
        paragraphs: [
          "The tool saves your picture as a JPG and tests different quality levels until it finds the best one that is still under the limit. It starts at the highest quality and searches down in steps, so the result is the sharpest file that fits. For 10 KB we count 1 KB as 1,000 bytes, so the file is under 10 KB whether a website counts in 1,000 or 1,024 bytes.",
          "Quality is lowered first, but never crushed. The tool tries to keep the quality at or above 60 percent, and if quality alone cannot reach 10 KB it makes the picture a little smaller in pixels — about 15 percent smaller each time — and tries again. A smaller photo at good quality looks far better than a big photo squeezed to the lowest quality, so shrinking comes before crushing.",
          "If your image is already under 10 KB, the tool does not enlarge it. It keeps the image at the highest quality that fits and shows you the real size — a small file stays small, and no detail is invented by stretching it. The result panel shows the final pixel size and the real file size in KB.",
        ],
      },
      {
        heading: "Which forms ask for 10 KB",
        paragraphs: [
          "The 10 KB limit shows up where the image itself is small: the signature box on an exam or recruitment form, a thumb impression, or the photo field on an older registration system. A clean signature in black ink on white paper, cropped close and about 300 x 120 pixels, fits comfortably under 10 KB.",
          "In India, exam portals commonly cap a signature at 10 KB — the SSC and UPSC signature rule is the best-known example. But the same number can mean the opposite: NEET UG, JEE Main and CUET UG ask for a photo of at least 10 KB, so a file just under 10 KB is rejected there. The words on your form decide everything — 'maximum 10 KB' means under, 'minimum 10 KB' means over.",
          "In Pakistan, the photo limits we verified are higher than this: the Pak Navy asks for a photo under 20 KB, the DGIP online passport portal asks for a photo under 20 KB, PPSC is safest under 25 KB, and FPSC under 30 KB. NTS is different: its official rule is a passport-size photo on a blue or white background, with a maximum of 5 MB for all images — it sets no pixel size and no KB limit. So use this page when your form names 10 KB, and read your own slip first.",
        ],
      },
      {
        heading: "Photo and signature — the two files every form wants",
        paragraphs: [
          "Almost every Pakistani form asks for two files: your photo and your signature scan. Both have size limits, and both can be compressed here — upload each one separately and download the result.",
          "For the signature, be careful with the numbers you see online. No Pakistani body — not NADRA, PPSC, FPSC or NTS — publishes an official signature size in pixels. The 140 x 60 pixel size you see on many websites is an Indian SSC and UPSC rule, not a Pakistani one. Do not treat it as a rule for a Pakistani form.",
          "In practice, a common signature size is 300 x 80 pixels under 20 KB, and this is the size many Pakistani applicants use. It is a common practice, not an official rule. At 10 KB the same idea works with a smaller scan — sign in black ink on plain white paper, crop tightly around the ink, and check that the result is still clear and readable.",
        ],
      },
      {
        heading: "What 10 KB does to a photo",
        paragraphs: [
          "At 10 KB a photo is small, so some detail is lost — that is the price of the limit, and every tool faces it. A clean signature fits easily. A head-and-shoulders photo fits too, but only at roughly 200 x 250 pixels — about the size it is printed on an admit card, and not much more. Very detailed photos, group photos and busy backgrounds lose more, so check the preview before you download.",
          "Plain backgrounds compress best. A photo taken against a plain white or light wall keeps more detail at 10 KB than the same photo against a busy background. If your photo looks rough after compression, retake it in good light against a plain background and try again.",
          "File size and pixel size are two different things. This tool controls the file size in KB. If your form also asks for exact dimensions in pixels, resize the image first with the Image Resizer, then compress it here.",
        ],
      },
      {
        heading: "10 KB, 15 KB or 20 KB — which limit is yours",
        paragraphs: [
          "Use the limit your form gives you. A signature box is usually 10 KB. A form photo is usually 20 KB — Pak Navy and DGIP online passport both ask for under 20 KB. If your form gives a range like 10 KB to 20 KB, 15 KB is the safe middle value.",
          "If your form allows 15 or 20 KB, you can keep more detail by using that limit instead. Compress Image to 15KB and Compress Image to 20KB are the pages for those limits, and the tool on this page also has a box where you can type your own size — 15, 20, 25 or any number from 5 to 5000 KB.",
          "Other tools also make a 10 KB file. This tool searches for the best quality that fits, keeps the quality at or above 60 percent when it can, shows the real output size, and never enlarges a file that is already small enough.",
        ],
        table: {
          headers: ["Limit", "Best for"],
          rows: [
            ["5 KB", "Signature, thumb impression, tiny thumbnail"],
            ["10 KB", "Signature box, small ID photo"],
            ["15 KB", "Safe middle of a 10 to 20 KB range"],
            ["20 KB", "Pak Navy photo, DGIP online passport photo"],
            ["25 KB", "PPSC photo (safest under 25 KB)"],
            ["30 KB", "FPSC photo (under 30 KB)"],
            ["5 MB cap", "NTS — no fixed KB limit, read your slip"],
          ],
        },
      },
    ],
    tips: [
      "If your file is already under 10 KB, you do not need to compress it — the tool will tell you it already fits.",
      "Take the photo against a plain background. Plain photos keep more detail at a small size.",
      "Scan or photograph documents in good light. Sharp, clean images stay readable at 10 KB.",
      "Compress your photo and your signature separately, and keep the originals saved.",
      "If the result looks rough, resize the photo to smaller pixels first with the Image Resizer, then compress it here.",
    ],
    faq: [
      [
        "Will the picture still look good at 10 KB?",
        "For signatures, thumb impressions and simple documents, usually yes. A head-and-shoulders photo fits at roughly 200 x 250 pixels. Very detailed or very large photos lose more detail. Check the preview before you download.",
      ],
      [
        "Does the tool change the width and height of my image?",
        "Only if it has to. It first reduces the quality, and keeps it at or above 60 percent when it can. If that is not enough, it makes the picture a little smaller, about 15 percent at a time. The final size in pixels is shown under the result.",
      ],
      [
        "What if the tool cannot reach 10 KB?",
        "That is rare, but it can happen with extremely large or very detailed images. The tool then shows the smallest version it could make, with a warning that it could not reach the limit. Resize the image with the Image Resizer first and try again.",
      ],
      [
        "What format is the result?",
        "Always JPG, because JPG lets us choose the exact quality needed to reach the size. Transparent areas turn white.",
      ],
      [
        "My image is already under 10 KB — what happens?",
        "The tool does not enlarge it. It keeps the image at the highest quality that fits under the limit and shows you the real size. A file that is already small enough stays small.",
      ],
      [
        "Can I compress a signature to 10KB here?",
        "Yes. Upload your signature scan the same way as a photo. There is no official Pakistani signature size in pixels, so compress the scan to under 10 KB and check that it is still clear and readable. A common practice is 300 x 80 pixels under 20 KB, and a smaller scan fits 10 KB the same way.",
      ],
      [
        "How do I compress an image to 10KB?",
        "Upload your image here — JPG, PNG or WebP. The tool finds the best quality that fits under 10 KB. When the green message appears, click Download Image and upload the file to your form. No account is needed, and your image is never uploaded anywhere.",
      ],
      [
        "My form says the photo must be at least 10 KB — should I use this page?",
        "No. This page makes files under 10 KB, and a file under 10 KB would be rejected by a form that wants at least 10 KB — NEET UG, JEE Main and CUET UG are examples. Use the 15 KB or 20 KB page instead, and check the real size before you upload, so the file is above 10 KB and below your form's maximum.",
      ],
      [
        "How do I compress a signature to 10KB?",
        "Upload your signature scan here and the tool will bring it under 10 KB. There is no official pixel size for signatures in Pakistan — 140 x 60 pixels is India's rule, not Pakistan's. Sign in black ink on plain white paper, crop tightly around the ink, and always check your form's instructions.",
      ],
    ],
    related: ["compress-image-to-20kb", "compress-image-to-50kb", "passport-photo-maker"],
    seeAlso: [{"label": "Compress Image to 20KB", "href": "/tools/compress-image-to-20kb"}, {"label": "Compress Image to 50KB", "href": "/tools/compress-image-to-50kb"}, {"label": "Passport Photo Maker", "href": "/tools/passport-photo-maker"}],
  },

  "compress-image-to-20kb": {
    title: "Compress Image to 20KB Online (Free)",
    description:
      "Compress a photo to 20KB or less online, free — for Pak Navy, DGIP online passport, NTS, PPSC and FPSC forms. JPG, PNG, WebP. No upload, no sign-up.",
    h1: "Compress Image to 20KB Online",
    intro: [
      "Yes — drop your photo here and download it at 20 KB or less. The tool finds the highest quality that still fits under the limit, so your form photo stays sharp and your upload is accepted.",
      "You do not need to guess a quality setting or try again and again. Upload a JPG, PNG or WebP, and the tool does the work in your browser — your photo is never uploaded.",
      "In Pakistan, the 20 KB limit most often comes from strict government and exam forms: the Pak Navy asks for a photo under 20 KB, and the DGIP online passport portal asks for a photo under 20 KB. PPSC is safest under 25 KB, FPSC under 30 KB, and NTS sets a 5 MB cap with no fixed KB limit — so always read the limit on your own form or slip. Last checked: 27 November 2026.",
    ],
    steps: [
      "Drop your JPG, PNG or WebP image onto the upload area, or click to choose a file.",
      "Wait a moment while the tool finds the best quality that fits under 20 KB.",
      "Check the file size and the preview. A green message means the file is under 20 KB, and the real size is shown.",
      "Click Download Image to save your JPG, then upload it to your form.",
    ],
    why: [
      "A result under 20 KB, without trial and error.",
      "Highest possible quality for that size — the tool searches quality levels instead of guessing.",
      "Works on phone and computer, with no account and no watermark.",
      "Your photo never leaves your device.",
    ],
    guide: [
      {
        heading: "How the 20 KB target is reached",
        paragraphs: [
          "The tool saves your picture as a JPG and tests different quality levels until it finds the best one that is still under the limit. It starts at the highest quality and searches down in steps, so the result is the sharpest file that fits. For 20 KB we count 1 KB as 1,000 bytes, so the file is under 20 KB whether a website counts in 1,000 or 1,024 bytes.",
          "If the picture is so large that even the lowest quality is still too big, the tool also makes it a little smaller in pixels and tries again. The result panel shows the final pixel size, and the real file size in KB.",
          "If your photo is already under 20 KB, the tool does not enlarge it. It keeps the photo at the highest quality that fits and shows you the real size — a small file stays small, and no detail is invented by stretching it.",
        ],
      },
      {
        heading: "Which Pakistani forms ask for 20 KB",
        paragraphs: [
          "The Pak Navy asks for a photo under 20 KB, and the DGIP online passport portal asks for a photo under 20 KB. These are the strictest common limits in Pakistan, which is why a dedicated 20 KB tool exists — a 50 KB file would be rejected there.",
          "Other portals are a little more generous. PPSC is safest under 25 KB, and FPSC under 30 KB. NTS is different: its official rule is a passport-size photo on a blue or white background, with a maximum of 5 MB for all images — it sets no pixel size and no KB limit. Many individual NTS forms still ask for 20 to 50 KB, so read your own slip or advertisement and compress to the number it gives.",
          "When a form gives no number at all, 20 KB is the safe choice. A photo under 20 KB passes the strictest portals, so it also passes any portal that allows 25, 30 or 50 KB. Check the limit in your own advertisement first — PPSC publishes its rules at ppsc.gop.pk, FPSC at fpsc.gov.pk, and DGIP at onlinemrp.dgip.gov.pk/photo-requirements.",
        ],
      },
      {
        heading: "Photo and signature — the two files every form wants",
        paragraphs: [
          "Almost every Pakistani form asks for two files: your photo and your signature scan. Both have size limits, and both can be compressed here — upload each one separately and download the result.",
          "For the signature, be careful with the numbers you see online. No Pakistani body — not NADRA, PPSC, FPSC or NTS — publishes an official signature size in pixels. The 140 x 60 pixel size you see on many websites is an Indian SSC and UPSC rule, not a Pakistani one. Do not treat it as a rule for a Pakistani form.",
          "In practice, a common signature size is 300 x 80 pixels under 20 KB, and this is the size many Pakistani applicants use. It is a common practice, not an official rule — always check the size your own form asks for, and if it gives no size, a clear signature scan under 20 KB is the safe choice.",
        ],
      },
      {
        heading: "What 20 KB does to a photo",
        paragraphs: [
          "At 20 KB a photo is small, so some detail is lost — that is the price of the limit, and every tool faces it. Passport-style photos, signatures and simple documents hold up well. Very detailed photos, group photos and busy backgrounds lose more, so check the preview before you download.",
          "File size and pixel size are two different things. This tool controls the file size in KB. If your form also asks for exact dimensions in pixels, resize the image first with the Image Resizer, then compress it here.",
          "Plain backgrounds compress best. A photo taken against a plain white or light wall keeps more detail at 20 KB than the same photo against a busy background. If your photo looks rough after compression, retake it in good light against a plain background and try again.",
        ],
      },
      {
        heading: "20 KB, 25 KB or 50 KB — which limit is yours",
        paragraphs: [
          "Use the limit your form gives you. Pak Navy and DGIP online passport: 20 KB. PPSC: 25 KB. FPSC: 30 KB. NTS: read your slip — the official cap is 5 MB, but your form may ask for 20 to 50 KB.",
          "If your form allows 25 or 50 KB, you can keep more detail by using that limit instead. Compress Image to 50KB is the page for the 50 KB limit, and the tool on this page also has a box where you can type your own size — 25, 30, 40 or any number from 5 to 5000 KB.",
          "Other tools also make a 20 KB file. This tool searches for the best quality that fits, shows the real output size, and never enlarges a file that is already small enough.",
        ],
      },
    ],
    tips: [
      "If your file is already under 20 KB, you do not need to compress it — the tool will tell you it already fits.",
      "Take the photo against a plain background. Plain photos keep more detail at a small size.",
      "Scan or photograph documents in good light. Sharp, clean images stay readable at 20 KB.",
      "Compress your photo and your signature separately, and keep the originals saved.",
      "If the result looks rough, resize the photo to smaller pixels first with the Image Resizer, then compress it here.",
    ],
    faq: [
      [
        "Will the picture still look good at 20 KB?",
        "For passport-style photos, signatures and simple documents, usually yes. Very detailed or very large photos lose more detail. Check the preview before you download.",
      ],
      [
        "Does the tool change the width and height of my image?",
        "Only if it has to. It first reduces the quality. If that is not enough, it makes the picture slightly smaller. The final size in pixels is shown under the result.",
      ],
      [
        "What if the tool cannot reach 20 KB?",
        "That is rare, but it can happen with extremely large or very detailed images. The tool then shows the smallest version it could make. Resize the image with the Image Resizer first and try again.",
      ],
      [
        "What format is the result?",
        "Always JPG, because JPG lets us choose the exact quality needed to reach the size. Transparent areas turn white.",
      ],
      [
        "My photo is already under 20 KB — what happens?",
        "The tool does not enlarge it. It keeps the photo at the highest quality that fits under the limit and shows you the real size. A file that is already small enough stays small.",
      ],
      [
        "Can I compress a signature to 20KB here?",
        "Yes. Upload your signature scan the same way as a photo. There is no official Pakistani signature size in pixels, so compress the scan to under 20 KB and check that it is still clear and readable. A common practice is 300 x 80 pixels under 20 KB.",
      ],
      [
        "How do I compress a photo to 20KB?",
        "Upload your photo here — JPG, PNG or WebP. The tool finds the best quality that fits under 20 KB. When the green message appears, click Download Image and upload the file to your form. No account is needed, and your photo is never uploaded anywhere.",
      ],
      [
        "How many KB should my photo be for an NTS form?",
        "NTS's official rule is only this: a passport-size photo, blue or white background, and a maximum of 5 MB for all images — NTS gives no fixed KB or pixel size. Many NTS forms still ask for 20 to 50 KB, so check the limit written on your slip or advertisement and compress your photo to that limit.",
      ],
      [
        "How do I compress a signature to 20KB?",
        "Upload your signature scan here and the tool will bring it under 20 KB. There is no official pixel size for signatures in Pakistan — 140 x 60 pixels is India's rule, not Pakistan's. A common practice is 300 x 80 pixels under 20 KB, but always check your form's instructions.",
      ],
    ],
    related: ["compress-image-to-50kb", "passport-photo-maker", "image-resizer"],
    seeAlso: [{"label": "Compress Image to 50KB", "href": "/tools/compress-image-to-50kb"}, {"label": "Passport Photo Maker", "href": "/tools/passport-photo-maker"}, {"label": "Passport Photo Size in Pakistan — guide", "href": "/guides/passport-photo-size-pakistan"}],
  },

  "compress-image-to-100kb": {
    title: "Compress Image to 100KB Online (Free)",
    description:
      "Reduce any photo to 100 KB or less online. Supports JPG, PNG and WebP, runs in your browser, no upload and no sign-up. Free and private.",
    h1: "Compress Image to 100KB Online",
    intro: [
      "A limit of 100 KB is common for profile pictures, ID photos and document uploads. This tool reduces your image to 100 KB or less, right in your browser.",
      "It picks the best quality for you, so you do not have to try setting after setting. Nothing is uploaded.",
    ],
    steps: [
      "Drop your JPG, PNG or WebP image onto the upload area, or click to choose a file.",
      "Wait a moment while the tool finds the best quality that fits under 100 KB.",
      "Check the file size and the preview. A green message means the file is under 100 KB.",
      "Click Download Image to save your JPG.",
    ],
    why: [
      "A result under 100 KB with no guessing.",
      "More detail kept than at 50 KB, so photos and documents stay clearer.",
      "No account, no watermark, no upload.",
      "Works in modern browsers on phone and computer.",
      "Meets the classic 100 KB upload limit.",
      "Keeps faces and text as clear as the limit allows.",
    ],
    guide: [
      {
        heading: "What you can expect at 100 KB",
        paragraphs: [
          "At 100 KB most everyday photos, such as profile pictures and ID photos, still look clear on screen. Large, detailed photos, for example a 12-megapixel picture from a phone, need strong compression to get that small, and the tool may also reduce the picture's pixel size.",
          "The result is always a JPG. For 100 KB we count 1 KB as 1,000 bytes, so the file is under the limit whether a website counts in 1,000 or 1,024 bytes.",
        ],
      },
      {
        heading: "Need a different limit?",
        paragraphs: [
          "If the upload page asks for a smaller file, use Compress Image to 50KB. If you can allow a bit more, Compress Image to 200KB keeps more quality. For full control over the quality yourself, use the Image Compressor.",
        ],
      },
      {
        heading: "The 100 KB limit shows up everywhere",
        paragraphs: [
          "University admissions, scholarship forms, exam registrations and job portals commonly cap photo uploads around 100 KB. If your photo is only slightly over, this tool reaches the limit with barely any visible change. Aim a touch under — about 95 KB — so a strict portal never rejects you on a rounding difference.",
          "If the portal still refuses a file that is under the limit, the problem is usually the dimensions, not the size: many forms also require an exact pixel size. Resize the photo with the Image Resizer as well, and it will normally go through.",
        ],
      },
    ],
    tips: [
      "If your file is already under 100 KB, you do not need to compress it.",
      "Resize very large photos first with the Image Resizer for the sharpest result.",
      "Check the website's rules for the file type. This tool saves JPG files.",
      "Keep your original image as a backup.",
    ],
    faq: [
      [
        "Will my image lose quality?",
        "Some, because the file has to become smaller. The tool keeps the highest quality that fits under 100 KB, and you can check the preview before downloading.",
      ],
      [
        "Can I compress a PNG to 100 KB?",
        "Yes. PNG images are converted to JPG so the size can be controlled. Transparent areas turn white.",
      ],
      [
        "Is 100 KB the same as 0.1 MB?",
        "Roughly. 1 MB is about 1,000 KB, so 100 KB is about 0.1 MB.",
      ],
      [
        "Does it change the width and height?",
        "Only if needed. The tool lowers the quality first and makes the picture a little smaller only when quality alone cannot reach 100 KB.",
      ],
      [
        "Can I compress an image to a different size, like 20KB, 40KB, 150KB or 300KB?",
        "Yes. Type your own size in the 'Or enter your own size (KB)' box on this page and the tool re-compresses your image to that exact limit. Portals and forms use many different limits — you are not stuck with only 100KB.",
      ],
      [
        "My photo is under 100 KB but the portal still rejects it — why?",
        "Most likely the pixel dimensions. Many portals require an exact size (a set width and height) in addition to the KB limit. Resize to the required dimensions first, then compress to under 100 KB.",
      ],
    ],
    related: ["compress-image-to-50kb", "compress-image-to-200kb", "image-resizer"],
    seeAlso: [{"label": "Compress Image to 50KB", "href": "/tools/compress-image-to-50kb"}, {"label": "Compress Image to 200KB", "href": "/tools/compress-image-to-200kb"}, {"label": "Image Resizer", "href": "/tools/image-resizer"}],
  },

  "compress-image-to-200kb": {
    title: "Compress Image to 200KB Online (Free)",
    description:
      "Compress a photo to 200 KB or less and keep it sharp. JPG, PNG and WebP supported. Runs in your browser with no upload. Free and private.",
    h1: "Compress Image to 200KB Online",
    intro: [
      "A 200 KB limit gives you room for a clear photo or a readable document scan. This tool reduces your image to 200 KB or less, and keeps as much quality as that size allows.",
      "It all happens in your browser. Your image is not uploaded anywhere.",
    ],
    steps: [
      "Drop your JPG, PNG or WebP image onto the upload area, or click to choose a file.",
      "Wait a moment while the tool finds the best quality that fits under 200 KB.",
      "Check the file size and the preview. A green message means the file is under 200 KB.",
      "Click Download Image to save your JPG.",
    ],
    why: [
      "Best quality of our three size limits.",
      "Good for document scans and detailed pictures.",
      "No account, no watermark, no upload.",
      "Works on phone and computer.",
      "Matches the limit many portals actually set.",
      "Keeps the highest quality that still fits the limit.",
    ],
    guide: [
      {
        heading: "When 200 KB is the right choice",
        paragraphs: [
          "At 200 KB, text in a scanned document is usually still easy to read and faces stay clear. It is a good size for email attachments, online forms and website images that should load quickly.",
          "The result is always a JPG, and we count 1 KB as 1,000 bytes, so your file is under the limit whether a website counts in 1,000 or 1,024 bytes.",
        ],
      },
      {
        heading: "Other ways to make a file smaller",
        paragraphs: [
          "Reducing the width and height in pixels is the most effective way to shrink a big photo. Use the Image Resizer for that. For a smaller limit, try Compress Image to 100KB or Compress Image to 50KB.",
        ],
      },
      {
        heading: "When a portal asks for 200 KB",
        paragraphs: [
          "Two hundred kilobytes is a common ceiling for photo and document uploads on job, admission and exam portals — large enough for a readable scan, small enough for their storage. If your file is close to the line, aim a little under, around 185–195 KB, because some systems count file size slightly differently and reject files that look exactly at the limit.",
          "For scanned documents, the larger target is the better one: text stays readable. If even 200 KB makes your scan hard to read, the portal usually allows the document in parts — check its instructions before squeezing further.",
        ],
      },
    ],
    tips: [
      "If your file is already under 200 KB, you do not need to compress it.",
      "Screenshots with small text can look soft at low quality. Check the preview.",
      "Resize extra-large images first for a sharper result.",
      "Keep your original image as a backup.",
    ],
    faq: [
      [
        "Is 200 KB enough for a clear photo?",
        "Yes for most uses on screen. A photo of a few hundred pixels across looks good at this size. Very large pictures are made smaller to fit.",
      ],
      [
        "Can I compress a screenshot to 200 KB?",
        "Yes. The result is saved as a JPG, so very sharp text may look slightly softer. Check the preview before you download.",
      ],
      [
        "What format is the result?",
        "Always JPG. Transparent areas of a PNG or WebP image turn white.",
      ],
      [
        "How is this different from the Image Compressor?",
        "The Image Compressor lets you choose the quality yourself. This tool aims for a specific file size and picks the quality for you.",
      ],
      [
        "Can I compress an image to a different size, like 20KB, 40KB, 150KB or 300KB?",
        "Yes. Type your own size in the 'Or enter your own size (KB)' box on this page and the tool re-compresses your image to that exact limit. Portals and forms use many different limits — you are not stuck with only 200KB.",
      ],
      [
        "Should I aim for exactly 200 KB or a bit less?",
        "A bit less — around 190 KB — is safer. A few portals round differently or count extra data, and a file exactly at the limit is occasionally rejected.",
      ],
    ],
    related: ["compress-image-to-100kb", "image-compressor", "image-resizer"],
    seeAlso: [{"label": "Compress Image to 100KB", "href": "/tools/compress-image-to-100kb"}, {"label": "Image Compressor", "href": "/tools/image-compressor"}, {"label": "Image Resizer", "href": "/tools/image-resizer"}],
  },

  "kb-to-mb": {
    title: "KB to MB: Increase Image Size to 1MB Online (Free)",
    description:
      "Grow a small photo to 1 MB or more online, free. Pick 1 MB, 2 MB or 5 MB. In your browser, no upload, no sign-up.",
    h1: "KB to MB: Increase Image Size to 1MB Online",
    intro: [
      "Your photo, exactly the size you need — grow a small photo to 1 MB, 2 MB or 5 MB. Pick a size from the dropdown, download, done. Free, in your browser, nothing is uploaded.",
      "Some forms and websites ask for a photo of at least a certain size. This tool enlarges your image until it reaches at least the size you picked.",
      "It all happens in your browser. Your image is never uploaded anywhere.",
    ],
    steps: [
      "Drop your JPG, PNG or WebP image onto the upload area, or click to choose a file.",
      "Pick 1 MB, 2 MB or 5 MB from the dropdown, or type your own size.",
      "Wait while the tool enlarges your photo to reach the size.",
      "Check the size and the preview, then click Download Image to save your JPG.",
    ],
    why: [
      "A file of at least the size you picked, without guessing.",
      "Works for small photos that a form rejects for being too small.",
      "No account, no watermark, no upload.",
      "Works on phone and computer.",
    ],
    guide: [
      {
        heading: "How growing to 1 MB works",
        paragraphs: [
          "The tool saves your picture as a JPG at high quality and makes it larger in pixels, step by step, until the file reaches at least your target. For 1 MB we count 1 MB as 1,000 KB, so the file is at least 1 MB by either counting method.",
          "Enlarging adds file size, not detail. A small blurry photo will not become sharp — it will simply become a larger file that meets a size requirement. Check the preview before you download.",
        ],
      },
      {
        heading: "What if my photo is already bigger than the target?",
        paragraphs: [
          "Then the tool shrinks it to the target instead. Pick the size you need and the tool moves your photo to it in either direction — smaller files grow, larger files shrink.",
        ],
      },
    ],
    tips: [
      "If your file is already at least the size you need, you do not need this tool.",
      "Growing works best on clear, well-lit photos. Very small or blurry images stay soft when enlarged.",
      "Keep your original image as a backup.",
      "If a form also asks for exact dimensions, resize first with the Image Resizer, then grow the file here.",
    ],
    faq: [
      [
        "Will my photo become sharper at 1 MB?",
        "No. Enlarging increases the file size, not the detail. A photo that is blurry at 10 KB will still look soft at 1 MB — it will just meet the size requirement.",
      ],
      [
        "Can I grow a photo to a size other than 1 MB or 2 MB?",
        "Yes. Pick 5 MB from the dropdown, or type any size in KB in the custom box (1000 KB is 1 MB).",
      ],
      [
        "What format is the result?",
        "Always JPG, because JPG lets us control the exact file size. Transparent areas turn white.",
      ],
      [
        "Can I shrink a large photo with this tool?",
        "Yes. If your photo is already bigger than the size you pick, the tool shrinks it to that size instead.",
      ],
    ],
    related: ["compress-image-to-50kb", "image-compressor", "image-resizer"],
    seeAlso: [{"label": "Compress Image to 50KB", "href": "/tools/compress-image-to-50kb"}, {"label": "Image Compressor", "href": "/tools/image-compressor"}, {"label": "Image Resizer", "href": "/tools/image-resizer"}],
  },

  "image-resizer": {
    title: "Image Resizer: Resize Photos to Exact Size",
    description:
      "Resize any image to the exact width and height you need, or pick a social media preset. Works in your browser. Free, fast and private, no upload.",
    h1: "Free Image Resizer: Set the Exact Width and Height",
    intro: [
      "Forms, social media, online shops and school portals often ask for a specific image size. This tool lets you set the exact dimensions in pixels, then download the resized picture right away.",
      "Your image stays on your device. Nothing is uploaded.",
    ],
    steps: [
      "Upload your image by dropping it on the upload area or choosing a file.",
      "Enter a new width and height, or pick a quick preset such as Instagram Post or YouTube Thumbnail.",
      "Keep Lock aspect ratio ticked if you do not want the picture to look stretched.",
      "Check the result size, then download your resized image.",
    ],
    why: [
      "Exact pixel sizes for forms, ID photos and online stores.",
      "Quick presets for Instagram, YouTube, Facebook and LinkedIn.",
      "Aspect ratio lock keeps your picture from looking squashed.",
      "No account, no watermark, no upload.",
    ],
    guide: [
      {
        heading: "Resizing, compressing and cropping are different",
        paragraphs: [
          "Resizing changes the width and height in pixels. Compressing changes how much space the file takes. Cropping cuts away part of the picture. This tool resizes. It does not crop.",
          "For the smallest file, resize first and then compress with the Image Compressor, or use Compress Image to 100KB if a website gives you a size limit.",
        ],
      },
      {
        heading: "About the presets",
        paragraphs: [
          "A preset sets the exact width and height shown on the button. If your photo has a different shape, for example a tall phone photo and a square preset, the picture will be stretched to fit. For the best result, crop the photo to the right shape first, or type one side yourself with Lock aspect ratio ticked.",
        ],
      },
    ],
    tips: [
      "Making an image smaller usually looks fine. Making it much larger can make it look blurry.",
      "Type only the width with Lock aspect ratio ticked, and the height follows automatically.",
      "If the file is still too big after resizing, run it through the Image Compressor.",
      "Check the exact size a website asks for before you resize.",
    ],
    faq: [
      [
        "What is the difference between resizing and compressing?",
        "Resizing changes the dimensions (width and height in pixels). Compressing reduces the file size. For the smallest result, resize first and then compress.",
      ],
      [
        "Can I keep the original proportions?",
        "Yes. Keep Lock aspect ratio ticked and the other value updates automatically when you change width or height.",
      ],
      [
        "Why does my picture look stretched after using a preset?",
        "Presets set an exact width and height. If your photo has a different shape, it is stretched to match. Crop the photo first, or enter one value with Lock aspect ratio ticked.",
      ],
      [
        "Does the resizer change the file format?",
        "No. A JPG stays a JPG and a WebP stays a WebP. Other images, such as PNG files, are saved as PNG. Use a converter if you want a different format.",
      ],
      [
        "How do I reduce pixels of an image (picture pixel reducer)?",
        "This resizer is a picture pixel reducer: enter a smaller width and height, keep Lock aspect ratio ticked so the picture does not stretch, and download. Reducing pixels also makes the file size much smaller.",
      ],
      [
        "Will reducing pixels make my photo blurry?",
        "Making an image smaller usually looks fine. Making it much larger can look blurry. If you only need a smaller file — not smaller pixels — use the Image Compressor instead, which keeps the dimensions.",
      ],
    ],
    related: ["image-compressor", "compress-image-to-100kb", "png-to-jpg"],
    seeAlso: [{"label": "Image Compressor", "href": "/tools/image-compressor"}, {"label": "Compress Image to 100KB", "href": "/tools/compress-image-to-100kb"}, {"label": "PNG to JPG", "href": "/tools/png-to-jpg"}],
  },

  "jpg-to-png": {
    title: "JPG to PNG Converter: Free, No Upload",
    description:
      "Convert JPG images to PNG instantly in your browser. Free, private and simple. No sign-up, no upload and no software to install.",
    h1: "Free JPG to PNG Converter",
    intro: [
      "Need a PNG version of your JPG image? Add your photo and download it as a PNG in a moment. The conversion runs in your browser, so your picture stays private.",
    ],
    steps: [
      "Drop your JPG image onto the upload area, or click to choose a file.",
      "Wait a moment while it converts.",
      "Check the file size, then download your PNG.",
    ],
    why: [
      "PNG keeps every pixel exactly as it is, with no further quality loss.",
      "A good choice for logos, icons, screenshots and editing.",
      "No account, no watermark.",
      "A lossless copy for editing and reuse.",
      "The sharp format for screenshots, logos and text.",
    ],
    guide: [
      {
        heading: "JPG vs PNG: which format should you use?",
        paragraphs: [
          "JPG is lossy and made for photographs. It gives small files, but each time you save it again it can lose a little detail. PNG is lossless, so it keeps the image exactly as it is, and it supports transparency. The trade-off is that PNG files are usually larger, especially for photos.",
          "Choose PNG when you will edit the picture further, or when you need sharp edges, such as in logos, diagrams and screenshots. Choose JPG when you only need a small photo to share.",
        ],
      },
      {
        heading: "What converting does not do",
        paragraphs: [
          "Converting a JPG to PNG does not add back detail the JPG already lost, and it does not create a transparent background. The picture will look the same, in a format that does not lose more quality when saved again.",
        ],
      },
      {
        heading: "When a JPG should become a PNG",
        paragraphs: [
          "Converting to PNG does not restore detail the JPG already lost — nothing can. What it does is stop any further loss: from the PNG onwards, every edit and save keeps the pixels exactly as they are, which matters if you will crop, annotate or reuse the image several times.",
          "PNG is also the better home for anything with sharp edges — screenshots, diagrams, logos and text — where JPG tends to add a faint fuzz. Expect a larger file; that is the price of keeping every pixel.",
        ],
      },
    ],
    tips: [
      "PNG files are often larger than JPG files, especially for photos.",
      "Need a smaller file instead? Try the Image Compressor or JPG to WebP.",
      "Keep your original JPG if you only need a small photo to share.",
    ],
    faq: [
      [
        "Will the quality improve after converting to PNG?",
        "No. The image will look the same, but it will not be restored to a higher quality. PNG simply avoids losing more detail.",
      ],
      [
        "Why is my PNG bigger than my JPG?",
        "PNG stores image data without lossy compression, so the files are often larger, especially for photographs.",
      ],
      [
        "Will the background become transparent?",
        "No. A JPG has no transparency, so the PNG keeps the same solid background. Removing a background needs a different kind of tool.",
      ],
      [
        "Should I use JPG to PNG for photos or for graphics?",
        "Use PNG for graphics, logos, screenshots and images with sharp text or flat colours, where lossless quality matters. For photos, JPG or WebP usually gives a much smaller file with no visible difference.",
      ],
      [
        "Can I convert a JPG with a white background to a transparent PNG?",
        "No — converting does not remove the background. The white background stays white. You need a background-removal tool first, then save the result as PNG to keep transparency.",
      ],
      [
        "How do I convert JPG to PNG without losing quality?",
        "Convert with this tool — it does not re-compress the image, so it does not lose more quality. Note: it cannot restore detail the JPG already lost. For best results, convert from the sharpest JPG you have, and do not convert the same file back and forth between JPG and PNG.",
      ],
      [
        "Does converting JPG to PNG improve the quality?",
        "No — and any tool that promises that is misleading you. The conversion preserves the quality exactly as it is and prevents further loss in future edits, but it cannot bring back detail the JPG discarded.",
      ],
    ],
    related: ["png-to-jpg", "jpg-to-webp", "image-compressor"],
    seeAlso: [{"label": "PNG to JPG", "href": "/tools/png-to-jpg"}, {"label": "JPG to WebP", "href": "/tools/jpg-to-webp"}, {"label": "Image Compressor", "href": "/tools/image-compressor"}],
  },

  "png-to-jpg": {
    title: "PNG to JPG Converter: Free and Private",
    description:
      "Convert PNG images to JPG in seconds, right in your browser. Get smaller files for easy sharing. Free, no upload, no sign-up.",
    h1: "Free PNG to JPG Converter",
    intro: [
      "PNG files can be large, and some websites and forms only accept JPG. This tool converts your PNG to a JPG so it is smaller and easier to share. Your image never leaves your device.",
    ],
    steps: [
      "Drop your PNG image onto the upload area, or click to choose a file.",
      "Adjust the quality setting if you want a smaller file, and check the preview.",
      "Check the file size, then download the JPG.",
    ],
    why: [
      "JPG files are usually much smaller than PNG files, especially for photos.",
      "Accepted almost everywhere: forms, email and social media.",
      "No account, no watermark.",
      "Much smaller files for email, forms and sharing.",
      "Photos look the same at normal viewing sizes.",
    ],
    guide: [
      {
        heading: "When to convert PNG to JPG",
        paragraphs: [
          "PNG is great for logos, icons and screenshots, but for photographs it creates big files. JPG uses lossy compression that is designed for photos, so a converted picture is usually a fraction of the size. That makes it easier to email, upload to forms and share in messaging apps.",
        ],
      },
      {
        heading: "What happens to transparency",
        paragraphs: [
          "JPG cannot store transparency. Transparent parts of your PNG are filled with white. If you need the transparent version later, keep your original PNG.",
        ],
      },
      {
        heading: "What happens to transparent parts",
        paragraphs: [
          "JPG has no transparency. If your PNG has a transparent background — common with logos and stickers — those areas are filled with white in the JPG. For a logo that will sit on a coloured background, keep the PNG instead; for a photo, there is nothing to lose.",
          "The size saving can be dramatic on photos and screenshots with many colours, because JPG discards detail the eye barely notices. Graphics with flat colours and sharp text edges are the opposite case: PNG keeps them crisp and often smaller, so check both if size matters.",
        ],
      },
    ],
    tips: [
      "Lower the quality setting for a smaller file and check the preview.",
      "Keep your original PNG if you may need the transparent version again.",
      "If a website sets a size limit, try Compress Image to 100KB.",
    ],
    faq: [
      [
        "What happens to transparent parts of my PNG?",
        "They become white, because JPG cannot store transparency.",
      ],
      [
        "Will my file get smaller?",
        "Usually yes, particularly for photos. The new file size is shown before you download.",
      ],
      [
        "Can I choose the JPG quality?",
        "Yes. Use the quality slider. Lower values make smaller files, and the preview shows how the result looks.",
      ],
      [
        "Can I convert a PNG with transparency to JPG without a white background?",
        "No — JPG has no transparency channel, so transparent areas always become white. If you need to keep transparency, use PNG to WebP instead.",
      ],
      [
        "Is PNG to JPG good for uploading photos to forms?",
        "Yes — most forms, portals and job sites accept JPG and have small size limits. Convert to JPG, then use Compress Image to 50KB or 100KB if the file is still too large.",
      ],
      [
        "Will my logo's transparent background turn white?",
        "Yes — JPG cannot store transparency, so transparent pixels become white. If you need the transparency, keep the file as PNG or convert it to WebP instead.",
      ],
    ],
    related: ["jpg-to-png", "png-to-webp", "compress-image-to-100kb"],
    seeAlso: [{"label": "JPG to PNG", "href": "/tools/jpg-to-png"}, {"label": "PNG to WebP", "href": "/tools/png-to-webp"}, {"label": "Compress Image to 100KB", "href": "/tools/compress-image-to-100kb"}],
  },

  "webp-to-jpg": {
    title: "WebP to JPG Converter: Free and Private",
    description:
      "Convert WebP images to JPG online in your browser. Open and share WebP pictures anywhere. Free, private, no upload and no sign-up.",
    h1: "Free WebP to JPG Converter",
    intro: [
      "Saved a picture from a website and ended up with a .webp file that your phone, editor or form will not open? This tool turns your WebP into a JPG that works almost everywhere.",
      "The conversion runs in your browser, so your image is never uploaded.",
    ],
    steps: [
      "Drop your WebP image onto the upload area, or click to choose a file.",
      "Adjust the quality setting if you want, and check the preview.",
      "Check the file size, then download your JPG.",
    ],
    why: [
      "JPG opens in practically every app, device and website form.",
      "Control the quality and file size with one slider.",
      "No account, no watermark, no upload.",
      "JPG opens everywhere — every phone, app and portal.",
      "The fix when a WebP will not open or upload.",
    ],
    guide: [
      {
        heading: "Why you end up with WebP files",
        paragraphs: [
          "WebP is an image format created for the web. Many websites serve WebP because the files are small, so when you save a picture from a page you may get a .webp file. Current browsers open WebP without trouble, but some older programs, document editors and upload forms still only accept JPG or PNG.",
        ],
      },
      {
        heading: "Things to know before converting",
        paragraphs: [
          "JPG has no transparency, so transparent areas in a WebP image become white. If you need to keep transparency, use WebP to PNG instead.",
          "If your WebP is animated, only the first frame is converted.",
        ],
      },
      {
        heading: "Sharing WebP photos with everyone",
        paragraphs: [
          "Most photos saved from the web today are WebP, which is efficient but still trips up older phones, some office software and a few upload forms. JPG is the universal fallback: nothing modern refuses it.",
          "If your WebP has a transparent background, note that JPG fills transparency with white. For plain photos there is no visible difference — just a file that works everywhere.",
        ],
      },
    ],
    tips: [
      "Use WebP to PNG if your image has a transparent background.",
      "Keep the original WebP if you want the smallest possible file for a website.",
      "Lower the quality for a smaller JPG, and check the preview.",
    ],
    faq: [
      [
        "Why can't I open a WebP file?",
        "Some older programs and websites do not support WebP. Converting the file to JPG makes it work almost everywhere.",
      ],
      [
        "What happens to transparent areas?",
        "They become white, because JPG cannot store transparency. Use WebP to PNG to keep them.",
      ],
      [
        "Does it convert animated WebP?",
        "Only the first frame is converted into a still JPG.",
      ],
      [
        "Why does WhatsApp or my form not accept my WebP photo?",
        "Many forms, chat apps and older sites only accept JPG or PNG. Converting to JPG fixes the upload without changing how the photo looks.",
      ],
      [
        "Will converting WebP to JPG make the file smaller?",
        "Usually it makes the file larger, because WebP compresses better than JPG. Convert for compatibility, not for size — if you need a smaller file, compress the JPG afterwards.",
      ],
      [
        "How do I convert WebP para JPG (WebP to JPG in Spanish)?",
        "Same tool — subir tu imagen WebP, esperar un momento y descargar el JPG. WebP para JPG means converting a WebP file to a JPG file so it opens in more apps and forms. This page does that in your browser, free and private.",
      ],
      [
        "Can I convert WebP to JXL here?",
        "Not yet. JXL (JPEG XL) is a newer format that most phones, editors and forms do not support yet, so converting to JXL would make the file harder to open. For compatibility today, convert WebP to JPG or WebP to PNG. See our guide on WebP to JXL for when JXL might make sense.",
      ],
      [
        "Why do photos I save from the internet come as WebP?",
        "Websites serve WebP because it is smaller at the same quality, so pages load faster. Your browser saves what the site served — converting to JPG here gives you the universally compatible copy.",
      ],
    ],
    related: ["webp-to-png", "jpg-to-pdf", "image-compressor"],
    seeAlso: [{"label": "WebP to PNG", "href": "/tools/webp-to-png"}, {"label": "JPG to PDF", "href": "/tools/jpg-to-pdf"}, {"label": "Image Compressor", "href": "/tools/image-compressor"}],
  },

  "webp-to-png": {
    title: "WebP to PNG Converter: Free Online",
    description:
      "Convert WebP images to PNG in your browser and keep transparency. Free, private and quick. No upload, no sign-up and no software.",
    h1: "Free WebP to PNG Converter",
    intro: [
      "Need a PNG from a WebP file? This tool converts it in your browser and keeps any transparent areas, which makes it a good choice for logos, icons and pictures you want to edit.",
      "Your image stays on your device. Nothing is uploaded.",
    ],
    steps: [
      "Drop your WebP image onto the upload area, or click to choose a file.",
      "Wait a moment while it converts.",
      "Check the file size, then download your PNG.",
    ],
    why: [
      "Keeps transparent backgrounds.",
      "PNG works in almost every editor and app.",
      "No account, no watermark, no upload.",
      "Made for the modern web: most images saved from browsers today arrive as WebP.",
      "No software to install and no upload — the conversion happens on your device.",
    ],
    guide: [
      {
        heading: "WebP to PNG or WebP to JPG?",
        paragraphs: [
          "Choose PNG when your image has a transparent background, or when you want to keep it sharp for editing. Choose JPG when it is a photo and you want a smaller file. PNG files made from photos are often much larger than the WebP you started with.",
        ],
      },
      {
        heading: "Good to know",
        paragraphs: [
          "If your WebP is animated, only the first frame is converted. Converting to PNG does not restore detail lost if the WebP was saved with lossy compression.",
        ],
      },
      {
        heading: "Where PNG works and WebP does not",
        paragraphs: [
          "Plenty of everyday software still refuses WebP: older versions of Word and Office, some printers and photo kiosks, certain exam and job portals, and a long tail of apps that were never updated. PNG is accepted practically everywhere, which makes this conversion the safe fix when a file will not open or an upload form rejects your picture.",
          "Designers also prefer PNG as a working format: it is lossless, so you can edit, save and re-open the file many times without the quality slowly degrading the way repeated JPG saves do.",
        ],
      },
    ],
    tips: [
      "Expect the PNG to be larger than the WebP, especially for photos.",
      "Use WebP to JPG instead if you only need a small photo to share.",
      "Keep the original WebP as a backup.",
    ],
    faq: [
      [
        "Does the PNG keep transparency?",
        "Yes. Transparent areas of your WebP stay transparent in the PNG.",
      ],
      [
        "Why is the PNG bigger than my WebP?",
        "WebP is designed to make small files, while PNG stores pixels without lossy compression. For photos the difference can be large.",
      ],
      [
        "Does it convert animated WebP?",
        "Only the first frame is converted into a still PNG.",
      ],
      [
        "When should I choose WebP to PNG instead of WebP to JPG?",
        "Choose PNG when you need transparency or lossless quality — for example logos, icons and graphics with sharp edges. Choose JPG when the image is a photo and you want the smallest compatible file.",
      ],
      [
        "Can I convert a WebP screenshot to PNG without losing sharp text?",
        "Yes — PNG is lossless, so text and sharp edges stay crisp. The file will be larger than the WebP, but the quality will not drop further.",
      ],
      [
        "A portal only accepts PNG but my download is WebP — what do I do?",
        "Convert it here and upload the PNG. The conversion keeps the image identical, including any transparency, so the portal gets exactly the picture you intended.",
      ],
    ],
    related: ["webp-to-jpg", "png-to-jpg", "image-resizer"],
    seeAlso: [{"label": "WebP to JPG", "href": "/tools/webp-to-jpg"}, {"label": "PNG to JPG", "href": "/tools/png-to-jpg"}, {"label": "Image Resizer", "href": "/tools/image-resizer"}],
  },

  "jpg-to-webp": {
    title: "JPG to WebP Converter: Smaller Images",
    description:
      "Convert JPG to WebP online for smaller image files and faster websites. Runs in your browser. Free, private, no upload and no sign-up.",
    h1: "Free JPG to WebP Converter",
    intro: [
      "WebP is a modern image format made for the web. It often gives smaller files than JPG at similar quality, which helps pages load faster. Convert your JPG to WebP here in a few clicks. Your image stays in your browser.",
    ],
    steps: [
      "Drop your JPG image onto the upload area, or click to choose a file.",
      "Adjust the quality setting if needed and check the preview.",
      "Check the file size, then download the WebP file.",
    ],
    why: [
      "Smaller files that load faster on websites.",
      "Good quality for photos.",
      "Supported by all modern browsers.",
      "Slimmer photos for websites and blogs.",
      "Keeps photo quality at a smaller size.",
    ],
    guide: [
      {
        heading: "Why use WebP instead of JPG?",
        paragraphs: [
          "Google, who created WebP, reports that lossy WebP images are about 25-34% smaller than comparable JPG images at the same visual quality. Smaller images load faster, which gives visitors a better experience and helps your pages perform well in search.",
        ],
      },
      {
        heading: "Before you switch",
        paragraphs: [
          "All current browsers show WebP, but a few older apps and upload forms still only accept JPG. Keep your JPG as a backup, and use WebP to JPG whenever you need to go back.",
          "Creating a WebP file needs a browser that can export WebP. Current Chrome, Edge and Firefox can. If your browser cannot, the tool shows a message instead of a broken file.",
        ],
      },
      {
        heading: "Converting photos for a faster website",
        paragraphs: [
          "Product photos, blog images and gallery pictures are usually the heaviest part of a page. Converting them to WebP commonly trims a fifth to a third of the file size at the same dimensions and near-identical quality, which is real speed on mobile connections.",
          "Always keep your original JPGs as the master copies. If you ever need the photo for print, or for a tool that does not accept WebP, the original is still there.",
        ],
      },
    ],
    tips: [
      "Compare the file size shown with your original JPG before you download.",
      "Keep your JPG as a backup, since a few older apps cannot open WebP.",
      "Resize very large photos first for an even smaller result.",
    ],
    faq: [
      [
        "What is WebP?",
        "WebP is a modern image format designed to keep files small while still looking good on websites.",
      ],
      [
        "Will every app open WebP files?",
        "Most current browsers and apps do. Some older software may not, so keep your JPG as a backup.",
      ],
      [
        "Why does it say my browser can't create that format?",
        "Some browsers, especially older versions of Safari, cannot create WebP files. Try a current version of Chrome, Edge or Firefox.",
      ],
      [
        "How much smaller is WebP than JPG?",
        "It depends on the photo, but WebP is typically 25–35% smaller than JPG at the same visual quality. The tool shows the new file size before you download, so you can compare.",
      ],
      [
        "Should I replace all my JPGs with WebP on my website?",
        "For web images, yes — WebP loads faster and most modern browsers support it. Keep a JPG backup for older software, and use PNG or WebP (not JPG) when you need transparency.",
      ],
      [
        "Do all browsers show WebP images now?",
        "Yes — Chrome, Edge, Firefox, Safari and Opera all display WebP today. Only very old browsers from many years ago cannot.",
      ],
    ],
    related: ["png-to-webp", "webp-to-jpg", "image-compressor"],
    seeAlso: [{"label": "PNG to WebP", "href": "/tools/png-to-webp"}, {"label": "WebP to JPG", "href": "/tools/webp-to-jpg"}, {"label": "Image Compressor", "href": "/tools/image-compressor"}],
  },

  "png-to-webp": {
    title: "PNG to WebP Converter: Free Online",
    description:
      "Convert PNG images to WebP for faster, lighter websites. Free, private and quick. Runs in your browser with no upload or sign-up.",
    h1: "Free PNG to WebP Converter",
    intro: [
      "Large PNG files slow down websites. WebP gives you a lighter file that is made for the web. Convert your PNG to WebP here, right in your browser, with no upload.",
    ],
    steps: [
      "Drop your PNG image onto the upload area, or click to choose a file.",
      "Adjust the quality setting if needed and check the preview.",
      "Check the file size, then download your WebP image.",
    ],
    why: [
      "WebP files are often much smaller than PNG files.",
      "Faster page loading for your website.",
      "WebP can keep transparency, so logos and icons can stay transparent.",
      "Smaller files that still keep transparency.",
      "Faster-loading pages for your website or blog.",
    ],
    guide: [
      {
        heading: "Why convert PNG to WebP?",
        paragraphs: [
          "PNG files keep every pixel, but they can be heavy, especially for photos and large graphics. WebP can store the same kind of picture, including transparency, in a much smaller file. Google reports that lossless WebP images are about 26% smaller than PNG images, and lossy WebP gives even smaller files.",
        ],
      },
      {
        heading: "Things to check",
        paragraphs: [
          "This tool saves a lossy WebP using the quality slider. Look at the preview, especially around text and sharp edges, before you download. Creating WebP needs a browser that can export it, such as current Chrome, Edge or Firefox.",
        ],
      },
      {
        heading: "Why websites switched to WebP",
        paragraphs: [
          "WebP was built for the web: at the same visual quality it is commonly a quarter to a third smaller than PNG, which means pages load faster and visitors on slow connections wait less. Every modern browser, and website builders such as WordPress, support it today.",
          "Keep the PNG when the file is going to print, into a workflow that must stay lossless end to end, or to a portal that only lists PNG. For anything displayed on a screen, WebP is usually the better delivery format.",
        ],
      },
    ],
    tips: [
      "Keep your original PNG as the master copy.",
      "Check the preview to make sure edges and text still look sharp.",
      "Resize large images first for an even smaller file.",
    ],
    faq: [
      [
        "Does WebP support transparency?",
        "Yes. Transparent areas of your PNG can stay transparent in the WebP file.",
      ],
      [
        "Why convert PNG to WebP?",
        "For smaller files and faster page loading on websites.",
      ],
      [
        "Why does it say my browser can't create that format?",
        "Some browsers, especially older versions of Safari, cannot create WebP files. Try a current version of Chrome, Edge or Firefox.",
      ],
      [
        "Will my transparent PNG stay transparent after converting to WebP?",
        "Yes — WebP supports transparency, so transparent areas stay transparent. This is one of the main reasons to choose WebP over JPG.",
      ],
      [
        "Is PNG to WebP better than PNG to JPG for website images?",
        "Yes, in most cases. WebP keeps transparency like PNG but makes much smaller files, so pages load faster. Use JPG only when the site or app does not accept WebP.",
      ],
      [
        "Will the WebP work on my WordPress site?",
        "Yes — WordPress has supported WebP uploads since version 5.8, and all modern browsers display it. If a very old theme shows a blank anywhere, use the PNG for that one spot.",
      ],
    ],
    related: ["jpg-to-webp", "webp-to-png", "image-compressor"],
    seeAlso: [{"label": "JPG to WebP", "href": "/tools/jpg-to-webp"}, {"label": "WebP to PNG", "href": "/tools/webp-to-png"}, {"label": "Image Compressor", "href": "/tools/image-compressor"}],
  },

  "jpg-to-pdf": {
    title: "JPG to PDF Converter: Free and Private",
    description:
      "Convert JPG images to a PDF online. Combine several pictures into one file, set the order and page size. Free, private, no upload.",
    h1: "Free JPG to PDF Converter",
    intro: [
      "Turn one photo or a whole set of pictures into a single PDF. It is handy for scanned documents, receipts, certificates and photo albums that you need to send as one file.",
      "The PDF is created in your browser, so your images are never uploaded.",
    ],
    steps: [
      "Drop your images onto the upload area, or click to choose them. You can add up to 30.",
      "Use the arrow buttons to put the pages in the right order, or remove any you do not need.",
      "Choose a page size: A4 with margins, or the same size as each image.",
      "Click Download PDF to save your file.",
    ],
    why: [
      "Combine many JPG images into one PDF.",
      "Choose the page order and page size.",
      "Works with JPG pictures. For PNG, use PNG to PDF.",
      "No account, no watermark, no upload.",
      "One tidy file instead of many loose photos.",
      "Easy to email, print and upload to portals.",
    ],
    guide: [
      {
        heading: "How the PDF is made",
        paragraphs: [
          "Each image becomes one page. On A4 pages, the picture is centered and scaled to fit inside a 10 mm margin, and the page turns sideways automatically for wide images. With the same-size option, each page matches its image exactly, with no margin.",
          "To keep the PDF a sensible size, each picture is limited to 3,000 pixels on its longest side and saved inside the PDF as a high-quality JPG. Transparent areas become white.",
        ],
      },
      {
        heading: "Keep the PDF small",
        paragraphs: [
          "The PDF is roughly as big as the pictures inside it. If you need a smaller PDF for an email or upload form, compress or resize the images first with the Image Compressor or Image Resizer, then combine them here.",
          "The pages are pictures, not editable text. The tool does not read the text in your images, so you cannot select or search it in the PDF.",
        ],
      },
      {
        heading: "Making a clean document from photos",
        paragraphs: [
          "Each JPG becomes a page of the PDF, in the order you add them, so a set of phone photos of a form, assignment or document turns into one file you can email or upload. Photograph pages straight-on in good light and crop away the table edge first — the PDF will look like a scan.",
          "If the finished PDF is too large for a portal limit, compress the JPGs first with the Image Compressor, then build the PDF again. The pages will be a little softer, but the file much smaller.",
        ],
      },
    ],
    tips: [
      "Photograph documents in good light and straight from above for the cleanest pages.",
      "Check the order of the list before you download, as it is the page order.",
      "Compress large photos first if your PDF must stay under a size limit.",
      "Choose the same-size option for posters or screenshots, and A4 for documents you will print.",
    ],
    faq: [
      [
        "Can I combine several images into one PDF?",
        "Yes. Add up to 30 images, put them in order with the arrow buttons and download one PDF with one page per image.",
      ],
      [
        "Does it work with PNG images?",
        "No — this tool takes JPG images only. For PNG images, use PNG to PDF. Transparent areas in JPG files do not exist, so there is nothing to fill.",
      ],
      [
        "Can I search or copy the text in my PDF?",
        "No. Each page is a picture, so the text cannot be selected or searched. The tool does not do text recognition.",
      ],
      [
        "Why is my PDF large?",
        "The PDF contains your pictures at high quality. Compress or resize the images first to make it smaller.",
      ],
      [
        "Should I compress the photos before making the PDF?",
        "Only if the PDF needs to meet a size limit. For normal email and printing, keep the photos as they are so the pages stay sharp.",
      ],
    ],
    related: ["image-compressor", "image-resizer", "text-to-pdf"],
    seeAlso: [{"label": "Image Compressor", "href": "/tools/image-compressor"}, {"label": "Image Resizer", "href": "/tools/image-resizer"}, {"label": "Text to PDF", "href": "/tools/text-to-pdf"}],
  },

  "pixel-reducer": {
    title: "Pixel Reducer: Reduce Pixels of an Image Online",
    description:
      "Reduce pixels of an image with a free pixel reducer. Make photos smaller in pixels and file size, in your browser. No upload, no sign-up.",
    h1: "Free Pixel Reducer: Make Your Image Smaller in Pixels",
    intro: [
      "A picture pixel reducer makes an image smaller in pixels — for example, from 4000×3000 to 1000×750. Smaller pixels usually mean a much smaller file size too.",
      "Your image stays on your device. Nothing is uploaded.",
    ],
    steps: [
      "Upload your image by dropping it on the upload area or choosing a file.",
      "Enter a smaller width and height, keeping Lock aspect ratio ticked so the picture does not stretch.",
      "Check the preview and the new pixel size.",
      "Download your resized image. If the file is still too big, run it through the Image Compressor.",
    ],
    why: [
      "Smaller pixels for forms, websites and chat apps.",
      "Much smaller file size without cropping.",
      "Aspect ratio lock keeps your picture from stretching.",
      "No account, no watermark, no upload.",
      "Smaller dimensions for profile pictures, thumbnails and web use.",
      "A lighter file as a side effect — without touching quality settings.",
    ],
    guide: [
      {
        heading: "Pixels vs file size",
        paragraphs: [
          "Pixels are the width and height of the picture. File size is how much space it takes. Reducing pixels usually makes the file size much smaller too, because there is less picture to store.",
          "If a website asks for exact dimensions, you need to reduce pixels. If it only asks for a file size, you may only need to compress — see How to Compress an Image Without Losing Quality.",
        ],
      },
      {
        heading: "How to avoid a stretched photo",
        paragraphs: [
          "Keep Lock aspect ratio ticked so the other value updates automatically. If you need an exact stretched size, untick the lock — but check the preview first, because stretching can look distorted.",
        ],
      },
      {
        heading: "Pixels are not the same as file size",
        paragraphs: [
          "Pixel size is the width and height of the image — how many dots it is made of. File size (KB) is how much space those dots take to store, which also depends on the format and compression. Reducing pixels shrinks the dimensions and, as a side effect, the file — but it is the dimensions you are really choosing.",
          "Reduce pixels when a site asks for an exact size, like 600×600 for a profile photo. Use the Image Compressor instead when the dimensions are right but the KB is too big — compressing keeps every pixel and only squeezes the storage.",
        ],
      },
    ],
    tips: [
      "Making an image smaller usually looks fine. Making it much larger can make it look blurry.",
      "Type only the width with Lock aspect ratio ticked, and the height follows automatically.",
      "If the file is still too big after reducing pixels, run it through the Image Compressor.",
      "Keep your original file in case you need a larger version later.",
    ],
    faq: [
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
        "No. Reducing pixels shrinks the whole picture. Cropping cuts away part of the picture. This tool reduces pixels, it does not crop.",
      ],
      [
        "Does the pixel reducer change the file format?",
        "No. A JPG stays a JPG and a WebP stays a WebP. Other images, such as PNG files, are saved as PNG. Use a converter if you want a different format.",
      ],
      [
        "Is reducing pixels the same as compressing?",
        "No. Reducing pixels makes the image smaller in width and height. Compressing keeps the same dimensions and only makes the file lighter. Portals often require one or the other — check which limit you are hitting.",
      ],
    ],
    related: ["image-resizer", "image-compressor", "compress-image-to-100kb"],
    seeAlso: [{"label": "Image Resizer", "href": "/tools/image-resizer"}, {"label": "Image Compressor", "href": "/tools/image-compressor"}, {"label": "Compress Image to 100KB", "href": "/tools/compress-image-to-100kb"}],
  },

  "passport-photo-maker": {
    title: "Passport Photo Maker Online Free (Pakistan)",
    description:
      "Passport photo maker online free, no login: 35x45mm and 2x2 inch sizes, exact pixels, print sheet included. Crop and download — no upload, fully private.",
    h1: "Free Passport Photo Maker: Make Passport Size Photo Online",
    intro: [
      "Need a passport photo online? This passport photo maker online free lets you create passport size photo online free — for Pakistan passport, CNIC, US visa and other documents. Upload your photo, choose your size, and download a print-ready JPG in seconds.",
      "It works as a passport image maker, passport image resizer and passport image converter in one place: it sets the exact size in mm, inches, pixels and cm, and saves a JPG you can use for online forms and printing.",
      "Everything happens in your browser. Your photo is never uploaded to a server — no login, no sign-up, no watermark.",
    ],
    steps: [
      "Upload your photo by dropping it on the upload area or choosing a file.",
      "Choose your document size: Pakistan Passport (35x45mm), Pakistan CNIC (35x45mm), or US Visa (2x2 inch).",
      "Crop your photo: drag the box to frame your face, drag the corner to resize it.",
      "Preview the cropped photo and check that your face is centred, with head and shoulders visible.",
      "Click Download Photo to save your JPG. For a white background, take your photo in front of a plain white wall.",
    ],
    why: [
      "Common sizes: Pakistan Passport 35x45mm, Pakistan CNIC 35x45mm, US Visa 2x2 inch (51x51mm).",
      "Works best with a plain background — take your photo in front of a plain white wall for a clean, official look.",
      "Passport photo maker online free without login — no account, no watermark, no upload, your photo stays on your device.",
      "Works on mobile and computer — create a passport photo in mobile without any app.",
      "Print sheet included: download a 4x6 inch sheet with copies of your photo, ready to print at any photo studio.",
    ],
    guide: [
      {
        heading: "Pakistan passport photo size in Pakistan — mm, inches, pixels, cm",
        paragraphs: [
          "Pakistan passport photo size is 35mm wide x 45mm high (35x45mm). That is about 1.38 x 1.77 inches, about 3.5 x 4.5 cm, and about 413 x 531 pixels at 300 DPI. The ratio is about 7:9. The photo must show your full face, front view, with a plain white background.",
          "If a form asks for passport photo size in pixels, use 413 x 531 pixels at 300 DPI. If it asks for passport photo size in inches in Pakistan, use 1.38 x 1.77 inches. Always re-check the official NADRA / passport office rules before you submit, because requirements can change.",
        ],
      },
      {
        heading: "US visa photo size — 2x2 inch",
        paragraphs: [
          "US visa photo size is 2x2 inch (51 x 51mm, 5.1 x 5.1 cm, about 600 x 600 pixels at 300 DPI). It is square, with a plain white background, full face and front view. To make a 2x2 picture online, choose US Visa (2x2 inch) in this tool, preview the crop, and download the JPG.",
          "2x2 passport photo online free is also used for other documents that ask for a square 2x2 photo. Always check the exact rules of the office or embassy you are applying to.",
        ],
      },
      {
        heading: "Passport image size — resizer and converter",
        paragraphs: [
          "Passport image size means the width and height your photo must be in pixels, inches or mm. This tool works as a passport image resizer: it crops and resizes your photo to the size you choose, such as 35x45mm or 2x2 inch, and as a passport image converter: it saves the result as a JPG you can upload to forms.",
          "If a form asks for passport image size in pixels, use 413 x 531 pixels for Pakistan passport (35x45mm) and 600 x 600 pixels for US visa (2x2 inch) at 300 DPI. If the file is too large after making the photo, use Compress Image to 100KB or Compress Image to 50KB.",
        ],
      },
      {
        heading: "How to create a passport photo in mobile",
        paragraphs: [
          "Open this page on your phone, upload a clear photo taken in bright daylight in front of a plain white wall, choose Pakistan Passport 35x45mm or US Visa 2x2 inch, preview the crop, and download the JPG. No app install and no login is needed.",
          "Keep your phone at eye level, about 1 metre away, face straight, eyes open, mouth closed. Do not use filters, beauty mode or heavy editing, and do not wear sunglasses or a hat unless for religious reasons.",
        ],
      },
      {
        heading: "How to take a good passport photo at home",
        paragraphs: [
          "Stand in front of a plain white wall in bright, even daylight. Keep your face straight, eyes open, mouth closed, and do not wear sunglasses or a hat (unless for religious reasons). Keep the camera at eye level, about 1 metre away.",
          "This tool crops and sizes your photo, but it cannot fix a blurry, dark, or tilted photo. Take a clear, sharp photo first for the best result. It also does not remove a busy background — a plain white wall gives a white background.",
        ],
      },
      {
        heading: "Passport photo size in pixels — full table (300 and 600 DPI)",
        paragraphs: [
          "If a form or portal asks for passport photo size in pixels, use these numbers. Pakistan passport and CNIC photos are 35x45mm: that is 413 x 531 pixels at 300 DPI, or 827 x 1063 pixels at 600 DPI for extra-sharp printing. US visa photos are 2x2 inch: 600 x 600 pixels at 300 DPI, or 1200 x 1200 pixels at 600 DPI.",
          "For online passport applications in Pakistan, the application portal commonly asks for a digital photo of 350 x 467 pixels. Portal requirements can change, so always check the exact size on the portal before you apply. And if your finished photo file is too large for an upload limit, compress it with Compress Image to 100KB or Compress Image to 50KB after making it here.",
        ],
      },
    ],
    tips: [
      "Use a plain white background — a white wall works best. This tool does not remove or replace a busy background.",
      "Keep your face in the centre, with head and shoulders visible.",
      "Do not use filters, beauty mode, or heavy editing.",
      "If a form asks for a small file size, make the photo here first, then run it through Compress Image to 100KB or 50KB.",
      "Print on matte photo paper for official submissions.",
    ],
    faq: [
      [
        "What is the passport photo size in Pakistan?",
        "Pakistan passport photo size is 35mm x 45mm (about 1.38 x 1.77 inches, about 3.5 x 4.5 cm, about 413 x 531 pixels at 300 DPI). This tool crops to that size. Always re-check official NADRA / passport office rules before you submit.",
      ],
      [
        "What is passport photo size in inches?",
        "Pakistan passport photo size in inches is about 1.38 x 1.77 inches (35x45mm). US visa photo size in inches is 2 x 2 inches (51x51mm).",
      ],
      [
        "What is passport photo size in pixels?",
        "At 300 DPI, Pakistan passport photo size in pixels is about 413 x 531 pixels (35x45mm). US visa 2x2 inch photo size in pixels is about 600 x 600 pixels. Passport size pic size in pixels depends on DPI, so check what the form asks for.",
      ],
      [
        "What is passport photo size in cm?",
        "Pakistan passport photo size in cm is about 3.5 x 4.5 cm (35x45mm). US visa photo size in cm is 5.1 x 5.1 cm (2x2 inch).",
      ],
      [
        "What is a passport size photo?",
        "A passport size photo is a small head-and-shoulders photo in the size a passport, CNIC or visa form asks for — in Pakistan usually 35x45mm, in the US usually 2x2 inch. It must show your full face, front view, with a plain white background.",
      ],
      [
        "Can I make a passport photo online free without login?",
        "Yes. This is a passport photo maker online free without login — upload your photo, choose your size, preview it, and download the JPG. No login, no sign-up, no watermark, and no app download.",
      ],
      [
        "Can I make a 2x2 passport photo online?",
        "Yes. You can make a 2x2 picture online here — choose US Visa (2x2 inch) size. 2x2 inch is 51x51mm, used for US visa and other documents that ask for a square photo.",
      ],
      [
        "How to create a passport photo in mobile?",
        "Open this page on your phone, upload a clear photo taken in front of a plain white wall, choose Pakistan Passport 35x45mm or US Visa 2x2 inch, preview the crop, and download the JPG. No app install is needed.",
      ],
      [
        "Can AI create a passport photo?",
        "AI-generated faces are not accepted for official passport, CNIC or visa documents. Use a real, clear photo of yourself taken in daylight. This tool crops and sizes your real photo — it does not create an AI face.",
      ],
      [
        "Will this tool change my photo background to white?",
        "No. This tool does not remove or replace a busy background. For a white background, take your photo in front of a plain white wall. The tool crops, resizes and saves your photo as a JPG.",
      ],
      [
        "What is passport image size?",
        "Passport image size is the width and height your photo must be — for Pakistan 35x45mm (413 x 531 pixels at 300 DPI), for US visa 2x2 inch (600 x 600 pixels at 300 DPI). Passport image size in inches is 1.38 x 1.77 inches for Pakistan and 2 x 2 inches for US visa.",
      ],
      [
        "Can I use this as a passport image resizer or converter?",
        "Yes. It works as a passport image resizer (sets the exact size) and a passport image converter (saves the result as a JPG you can upload). If you need PNG, use JPG to PNG after downloading.",
      ],
      [
        "Is my photo uploaded to a server?",
        "No. The photo is processed inside your browser, so it never leaves your device.",
      ],
      [
        "Can I download the passport photo for free?",
        "Yes. This is a passport photo maker online free download tool — download the JPG instantly, with no login and no watermark.",
      ],
      [
        "What is the passport photo size in pixels for printing?",
        "For printing, use 300 DPI or higher: 35x45mm is 413 x 531 pixels at 300 DPI and 827 x 1063 pixels at 600 DPI. US visa 2x2 inch is 600 x 600 pixels at 300 DPI and 1200 x 1200 pixels at 600 DPI. This tool saves the standard 300 DPI sizes, which print sharply at the real photo size.",
      ],
    ],
    related: ["image-resizer", "image-compressor", "compress-image-to-100kb"],
    seeAlso: [{label: "Image Resizer", href: "/tools/image-resizer"}, {label: "Image Compressor", href: "/tools/image-compressor"}, {label: "Compress Image to 100KB", href: "/tools/compress-image-to-100kb"}],
  },

  "cnic-photocopy-maker": {
    title: "CNIC Photocopy Maker Online Free — Front & Back on One A4 Page",
    description:
      "Make a CNIC photocopy online free: front and back on one A4 page at true size (85.6x54mm), optional watermark, print-ready PDF. No login, no upload.",
    h1: "CNIC Photocopy Maker: Front & Back on One A4 Page",
    intro: [
      "Banks, mobile shops, employers and offices in Pakistan ask for a CNIC photocopy again and again. This tool makes one for you at home: add a photo of the front and back of your CNIC, and it places both on a single A4 page at the true card size — ready to print.",
      "Add an optional purpose watermark, like 'For Bank Account Only', so your copy cannot be misused for anything else. Everything runs in your browser — your CNIC photo is never uploaded to any server.",
    ],
    steps: [
      "Photograph the front of your CNIC straight, in bright light, with the card filling the frame. Add it in the CNIC Front box.",
      "Do the same for the back side and add it in the CNIC Back box.",
      "Optionally type a watermark, for example 'For Bank Account Only'.",
      "Click Make A4 Sheet, check the preview, then download the JPG — or download the PDF for an exact-size print.",
      "Print at 100% (Actual Size) on A4 paper. Do not choose 'Fit to page', or the card size will change.",
    ],
    why: [
      "Front and back on ONE A4 page, at the true CNIC size of 85.6 x 54 mm — not stretched, not guessed.",
      "Optional purpose watermark protects your copy from misuse.",
      "PDF download keeps the exact size for printing; JPG works everywhere too.",
      "Fully private: your CNIC is processed in your browser and never uploaded. No login, no watermark of ours, no cost.",
    ],
    guide: [
      {
        heading: "What size is a CNIC photocopy?",
        paragraphs: [
          "A CNIC copy should be the same size as the card itself: 85.6 mm wide x 53.98 mm high (3.370 x 2.125 inches) — the standard ID card size, the same as a bank card. This tool places your front and back photos at exactly that size on an A4 page (210 x 297 mm).",
          "Size only stays true if you print correctly: choose A4 paper and 100% scale (Actual Size) in the print dialog. The PDF download is made in exact millimetres, so it is the safest choice for printing. If a shop prints for you, tell them: A4, actual size, no fit-to-page.",
        ],
      },
      {
        heading: "Why a watermark on a CNIC copy?",
        paragraphs: [
          "A CNIC copy carries your name, photo, CNIC number and family details. Handing a plain copy to every office means it can be reused for things you never agreed to. Writing the purpose across the copy — 'For Bank Account Only', 'For SIM Verification' — is the standard safety habit banks themselves recommend.",
          "The watermark here is printed lightly across each card, so the copy stays readable for its one job and useless for anything else. Leave it empty only when the office refuses watermarked copies.",
        ],
      },
      {
        heading: "Colour or black and white copy?",
        paragraphs: [
          "This tool keeps your photos in colour. Colour copies show the card's hologram and photo more clearly, and many banks prefer them for account opening and KYC. If an office asks for a black and white copy, print the colour sheet in grayscale from your printer settings.",
        ],
      },
    ],
    tips: [
      "Photograph the card straight from above, not at an angle — a tilted photo makes a crooked copy.",
      "Use bright, even light and avoid flash glare on the card's shiny surface.",
      "Fill the frame with the card, but keep all four edges inside the photo.",
      "Check the preview before printing: name, number and photo should be easy to read.",
    ],
    faq: [
      [
        "How can I make a CNIC photocopy online?",
        "Add a photo of the front and back of your CNIC on this page, click Make A4 Sheet, and download the JPG or PDF. Print it on A4 at 100% (Actual Size) and your front-and-back copy is ready — no scanner and no photocopy shop needed.",
      ],
      [
        "Is the photocopy the exact size of a real CNIC?",
        "Yes. Each side is placed at 85.6 x 53.98 mm, the true CNIC card size. The PDF is built in exact millimetres. When printing the JPG, choose 100% / Actual Size so your printer does not scale it.",
      ],
      [
        "Can I put CNIC front and back on one page?",
        "Yes — that is exactly what this tool does. Front and back appear on a single A4 page, one below the other, each at true size.",
      ],
      [
        "Is my CNIC photo uploaded or saved anywhere?",
        "No. The tool works entirely inside your browser. Your photos are never uploaded to us or stored anywhere — close the tab and they are gone.",
      ],
      [
        "Why should I add a watermark to my CNIC copy?",
        "A purpose watermark like 'For Bank Account Only' stops the copy being used for a different purpose. It is printed lightly across the card so the copy remains readable for the one job you made it for.",
      ],
      [
        "What if I only have the front side photo?",
        "You can still make the sheet with one side only — add the photo you have and click Make A4 Sheet. Most banks and offices ask for both sides, so add the back whenever you can.",
      ],
    ],
    related: ["passport-photo-maker", "jpg-to-pdf", "image-compressor"],
    seeAlso: [{"label": "Passport Photo Maker", "href": "/tools/passport-photo-maker"}, {"label": "JPG to PDF", "href": "/tools/jpg-to-pdf"}, {"label": "Image Compressor", "href": "/tools/image-compressor"}],
  },

  "png-to-pdf": {
    title: "PNG to PDF Converter: Free and Private",
    description:
      "Convert PNG images to a PDF online. Combine several PNG pictures into one file, set the order and page size. Free, private, no upload.",
    h1: "Free PNG to PDF Converter",
    intro: [
      "Turn one PNG photo or a whole set of PNG pictures into a single PDF. It is handy for scanned documents, receipts, certificates and screenshots that you need to send as one file.",
      "The PDF is created in your browser, so your images are never uploaded.",
    ],
    steps: [
      "Drop your PNG images onto the upload area, or click to choose them. You can add up to 30.",
      "Use the arrow buttons to put the pages in the right order, or remove any you do not need.",
      "Choose a page size: A4 with margins, or the same size as each image.",
      "Click Download PDF to save your file.",
    ],
    why: [
      "Combine many PNG images into one PDF.",
      "Choose the page order and page size.",
      "Works with PNG pictures. For JPG, use JPG to PDF.",
      "No account, no watermark, no upload.",
      "Screenshots and scans stay sharp inside the PDF.",
      "One file for many images — easier to send and store.",
    ],
    guide: [
      {
        heading: "How the PDF is made",
        paragraphs: [
          "Each image becomes one page. On A4 pages, the picture is centered and scaled to fit inside a 10 mm margin, and the page turns sideways automatically for wide images. With the same-size option, each page matches its image exactly, with no margin.",
          "To keep the PDF a sensible size, each picture is limited to 3,000 pixels on its longest side and saved inside the PDF as a high-quality JPG. Transparent areas become white.",
        ],
      },
      {
        heading: "Keep the PDF small",
        paragraphs: [
          "The PDF is roughly as big as the pictures inside it. If you need a smaller PDF for an email or upload form, compress or resize the images first with the Image Compressor or Image Resizer, then combine them here.",
          "The pages are pictures, not editable text. The tool does not read the text in your images, so you cannot select or search it in the PDF.",
        ],
      },
      {
        heading: "From screenshots and scans to one shareable file",
        paragraphs: [
          "PNG is the format screenshots and many scanners produce, because it keeps text and edges perfectly sharp. Putting those PNGs into a PDF keeps them sharp and bundles them into a single file that is easy to email, upload or print.",
          "This is a practical way to send receipts, certificates and multi-page documents: save or scan each page as PNG, add them in order, and download one PDF instead of a pile of separate images.",
        ],
      },
    ],
    tips: [
      "Photograph documents in good light and straight from above for the cleanest pages.",
      "Check the order of the list before you download, as it is the page order.",
      "Compress large photos first if your PDF must stay under a size limit.",
      "Choose the same-size option for posters or screenshots, and A4 for documents you will print.",
    ],
    faq: [
      [
        "Can I combine several PNG images into one PDF?",
        "Yes. Add up to 30 PNG images, put them in order with the arrow buttons and download one PDF with one page per image.",
      ],
      [
        "Does it work with JPG images?",
        "No — this tool takes PNG images only. For JPG images, use JPG to PDF.",
      ],
      [
        "What happens to transparent areas?",
        "Transparent areas become white, because PDF pages are pictures with no transparency channel.",
      ],
      [
        "Can I search or copy the text in my PDF?",
        "No. Each page is a picture, so the text cannot be selected or searched. The tool does not do text recognition.",
      ],
      [
        "Why is my PDF large?",
        "The PDF contains your pictures at high quality. Compress or resize the images first to make it smaller.",
      ],
      [
        "Why use PNG instead of JPG for documents?",
        "PNG keeps text edges crisp, while JPG can add fuzzy marks around letters. For photos the difference is invisible, but for documents and screenshots PNG — and therefore a PNG-based PDF — reads much cleaner.",
      ],
    ],
    related: ["jpg-to-pdf", "image-compressor", "image-resizer"],
    seeAlso: [{"label": "JPG to PDF", "href": "/tools/jpg-to-pdf"}, {"label": "Image Compressor", "href": "/tools/image-compressor"}, {"label": "Image Resizer", "href": "/tools/image-resizer"}],
  },

  "text-to-pdf": {
    title: "Text to PDF Converter: Free and Private",
    description:
      "Convert text, code or HTML files into a clean PDF in your browser. Choose a layout, preview it, then download. Free, with no upload.",
    h1: "Free Text to PDF Converter",
    intro: [
      "Sometimes you just need a clean PDF from a text file, some notes, a snippet of code or an HTML page. This tool turns your content into a PDF in a few seconds, right in your browser.",
      "You can pick a layout and design template, adjust basic formatting and preview the pages before you download.",
    ],
    steps: [
      "Upload a .txt, .md, .html, .json, .js or .css file, or type your text into the box.",
      "Choose a layout: Presentation, Original File or Auto Design with four templates.",
      "Adjust the font size, alignment and colors if you want to, and check the preview.",
      "Click Download PDF to save your file.",
    ],
    why: [
      "Four design templates for notes, documents and reports.",
      "Works with plain text, code and HTML files.",
      "PDFs open on any phone, tablet or computer.",
      "No account, no watermark.",
      "Turns typed text into a document you can send anywhere.",
      "Tidy and formal — better than a photo of handwriting for applications.",
    ],
    guide: [
      {
        heading: "Which layout should you choose?",
        paragraphs: [
          "Auto Design applies one of four templates, with your choice of font size, color, alignment and line spacing. Original File keeps text in a plain monospace style, which suits code, and for an HTML file it keeps your own design. Presentation splits your text into sections wherever there is a blank line and shows each one as a numbered block under a title.",
        ],
      },
      {
        heading: "What to know about the PDF",
        paragraphs: [
          "The tool draws your page and places it into the PDF as pictures. The result looks the same everywhere, but the text in the PDF cannot be selected, copied or searched. If you need selectable text, print the page to PDF from your browser or word processor instead.",
          "Markdown files are accepted, but they are shown as plain text rather than converted into headings and lists. Very long documents can take a little longer to create.",
        ],
      },
      {
        heading: "Everyday documents people make this way",
        paragraphs: [
          "The most common uses are short formal documents: a job application, a leave letter, a permission request, or notes that need to look tidy. Type or paste the text, give it a clear heading, and download a PDF that prints the same on every computer.",
          "Write the document the way you would on paper — the date at the top, your name and details at the end — and read it once before downloading. A PDF is not as easy to edit as plain text, so the extra minute is worth it.",
        ],
      },
    ],
    tips: [
      "Use the preview to check how the page looks before you download.",
      "For HTML files, choose Original File to keep your own design.",
      "Use Presentation when you want your paragraphs to appear as separate numbered sections.",
      "Keep your original text file as the editable copy.",
    ],
    faq: [
      [
        "Which files can I convert?",
        "You can type or paste text, or upload .txt, .md, .html, .htm, .json, .js and .css files.",
      ],
      [
        "Can I change how the PDF looks?",
        "Yes. Choose a layout, pick one of four design templates, and adjust the font size, alignment, color and line spacing. Check the preview before you download.",
      ],
      [
        "Can I select or copy the text in the PDF?",
        "No. The pages are saved as pictures, so the text cannot be selected or searched. Use your browser's print to PDF option if you need selectable text.",
      ],
      [
        "Is my text uploaded to a server?",
        "No. The PDF is created in your browser and your text is not sent to us.",
      ],
      [
        "Can I use this for a job application letter?",
        "Yes — that is one of its main uses. Type the application, check names and dates carefully, then download the PDF and attach it to your email or print it for submission.",
      ],
    ],
    related: ["jpg-to-pdf", "image-compressor", "image-resizer"],
    seeAlso: [{"label": "JPG to PDF", "href": "/tools/jpg-to-pdf"}, {"label": "Image Compressor", "href": "/tools/image-compressor"}, {"label": "Image Resizer", "href": "/tools/image-resizer"}],
  },
  "wish-card-maker": {
    title: "Wish Card Maker with Name and Photo: Birthday, Christmas, New Year Cards",
    description:
      "Make beautiful birthday, anniversary, Christmas, New Year and Halloween cards with name and photo. Free, no watermark, no sign-up, ready for WhatsApp.",
    h1: "Wish Card Maker: Birthday, Anniversary, Christmas, New Year and Halloween Cards with Name and Photo",
    intro: [
      "A wish means more when it carries a name and a face. This free card maker lets you pick a beautiful card, add a photo, write a name and a message, and download a high-quality card in under a minute. You do not need design skills, an app, an account, or a payment. You just choose a card that looks right, make it yours, and share it.",
      "Everything runs inside your browser. Your photo is never uploaded to a server, there is no sign-up, and the finished card has no watermark. That is why people use it for birthdays, anniversaries, Christmas, New Year, Halloween, Good Morning wishes, Mothers Day, thank-you notes, and simple messages to someone they miss.",
    ],
    steps: [
      "Choose a card image from the gallery: Birthday, Anniversary, Christmas, New Year, Halloween, Good Morning, Good Night, Love, Mothers Day, and more. Click the image and it loads in the editor at once.",
      "Pick a card size: Square (1:1) for posts, Portrait (4:5) for feeds, or Story (9:16) for WhatsApp Status and Instagram Stories.",
      "Add your photo, then crop it as a full card, a rounded frame, or a circle, and drag it into place. Remove the photo background in one click if you want a clean cut-out.",
      "Write the name and your message, choose a font and a text style, and check the live preview. The name should be big, clear, and easy to read at a glance.",
      "Download the card as PNG for the sharpest result, or JPG for a smaller file, and share it on WhatsApp, Facebook, or Instagram.",
    ],
    why: [
      "Beautiful card images first: you see the design before you edit it, so you know exactly what you are making. Click a card, and it is yours to edit.",
      "Personal: a card with the persons own photo and name feels made for them, because it is. A plain forwarded image can never do that.",
      "Every occasion in one place: birthday, anniversary, Christmas, New Year 2027, Halloween, Good Morning, Good Night, Love, Thank You, Congratulations, Mothers Day, and Friendship.",
      "Private by design: photos stay on your device. Nothing is uploaded or stored, and there is no account to create.",
      "Free with no watermark and no account, made for sharing on WhatsApp, Instagram, and Facebook in the right sizes.",
    ],
    guide: [
      {
        heading: "How to make a birthday card with name and photo in under a minute",
        paragraphs: [
          "Start with a clear photo where the face is well lit and not too small in the frame. A birthday card works best when the person is easy to recognise at first glance, so avoid dark, blurry, or distant photos. Pick a birthday card from the gallery, drop the photo in, and choose the frame shape. The circle frame suits a single smiling face, while the rounded frame works well for group photos and family pictures. The full-card frame is best when the photo itself is already beautiful and you want it to fill the whole card.",
          "Then write the name exactly as the person likes it, and keep the message short and warm. One or two honest lines beat a long copied poem every time. If you are making the card for a child, a bright confetti card with a bold font is a good match. For a parent, a teacher, or a colleague, a golden card with an elegant serif font feels more grown-up. Check the preview on your phone before you download it, because a card that looks good on a large screen can still have text that is too small on a phone. When the name is clear, the photo is bright, and the message is honest, the card is ready to share.",
        ],
      },
      {
        heading: "Anniversary cards that feel personal, not copied",
        paragraphs: [
          "An anniversary card should sound like it came from you, not from a website. Start with a photo from a real moment: a wedding photo, a family gathering, or a quiet moment together. That photo does more work than any fancy background. Choose a hearts or royal card, place the photo where the faces are not covered by text, and write the number of years only if you are sure of it. A wrong year on an anniversary card is the one mistake people always notice.",
          "Write one line about something specific, such as a trip you took together, a hard year you got through, or a small habit that still makes you smile. Specific details are what make a card feel personal. Keep the rest simple. A long message on a small card is hard to read, especially on WhatsApp. One warm line, the names, and a short closing are enough. If you are making the card for parents or an older couple, use a larger font and a calm colour, so the card is easy to read without glasses.",
        ],
      },
      {
        heading: "Christmas cards: Merry Christmas with name, tree, snow and gold",
        paragraphs: [
          "Christmas cards work best when they look warm and calm, not loud. A deep green background with gold text, a tree, and soft snow gives the classic Christmas feeling without shouting. Pick a Christmas card from the gallery, add a family photo if you have one, or leave the card without a photo and let the design speak. The title should simply say Merry Christmas, and the name should be the biggest, cleanest element on the card, because that is what the person receiving it looks for first.",
          "For a Christmas card, avoid filling every corner with decorations. A tree on one side, a few gold ornaments, and snow in the background are enough. Too many colours and too much text make the card look busy and cheap. Use the Story size for a WhatsApp Status on Christmas morning, and the Square or Portrait size for a post or a message. Send the card early in the day, because Christmas wishes sent first are the ones people remember and reply to. If you are making cards for many people, keep the design the same and change only the name, so every person still feels the card was made for them.",
        ],
      },
      {
        heading: "New Year 2027 cards: fireworks, black and gold, and a fresh start",
        paragraphs: [
          "New Year cards should feel hopeful and a little grand. Black and gold with fireworks is the classic New Year look for a reason: it looks premium, it reads clearly on a phone, and it suits both friends and formal contacts. Pick a New Year card, write Happy New Year 2027 in a large, clean font, and keep the message about the year ahead. A good New Year message is short, positive, and forward-looking, such as wishing health, steady work, and good news in the new year.",
          "The Story size is the best choice for New Year night, because it fills the whole phone screen on WhatsApp Status and Instagram Stories. The Square size is better for a post that stays on your profile after the night is over. Do not write the wrong year, and do not copy a long generic poem that sounds like it was written for everyone. One honest line, the persons name, and your name at the end will always beat a long message that nobody reads to the end. If you are sending a New Year card to a boss, a teacher, or a client, keep the design formal and the message respectful, with no jokes that could be misunderstood.",
        ],
      },
      {
        heading: "Halloween, Good Morning, Mothers Day and other occasions",
        paragraphs: [
          "Halloween cards should be fun, not scary for children. A purple and orange card with a pumpkin and a moon is enough to say Halloween at a glance. Keep the message playful, such as wishing a fun night, and use the card for a party invitation or a simple greeting. For adults, a spooky moon card with a short message works well, but avoid anything that looks violent or frightening, especially if the card will be shared in a family group.",
          "Good Morning cards are different: they are sent every day, so they should be bright, calm, and easy to read in two seconds. A sun, a warm colour, and one encouraging line are enough. Mothers Day cards should be soft and emotional, with flowers and a message about care and thanks, not a joke. Thank-you cards, congratulations cards, and cards for someone you miss all follow the same rule: one clear photo, one honest line, and a design that matches the feeling. When the design matches the occasion, the card does half the work for you.",
        ],
      },
      {
        heading: "Choosing the photo, background and size for WhatsApp, Instagram and Facebook",
        paragraphs: [
          "The photo is the most important part of any card. Use a photo where the face is large, in focus, and well lit. Small, distant faces look lost on a card, and dark photos look dull even on a beautiful design. If the background behind the person is busy, use the background remover to cut the person out, then place them on a colour, a gradient, or a ready design. The blurred-photo background is a forgiving choice when the edges of a photo are not perfect, because it hides small imperfections while keeping the person clear.",
          "Size matters more than most people think. Square (1:1) is the safe all-rounder for WhatsApp and Facebook posts. Portrait (4:5) fills more of the phone screen in Instagram and Facebook feeds, so it gets noticed more. Story (9:16) is made for WhatsApp Status and Instagram Stories, where it is shown full-screen for a day. A birthday story card with the persons photo is a small surprise that people remember. Download PNG when you want the sharpest result, especially for cards with a transparent background. Choose JPG when you need a smaller file that sends quickly on a slow connection.",
        ],
      },
      {
        heading: "Common mistakes that make a card look cheap, and how to fix them",
        paragraphs: [
          "The most common mistake is too much text. A card is not a letter. If the message covers the photo, or the font is so small that nobody can read it on a phone, the card fails even if the design is beautiful. Fix it by writing less: a name, one warm line, and your name at the end is enough. The second mistake is a colour clash, such as light yellow text on a light background, or a busy photo behind the words. Fix it by matching light text to dark designs, dark text to pastel designs, and turning on the text outline when the photo behind the words is busy.",
          "The third mistake is using a low-quality photo, or stretching a small photo until it looks blurry. Always start with the clearest photo you have, and do not zoom in so far that the face breaks apart. The fourth mistake is sending the card in the wrong size, so WhatsApp crops the name or the photo. Always check the preview in the size you will actually share, and download again if anything is cut off. A card that is clean, clear, and honest will always look more expensive than a busy card with ten decorations and a long copied message.",
        ],
      },
      {
        heading: "Sharing a card so people actually open it and use it",
        paragraphs: [
          "A beautiful card that nobody opens is wasted work. Send the card as an image, not as a document or a link, because an image shows at once in WhatsApp and people tap it without thinking. Write one short line with the card, such as Happy Birthday, with your name, instead of sending the image alone with no words. People reply more when there is a simple greeting attached to the image, and the card feels like a real message rather than a forwarded file.",
          "Timing matters too. A birthday card sent at midnight or early in the morning feels special, because it is often the first wish the person sees. A Christmas or New Year card sent a day early is better than one sent late, when everyone is already busy. If you are posting a card on Facebook or Instagram, add the persons name in the caption as well, so friends can find and share it. A card that is easy to open, easy to read, and sent at the right time is the card that gets saved, shared, and remembered.",
        ],
      },
    ],
    tips: [
      "Use a photo where the face is large and in focus. Small, distant faces look lost on a card.",
      "Match the text colour to the background: light text on dark designs, dark text on pastel ones. Turn on the text outline when the photo behind the words is busy.",
      "For a cleaner card, write less: a name, one warm line, and your name at the end is enough.",
      "Click the card image you like first, then edit only the name and the photo. That keeps the design beautiful and the work fast.",
      "Make the card a day early and post it in the morning. Birthday and festival wishes sent first are the ones that get replies.",
      "Check the preview on your phone before downloading, especially for Story cards, so no name or photo is cut off.",
    ],
    faq: [
      [
        "Does the card maker add a watermark?",
        "No. Cards you download here never carry a watermark or a logo. The design you make is the design you get, in full quality, and you can share it anywhere without any branding on the card itself.",
      ],
      [
        "Can I make Christmas and New Year cards with a name?",
        "Yes. Choose a Christmas or New Year card from the gallery, click it, and edit the name and the message. The Christmas cards use deep green, red, snow, and gold, while the New Year cards use black, gold, and fireworks, so each festival looks right at a glance.",
      ],
      [
        "Can I remove the background of my photo?",
        "Yes. Open the Background section and click Remove photo background. The person is separated from the background on your own device, then you can place them on a colour, a gradient, a ready design, or another photo. The first use downloads a small model once.",
      ],
      [
        "Which card size should I choose for WhatsApp?",
        "For a WhatsApp message or Facebook post, Square (1:1) or Portrait (4:5) both work well. For a WhatsApp Status, choose Story (9:16) so the card fills the whole screen. Always check the preview in that size before downloading.",
      ],
      [
        "Can I put my own photo as the card background?",
        "Yes. In the Background section choose My photo and pick any picture, such as a place you visited together, a pattern, or an old group photo, then place the main photo on top of it. Keep the background simple so the name and message stay easy to read.",
      ],
      [
        "Can I make cards for occasions other than birthdays and anniversaries?",
        "Yes. The gallery now includes Christmas, New Year, Halloween, Good Morning, Good Night, Love, Thank You, Congratulations, Mothers Day, and Friendship. Choose any card, change the title and message, and it works for that occasion too.",
      ],
    ],
    related: ["passport-photo-maker", "image-resizer", "image-compressor"],
    seeAlso: [{ label: "CNIC Photocopy Maker", href: "/tools/cnic-photocopy-maker" }, { label: "Passport Photo Maker", href: "/tools/passport-photo-maker" }],
  },
  "background-remover": {
    title: "Background Remover: Remove Image Background Online Free",
    description:
      "Remove a photo background in one click, right in your browser. Keep it transparent or add white, a colour or a design. Free, no sign-up.",
    h1: "Background Remover: Remove a Photo Background in One Click",
    intro: [
      "A cluttered background ruins good photos — a product shot with a messy room behind it, a portrait taken against the wrong wall, a form photo that must be plain white. This tool separates the person or object from the background in one click, then lets you keep it transparent or put something better behind it.",
      "The removal happens inside your browser using an on-device model. Your photo is never uploaded to a server, there is no sign-up, and the result has no watermark.",
    ],
    steps: [
      "Choose your photo (JPG, PNG or WebP, up to 25 MB).",
      "Click Remove Background and wait a few seconds while the person or object is separated.",
      "Pick the new background: transparent, a solid colour such as white, a gradient, your own photo, or a blurred version of the original.",
      "Download the result as PNG (keeps transparency) or JPG (smaller file, white base).",
    ],
    why: [
      "Form-ready photos: put a plain white background behind a portrait for passports, visas, CNIC and job applications.",
      "Better selling photos: online sellers get clean product pictures that stand out in search results and listings.",
      "Design freedom: a transparent cut-out can be placed on any colour, card or poster — it is also how the Wish Card Maker builds its cards.",
      "Private: the photo never leaves your device; nothing is uploaded or stored.",
      "Free with no watermark and no account.",
    ],
    guide: [
      {
        heading: "How the background remover works",
        paragraphs: [
          "When you click the button, a compact AI model runs in your browser and works out which pixels belong to the main subject and which belong to the background. The first time you use it, the model downloads once (your photo does not move — the model comes to the photo). After that, removals on the same device are quicker.",
          "It works best when the subject stands out clearly: a person against a wall, a product on a table, a pet on the floor. Very fine edges — loose hair blowing in wind, lace, glass and transparent objects — may not separate perfectly, and no automatic tool handles those flawlessly. For portraits, the blurred-original background is a forgiving choice that hides small edge imperfections.",
        ],
      },
      {
        heading: "White background for passport, visa and ID photos",
        paragraphs: [
          "Many official photos require a plain white background. Remove the background here, choose the white colour swatch, and download a JPG. Then, if the photo also needs an exact size, open the Passport Photo Maker to set the official dimensions such as 35x45mm.",
          "Always check the current rules of the office you are applying to — some authorities ask for the photo to be taken in a studio or forbid edited photos. Where editing is allowed, a clean white background made at home saves a trip and a fee.",
        ],
      },
      {
        heading: "Cleaner product photos for online selling",
        paragraphs: [
          "Marketplace listings with plain backgrounds look more trustworthy and usually get more clicks. Photograph the item in good light, remove the background, and place it on white or a soft studio gradient. The result looks like a catalogue photo, made with just a phone.",
        ],
      },
    ],
    tips: [
      "Take the photo with the subject clearly separated from the background — different colours behind and in front work best.",
      "Good light helps the edges: stand near a window rather than in a dark room.",
      "If a few background bits remain at the edges, download the PNG and place it on a matching colour — small leftovers disappear.",
      "For a natural portrait look, try the blurred original background instead of a flat colour.",
    ],
    faq: [
      [
        "How accurate is the background removal?",
        "It is very good on clear subjects — people, products, pets and objects with defined edges. Fine details such as flyaway hair, lace or see-through materials can come out imperfect, because the model has to guess where the subject ends. A photo with strong contrast between the subject and the background gives the cleanest result.",
      ],
      [
        "Can I make a white background for a passport or ID photo?",
        "Yes. Remove the background, choose the white colour, and download a JPG. For the exact official size (for example 35x45mm), finish the photo in the Passport Photo Maker. Check the rules of the office you are applying to, as some do not accept edited photos.",
      ],
      [
        "Should I download PNG or JPG?",
        "PNG keeps the background transparent, which is what you want for designs, cards and websites. JPG fills transparency with white and makes a smaller file — the usual choice for forms and listings.",
      ],
      [
        "Can I use this for product photos I am selling?",
        "Yes — that is one of its best uses. A product on plain white or a soft gradient looks professional and tends to earn more clicks on marketplaces and social shops.",
      ],
      [
        "Why did the first removal take longer than expected?",
        "The removal model downloads once, the first time you use the tool (roughly the size of a short song). After that it is stored in your browser and removals are much faster. Your photo itself is never uploaded at any point.",
      ],
    ],
    related: ["wish-card-maker", "passport-photo-maker", "image-cropper"],
    seeAlso: [{ label: "Wish Card Maker", href: "/tools/wish-card-maker" }, { label: "Passport Photo Maker", href: "/tools/passport-photo-maker" }],
  },
  "image-cropper": {
    title: "Image Cropper: Crop a Photo Online — Free, Square & Circle",
    description:
      "Crop a photo online with a movable crop box — free crop, square, portrait, story and circle shapes at full quality. Free, private, no sign-up.",
    h1: "Image Cropper: Crop a Photo Exactly How You Want",
    intro: [
      "Most photos carry too much of the wrong thing — empty sky, a stranger at the edge, a room you did not mean to include. This cropper lets you drag a crop box over your photo, resize it from any corner, and cut exactly the part you want, at the photo's full original quality.",
      "It runs entirely in your browser. Your photo is never uploaded, there is no sign-up, and nothing is added to your download.",
    ],
    steps: [
      "Choose your photo (JPG, PNG or WebP, up to 25 MB).",
      "Pick a shape — Free, Square 1:1, Portrait 4:5 or 3:4, Photo 3:2, Wide 16:9, Story 9:16, or Circle.",
      "Drag the crop box to move it, and drag the corner dots to make it bigger or smaller. The exact pixel size is shown as you work.",
      "Download the cropped photo as PNG or JPG.",
    ],
    why: [
      "Exact control: the crop box goes where you put it — not a fixed centre cut.",
      "Full quality: the crop is taken from the original pixels, never from a shrunken preview.",
      "Shapes for real uses: square for profile pictures, story size for WhatsApp Status, circle for round avatars.",
      "Private: your photo stays on your device.",
      "Free with no account and no watermark.",
    ],
    guide: [
      {
        heading: "Which crop shape should you use?",
        paragraphs: [
          "Square (1:1) is the standard for profile pictures and posts on most platforms. Portrait 4:5 fills the most space in Instagram and Facebook feeds. Story (9:16) matches WhatsApp Status and Instagram Stories exactly, so nothing important is cut off when people view it. Wide 16:9 suits YouTube thumbnails, banners and desktop wallpapers.",
          "The Circle crop is made for round profile pictures — WhatsApp, Facebook and many apps display avatars in a circle, so cropping in a circle first shows you exactly what others will see. The corners download transparent in PNG, so the image blends into any background.",
        ],
      },
      {
        heading: "Cropping without losing quality",
        paragraphs: [
          "Cropping removes pixels — it cannot add detail that was not in the original. What this tool guarantees is that nothing extra is lost: the crop is cut from your original file at full resolution, with no recompression of the area you keep when you choose PNG. The live pixel readout tells you the true size of your crop as you drag, so you can avoid cropping so tight that the result becomes too small to use.",
          "As a rule of thumb, keep at least 600 pixels on the shorter side for anything that will be viewed on a phone, and 1000 or more for a photo you may print.",
        ],
      },
    ],
    tips: [
      "Leave a little space around faces — photos cropped tight against the chin and forehead look cramped.",
      "For a profile picture, use the Circle crop and centre the face slightly above the middle of the circle.",
      "Straighten first if the photo is tilted: rotate 90 degrees here if it was taken sideways, then crop.",
      "Check the pixel size under the photo while you crop — a bigger crop area keeps more quality.",
    ],
    faq: [
      [
        "Does cropping reduce the quality of my photo?",
        "Only in the sense that a crop keeps fewer pixels — the part inside the box is saved at the original quality, taken directly from your file. Choose PNG to keep it completely lossless.",
      ],
      [
        "How do I crop a photo into a circle?",
        "Choose the Circle shape, drag the circle over the part you want, resize it from a corner, and download a PNG. The corners outside the circle are transparent, which is how round profile pictures are made.",
      ],
      [
        "What is the best crop size for a WhatsApp profile photo?",
        "Square 1:1 or the Circle crop, at least 600x600 pixels. WhatsApp shows profile photos in a circle, so the Circle crop previews exactly what your contacts will see.",
      ],
      [
        "Can I crop to an exact pixel size?",
        "The readout under the photo shows the crop's exact width and height in pixels as you drag the box, so you can stop at the size you need. For resizing a whole photo to exact dimensions instead, use the Image Resizer.",
      ],
      [
        "Can I rotate a photo that was taken sideways?",
        "Yes. The Rotate 90° button turns the photo upright, then you can crop it as normal.",
      ],
    ],
    related: ["image-resizer", "wish-card-maker", "pixel-reducer"],
    seeAlso: [{ label: "Image Resizer", href: "/tools/image-resizer" }, { label: "Background Remover", href: "/tools/background-remover" }],
  },
  "dpi-changer": {
    title: "Change Image DPI to 300 Online (Free)",
    description:
      "Change image DPI to 300 online free — check the DPI of a JPG or PNG and set it to 300 DPI for NADRA, PPSC and print shops. No upload, no sign-up.",
    h1: "Change Image DPI to 300 Online",
    intro: [
      "Many forms and print shops ask for a 300 DPI photo — and reject a file that says 72 DPI, even when the picture itself is fine. Use this DPI changer online to check the DPI stored in your image and set it to 300 DPI (or any value you need), right in your browser.",
      "Only the small DPI number in the file header changes. The pixels, the size and the quality stay exactly the same, and your image is never uploaded.",
      "In Pakistan, the 300 DPI rule most often comes from NADRA Pak-Identity, PPSC and FPSC job forms, university admissions and print shops. A 35x45 mm passport photo at 300 DPI is 413 x 531 pixels — if your file says 72 DPI, a portal can reject it. Last checked: 26 November 2026.",
    ],
    steps: [
      "Drop your JPG, PNG or WebP images onto the upload area, click to choose files, or paste them with Ctrl+V — up to 20 files at once.",
      "Read the result: the tool shows the DPI stored in your file (or tells you when no DPI is stored), the pixel size, and the size it prints at.",
      "Pick a DPI — 72, 96, 150, 200, 300 or 600 — or type your own value. If you want a different file type, pick it under Download as.",
      "Click Show Preview to see the new file next to the original before you download. The two pictures look the same — only the DPI number in the file header changed.",
      "Click Set DPI & Download. Several files download together as one ZIP file. For a WebP file, choose JPG or PNG under Download as instead.",
      "Check the downloaded file: the new DPI is shown in the result box and verified by re-reading the file, and the file name carries it, for example photo-300dpi.jpg.",
    ],
    why: [
      "Fixes the most common DPI rejection: a 72 DPI file becomes a 300 DPI file in seconds.",
      "No quality loss — only the header changes, the pixels are never re-encoded.",
      "Sets the DPI of up to 20 images at once — they download together as one ZIP file.",
      "Shows the real print size at 72, 150, 300 and 600 DPI, so you know what you are sending.",
      "Works on phone and computer, with no account, no watermark and no upload.",
    ],
    guide: [
      {
        heading: "What DPI is — and what it is not",
        paragraphs: [
          "DPI means dots per inch. It is a small number stored inside the image file that tells a printer how large to print the pixels you already have. It is not part of the picture itself.",
          "Setting 300 DPI does not add detail, sharpness or pixels. A 413 x 531 pixel photo stays 413 x 531 pixels — at 300 DPI it simply prints at 35 x 45 mm instead of a larger, softer size. If your photo has too few pixels for the print size you need, no DPI setting can fix that; you need a larger original photo.",
          "People also say PPI (pixels per inch) for the same idea. On a screen the two words are used almost interchangeably, but printers talk about DPI. This page uses DPI because that is the word forms and print shops use.",
        ],
      },
      {
        heading: "300 DPI Photo for NADRA and Other Pakistani Forms",
        paragraphs: [
          "NADRA Pak-Identity photos are 35 x 45 mm, which is 413 x 531 pixels at 300 DPI. The file size limit changes with the portal — some ask for under 60 KB, others accept up to 240 KB — so always read the limit on the page you are uploading to. The official Pak Identity portal is id.nadra.gov.pk.",
          "PPSC and FPSC job forms ask for the same 413 x 531 pixel photo — so a PPSC photo at 300 DPI is 413 x 531 pixels, and the same size works for FPSC. PPSC is safest under 25 KB, FPSC under 30 KB. The DGIP online passport portal asks for a 350 x 467 pixel JPEG, and the DGIP photo rules are published at onlinemrp.dgip.gov.pk/photo-requirements.",
          "A fingerprint form is different: it asks for a 600 dpi grayscale scan of the fingerprint form, not a phone photo. A scan and a photo are not the same thing — a phone picture of a form will not pass as a scan.",
          "Print shops ask for 300 DPI for the same reason: at 300 DPI a photo prints sharp at the size you want. A 72 DPI file prints much larger than you expect, and looks soft. If a print shop asks for 300 DPI, set it here before you send the file.",
        ],
      },
      {
        heading: "How to Check Image DPI Online",
        paragraphs: [
          "This DPI checker needs no upload: drop the image into the tool above. It reads the DPI straight from the file header — the JFIF header or EXIF data for a JPG, the pHYs chunk for a PNG — and shows it with the pixel size and the print size. It takes a second, and nothing is uploaded.",
          "Many images store no DPI at all. Screenshots, phone photos and pictures saved from the web often leave the field empty, and programs then guess 72 or 96 DPI. That is not an error in your photo — it only means no value was written. If a form needs a value, set one here.",
          "On Windows you can also check without any tool: right-click the image, choose Properties, open the Details tab, and look for Horizontal and Vertical resolution. On a Mac, open the image in Preview and choose Tools, then Show Inspector.",
        ],
      },
      {
        heading: "How to Change DPI of an Image to 300",
        paragraphs: [
          "To change DPI of an image, add your JPG or PNG, pick 300 DPI and download. The tool rewrites only the DPI number in the file header — for a JPG that is the JFIF density fields and the EXIF resolution tags when they exist, for a PNG it is the pHYs chunk. The image data passes through untouched, so the file stays the same picture at the same quality.",
          "There is a second way to change DPI: resampling. That means changing the actual pixel count so the photo keeps the same physical print size at the new DPI. This tool does not resample, because resampling cannot add detail the camera never captured — it only makes a bigger file. If your photo is too small in pixels for the print size you need, take a larger original photo or resize it first with the Image Resizer, then set the DPI here.",
          "WebP files are the exception: WebP has no standard place to store a DPI value. This tool converts a WebP to JPG or PNG first, then writes the DPI into the new file. The pixels stay the same.",
        ],
      },
      {
        heading: "300 DPI print sizes — the numbers",
        paragraphs: [
          "Print size in inches is pixels divided by DPI. At 300 DPI, a 413 x 531 pixel photo prints at 35 x 45 mm — the Pakistan passport and CNIC size. A 600 x 600 pixel photo prints at 2 x 2 inches, the US visa size. A 1200 x 1800 pixel photo prints at 4 x 6 inches, and a 2480 x 3508 pixel photo prints at A4.",
          "Use the table in the tool above to see your own photo: it shows the print size at 72, 150, 300 and 600 DPI in inches and centimetres. If the size at 300 DPI is smaller than the print you need, your photo does not have enough pixels for that print — setting a lower DPI would only make the print larger and softer, not sharper.",
        ],
        table: {
          headers: ["Print size", "Pixels needed at 300 DPI"],
          rows: [
            ["35×45 mm (Passport / CNIC)", "413×531 px"],
            ["2×2 inch (US Visa)", "600×600 px"],
            ["4×6 inch (Print)", "1200×1800 px"],
            ["A4", "2480×3508 px"],
          ],
        },
      },
      {
        heading: "Common Mistakes When Submitting DPI Photos",
        paragraphs: [
          "Uploading a screenshot. A screenshot stores no DPI value and usually has too few pixels for print, so a form can reject it even when it looks fine on your phone. Use a real camera photo for forms and printing.",
          "Submitting a WebP file. WebP has no standard place to store a DPI value, so a portal cannot read one from it. Convert the file to JPG or PNG first, then set the DPI here.",
          "Uploading a 72 DPI file. Many portals reject a file that says 72 DPI even when the pixels are exactly right. Check the DPI before you upload, and set 300 DPI here if the file says 72.",
          "Setting DPI without resizing pixels. DPI only changes the print-size label — it does not add pixels. If your photo has too few pixels for the print size you need, resize it first with the Image Resizer, then set the DPI.",
        ],
      },
    ],
    tips: [
      "Check the DPI before you upload to a form — a 72 DPI file is the most common silent rejection.",
      "For NADRA, PPSC and FPSC forms, make the photo 413 x 531 pixels first, then set 300 DPI here.",
      "If the form also limits file size, set the DPI first, then compress with Compress Image to 50KB — compressing first and setting DPI after also works.",
      "Keep the original file. The DPI change is easy to redo, but a re-saved JPG loses a little quality each time.",
      "A screenshot has no DPI and usually too few pixels for print. Use a real camera photo for forms and printing.",
    ],
    faq: [
      [
        "How do I change image DPI to 300 online?",
        "Drop your JPG or PNG into the tool above, pick 300 DPI and click Set DPI & Download. The DPI number in the file header is rewritten and the pixels stay exactly the same. It is free, with no sign-up and no upload.",
      ],
      [
        "How do I check the DPI of an image?",
        "Drop the image into the tool above. It reads the DPI from the file header — JFIF or EXIF for a JPG, the pHYs chunk for a PNG — and shows it with the pixel size and print size. On Windows you can also right-click the file, open Properties and look under Details for Horizontal and Vertical resolution.",
      ],
      [
        "Does changing DPI reduce the quality of my photo?",
        "No. This tool only changes the DPI number stored in the file header. The pixels are never re-encoded, so the quality is identical. Changing DPI does not add detail either — it cannot make a blurry photo sharp.",
      ],
      [
        "What DPI does NADRA / Pak-ID need for a photo?",
        "A NADRA Pak-Identity photo is 35 x 45 mm, which is 413 x 531 pixels at 300 DPI. The file size limit changes with the portal, so check the limit on the upload page. A file that says 72 DPI can be rejected even when the pixels are right.",
      ],
      [
        "What is the difference between DPI and PPI?",
        "PPI (pixels per inch) describes the image itself, DPI (dots per inch) describes how a printer places those pixels on paper. In everyday use for photos the two words are used for the same thing, and forms and print shops ask for DPI — 300 DPI is the usual standard.",
      ],
      [
        "My photo has no DPI stored — is that a problem?",
        "Not for the photo itself. Screenshots, phone photos and web images often store no DPI, and programs then guess 72 or 96. It only becomes a problem when a form or print shop reads that guess and rejects the file. Set 300 DPI here and the file carries a real value.",
      ],
      [
        "Can I change the DPI of a WebP image?",
        "Not directly — WebP has no standard place to store a DPI value. To turn a WebP into a 300 DPI JPG, this tool converts the WebP to JPG first and then writes 300 DPI into the new file. The pixels stay the same.",
      ],
      [
        "Will setting 300 DPI make my photo bigger in pixels or file size?",
        "No. The pixel size never changes, and the file size stays almost exactly the same — only a few header bytes change. If the file is too big for a form limit, use Compress Image to 50KB after setting the DPI.",
      ],
      [
        "What DPI do PPSC and FPSC forms need?",
        "Both ask for the 413 x 531 pixel photo, which is the 35 x 45 mm size at 300 DPI. PPSC is safest under 25 KB and FPSC under 30 KB. Always read the size and file limit in the advertisement you are applying to, because they can change.",
      ],
      [
        "Can I change the DPI of several images at once?",
        "Yes. Drop up to 20 JPG, PNG or WebP files into the tool above — or paste them with Ctrl+V — pick the DPI once, and all of them are set to that DPI. They download together as one ZIP file, and each file is re-read afterwards to verify its new DPI. The pixels of every file stay exactly the same.",
      ],
    ],
    related: ["passport-photo-maker", "compress-image-to-50kb", "image-resizer"],
    seeAlso: [{"label": "Passport Photo Maker", "href": "/tools/passport-photo-maker"}, {"label": "Passport Photo Size in Pakistan — guide", "href": "/guides/passport-photo-size-pakistan"}, {"label": "Compress Image to 50KB", "href": "/tools/compress-image-to-50kb"}],
    sources: [{"label": "DGIP photo requirements", "href": "https://onlinemrp.dgip.gov.pk/photo-requirements"}, {"label": "Pak Identity portal (NADRA)", "href": "https://id.nadra.gov.pk"}],
  },
};

export const HOME_FAQ: [string, string][] = [
  [
    "Are PixelTools really free?",
    "Yes. All tools are free to use and you do not need an account.",
  ],
  [
    "Do you upload or store my images?",
    "No. The tools run in your browser, so your images stay on your device. You can confirm this in your browser's network tab while using a tool.",
  ],
  [
    "How do I compress an image to 50KB or 100KB?",
    "Open Compress Image to 50KB or Compress Image to 100KB, add your picture and download the result. The tool finds the best quality that fits under the limit for you.",
  ],
  [
    "Which formats can I use?",
    "You can compress, resize and convert JPG, PNG and WebP images, and create a PDF from JPG, PNG and WebP pictures or from text files. Other common image formats usually work if your browser can open them.",
  ],
  [
    "Is there a file size limit?",
    "You can use images up to 25 MB.",
  ],
  [
    "Does it work on mobile?",
    "Yes. The tools work in modern mobile browsers, though very large images may be slow on older phones.",
  ],
  [
    "Can I make a passport photo online free?",
    "Yes. Open Passport Photo Maker, upload your photo, choose Pakistan Passport 35x45mm or US Visa 2x2 inch, preview it and download the JPG — no login, no watermark, and your photo never leaves your device.",
  ],
];
