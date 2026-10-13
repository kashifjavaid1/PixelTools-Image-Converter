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
    title: "How to Compress an Image to 50KB for Online Forms",
    description:
      "Learn how to compress an image to 50KB for online forms without losing readability. Free, in your browser, no upload and no sign-up.",
    h1: "How to Compress an Image to 50KB for Online Forms",
    intro:
      "Many forms reject a photo that is over 50KB. This guide shows how to shrink it to 50KB or less in under a minute.",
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
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
