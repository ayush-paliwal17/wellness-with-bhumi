import Image from "next/image";
import Link from "next/link";
import { site, blogPosts, features, contact } from "@/data/site";

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:py-14">
      <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] items-center">
        <div className="space-y-6">
          <span className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold uppercase tracking-[0.32em] text-emerald-700">
            Yoga & wellness
          </span>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            {site.name} helps you move with more calm, confidence, and clarity.
          </h1>
          <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            {site.description} Personalized sessions for stress relief, mobility, and mindful living—designed for beginners and regular practitioners alike.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-7 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              Book a session
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3 text-sm font-semibold text-slate-900 transition hover:border-emerald-600 hover:text-emerald-700"
            >
              Read the blog
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl bg-slate-100 p-6">
              <p className="text-sm text-slate-500">Instructor</p>
              <p className="mt-2 text-xl font-semibold text-slate-900">{contact.name}</p>
            </div>
            <div className="rounded-3xl bg-slate-100 p-6">
              <p className="text-sm text-slate-500">Phone</p>
              <p className="mt-2 text-xl font-semibold text-slate-900">{contact.phone}</p>
            </div>
            <div className="rounded-3xl bg-slate-100 p-6">
              <p className="text-sm text-slate-500">Instagram</p>
              <p className="mt-2 text-xl font-semibold text-emerald-700">{contact.instagram}</p>
            </div>
          </div>
        </div>
        <div className="rounded-[2rem] bg-slate-100 p-6 shadow-xl ring-1 ring-slate-200 sm:p-8">
          <Image
            src={site.heroImage}
            alt="Yoga hero illustration"
            width={720}
            height={520}
            className="rounded-[1.75rem] object-cover"
          />
        </div>
      </section>
      <section className="mt-16 grid gap-6 lg:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.title} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">{feature.title}</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">{feature.description}</p>
          </div>
        ))}
      </section>
      <section className="mt-16 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Latest from the blog</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Simple habits for a calmer daily routine.
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-600 hover:text-emerald-700"
          >
            Explore all posts
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {blogPosts.slice(0, 3).map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group overflow-hidden rounded-[1.75rem] border border-slate-200 transition hover:-translate-y-1 hover:border-emerald-200"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <Image src={post.image} alt={post.title} fill className="object-cover" />
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">{post.date}</p>
                <h3 className="mt-3 text-xl font-semibold text-slate-900">{post.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="mt-16 rounded-[2rem] bg-emerald-600 p-10 text-white shadow-xl sm:p-14">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-200">Ready to begin?</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Connect with Bhumi and start your wellness journey.
            </h2>
          </div>
          <div className="space-y-4">
            <p className="max-w-2xl text-sm leading-7 text-emerald-100 sm:text-base">
              Personalized yoga, meditation, and self-care support for your pace. Reach out today to schedule a session or ask a question.
            </p>
            <Link
              href="/contact"
              className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-slate-100"
            >
              Contact Bhumi
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
