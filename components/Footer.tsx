import Link from "next/link";
import { contact, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-900">{site.name}</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">Yoga, mindfulness, and wellness support for your day.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
          <Link href="/contact" className="transition hover:text-emerald-700">
            Contact
          </Link>
          <Link href={contact.instagramUrl} target="_blank" className="transition hover:text-emerald-700">
            {contact.instagram}
          </Link>
          <span className="text-slate-400">© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
