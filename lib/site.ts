const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  vercelProd ||
  "https://www.pixeltoolapps.com"
).replace(/\/$/, "");

export const SITE_NAME = "PixelTools";

export const SITE_TITLE =
  "PixelTools: Free Image Compressor, Resizer, Converter & Passport Photo Maker";

export const SITE_DESCRIPTION =
  "Compress images to 50KB, resize, convert JPG/PNG/WebP/PDF and make passport photo online free (35x45mm, 2x2). Free, private, no upload.";

// Support Email
export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@pixeltoolapps.com";

// Shown on the Privacy and Terms pages. Change it only when those pages change.
export const LAST_UPDATED = "October 24, 2026";

// Used for <lastmod> in the sitemap. Update it when page content really changes
// (a fresh date on every build is ignored by Google and can hurt trust).
export const CONTENT_UPDATED = "2026-12-01";

export const abs = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;
