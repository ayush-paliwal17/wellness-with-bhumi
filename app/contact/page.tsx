import Link from "next/link";
import { contact } from "@/data/site";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10 lg:py-14">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Get in touch</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Reach out to Bhumi for classes, events, or a wellness consultation.
          </h1>
          <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">
            Use the details below to send a quick message or connect on Instagram. Bhumi will reply as soon as possible and can help you choose the right session.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="rounded-3xl bg-slate-50 p-6">
              <p className="text-sm font-semibold text-slate-900">Phone</p>
              <p className="mt-3 text-base text-slate-600">{contact.phone}</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-6">
              <p className="text-sm font-semibold text-slate-900">Email</p>
              <p className="mt-3 text-base text-slate-600">{contact.email}</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-6">
              <p className="text-sm font-semibold text-slate-900">Instagram</p>
              <Link href={contact.instagramUrl} className="mt-3 block text-base text-emerald-700" target="_blank">
                {contact.instagram}
              </Link>
            </div>
          </div>
          <div className="mt-10 rounded-3xl bg-emerald-600 p-8 text-white shadow-lg">
            <p className="text-base leading-7">
              Want to send a message now? Click below to open your email app with a quick note.
            </p>
            <Link
              href={`mailto:${contact.email}?subject=${encodeURIComponent("Yoga inquiry")}`}
              className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-slate-100"
            >
              Send an email
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
