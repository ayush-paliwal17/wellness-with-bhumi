import Image from "next/image";
import Link from "next/link";
import { site, features } from "@/data/site";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10 lg:py-14">
      <section className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">About Sana</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Yoga and wellness guidance for every stage of your journey.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Sana offers warm, approachable yoga sessions that support your energy, focus and calm. Her style is gentle yet grounding, with practical tools for daily living and better rest.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <div key={feature.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-slate-900">{feature.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              Book a session
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-emerald-600 hover:text-emerald-700"
            >
              Read the blog
            </Link>
          </div>
        </div>
        <div className="rounded-[2rem] bg-slate-100 p-6 shadow-xl ring-1 ring-slate-200 sm:p-8">
          <Image
            src={site.aboutImage}
            alt="About Sana Yoga"
            width={680}
            height={460}
            className="rounded-[1.75rem] object-cover"
          />
        </div>
      </section>
      <section className="mt-16 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-semibold text-slate-900">What to expect</h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Each session is designed to help you move with ease, reduce tension and leave you feeling centered. Sana blends breathing practice, mindful movement, and small self-care habits you can use every day.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-emerald-50 p-5">
              <h3 className="font-semibold text-slate-900">Personal attention</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Guidance that honors your current fitness, flexibility, and goals.</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-emerald-50 p-5">
              <h3 className="font-semibold text-slate-900">Easy progress</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Small, sustainable habits for better posture, energy, and calm.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
