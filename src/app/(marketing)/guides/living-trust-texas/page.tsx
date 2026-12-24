import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { absoluteUrl, siteConfig } from "@/lib/site";

const canonicalPath = "/guides/living-trust-texas";
const reviewedOn = "2026-12-07";

const sources = {
  trusts: "https://statutes.capitol.texas.gov/Docs/PR/htm/PR.112.htm",
  trustsStatic: "https://tcss.legis.texas.gov/resources/PR/htm/PR.112.htm",
  todd: "https://tcss.legis.texas.gov/resources/ES/htm/ES.114.htm",
  podAccounts: "https://tcss.legis.texas.gov/resources/ES/htm/ES.113.htm",
  intestacy: "https://statutes.capitol.texas.gov/Docs/ES/htm/ES.201.htm",
  smallEstate: "https://tcss.legis.texas.gov/resources/ES/htm/ES.205.htm",
  wills: "https://statutes.capitol.texas.gov/Docs/ES/htm/ES.251.htm",
  muniment: "https://tcss.legis.texas.gov/resources/ES/htm/ES.257.htm",
  independentAdmin: "https://tcss.legis.texas.gov/resources/ES/htm/ES.401.htm",
  homesteadTax: "https://tcss.legis.texas.gov/resources/TX/htm/TX.11.htm",
  probate: "https://www.sll.texas.gov/faqs/?category=Wills+%26+Estates",
  ladyBird: "https://www.sll.texas.gov/faqs/what-is-a-lady-bird-deed/",
};

const faqs = [
  {
    question: "Do I need a living trust in Texas if I already have a will?",
    answer:
      "Not automatically. Texas recognizes independent administration (Estates Code Chapter 401), muniment of title (Chapter 257), Transfer on Death Deeds (Chapter 114), and payable-on-death accounts (Chapter 113). A living trust is commonly discussed when you own real estate in multiple states, want detailed incapacity management under a successor trustee, need ongoing distribution controls for beneficiaries, or prioritize privacy—and are ready to fund and maintain it.",
  },
  {
    question: "Does a living trust avoid probate in Texas?",
    answer:
      "Only for assets validly transferred into or coordinated with the trust before death or incapacity. Property left outside the trust usually passes through its own beneficiary designation, survivorship agreement, Transfer on Death Deed, or probate under a pour-over will (or Texas intestacy if no will or nonprobate transfer applies).",
  },
  {
    question: "How does a Texas Transfer on Death Deed compare to a living trust for a home?",
    answer:
      "Under Texas Estates Code Chapter 114, a Transfer on Death Deed (TODD) is a revocable, nontestamentary deed recorded during life to name who receives Texas real estate at death without forming a trust, though it cannot be created using a power of attorney (Section 114.054(b)) and does not manage property during incapacity or split ongoing distributions. Counsel can compare a TODD, enhanced life estate ('Lady Bird') deed, will, and trust for your title and mortgage facts.",
  },
  {
    question: "Does a revocable living trust protect assets from creditors or nursing-home costs in Texas?",
    answer:
      "No, not as a general rule for the person creating the trust. Under Texas Property Code Section 112.035(d), if the settlor is also a beneficiary of the trust, spendthrift provisions do not stop the settlor's creditors from reaching the settlor's beneficial interest. Medicaid eligibility and irrevocable asset-protection planning follow separate legal rules that require licensed elder-law advice.",
  },
  {
    question: "Does a living trust eliminate estate or income taxes in Texas?",
    answer:
      "No. Texas currently does not impose a state estate or inheritance tax, and transferring property into a typical revocable living trust does not remove those assets from federal estate-tax calculations or eliminate income taxes. Ask a Texas estate attorney and CPA about your federal estate-tax exposure and Texas homestead property-tax exemption rules under Tax Code Section 11.13(j).",
  },
] as const;

