import Link from "next/link";
import ToolCard from "@/components/ToolCard";
import { bySlug } from "@/lib/tools";

export const metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist. Try one of these popular PixelTools instead.",
  robots: { index: false, follow: true },
};

const POPULAR_SLUGS = ["compress-image-to-50kb", "image-resizer", "webp-to-jpg"];

export default function NotFound() {
  const tools = POPULAR_SLUGS.map((s) => bySlug(s)).filter(
    (t): t is NonNullable<typeof t> => Boolean(t)
  );
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Page not found</h1>
      <p className="mt-4 text-lg text-slate-600">
        Sorry — the page you are looking for does not exist or was moved. It may have been a mistyped
        address or an old link.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-xl bg-brand px-6 py-3 font-semibold text-white"
        >
          Go to Homepage
        </Link>
        <Link
          href="/tools"
          className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold"
        >
          Browse All Tools
        </Link>
      </div>
      <h2 className="mt-12 text-2xl font-bold">Try one of these popular tools</h2>
      <div className="mt-6 grid gap-4 text-left sm:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </div>
  );
}
