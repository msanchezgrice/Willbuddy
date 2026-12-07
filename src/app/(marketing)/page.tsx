import { auth } from "@clerk/nextjs/server";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { absoluteUrl, siteConfig } from "@/lib/site";
import {
  Mic,
  ClipboardCheck,
  Handshake,
  Check,
  ChevronDown,
  ArrowRight,
  BookOpen,
  Compass,
} from "lucide-react";

const CTA_PRIMARY_CLASS =
  "inline-block bg-[#5B7A5E] hover:bg-[#4A6A4D] text-white font-semibold text-lg px-12 py-4 rounded-full shadow-lg shadow-[#5B7A5E]/20 transition-all hover:-translate-y-0.5";

const CTA_PRICING_CLASS =
  "inline-block bg-[#5B7A5E] hover:bg-[#4A6A4D] text-white font-semibold px-10 py-3.5 rounded-full shadow-lg shadow-[#5B7A5E]/20 transition-all hover:-translate-y-0.5";

function HeroSection({ isAuthed }: { isAuthed: boolean }) {
  return (
    <section className="px-6 pt-20 pb-24 md:pt-32 md:pb-32">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-sm tracking-widest uppercase text-[#9B8E7E] mb-6">
          Guided estate planning for Texas families
        </p>
        <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-bold text-[#2D2A26] mb-6 leading-tight tracking-tight">
          Talk it through or answer step by step.
        </h1>
        <p className="mx-auto mb-6 max-w-xl text-base leading-relaxed text-[#5B4F3E]">
          WillBuddy is a guided estate-planning tool for Texas families. In
          about 15 minutes, by voice or step-by-step answers, you decide
          guardianship, wills, healthcare wishes, and powers of attorney. For
          a one-time $49, you get five Texas-compliant draft documents to
          review with a licensed attorney. WillBuddy is not a law firm and
          does not provide legal advice.
        </p>
        <p className="text-lg md:text-xl text-[#5B4F3E] mb-4 leading-relaxed max-w-xl mx-auto">
          WillBuddy is an AI coach that walks you and your partner through
          wills, guardianship, healthcare wishes, and powers of attorney —
          by conversation or step-by-step answers.
        </p>
        <p className="text-base text-[#5B7A5E] font-medium mb-10">
          Draft documents generated. Ready for attorney review.
        </p>
        {isAuthed ? (
          <TrackedLink
            href="/session"
            event="continue_cta_clicked"
            eventProperties={{ location: "hero", label: "Continue your plan" }}
            className={CTA_PRIMARY_CLASS}
            data-testid="cta-hero-continue"
            data-agent-action="continue-plan"
          >
            Continue your plan
          </TrackedLink>
        ) : (
          <div className="mx-auto max-w-md">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#5B7A5E]">
              Let&apos;s start — who are you planning for?
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <TrackedLink
                href="/onboarding?planning_for=couple"
                event="signup_cta_clicked"
                eventProperties={{
                  location: "hero_inline",
                  label: "Me and my partner",
                  answer: "couple",
                }}
                className="flex-1 rounded-2xl border border-[#5B7A5E] bg-[#5B7A5E] px-6 py-4 font-semibold text-white shadow-lg shadow-[#5B7A5E]/20 transition-all hover:-translate-y-0.5 hover:bg-[#4A6A4D]"
                data-testid="cta-hero-couple"
                data-agent-action="start-plan"
              >
                Me &amp; my partner
              </TrackedLink>
              <TrackedLink
                href="/onboarding?planning_for=individual"
                event="signup_cta_clicked"
                eventProperties={{
                  location: "hero_inline",
                  label: "Just me",
                  answer: "individual",
                }}
                className="flex-1 rounded-2xl border-2 border-[#5B7A5E] bg-white px-6 py-4 font-semibold text-[#5B7A5E] transition-all hover:-translate-y-0.5 hover:bg-[#5B7A5E]/5"
                data-testid="cta-hero-individual"
                data-agent-action="start-plan"
              >
                Just me
              </TrackedLink>
            </div>
            <p className="mt-4 text-sm text-[#9B8E7E]">
              Free to start · about 2 minutes to your first draft.
            </p>
            <p className="mt-2 text-sm font-medium text-[#5B7A5E]">
              Prefer not to use voice? Answer the same plan questions step by step.
            </p>
          </div>
        )}
        <p className="text-sm text-[#9B8E7E] mt-5">
          Work at your pace, switch methods anytime, and come back without
          starting over.
        </p>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [
    { label: "Texas-compliant documents" },
    { label: "Attorney-reviewed templates" },
    { label: "Encrypted in transit & at rest" },
    { label: "Never used to train AI models" },
  ];
  return (
    <section className="border-y border-[#E8E0D6] bg-white/60 px-6 py-6">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-8 gap-y-3">
        {items.map((item) => (
          <span
            key={item.label}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#5B4F3E]"
          >
            <Check className="h-4 w-4 text-[#5B7A5E]" strokeWidth={2.5} />
            {item.label}
          </span>
        ))}
      </div>
    </section>
  );
}

function ResourcesSection() {
  const tools = [
    ["Readiness quiz", "/tools/estate-planning-readiness"],
    ["Will vs. trust", "/blog/wills-vs-trusts-texas"],
    ["Who inherits without a will?", "/tools/texas-intestacy-calculator"],
    ["Estate-planning cost ranges", "/tools/texas-estate-planning-cost-calculator"],
    ["Power of attorney navigator", "/tools/texas-power-of-attorney-navigator"],
  ] as const;

  const content = [
    ["Texas estate-planning articles", "/blog"],
    ["Source-linked planning guides", "/guides"],
    ["Living trust in Texas", "/guides/living-trust-texas"],
    ["Living trust cost in Texas", "/guides/living-trust-cost-texas"],
    ["Choosing a guardian in Texas", "/blog/choosing-a-guardian"],
    ["Research and open methodology", "/research"],
  ] as const;

  return (
    <section className="px-6 py-14 md:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#5B7A5E]">
            Start with one useful answer
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-heading)] text-2xl font-bold text-[#2D2A26] md:text-3xl">
            Free tools and plain-English Texas guidance
          </h2>
          <p className="mt-3 leading-relaxed text-[#5B4F3E]">
            Not ready to build documents yet? Use a focused tool or learn the
            tradeoffs first. No account is required for any result below.
          </p>
          <TrackedLink
            href="/tools"
            event="homepage_resource_clicked"
            eventProperties={{ resource_type: "tools_hub", href: "/tools" }}
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#A8B9AA] bg-white px-5 py-2.5 text-sm font-semibold text-[#365239] transition hover:-translate-y-0.5 hover:border-[#5B7A5E] hover:shadow-sm"
          >
            View all free tools
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </TrackedLink>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl border border-[#D8CDBF] bg-[#F4F7F3] p-6">
            <Compass className="h-6 w-6 text-[#5B7A5E]" aria-hidden="true" />
            <h3 className="mt-4 font-[family-name:var(--font-heading)] text-xl font-bold text-[#2D2A26]">
              Find your next decision
            </h3>
            <div className="mt-4 divide-y divide-[#D8CDBF]">
              {tools.map(([label, href]) => (
                <TrackedLink
                  key={href}
                  href={href}
                  event="homepage_resource_clicked"
                  eventProperties={{ resource_type: "tool", href }}
                  className="group flex min-h-11 items-center justify-between gap-3 py-3 text-sm font-semibold text-[#365239]"
                >
                  {label}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </TrackedLink>
              ))}
            </div>
          </article>

          <article className="rounded-3xl border border-[#D8CDBF] bg-white p-6">
            <BookOpen className="h-6 w-6 text-[#B07A53]" aria-hidden="true" />
            <h3 className="mt-4 font-[family-name:var(--font-heading)] text-xl font-bold text-[#2D2A26]">
              Read before you decide
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#5B4F3E]">
              Browse practical explanations, primary Texas sources, and the
              limits behind our research.
            </p>
            <div className="mt-4 divide-y divide-[#E8E0D6]">
              {content.map(([label, href]) => (
                <TrackedLink
                  key={href}
                  href={href}
                  event="homepage_resource_clicked"
                  eventProperties={{ resource_type: "content", href }}
                  className="group flex min-h-11 items-center justify-between gap-3 py-3 text-sm font-semibold text-[#5B4F3E]"
                >
                  {label}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </TrackedLink>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      icon: <Mic className="w-6 h-6" />,
      title: "Have a conversation",
      description:
        "Choose a guided voice conversation or one focused question at a time. Both paths cover your family, wishes, worries, and the same planning decisions.",
    },
    {
      number: "02",
      icon: <ClipboardCheck className="w-6 h-6" />,
      title: "Review your decisions",
      description:
        "When you're done, WillBuddy shows you a clear summary of every decision you made. Guardians, assets, healthcare preferences — all organized and editable before anything gets drafted.",
    },
    {
      number: "03",
      icon: <Handshake className="w-6 h-6" />,
      title: "Hand it to your lawyer",
      description:
        "WillBuddy generates Texas-compliant draft documents from your answers. Share them with an estate attorney for final review, execution, and filing. You've done the hard part.",
    },
  ];

  return (
    <section className="px-6 py-20 md:py-28 bg-[#F0EBE4]/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl font-bold text-[#2D2A26] text-center mb-16">
          How it works
        </h2>

        {/* Mobile: vertical layout */}
        <div className="md:hidden space-y-12">
          {steps.map((step) => (
            <div key={step.number} className="relative pl-16">
              <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-[#5B7A5E]/10 flex items-center justify-center text-[#5B7A5E]">
                {step.icon}
              </div>
              <p className="text-xs font-semibold text-[#9B8E7E] uppercase tracking-wider mb-1">
                Step {step.number}
              </p>
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#2D2A26] mb-2">
                {step.title}
              </h3>
              <p className="text-[#5B4F3E] leading-relaxed text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Desktop: horizontal timeline */}
        <div className="hidden md:block">
          <div className="flex items-start gap-0">
            {steps.map((step, i) => (
              <div key={step.number} className="flex-1 relative">
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="absolute top-5 left-[calc(50%+24px)] right-0 h-px bg-[#E8E0D6]" />
                )}
                {i > 0 && (
                  <div className="absolute top-5 left-0 right-[calc(50%+24px)] h-px bg-[#E8E0D6]" />
                )}
                <div className="flex flex-col items-center text-center px-6">
                  <div className="w-10 h-10 rounded-full bg-[#5B7A5E]/10 flex items-center justify-center text-[#5B7A5E] mb-4 relative z-10">
                    {step.icon}
                  </div>
                  <p className="text-xs font-semibold text-[#9B8E7E] uppercase tracking-wider mb-1">
                    Step {step.number}
                  </p>
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#2D2A26] mb-3">
                    {step.title}
                  </h3>
                  <p className="text-[#5B4F3E] leading-relaxed text-sm max-w-[280px]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DocumentsSection() {
  const documents = [
    {
      name: "Last Will & Testament",
      description:
        "Directs how your property and assets are distributed. Names an executor to carry out your wishes.",
    },
    {
      name: "Guardianship Designation",
      description:
        "Names who raises your children if something happens to you. The decision most parents lose sleep over.",
    },
    {
      name: "Medical Power of Attorney",
      description:
        "Appoints someone to make healthcare decisions if you can't speak for yourself.",
    },
    {
      name: "Durable Power of Attorney",
      description:
        "Authorizes someone to handle your finances and legal matters if you're incapacitated.",
    },
    {
      name: "HIPAA Authorization",
      description:
        "Allows your designated people to access your medical records when they need to make decisions.",
    },
  ];

  return (
    <section className="px-6 py-20 md:py-28">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl font-bold text-[#2D2A26] text-center mb-4">
          What you&apos;ll create
        </h2>
        <p className="text-center text-[#9B8E7E] mb-14 max-w-lg mx-auto">
          Five Texas-compliant draft documents, generated from a single
          guided plan.
        </p>
        <ul className="space-y-6">
          {documents.map((doc) => (
            <li key={doc.name} className="flex gap-4">
              <div className="flex-shrink-0 mt-1">
                <Check className="w-5 h-5 text-[#5B7A5E]" strokeWidth={2.5} />
              </div>
              <div>
                <p className="font-semibold text-[#2D2A26] mb-0.5">
                  {doc.name}
                </p>
                <p className="text-sm text-[#5B4F3E] leading-relaxed">
                  {doc.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function WhyVoiceSection() {
  return (
    <section className="px-6 py-20 md:py-28 bg-[#F0EBE4]/50">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl font-bold text-[#2D2A26] text-center mb-6">
          Important decisions deserve a method that works for you.
        </h2>
        <div className="space-y-5 text-[#5B4F3E] leading-relaxed">
          <p>
            Estate planning is emotional. You&apos;re deciding who raises your
            kids. What happens to everything you&apos;ve built. How you want to
            be cared for.
          </p>
          <p>
            Sometimes those decisions happen by talking on the couch after the
            kids are asleep. Sometimes they are easier one focused question at
            a time, with room to pause and think.
          </p>
          <p>
            WillBuddy supports both. Talk naturally and get thoughtful follow-up
            questions, or type through the same plan step by step. You can switch,
            circle back, or change your mind without losing your work.
          </p>
          <p className="text-[#5B7A5E] font-medium">
            The best estate plan is the one you actually finish. Choose the path
            that helps you get there.
          </p>
        </div>
      </div>
    </section>
  );
}

function PricingSection({ isAuthed }: { isAuthed: boolean }) {
  const included = [
    "All 5 Texas-compliant draft documents",
    "Full answer history",
    "Shareable link for your attorney",
    "Resume your session anytime",
  ];

  return (
    <section id="pricing" className="px-6 py-20 md:py-28">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl font-bold text-[#2D2A26] mb-4">
          One price. Everything included.
        </h2>
        <p className="text-[#9B8E7E] mb-12">
          Free to start. Pay only when you&apos;re ready for documents.
        </p>

        <div className="bg-white border border-[#E8E0D6] rounded-2xl p-8 md:p-10 shadow-sm">
          <div className="mb-6">
            <span className="text-5xl md:text-6xl font-bold text-[#2D2A26]">
              $49
            </span>
            <p className="text-sm text-[#9B8E7E] mt-2">
              Complete document package
            </p>
          </div>

          <ul className="text-left space-y-3 mb-8 max-w-xs mx-auto">
            {included.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-[#5B4F3E]">
                <Check
                  className="w-4 h-4 text-[#5B7A5E] flex-shrink-0 mt-0.5"
                  strokeWidth={2.5}
                />
                {item}
              </li>
            ))}
          </ul>

          {isAuthed ? (
            <TrackedLink
              href="/session"
              event="continue_cta_clicked"
              eventProperties={{
                location: "pricing",
                label: "Continue your plan",
              }}
              className={CTA_PRICING_CLASS}
              data-testid="cta-pricing-continue"
              data-agent-action="continue-plan"
            >
              Continue your plan
            </TrackedLink>
          ) : (
            <TrackedLink
              href="/onboarding"
              event="signup_cta_clicked"
              eventProperties={{ location: "pricing", label: "Start for Free" }}
              className={CTA_PRICING_CLASS}
              data-testid="cta-pricing-start"
              data-agent-action="start-plan"
            >
              Start for Free
            </TrackedLink>
          )}
        </div>

        <p className="text-sm text-[#9B8E7E] mt-8 max-w-md mx-auto leading-relaxed">
          A typical estate plan costs $1,000 &ndash; $2,000 with an attorney
          starting from scratch. WillBuddy does the preparation so your
          attorney&apos;s time is spent on review, not discovery.
        </p>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-[#E8E0D6] bg-white text-left">
          <table className="min-w-full divide-y divide-[#E8E0D6] text-sm">
            <caption className="sr-only">
              WillBuddy pricing compared with a typical attorney-prepared
              estate plan
            </caption>
            <thead className="bg-[#F0EBE4] text-[#2D2A26]">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Option
                </th>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Typical cost
                </th>
                <th scope="col" className="px-5 py-4 font-semibold">
                  What you get
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E0D6] text-[#5B4F3E]">
              <tr>
                <th
                  scope="row"
                  className="px-5 py-4 font-medium text-[#2D2A26]"
                >
                  WillBuddy document package
                </th>
                <td className="px-5 py-4">$49 one-time</td>
                <td className="px-5 py-4">
                  Five Texas-compliant draft documents, full answer history,
                  and a shareable link for your attorney
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  className="px-5 py-4 font-medium text-[#2D2A26]"
                >
                  Attorney starting from scratch
                </th>
                <td className="px-5 py-4">$1,000 &ndash; $2,000 (typical)</td>
                <td className="px-5 py-4">
                  Full drafting and legal advice; WillBuddy handles the
                  preparation so attorney time goes to review
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

const FAQ_ITEMS = [
  {
    question: "Is this legal advice?",
    answer:
      "No. WillBuddy generates draft documents based on your conversation, but it is not a law firm and does not provide legal advice. Your documents should be reviewed, finalized, and executed with a licensed Texas estate planning attorney.",
  },
  {
    question: "What states do you support?",
    answer:
      "Texas only, right now. Estate law varies significantly by state, and we built WillBuddy to be deeply accurate for Texas families first. We plan to expand to other states in the future.",
  },
  {
    question: "How long does it take?",
    answer:
      "Plan on about 15 minutes total, whether you talk or type. Most sections take 4 minutes or less, and you can skip around, pause, or come back anytime — your session saves automatically.",
  },
  {
    question: "Can I do this alone?",
    answer:
      "Absolutely. WillBuddy works for individuals too. The guided plan adapts based on whether you're planning solo or with a partner.",
  },
  {
    question: "What if I need to come back later?",
    answer:
      "Sessions save automatically. Close the tab, come back tomorrow, pick up right where you left off. No work is lost.",
  },
  {
    question: "Do I still need a lawyer?",
    answer:
      "Yes. WillBuddy creates draft documents, but a licensed attorney should review them for accuracy, ensure they meet your specific circumstances, and supervise proper execution (signing, witnessing, notarization) under Texas law.",
  },
  {
    question: "Is my information secure?",
    answer:
      "Yes. Your conversations and documents are encrypted in transit and at rest. We never use your personal information to train AI models.",
  },
  {
    question: "What if I change my mind about a decision?",
    answer:
      "You can edit any decision before generating your final documents. After the guided plan, WillBuddy shows you a full summary where you can review and adjust anything.",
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
    "Five Texas-compliant draft estate planning documents — last will and testament, guardianship designation, medical power of attorney, durable power of attorney, and HIPAA authorization — generated from a guided plan and intended for attorney review.",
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

function FAQItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  return (
    <details className="group border-b border-[#E8E0D6] last:border-b-0">
      <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none text-left">
        <span className="font-semibold text-[#2D2A26]">{question}</span>
        <ChevronDown className="w-4 h-4 text-[#9B8E7E] flex-shrink-0 transition-transform group-open:rotate-180" />
      </summary>
      <p className="pb-5 text-sm text-[#5B4F3E] leading-relaxed pr-8">
        {answer}
      </p>
    </details>
  );
}

function FAQSection() {
  return (
    <section className="px-6 py-20 md:py-28 bg-[#F0EBE4]/50">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl font-bold text-[#2D2A26] text-center mb-14">
          Common questions
        </h2>
        <div className="bg-white border border-[#E8E0D6] rounded-2xl px-6 md:px-8 divide-y-0">
          {FAQ_ITEMS.map((faq) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
            />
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
      <TrustBar />
      <ResourcesSection />
      <HowItWorksSection />
      <DocumentsSection />
      <WhyVoiceSection />
      <PricingSection isAuthed={isAuthed} />
      <FAQSection />
    </main>
  );
}
