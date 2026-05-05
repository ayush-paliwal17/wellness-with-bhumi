import Link from "next/link";
import { site } from "@/data/site";

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
        <Link href="/" className="text-xl font-semibold tracking-tight text-slate-900">
          {site.name}
        </Link>
        <nav className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-600">
          <Link href="/about" className="transition hover:text-emerald-700">
            About
          </Link>
          <Link href="/blog" className="transition hover:text-emerald-700">
            Blog
          </Link>
          <Link
            href="/contact"
            className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
