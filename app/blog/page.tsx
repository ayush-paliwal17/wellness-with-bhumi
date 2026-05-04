import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/data/site";

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10 lg:py-14">
      <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Well-being articles</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Yoga, mindfulness, and balanced living.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              Explore short, practical posts on breathing, stretching, and small habits that support a calmer daily routine.
            </p>
          </div>
          <div className="w-full max-w-sm overflow-hidden rounded-[1.75rem] bg-slate-100 sm:w-auto">
            <Image src="/images/blog.svg" alt="Blog illustration" width={320} height={240} className="object-cover" />
          </div>
        </div>
      </section>
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        {blogPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-emerald-200"
          >
            <div className="relative h-52 w-full overflow-hidden">
              <Image src={post.image} alt={post.title} fill className="object-cover" />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-slate-500">
                <span>{post.date}</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="mt-4 text-2xl font-semibold text-slate-900">{post.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{post.excerpt}</p>
              <div className="mt-6 text-sm font-semibold text-emerald-700">Read more →</div>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
