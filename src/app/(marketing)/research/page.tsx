import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3 } from "lucide-react";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Estate Planning Research",
  description: "Transparent estate-planning data, reports, sources, and research methods from WillBuddy.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  const jsonLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name: "Research", item: absoluteUrl("/research") },
  ] };
  return (
    <main className="flex-1 px-5 sm:px-8 py-10 md:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="text-sm text-[#6F6455]"><Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>Research</span></nav>
        <p className="mt-9 text-sm font-semibold text-[#446348]">WillBuddy Research</p>
        <h1 className="mt-4 max-w-4xl font-[family-name:var(--font-heading)] text-4xl leading-tight tracking-[-0.015em] text-[#2D2A26] md:text-5xl">Useful evidence, without pretending the data says more than it does.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#5B4F3E]">We publish source links, sample sizes, collection status, limitations, and the threshold a dataset must meet before we call it a finding.</p>
        <Link href="/research/texas-estate-planning-readiness" className="mt-12 block rounded-3xl border border-[#E8E0D6] bg-[#F7F4F0] p-7 transition hover:shadow-md md:p-9">
          <BarChart3 className="h-7 w-7 text-[#446348]" aria-hidden="true" />
          <p className="mt-5 text-xs font-bold text-[#446348]">Collecting responses</p>
          <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl tracking-[-0.015em] text-[#2D2A26]">Texas Estate Planning Readiness Report</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-[#5B4F3E]">Read the sourced national baseline, inspect the Texas methodology, and contribute a privacy-minimizing anonymous response.</p>
          <span className="mt-5 inline-flex items-center gap-2 font-semibold text-[#4A6A4D]">Open the report <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
        </Link>
      </div>
    </main>
  );
}
