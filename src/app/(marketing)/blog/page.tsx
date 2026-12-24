import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { formatPostDate, getReadingTimeMinutes } from "@/lib/blog/types";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog — Estate Planning, Explained for Texas Families",
  description:
    "Plain-English guides on wills, guardianship, powers of attorney, and the conversations that make estate planning work — written for Texas families.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `Blog | ${siteConfig.name}`,
    description:
      "Plain-English guides on wills, guardianship, powers of attorney, and the conversations that make estate planning work.",
    url: "/blog",
    type: "website",
    images: ["/opengraph-image"],
  },
};

const QUICK_LINK =
  "inline-flex min-h-11 items-center font-semibold text-moss underline decoration-[#A8B9AA] underline-offset-4 hover:decoration-moss";

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <main className="flex-1 px-5 py-10 sm:px-8 md:py-16">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)] lg:gap-16">
        <header className="lg:sticky lg:top-10 lg:self-start">
          <h1 className="font-display text-[2.125rem] leading-[1.18] tracking-[-0.02em] text-[#2D2A26] md:text-[2.75rem]">
            Estate planning, explained for Texas families
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#5B4F3E]">
            Plain-English guides on wills, guardianship, powers of attorney, and
            the hard conversations that make a plan actually happen.
          </p>
          <ul className="mt-6">
            <li>
              <Link href="/texas-estate-planning" className={QUICK_LINK}>
                Start with the Texas planning guide
              </Link>
            </li>
            <li>
              <Link href="/tools" className={QUICK_LINK}>
                Free planning tools
              </Link>
            </li>
            <li>
              <Link href="/research" className={QUICK_LINK}>
                Research and methodology
              </Link>
            </li>
          </ul>
        </header>

        <div>
          <ul className="border-t-2 border-[#2D2A26]">
            {posts.map((post) => (
              <li key={post.slug} className="border-b border-[#DDD4C7]">
                <Link href={`/blog/${post.slug}`} className="group block py-7">
                  <h2 className="font-display text-xl leading-snug text-[#2D2A26] decoration-moss underline-offset-[6px] group-hover:text-moss group-hover:underline md:text-2xl">
                    {post.title}
                  </h2>
                  <p className="mt-2 leading-relaxed text-[#5B4F3E]">
                    {post.description}
                  </p>
                  <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[#6F6455]">
                    <span className="font-semibold text-[#5B4F3E]">{post.category}</span>
                    <span>{formatPostDate(post.date)}</span>
                    <span>{getReadingTimeMinutes(post.content)} min read</span>
                  </p>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-12 rounded-2xl bg-pine p-7 text-white sm:p-10">
            <h2 className="font-display text-2xl leading-snug tracking-[-0.015em]">
              Ready to make your own plan?
            </h2>
            <p className="mt-3 max-w-md leading-relaxed text-[#DCE2DA]">
              Answer one question at a time and leave with Texas draft documents
              your attorney can review.
            </p>
            <Link
              href="/onboarding"
              className="mt-6 inline-flex min-h-12 items-center rounded-lg bg-white px-6 font-semibold text-pine transition-colors hover:bg-[#F0EBE4]"
            >
              Start your estate plan
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
