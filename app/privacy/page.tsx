import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, LAST_UPDATED } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "PixelTools processes your images in your browser and never uploads them. Read what data we do and do not collect.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-4xl font-extrabold tracking-tight">Privacy Policy</h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: {LAST_UPDATED}</p>

      <div className="mt-8 space-y-8 leading-relaxed text-slate-700">
        <section>
          <h2 className="text-2xl font-bold text-slate-900">The short version</h2>
          <p className="mt-3">
            PixelTools processes your images and text inside your own browser. Your files are not
            uploaded to our servers, and we do not ask you to create an account.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900">Files you use with our tools</h2>
          <p className="mt-3">
            When you compress, resize or convert an image, or create a PDF from images or text, the work
            happens on your device. The files are not sent to us or stored by us. When you close the page, the
            files are gone from the tool. You can verify this in your browser&apos;s network tab.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900">Information we may receive</h2>
          <p className="mt-3">
            Like most websites, the servers that deliver this site (our hosting provider) may keep
            standard technical logs when you visit, such as your IP address, browser type, the pages you
            requested and the time of the request. We use this kind of information only to keep the
            site running, secure and working properly.
          </p>
          <p className="mt-3">
            If you email us, we receive your email address and the message you send, and we use it to
            reply to you.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900">Cookies, analytics and advertising</h2>
          <p className="mt-3">
            We use Google Analytics to understand which tools people use and how the site performs.
            Google Analytics uses cookies to collect anonymous usage data, such as the pages visited,
            approximate location (city or country level), device type and browser type. It does not
            collect your images, files or file contents. Your files are processed locally in your
            browser and are never sent to Google Analytics.
          </p>
          <p className="mt-3">
            You can opt out of Google Analytics with the Google Analytics Opt-out Browser Add-on, or by
            blocking third-party cookies in your browser settings. Blocking cookies does not stop the
            tools from working.
          </p>
          <p className="mt-3">
            PixelTools is free to use, and we show advertising provided by Google AdSense to support the
            site. Third-party vendors, including Google, use cookies to serve ads based on your prior
            visits to this website and other websites. Google&apos;s use of advertising cookies enables
            it and its partners to serve ads to you based on your visits to this site and/or other sites
            on the internet.
          </p>
          <p className="mt-3">
            You can opt out of personalised advertising by visiting{" "}
            <a href="https://www.google.com/settings/ads" className="font-semibold text-brand hover:underline" target="_blank" rel="noopener noreferrer">
              Google Ads Settings
            </a>
            , or opt out of some third-party vendors&apos; use of cookies at{" "}
            <a href="https://www.aboutads.info/choices/" className="font-semibold text-brand hover:underline" target="_blank" rel="noopener noreferrer">
              aboutads.info
            </a>
            . You can read how Google uses data from sites that use its services in{" "}
            <a href="https://policies.google.com/technologies/partner-sites" className="font-semibold text-brand hover:underline" target="_blank" rel="noopener noreferrer">
              Google&apos;s Privacy &amp; Terms
            </a>
            . Advertising cookies do not give advertisers access to your images or files — your files are
            still processed only in your browser, as described above.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900">Third-party links</h2>
          <p className="mt-3">
            Our site may link to other websites. We are not responsible for their content or privacy
            practices, so please read their policies.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900">Children</h2>
          <p className="mt-3">
            PixelTools is a general-purpose tool and is not directed at children under 13. We do not
            knowingly collect personal information from children.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900">Changes to this policy</h2>
          <p className="mt-3">
            We may update this policy from time to time. The date at the top shows when it was last
            changed.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900">Contact</h2>
          <p className="mt-3">
            Questions about this policy? Email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-brand hover:underline">
              {CONTACT_EMAIL}
            </a>{" "}
            or visit our{" "}
            <Link href="/contact" className="font-semibold text-brand hover:underline">
              contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}