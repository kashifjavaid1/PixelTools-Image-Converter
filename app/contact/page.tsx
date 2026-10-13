import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Questions, bug reports or ideas for a new tool? Get in touch with the PixelTools team by email.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-4xl font-extrabold tracking-tight">Contact Us</h1>
      <p className="mt-6 text-lg leading-relaxed text-slate-700">
        We would love to hear from you. Send us a message if you have a question, found a bug, or want
        to suggest a new tool.
      </p>

      <div className="mt-8 rounded-2xl bg-white p-6 ring-1 ring-slate-200">
        <h2 className="text-xl font-bold">Email</h2>
        <p className="mt-2 text-slate-700">
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-brand hover:underline">
            {CONTACT_EMAIL}
          </a>
        </p>
        <p className="mt-2 text-sm text-slate-500">We usually reply within 2-3 working days.</p>
      </div>

      {/*
        OPTIONAL FREE CONTACT FORM
        To add a working form without a backend, use Formspree (free tier) or Tally:
        1. Create a free form at https://formspree.io (or https://tally.so).
        2. Copy your form endpoint / embed code.
        3. Replace the commented form block below with your form, or paste the Tally
           embed snippet in its place. Keep the mailto link above as a fallback.
        Until then, the email box above is the contact method.
      */}
      {/*
      <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" className="mt-8 space-y-4 rounded-2xl bg-white p-6 ring-1 ring-slate-200">
        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold">Your email</label>
          <input id="contact-email" name="email" type="email" required className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5" />
        </div>
        <div>
          <label htmlFor="contact-message" className="block text-sm font-semibold">Message</label>
          <textarea id="contact-message" name="message" required rows={5} className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5" />
        </div>
        <button type="submit" className="rounded-xl bg-brand px-6 py-3 font-semibold text-white">Send message</button>
      </form>
      */}

      <h2 className="mt-10 text-2xl font-bold">When you report a problem</h2>
      <p className="mt-4 text-slate-700">
        To help us reply faster, please include these three things in your email:
      </p>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
        <li>
          <strong>Which tool you were using</strong> — for example, Compress Image to 50KB or WebP to
          JPG.
        </li>
        <li>
          <strong>Your browser and device</strong> — for example, Chrome on Android, or Safari on
          iPhone.
        </li>
        <li>
          <strong>What you expected and what happened instead</strong> — for example, the file size,
          the error message, or what the result looked like.
        </li>
      </ul>
      <p className="mt-6 text-sm text-slate-500">
        Please do not send us your private images. We never receive the files you process, so we cannot
        recover them for you.
      </p>
      <p className="mt-6 text-slate-700">
        Want to try a tool first? Browse{" "}
        <Link href="/tools" className="font-semibold text-brand hover:underline">
          all tools
        </Link>{" "}
        or read our{" "}
        <Link href="/privacy" className="font-semibold text-brand hover:underline">
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
}
