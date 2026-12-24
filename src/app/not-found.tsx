import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const DESTINATIONS = [
  ["Start or continue a plan", "/session"],
  ["Free Texas planning tools", "/tools"],
  ["Guides", "/guides"],
  ["Articles", "/blog"],
  ["Contact support", "/contact"],
] as const;

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1 px-5 py-12 sm:px-8 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-display text-[2.125rem] leading-[1.18] tracking-[-0.02em] sm:text-5xl">
            This page isn&apos;t here
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#5B4F3E]">
            The address may be mistyped, or the link may have expired. If
            someone shared a plan with you, ask them for a new link.
          </p>
          <ul className="mt-10 max-w-xl border-t border-[#DDD4C7]">
            {DESTINATIONS.map(([label, href]) => (
              <li key={href} className="border-b border-[#DDD4C7]">
                <Link
                  href={href}
                  className="flex min-h-14 items-center font-semibold text-moss underline-offset-4 hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
