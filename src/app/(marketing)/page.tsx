import type { Metadata } from "next";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { ChevronDown, ChevronRight } from "lucide-react";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { DraftPreview } from "@/components/marketing/DraftPreview";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "WillBuddy: put your wishes in writing, one question at a time",
      },
    ],
  },
};

const BUTTON =
  "inline-flex min-h-13 items-center justify-center rounded-lg px-3 text-center sm:px-6 font-semibold transition-colors";
const BUTTON_SOLID = `${BUTTON} bg-pine text-white hover:bg-[#35513F]`;
const BUTTON_OUTLINE = `${BUTTON} border-[1.5px] border-pine bg-white text-pine hover:bg-[#F0EBE4]`;
const H2 =
  "font-display text-[1.75rem] leading-[1.25] tracking-[-0.015em] text-[#2D2A26] md:text-[2.375rem]";
const TEXT_LINK =
  "font-semibold text-moss underline decoration-[#A8B9AA] underline-offset-4 hover:decoration-moss";

function HeroSection({ isAuthed }: { isAuthed: boolean }) {
  return (
    <section className="px-5 pb-16 pt-10 sm:px-8 md:pb-24 md:pt-16">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-16">
        <div className="lg:pt-10">
          <h1 className="font-display text-[2.125rem] leading-[1.18] tracking-[-0.02em] text-[#2D2A26] sm:text-5xl lg:text-[3.375rem]">
            Put your wishes in writing, one question at a time.
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-[#5B4F3E]">
            WillBuddy asks Texas families plain-English questions about
            children, property, healthcare, and finances. Your answers become
            draft documents for a licensed attorney to review.
          </p>

          {isAuthed ? (
            <TrackedLink
              href="/session"
              event="continue_cta_clicked"
              eventProperties={{ location: "hero", label: "Continue your plan" }}
              className={`${BUTTON_SOLID} mt-8`}
              data-testid="cta-hero-continue"
              data-agent-action="continue-plan"
            >
              Continue your plan
            </TrackedLink>
          ) : (
            <div className="mt-8">
              <p id="hero-planning-for" className="font-semibold text-[#2D2A26]">
                Who are you planning for?
              </p>
              <div
                role="group"
                aria-labelledby="hero-planning-for"
                className="mt-3 grid max-w-md grid-cols-[1.25fr_1fr] gap-3"
              >
                <TrackedLink
                  href="/onboarding?planning_for=couple"
                  event="signup_cta_clicked"
                  eventProperties={{
                    location: "hero_inline",
                    label: "Me and my partner",
                    answer: "couple",
                  }}
                  className={BUTTON_SOLID}
                  data-testid="cta-hero-couple"
                  data-agent-action="start-plan"
                >
                  Me and my partner
                </TrackedLink>
                <TrackedLink
                  href="/onboarding?planning_for=individual"
                  event="signup_cta_clicked"
                  eventProperties={{
                    location: "hero_inline",
                    label: "Just me",
                    answer: "individual",
                  }}
                  className={BUTTON_OUTLINE}
                  data-testid="cta-hero-individual"
                  data-agent-action="start-plan"
                >
                  Just me
                </TrackedLink>
              </div>
            </div>
          )}
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#5B4F3E]">
            Planning is free. Drafts are $49 once, and only if you want them.
          </p>
        </div>

        <DraftPreview planHref={isAuthed ? "/session" : "/onboarding"} />
      </div>
    </section>
  );
}

function FactsSection() {
  const facts = [
    ["About 15 minutes", "Answers save as you go, so you can stop and come back."],
    ["Texas only", "Questions and drafts are written for Texas residents."],
    ["Not a law firm", "A licensed attorney should review every draft before you sign."],
    ["Your answers stay yours", "We never use them to train AI models."],
  ] as const;

  return (
    <section aria-label="Before you start" className="border-y border-[#DDD4C7] px-5 sm:px-8">
      <dl className="mx-auto grid max-w-6xl sm:grid-cols-2 lg:grid-cols-4">
        {facts.map(([term, detail]) => (
          <div
            key={term}
            className="border-b border-[#DDD4C7] py-5 last:border-b-0 sm:py-7 sm:pr-8 sm:[&:nth-last-child(-n+2)]:border-b-0 lg:border-b-0"
          >
            <dt className="font-semibold text-[#2D2A26]">{term}</dt>
            <dd className="mt-1 text-[15px] leading-relaxed text-[#5B4F3E]">{detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const PLAN_SECTIONS = [
  {
    topic: "Your family",
    question: "What are your names, and who are your children?",
    drafts: "Used in every draft",
  },
  {
    topic: "Guardians",
    question: "Who would you want to raise your children if you could not?",
    drafts: "Guardianship Designation",
    note: "Only if you have, or are expecting, a child under 18",
  },
  {
    topic: "Property",
    question: "How would you like your assets distributed?",
    drafts: "Last Will and Testament",
  },
  {
    topic: "Healthcare",
    question: "Who should make medical decisions for you if you cannot?",
    drafts: "Medical Power of Attorney and HIPAA Authorization",
  },
  {
    topic: "Finances",
    question: "Who should manage your finances if you are alive but cannot?",
    drafts: "Durable Power of Attorney",
  },
] as const;

function PlanSection() {
  return (
    <section id="how-it-works" className="px-5 py-16 sm:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 className={`${H2} max-w-lg`}>What you decide, and what it turns into</h2>
          <p className="text-lg leading-relaxed text-[#5B4F3E]">
            Pick the sections you need. &ldquo;Not sure yet&rdquo; is a fine
            answer, and you can skip a section and come back to it.
          </p>
        </div>

        <div className="mt-10 border-t-2 border-[#2D2A26]">
          <div
            aria-hidden="true"
            className="hidden grid-cols-[10rem_1fr_19rem] gap-8 border-b border-[#DDD4C7] py-3 text-sm font-semibold text-[#6F6455] md:grid"
          >
            <span>Section</span>
            <span>A question you&apos;ll answer</span>
            <span>The draft it feeds</span>
          </div>
          <ul>
            {PLAN_SECTIONS.map((section) => (
              <li
                key={section.topic}
                className="grid gap-1.5 border-b border-[#DDD4C7] py-6 md:grid-cols-[10rem_1fr_19rem] md:items-baseline md:gap-8"
              >
                <h3 className="text-[15px] font-semibold text-moss">{section.topic}</h3>
                <p className="font-display text-lg leading-relaxed text-[#2D2A26] md:text-xl">
                  {section.question}
                </p>
                <p className="mt-1 text-[15px] leading-relaxed text-[#5B4F3E] md:mt-0">
                  <span className="font-semibold text-[#2D2A26]">{section.drafts}</span>
                  {"note" in section && (
                    <span className="block text-sm text-[#6F6455]">{section.note}</span>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function RolesSection() {
  return (
    <section className="bg-pine px-5 py-16 text-[#DCE2DA] sm:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-3xl font-display text-[1.75rem] leading-[1.25] tracking-[-0.015em] text-white md:text-[2.375rem]">
          <span className="block">You do the deciding.</span>{" "}
          <span className="block">Your attorney does the law.</span>
        </h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-12">
          <div>
            <h3 className="font-display text-xl text-white">You, on WillBuddy</h3>
            <p className="mt-3 leading-relaxed">
              Work through the questions alone or with your partner. Review
              every answer on one page and change anything before you pay.
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl text-white">WillBuddy</h3>
            <p className="mt-3 leading-relaxed">
              Places your answers into fixed Texas templates and gives you PDF
              drafts, plus a private link you can send to an attorney.
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl text-white">Your attorney</h3>
            <p className="mt-3 leading-relaxed">
              Checks the drafts against your situation, finalizes them, and
              oversees signing, witnesses, and notarization. Until then, it is
              a draft, not a finished legal document.
            </p>
            <a
              href="https://www.texasbar.com/AM/Template.cfm?Section=Find_A_Lawyer&Template=/CustomSource/MemberDirectory/MemberDirectory.cfm"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center font-semibold text-white underline decoration-white/50 underline-offset-4 hover:decoration-white"
            >
              Find one in the State Bar of Texas directory
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ResourcesSection() {
  const tools = [
    ["Who inherits without a will?", "/tools/texas-intestacy-calculator"],
    ["How ready is my plan?", "/tools/estate-planning-readiness"],
    ["What could planning cost?", "/tools/texas-estate-planning-cost-calculator"],
    ["Which power of attorney do I need?", "/tools/texas-power-of-attorney-navigator"],
    ["Will or living trust?", "/blog/wills-vs-trusts-texas"],
  ] as const;
  const reading = [
    ["Choosing a guardian in Texas", "/blog/choosing-a-guardian"],
    ["How a living trust works in Texas", "/guides/living-trust-texas"],
    ["What a living trust costs in Texas", "/guides/living-trust-cost-texas"],
    ["All guides", "/guides"],
    ["All articles", "/blog"],
    ["Research and methodology", "/research"],
  ] as const;

  return (
    <section className="px-5 py-16 sm:px-8 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <h2 className={H2}>
            <span className="block">Not ready to plan?</span>{" "}
            <span className="block">Answer one question first.</span>
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#5B4F3E]">
            These tools are free and show your result without an account.
          </p>
          <ul className="mt-8 border-t border-[#DDD4C7]">
            {tools.map(([label, href]) => (
              <li key={href} className="border-b border-[#DDD4C7]">
                <TrackedLink
                  href={href}
                  event="homepage_resource_clicked"
                  eventProperties={{ resource_type: "tool", href }}
                  className="group flex min-h-16 items-center justify-between gap-4 py-3 font-display text-lg leading-snug text-[#2D2A26] decoration-moss underline-offset-[6px] hover:text-moss hover:underline md:text-xl"
                >
                  <span className="text-balance">{label}</span>
                  <ChevronRight
                    aria-hidden="true"
                    className="size-5 shrink-0 text-[#6F6455] group-hover:text-moss"
                  />
                </TrackedLink>
              </li>
            ))}
          </ul>
          <TrackedLink
            href="/tools"
            event="homepage_resource_clicked"
            eventProperties={{ resource_type: "tools_hub", href: "/tools" }}
            className={`${TEXT_LINK} mt-5 inline-flex min-h-11 items-center`}
          >
            View all free tools
          </TrackedLink>
        </div>

        <div className="self-start rounded-2xl bg-[#F0EBE4] p-6 sm:p-8 lg:mt-2">
          <h3 className="font-display text-xl text-[#2D2A26]">Read before you decide</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-[#5B4F3E]">
            Plain-English explanations. The guides link to the Texas statutes
            and agencies they rely on.
          </p>
          <ul className="mt-4">
            {reading.map(([label, href]) => (
              <li key={href}>
                <TrackedLink
                  href={href}
                  event="homepage_resource_clicked"
                  eventProperties={{ resource_type: "content", href }}
                  className={`${TEXT_LINK} inline-flex min-h-11 items-center`}
                >
                  {label}
                </TrackedLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function PricingSection({ isAuthed }: { isAuthed: boolean }) {
  const rows = [
    {
      name: "Plan",
      price: "Free",
      items: [
        "Every planning question",
        "Saved answers you can edit anytime",
        "A summary of all your decisions",
        "A side-by-side comparison with your partner",
      ],
    },
    {
      name: "Draft documents",
      price: "$49 once",
      items: [
        "Every draft your plan covers, up to five",
        "One combined PDF, or a separate PDF for each",
        "A private link to share with your attorney",
        "No subscription",
      ],
    },
  ] as const;

  return (
    <section id="pricing" className="border-t border-[#DDD4C7] px-5 py-16 sm:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className={H2}>Free to decide. $49 for the drafts.</h2>
        <div className="mt-10 grid overflow-hidden rounded-2xl border border-[#CFC4B4] bg-white md:grid-cols-2">
          {rows.map((row) => (
            <div
              key={row.name}
              className="border-b border-[#CFC4B4] p-6 last:border-b-0 sm:p-10 md:border-b-0 md:border-r md:last:border-r-0"
            >
              <h3 className="font-semibold text-[#5B4F3E]">{row.name}</h3>
              <p className="mt-1 font-display text-4xl tracking-[-0.02em] text-[#2D2A26]">
                {row.price}
              </p>
              <ul className="mt-6 list-disc space-y-2.5 pl-5 leading-relaxed text-[#5B4F3E] marker:text-[#8A7F70]">
                {row.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-12">
          <p className="max-w-2xl text-[15px] leading-relaxed text-[#5B4F3E]">
            Attorney fees are separate and set by the attorney you choose.{" "}
            <Link href="/tools/texas-estate-planning-cost-calculator" className={TEXT_LINK}>
              Compare cost assumptions
            </Link>{" "}
            or read the{" "}
            <Link href="/refunds" className={TEXT_LINK}>
              14-day refund policy
            </Link>
            .
          </p>
          {isAuthed ? (
            <TrackedLink
              href="/session"
              event="continue_cta_clicked"
              eventProperties={{ location: "pricing", label: "Continue your plan" }}
              className={`${BUTTON_SOLID} shrink-0`}
              data-testid="cta-pricing-continue"
              data-agent-action="continue-plan"
            >
              Continue your plan
            </TrackedLink>
          ) : (
            <TrackedLink
              href="/onboarding"
              event="signup_cta_clicked"
              eventProperties={{ location: "pricing", label: "Start free" }}
              className={`${BUTTON_SOLID} shrink-0`}
              data-testid="cta-pricing-start"
              data-agent-action="start-plan"
            >
              Start free
            </TrackedLink>
          )}
        </div>
      </div>
    </section>
  );
}

const FAQ_ITEMS = [
  {
    question: "Is this legal advice?",
    answer:
      "No. WillBuddy prepares draft documents from your answers. It is not a law firm and does not provide legal advice. A licensed Texas estate planning attorney should review and finalize your documents before you sign them.",
  },
  {
    question: "Do I still need a lawyer?",
    answer:
      "Yes. An attorney should check the drafts against your circumstances and oversee signing, witnesses, and notarization under Texas law. WillBuddy helps you arrive with your decisions already organized.",
  },
  {
    question: "Can I talk instead of typing?",
    answer:
      "Not right now. Voice planning is paused. The step-by-step questions cover every section and every draft.",
  },
  {
    question: "How long does it take?",
    answer:
      "Plan on about 15 minutes total. Most sections take 4 minutes or less, and your answers save as you go, so you can stop and pick up later.",
  },
  {
    question: "Can I plan on my own?",
    answer:
      "Yes. You can plan alone, or invite a partner to answer separately and then compare where you agree and where you need to talk.",
  },
  {
    question: "What if I change my mind?",
    answer:
      "You can edit any answer. The summary page shows every decision in one place so you can adjust it before downloading your drafts.",
  },
  {
    question: "How is my information protected?",
    answer:
      "Your answers and documents are encrypted in transit and at rest, and we never use your personal information to train AI models. Please don't enter account numbers or passwords; WillBuddy never needs them.",
  },
  {
    question: "Does it work outside Texas?",
    answer:
      "No. Estate law differs from state to state, and WillBuddy's questions and drafts are written for Texas residents only.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "WillBuddy Document Package",
  image: [absoluteUrl("/opengraph-image")],
  description:
    "Up to five Texas draft estate planning documents (last will and testament, guardianship designation, medical power of attorney, durable power of attorney, and HIPAA authorization) prepared from a guided plan for attorney review.",
  brand: { "@type": "Brand", name: "WillBuddy" },
  url: siteConfig.url,
  offers: {
    "@type": "Offer",
    price: "49.00",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    url: siteConfig.url,
  },
};

function FAQSection() {
  return (
    <section id="questions" className="bg-[#F0EBE4] px-5 py-16 sm:px-8 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)] lg:gap-16">
        <div>
          <h2 className={H2}>Common questions</h2>
          <p className="mt-4 leading-relaxed text-[#5B4F3E]">
            Something else?{" "}
            <Link href="/contact" className={TEXT_LINK}>
              Contact support
            </Link>
            .
          </p>
        </div>
        <div className="border-t border-[#CFC4B4]">
          {FAQ_ITEMS.map((faq) => (
            <details key={faq.question} className="group border-b border-[#CFC4B4]">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-lg font-semibold leading-snug text-[#2D2A26] [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDown
                  aria-hidden="true"
                  className="size-5 shrink-0 text-[#6F6455] transition-transform group-open:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              <p className="max-w-[68ch] pb-6 leading-relaxed text-[#5B4F3E]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default async function LandingPage() {
  const { userId } = await auth();
  const isAuthed = Boolean(userId);

  return (
    <main className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <HeroSection isAuthed={isAuthed} />
      <FactsSection />
      <PlanSection />
      <RolesSection />
      <ResourcesSection />
      <PricingSection isAuthed={isAuthed} />
      <FAQSection />
    </main>
  );
}
