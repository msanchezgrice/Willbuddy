import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-[100dvh] flex-col px-5 pb-12">
      <div className="mx-auto flex h-16 w-full max-w-md items-center justify-between">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center font-display text-xl font-bold text-[#2D2A26]"
        >
          WillBuddy
        </Link>
        <Link
          href="/contact"
          className="inline-flex min-h-11 items-center text-[15px] font-semibold text-moss underline decoration-[#A8B9AA] underline-offset-4 hover:decoration-moss"
        >
          Get help
        </Link>
      </div>
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center py-10 md:py-20">
        {children}
      </div>
    </main>
  );
}
