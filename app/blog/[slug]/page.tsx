import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, site } from "@/data/site";

type Params = {
  params: {
    slug: string;
  };
};

function findPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: Params) {
  const post = findPost(params.slug);
  if (!post) {
    return {
      title: "Post not found",
    };
  }

  return {
    title: `${post.title} | ${site.name}`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: Params) {
  const post = findPost(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 lg:py-14">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Blog article</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">{post.title}</h1>
            <p className="mt-4 text-sm uppercase tracking-[0.3em] text-slate-500">
              {post.date} · {post.readTime}
            </p>
          </div>
          <Link
            href="/blog"
            className="rounded-full border border-slate-300 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-200 hover:text-emerald-700"
          >
            Back to blog
          </Link>
        </div>
        <div className="mt-10 overflow-hidden rounded-[1.75rem] bg-slate-100">
          <Image src={post.image} alt={post.title} width={1080} height={520} className="h-full w-full object-cover" />
        </div>
        <div className="mt-10 space-y-6 text-base leading-8 text-slate-700 sm:text-lg">
          {post.content.split("\n\n").map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