export const metadata: Metadata = {
  title: "Living Trust in Texas: How It Works, Alternatives, and When You Need One",
  description:
    "A source-backed Texas living trust guide covering revocable vs. irrevocable trusts, funding, probate alternatives (independent administration, muniment of title, TODD), homestead rules, and attorney questions.",
  alternates: { canonical: canonicalPath },
  openGraph: {
    title: "Living Trust in Texas: How It Works & Texas Alternatives",
    description:
      "Understand how a Texas revocable living trust works, what Texas probate alternatives exist, why funding matters, and what questions to bring an attorney.",
    type: "article",
    url: canonicalPath,
    publishedTime: "2026-07-13",
    modifiedTime: reviewedOn,
    authors: ["WillBuddy Editorial Team"],
    images: ["/opengraph-image"],
  },
};

function SourceLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 font-semibold text-[#4A6A4D] underline decoration-[#5B7A5E]/35 underline-offset-2"
    >
      {children}
      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
    </a>
  );
}

export default function LivingTrustTexasPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "Living Trust in Texas: How It Works, Alternatives, and When You Need One",
        description:
          "A source-backed Texas guide to revocable living trusts, funding, Texas probate alternatives, homestead rules, successor trustees, and attorney preparation.",
        datePublished: "2026-07-13",
        dateModified: reviewedOn,
        author: { "@type": "Organization", name: "WillBuddy Editorial Team" },
        publisher: { "@type": "Organization", name: siteConfig.name },
        mainEntityOfPage: absoluteUrl(canonicalPath),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Guides", item: absoluteUrl("/guides") },
          {
            "@type": "ListItem",
            position: 3,
            name: "Living trust in Texas",
            item: absoluteUrl(canonicalPath),
          },
        ],
      },
    ],
  };

  return (
    <main className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <header className="border-b border-[#E8E0D6] bg-[#F0EBE4]/60 px-5 sm:px-8 py-14 md:py-20">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-[#6F6455]">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
            <Link href="/guides">Guides</Link> <span aria-hidden="true">/</span>{" "}
            <span>Living trust in Texas</span>
          </nav>
          <p className="mt-8 text-sm font-semibold text-[#446348]">
            Texas trust guide
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-heading)] text-4xl tracking-[-0.015em] leading-tight text-[#2D2A26] md:text-5xl">
            Living trust in Texas: how it works, when it helps, and what it does not replace.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-[#5B4F3E]">
            <strong>Direct answer:</strong> A Texas revocable living trust is a
            legal arrangement created during your lifetime to hold and manage
            specific property through a trustee and pass funded assets outside
            probate. It only governs property actually transferred or connected
            to the trust, does not replace a will&apos;s guardian nomination or
            powers of attorney, and competes in Texas with simpler tools like
            independent administration, muniment of title, and Transfer on
            Death Deeds.
          </p>
          <div className="mt-7 rounded-2xl border border-[#D8CDBF] bg-white/80 p-5 text-sm leading-relaxed text-[#5B4F3E]">
            <strong className="text-[#2D2A26]">Editorial note:</strong>{" "}
            Source-checked against primary Texas statutes by the WillBuddy
            Editorial Team on December 7, 2026; pending licensed Texas attorney
            review. This guide was not attorney-reviewed. WillBuddy is not a law firm
            and does not provide legal advice.
          </div>

          <nav aria-label="On this page" className="mt-7 flex flex-wrap gap-2 text-xs font-semibold">
            {[
              ["What a trust is", "#what-it-is"],
              ["Revocable vs. irrevocable", "#revocable-vs-irrevocable"],
              ["Texas alternatives", "#texas-alternatives"],
              ["Trust vs. will", "#trust-vs-will"],
              ["Funding & homestead", "#funding"],
              ["6 steps", "#steps"],
              ["FAQs", "#faqs"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="inline-flex min-h-11 items-center rounded-lg border border-[#D8CDBF] bg-white px-3.5 text-[#365239] transition hover:border-[#5B7A5E]"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <article className="px-5 sm:px-8 py-14 md:py-20">
        <div className="mx-auto max-w-3xl space-y-14">
          <section id="what-it-is">
            <h2 className="font-[family-name:var(--font-heading)] text-3xl tracking-[-0.015em] text-[#2D2A26]">
              What a Texas living trust is
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed text-[#5B4F3E]">
              <p>
                A trust separates three legal roles. The <strong>settlor</strong>{" "}
                (sometimes called grantor or trustor) creates the trust and
                contributes property. The <strong>trustee</strong> holds legal
                title and administers trust property under the written trust
                terms. <strong>Beneficiaries</strong> receive distributions or
                benefits the document defines. In a typical revocable living
                trust, you serve as initial trustee and beneficiary while
                capable, and a named <strong>successor trustee</strong> steps in
                if you become incapacitated or die.
              </p>
              <p>
                <SourceLink href={sources.trusts}>
                  Texas Property Code Chapter 112
                </SourceLink>{" "}
                governs trust creation, intent, trust property, revocation, and
                spendthrift rules. Section 112.001 recognizes creation by
                property transfer, declaration, or other enumerated methods,
                Section 112.004 sets written-evidence requirements for trusts
                holding real or personal property, and Section 112.005 confirms
                that a trust cannot exist without trust property. Read the
                statutory text in{" "}
                <SourceLink href={sources.trustsStatic}>
                  Chapter 112 (Sections 112.001–112.051)
                </SourceLink>{" "}
                rather than relying on a generic form built for another state.
              </p>
            </div>
          </section>

          <section id="revocable-vs-irrevocable">
            <h2 className="font-[family-name:var(--font-heading)] text-3xl tracking-[-0.015em] text-[#2D2A26]">
              Revocable vs. irrevocable living trusts in Texas
            </h2>
            <p className="mt-4 leading-relaxed text-[#5B4F3E]">
              Under Texas Property Code Section 112.051, a settlor may revoke
              a Texas trust unless the trust instrument expressly states that it
              is irrevocable. That distinction drives control, creditor
              exposure, and tax treatment.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-[#E8E0D6]">
              <table className="min-w-full divide-y divide-[#E8E0D6] text-left text-sm">
                <thead className="bg-[#F0EBE4] text-[#2D2A26]">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Feature</th>
                    <th className="px-5 py-4 font-semibold">Revocable living trust</th>
                    <th className="px-5 py-4 font-semibold">Irrevocable trust</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E0D6] text-[#5B4F3E]">
                  <tr>
                    <td className="px-5 py-4 font-medium">Amendments &amp; control</td>
                    <td className="px-5 py-4">
                      Settlor can amend or revoke in writing during capacity (Sec. 112.051)
                    </td>
                    <td className="px-5 py-4">
                      Generally cannot be unilaterally changed without specific legal mechanisms
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium">Settlor&apos;s creditors</td>
                    <td className="px-5 py-4">
                      Does not shield the settlor&apos;s own beneficial interest from creditors (Sec. 112.035(d))
                    </td>
                    <td className="px-5 py-4">
                      Depending on structure and retained rights, may serve specialized protection goals with counsel
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium">Common Texas use case</td>
                    <td className="px-5 py-4">
                      Incapacity continuity, multistate real estate, privacy, and post-death distribution rules
                    </td>
                    <td className="px-5 py-4">
                      Special-needs planning, Medicaid planning, life-insurance trusts, or federal tax planning
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="texas-alternatives">
            <h2 className="font-[family-name:var(--font-heading)] text-3xl tracking-[-0.015em] text-[#2D2A26]">
              What “avoiding probate” means in Texas (and Texas-specific alternatives)
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed text-[#5B4F3E]">
              <p>
                Many national trust pitches cite probate horror stories from
                states with slow, fee-percentage court procedures. Texas is
                different. While probate can still take months and legal fees,
                Texas law offers streamlined probate and nonprobate paths that
                can make a trust unnecessary for some households. Review the{" "}
                <SourceLink href={sources.probate}>
                  Texas State Law Library probate overview
                </SourceLink>{" "}
                and compare the options below before choosing.
              </p>
            </div>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-[#E8E0D6]">
              <table className="min-w-full divide-y divide-[#E8E0D6] text-left text-sm">
                <thead className="bg-[#F0EBE4] text-[#2D2A26]">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Texas tool</th>
                    <th className="px-5 py-4 font-semibold">Primary Texas authority</th>
                    <th className="px-5 py-4 font-semibold">What it handles well</th>
                    <th className="px-5 py-4 font-semibold">Key tradeoff</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E0D6] text-[#5B4F3E]">
                  <tr>
                    <td className="px-5 py-4 font-medium">Revocable living trust</td>
                    <td className="px-5 py-4">
                      <SourceLink href={sources.trustsStatic}>Prop. Code Ch. 112</SourceLink>
                    </td>
                    <td className="px-5 py-4">
                      Out-of-state property, incapacity management, staged payouts, privacy
                    </td>
                    <td className="px-5 py-4">
                      Higher upfront cost; requires full retitling &amp; ongoing funding discipline
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium">Will + independent administration</td>
                    <td className="px-5 py-4">
                      <SourceLink href={sources.independentAdmin}>Est. Code Ch. 401</SourceLink>
                    </td>
                    <td className="px-5 py-4">
                      Guardian nominations, executor authority, lower-supervision Texas probate
                    </td>
                    <td className="px-5 py-4">
                      Still involves probate filing and a public will record after death
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium">Muniment of title</td>
                    <td className="px-5 py-4">
                      <SourceLink href={sources.muniment}>Est. Code Ch. 257</SourceLink>
                    </td>
                    <td className="px-5 py-4">
                      Clearing title under a valid will when no administration is needed and unsecured debts are paid
                    </td>
                    <td className="px-5 py-4">
                      No executor appointed; unsuitable if debts exist or an administrator is needed
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium">Transfer on Death Deed (TODD)</td>
                    <td className="px-5 py-4">
                      <SourceLink href={sources.todd}>Est. Code Ch. 114</SourceLink>
                    </td>
                    <td className="px-5 py-4">
                      Passing a Texas home outside probate without creating a trust
                    </td>
                    <td className="px-5 py-4">
                      Cannot be signed by an agent under POA (Sec. 114.054(b)); offers no incapacity management
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium">Lady Bird deed (enhanced life estate)</td>
                    <td className="px-5 py-4">
                      <SourceLink href={sources.ladyBird}>Texas State Law Library FAQ</SourceLink>
                    </td>
                    <td className="px-5 py-4">
                      Transferring Texas real estate at death while keeping lifetime control
                    </td>
                    <td className="px-5 py-4">
                      Must be drafted accurately for title, warranty, and Medicaid rules
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium">POD / TOD accounts &amp; Small Estate Affidavit</td>
                    <td className="px-5 py-4">
                      <SourceLink href={sources.podAccounts}>Est. Code Ch. 113</SourceLink>{" "}
                      &amp;{" "}
                      <SourceLink href={sources.smallEstate}>Ch. 205</SourceLink>
                    </td>
                    <td className="px-5 py-4">
                      Bank/brokerage designations; statutory small-estate transfers when no will exists
                    </td>
                    <td className="px-5 py-4">
                      Fragmented designations can create uneven shares; Ch. 205 has strict eligibility caps
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="trust-vs-will">
            <h2 className="font-[family-name:var(--font-heading)] text-3xl tracking-[-0.015em] text-[#2D2A26]">
              Living trust vs. will in Texas
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-[#E8E0D6]">
              <table className="min-w-full divide-y divide-[#E8E0D6] text-left text-sm">
                <thead className="bg-[#F0EBE4] text-[#2D2A26]">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Job</th>
                    <th className="px-5 py-4 font-semibold">Will</th>
                    <th className="px-5 py-4 font-semibold">Living trust</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E0D6] text-[#5B4F3E]">
                  <tr>
                    <td className="px-5 py-4 font-medium">Takes effect</td>
                    <td className="px-5 py-4">At death, after valid execution</td>
                    <td className="px-5 py-4">During life under its terms</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium">Minor-child guardian</td>
                    <td className="px-5 py-4">Can nominate a guardian</td>
                    <td className="px-5 py-4">Does not replace the will&apos;s nomination job</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium">Probate path</td>
                    <td className="px-5 py-4">Probate may be needed for will-controlled property</td>
                    <td className="px-5 py-4">Properly funded trust property can pass under trust administration</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium">Lifetime management</td>
                    <td className="px-5 py-4">Does not manage assets during incapacity</td>
                    <td className="px-5 py-4">Successor trustee provisions can address trust assets</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-5 leading-relaxed text-[#5B4F3E]">
              This is rarely an either-or choice. A trust-based plan commonly
              pairs the trust with a <strong>pour-over will</strong> to catch
              property left outside the trust and nominate guardians for minor
              children. Any will still must satisfy Texas execution law in{" "}
              <SourceLink href={sources.wills}>Texas Estates Code Chapter 251</SourceLink>.
              Not sure which direction fits your facts? Run our five-question decision tool in the{" "}
              <Link href="/blog/wills-vs-trusts-texas" className="font-semibold text-[#4A6A4D] underline underline-offset-2">
                Texas will vs. trust guide
              </Link>{" "}
              or model what happens without a will in our{" "}
              <Link href="/tools/texas-intestacy-calculator" className="font-semibold text-[#4A6A4D] underline underline-offset-2">
                Texas intestacy calculator
              </Link>.
            </p>
          </section>

          <section id="funding">
            <h2 className="font-[family-name:var(--font-heading)] text-3xl tracking-[-0.015em] text-[#2D2A26]">
              Funding, Texas homestead, and community property
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed text-[#5B4F3E]">
              <p>
                Signing a trust agreement does not automatically move every
                asset into it. Funding is the work of changing title or
                coordinating beneficiary designations so each asset follows the
                trust plan. A house typically requires a signed, notarized, and
                recorded deed; non-retirement financial accounts require
                institution-specific retitling forms; business interests require
                checking operating, shareholder, or partnership transfer rules.
              </p>
              <p>
                Texas real estate needs special care. When transferring a
                primary residence into a revocable trust, confirm that the trust
                meets the “qualifying trust” occupancy requirements in{" "}
                <SourceLink href={sources.homesteadTax}>
                  Texas Tax Code Section 11.13(j)
                </SourceLink>{" "}
                so you preserve your residence homestead property-tax exemption,
                and have counsel verify title insurance continuity, lender
                notices, and community- vs. separate-property characterization.
                Retirement accounts (IRAs and 401(k)s) are usually coordinated
                via beneficiary designations rather than retitling ownership to
                avoid unintended income-tax consequences.
              </p>
              <p>
                Follow every asset category step by step in our{" "}
                <Link href="/guides/living-trust-funding-checklist-texas" className="font-semibold text-[#4A6A4D] underline underline-offset-2">
                  Texas living trust funding checklist
                </Link>{" "}
                and see what attorney quotes typically include (and exclude) in our{" "}
                <Link href="/guides/living-trust-cost-texas" className="font-semibold text-[#4A6A4D] underline underline-offset-2">
                  living trust cost in Texas guide
                </Link>{" "}
                or{" "}
                <Link href="/tools/texas-estate-planning-cost-calculator" className="font-semibold text-[#4A6A4D] underline underline-offset-2">
                  Texas estate-planning cost calculator
                </Link>.
              </p>
            </div>
          </section>

          <section id="steps">
            <h2 className="font-[family-name:var(--font-heading)] text-3xl tracking-[-0.015em] text-[#2D2A26]">
              When a trust conversation is worth it—and 6 steps to prepare
            </h2>
            <ul className="mt-5 space-y-3 text-[#5B4F3E]">
              {[
                "You own real estate in more than one state and want to discuss avoiding multiple probate proceedings.",
                "You want a successor trustee to manage funded assets seamlessly during incapacity under detailed instructions.",
                "A beneficiary needs staged distributions, spendthrift safeguards, or special-needs coordination drafted by counsel.",
                "Privacy, business continuity, or blended-family planning justifies higher setup and ongoing funding upkeep.",
                "You are prepared to complete retitling and keep future acquisitions connected to the trust.",
              ].map((item) => (
                <li key={item} className="rounded-xl bg-[#F0EBE4]/60 px-5 py-4 leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ["01", "Inventory assets & titles", "List real estate parcels, accounts, beneficiary designations, debts, and business interests."],
                ["02", "Compare Texas paths", "Review intestacy defaults under Chapter 201 and compare a will, TODD, and trust with counsel."],
                ["03", "Choose key people", "Name initial/successor trustees, pour-over will executor, guardians, and POA agents."],
                ["04", "Draft & sign properly", "Work with a Texas lawyer on trust terms, pour-over will, durable POA, medical POA, and HIPAA."],
                ["05", "Fund every target asset", "Record Texas deeds, submit bank/brokerage trust forms, and confirm beneficiary updates."],
                ["06", "Review after life events", "Recheck trust funding after buying property, refinancing, marriage, divorce, or birth."],
              ].map(([num, title, body]) => (
                <div key={num} className="rounded-2xl border border-[#E8E0D6] bg-white p-5">
                  <p className="text-xs font-bold text-[#446348]">{num}</p>
                  <h3 className="mt-1.5 font-semibold text-[#2D2A26]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B4F3E]">{body}</p>
                </div>
              ))}
            </div>

            <p className="mt-6 leading-relaxed text-[#5B4F3E]">
              Remember: without a valid will or nonprobate transfer,{" "}
              <SourceLink href={sources.intestacy}>Texas Estates Code Chapter 201</SourceLink>{" "}
              sets default inheritance shares—which often split separate and
              community property differently than couples expect.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl tracking-[-0.015em] text-[#2D2A26]">
              Limits that deserve plain language
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Limit title="Not automatic asset protection">
                Under Texas Property Code Section 112.035(d), a self-settled
                revocable trust does not shield your own beneficial interest
                from your creditors. Ask counsel about exact trust types and exceptions.
              </Limit>
              <Limit title="Not an automatic tax strategy">
                Moving property into a revocable trust does not, by itself,
                remove assets from federal estate tax or eliminate income tax.
              </Limit>
              <Limit title="Not a substitute for every document">
                A trust does not replace medical directives, financial powers
                of attorney for assets outside it, or a will&apos;s guardian
                nomination.
              </Limit>
              <Limit title="Not maintenance-free">
                New assets, trustee changes, beneficiary changes, refinances,
                and life events require funding updates and legal review.
              </Limit>
            </div>
          </section>

          <section id="faqs">
            <h2 className="font-[family-name:var(--font-heading)] text-3xl tracking-[-0.015em] text-[#2D2A26]">
              Frequently asked questions about living trusts in Texas
            </h2>
            <div className="mt-6 space-y-4">
              {faqs.map((faq) => (
                <details key={faq.question} className="rounded-2xl border border-[#E8E0D6] bg-white p-5">
                  <summary className="cursor-pointer font-semibold text-[#2D2A26]">{faq.question}</summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#5B4F3E]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[#D8CDBF] bg-[#F4F7F3] p-6">
            <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#2D2A26]">
              Continue your Texas planning research
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                ["Texas living trust funding checklist", "/guides/living-trust-funding-checklist-texas"],
                ["What a living trust may cost in Texas", "/guides/living-trust-cost-texas"],
                ["Will vs. trust in Texas (with interactive 5-question decision tool)", "/blog/wills-vs-trusts-texas"],
                ["Texas estate-planning hub (wills, guardians, executors, POAs)", "/texas-estate-planning"],
              ].map(([label, href]) => (
                <li key={href} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#446348]" aria-hidden="true" />
                  <Link href={href} className="font-semibold text-[#365239] underline underline-offset-2">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-3xl bg-[#365239] p-7 text-white md:p-10">
            <h2 className="font-[family-name:var(--font-heading)] text-3xl tracking-[-0.015em]">
              Prepare a better attorney conversation
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-white/85">
              Bring an asset inventory, current ownership and beneficiary
              information, family priorities, incapacity concerns, trustee
              candidates, and questions about funding. Ask what the engagement
              includes after signing and how future assets should be handled.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80">
              WillBuddy does not create trusts. It can help you organize estate
              planning decisions, draft your Texas will and incapacity documents,
              and prepare an attorney conversation about whether a trust belongs
              in your Texas plan.
            </p>
            <Link
              href="/onboarding"
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-[#2D2A26]"
            >
              Organize my decisions
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </section>
        </div>
      </article>
    </main>
  );
}

function Limit({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-[#E8E0D6] bg-white p-5">
      <h3 className="font-semibold text-[#2D2A26]">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#5B4F3E]">{children}</p>
    </div>
  );
}
