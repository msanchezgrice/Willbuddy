"use client";

import Link from "next/link";
import { ClerkFailed, ClerkLoading } from "@clerk/nextjs";

/** Loading and failure states for the hosted auth form, so it is never blank. */
export function AuthFormStatus({
  formName,
  note,
  heading,
}: {
  formName: string;
  /** Page heading until Clerk renders its own; omit when the page has one. */
  heading?: string;
  note?: string;
}) {
  const title = heading && (
    <h1 className="mb-6 w-full font-display text-[1.75rem] leading-tight tracking-[-0.015em] text-[#2D2A26]">
      {heading}
    </h1>
  );

  return (
    <>
      <ClerkLoading>
        {title}
        <p
          role="status"
          className="w-full rounded-xl border border-[#DDD4C7] bg-white px-5 py-10 text-center text-[#5B4F3E]"
        >
          Loading the {formName}…
        </p>
      </ClerkLoading>
      <ClerkFailed>
        {title}
        <div
          role="alert"
          className="w-full rounded-xl border border-[#CFC4B4] bg-white px-5 py-6 text-[#5B4F3E] sm:px-8"
        >
          <p className="font-semibold text-[#2D2A26]">
            The {formName} didn&apos;t load
          </p>
          <p className="mt-2 leading-relaxed">
            A content blocker or a weak connection can cause this.{" "}
            {note ?? "Reload the page to try again."}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-12 rounded-lg bg-pine px-5 font-semibold text-white transition-colors hover:bg-[#35513F]"
            >
              Reload the page
            </button>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center font-semibold text-moss underline underline-offset-4"
            >
              Contact support
            </Link>
          </div>
        </div>
      </ClerkFailed>
    </>
  );
}
