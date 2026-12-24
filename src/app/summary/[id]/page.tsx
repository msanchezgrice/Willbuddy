import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { createServiceClient } from "@/lib/supabase/server";
import { getDocumentCompleteness } from "@/lib/documents/generator";
import { isSessionPaid, verifyAndRecordCheckout } from "@/lib/payments";
import { docsForPlan, resolvePlan } from "@/lib/sections/plan";
import { decisionLabel } from "@/lib/sections/decision-label";
import { DOC_TYPE_LABELS } from "@/types";
import type { DocType, Decision, Section } from "@/types";
import { SummaryActions } from "./summary-client";
import { DecisionEditor } from "@/components/summary/DecisionEditor";
import { TranscriptViewer } from "@/components/summary/TranscriptViewer";
import { CoupleInvite } from "@/components/summary/CoupleInvite";
import { DocumentDownloadButton } from "@/components/summary/DocumentDownloadButton";

interface Props {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ checkout?: string }>;
}

export default async function SummaryPage({ params, searchParams }: Props) {
  const { id: sessionId } = await params;
  const { checkout } = await searchParams;
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const supabase = createServiceClient();

  // Load session
  const { data: session } = await supabase
    .from("sessions")
    .select("*")
    .eq("id", sessionId)
    .eq("user_id", userId)
    .single();

  if (!session) {
    redirect("/");
  }

  // Load decisions
  const { data: decisions } = await supabase
    .from("decisions")
    .select("*")
    .eq("session_id", sessionId)
    .order("created_at", { ascending: true });

  const allDecisions: Decision[] = (decisions as Decision[]) ?? [];

  // Only the documents this session's tailored plan actually produces.
  const planDocTypes = docsForPlan(
    resolvePlan(session.section_plan as Section[] | null)
  );

  // Check completeness for the document cards
  const completeness = getDocumentCompleteness(allDecisions);

  // Payment gate: documents are only downloadable after a completed payment.
  let paid = await isSessionPaid(supabase, sessionId);
  let justPaid = false;
  if (!paid && checkout) {
    // Returning from Stripe — verify immediately (don't wait for the webhook).
    if (await verifyAndRecordCheckout(supabase, sessionId, checkout)) {
      paid = true;
      justPaid = true;
    }
  }

  // Check for existing share token
  const { data: existingDoc } = await supabase
    .from("documents")
    .select("share_token")
    .eq("session_id", sessionId)
    .not("share_token", "is", null)
    .limit(1)
    .single();

  const shareToken = existingDoc?.share_token ?? null;

  // Load couple_session if this session is linked to one
  const { data: coupleSession } = session.couple_session_id
    ? await supabase
        .from("couple_sessions")
        .select("id, invite_token")
        .eq("id", session.couple_session_id)
        .single()
    : { data: null };

  // Group decisions by section for display
  const decisionsBySection: Record<string, Decision[]> = {};
  for (const dec of allDecisions) {
    if (!decisionsBySection[dec.section]) {
      decisionsBySection[dec.section] = [];
    }
    decisionsBySection[dec.section].push(dec);
  }

  return (
    <main className="min-h-screen bg-[#FAF8F5]">
      {/* Account bar */}
      <div className="border-b border-[#E8E0D6] bg-white px-5 sm:px-8">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between">
        <Link
          href="/"
          className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#2D2A26]"
        >
          WillBuddy
        </Link>
          <UserButton />
        </div>
      </div>

      <div className="bg-pine px-5 py-14 text-[#DCE2DA] sm:px-8 md:py-20">
        <div className="mx-auto max-w-5xl">
          <h1 className="max-w-3xl font-display text-3xl leading-tight tracking-[-0.015em] text-white md:text-5xl">
            Your decisions, in one place
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">
            You worked through the questions. Check each answer below and change
            anything that isn&apos;t right, then take your drafts to a Texas
            attorney to review and finalize.
          </p>
        </div>
      </div>

      {/* Decision Editor */}
      <DecisionEditor decisions={allDecisions} sessionId={sessionId} />

      {/* Document cards */}
      <div className="mx-auto w-full max-w-[68rem] px-5 py-12 sm:px-8">
        <h2 className="font-[family-name:var(--font-heading)] text-2xl tracking-[-0.015em] text-[#2D2A26]">
          Your drafts
        </h2>

        <p className="mb-8 mt-3 max-w-2xl leading-relaxed text-[#5B4F3E]">
          {paid
            ? "Download everything as one PDF, or grab individual documents to send to your attorney."
            : "This is what your answers cover so far. Payment gets you one combined PDF, or a separate PDF for each draft."}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {planDocTypes.map((docType) => {
            const isComplete = completeness[docType].complete;
            const missing = completeness[docType].missing;

            return (
              <div
                key={docType}
                className="flex flex-col rounded-2xl border border-[#DDD4C7] bg-white p-6"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#5B4F3E]">
                    {DOC_TYPE_LABELS[docType]}
                  </h3>
                  <span
                    className={`shrink-0 rounded-md px-2.5 py-1 text-[13px] font-semibold ${
                      isComplete
                        ? "bg-[#5B7A5E]/10 text-[#446348]"
                        : "bg-amber-100 text-amber-900"
                    }`}
                  >
                    {isComplete ? "Answers complete" : "Answers missing"}
                  </span>
                </div>

                {!isComplete && missing.length > 0 && (
                  <div className="mb-3">
                    <p className="mb-1 text-sm font-semibold text-amber-900">Still needed</p>
                    <ul className="space-y-0.5 text-sm text-[#5B4F3E]">
                      {missing.map((item) => (
                        <li key={item}>&#8226; {item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Key decisions for this doc */}
                <KeyDecisions docType={docType} decisions={allDecisions} />

                {paid && (
                <div className="mt-auto pt-5">
                  <DocumentDownloadButton
                    sessionId={sessionId}
                    docType={docType}
                    label="Download PDF"
                    isPaid={paid}
                  />
                </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Action buttons — client component handles paywall, downloads and share link */}
        <SummaryActions
          sessionId={sessionId}
          isPaid={paid}
          justPaid={justPaid}
          shareToken={shareToken}
          docLabels={planDocTypes.map((d) => DOC_TYPE_LABELS[d])}
        />

        {/* Couple invite CTA */}
        <CoupleInvite
          sessionId={sessionId}
          existingCoupleSessionId={coupleSession?.id ?? null}
          existingInviteToken={coupleSession?.invite_token ?? null}
        />

        {/* Lawyer referral section */}
        <div className="mt-12 rounded-2xl bg-[#F0EBE4] p-6 sm:p-10">
          <h2 className="font-[family-name:var(--font-heading)] mb-3 text-2xl tracking-[-0.015em] text-[#2D2A26]">
            Next, take the drafts to an attorney
          </h2>
          <p className="mb-6 max-w-2xl leading-relaxed text-[#5B4F3E]">
            These are draft documents. A licensed Texas estate planning attorney should
            review and finalize them before signing. They can tailor the
            wording to your situation and oversee signing.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="https://www.texasbar.com/AM/Template.cfm?Section=Find_A_Lawyer&Template=/CustomSource/MemberDirectory/MemberDirectory.cfm"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-pine px-6 font-semibold text-white transition-colors hover:bg-[#35513F]"
            >
              Find a Texas attorney
            </a>
            <a
              href="https://www.nolo.com/legal-encyclopedia/texas-estate-planning"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border-[1.5px] border-pine bg-white px-6 font-semibold text-pine transition-colors hover:bg-[#F0EBE4]"
            >
              Read about Texas estate law
            </a>
          </div>
          <p className="mt-6 text-sm text-[#6F6455]">
            WillBuddy is not a law firm and does not provide legal advice.
          </p>
        </div>
      </div>

      {/* Transcript Viewer */}
      <TranscriptViewer sessionId={sessionId} />
    </main>
  );
}

/** Show the key decisions relevant to each document type. */
function KeyDecisions({
  docType,
  decisions,
}: {
  docType: DocType;
  decisions: Decision[];
}) {
  // Map doc types to the relevant section + keys to show
  const relevantKeys: Record<DocType, { section: string; key: string }[]> = {
    will: [
      { section: "executor", key: "executor" },
      { section: "assets", key: "distribution" },
      { section: "assets", key: "inheritance_age" },
    ],
    guardianship: [
      { section: "guardianship", key: "primary_guardian" },
      { section: "guardianship", key: "backup_guardian" },
      { section: "guardianship", key: "special_wishes" },
    ],
    medical_poa: [
      { section: "healthcare", key: "medical_poa" },
      { section: "healthcare", key: "life_support" },
      { section: "healthcare", key: "organ_donation" },
    ],
    durable_poa: [
      { section: "executor", key: "financial_poa" },
      { section: "executor", key: "poa_activation" },
    ],
    hipaa: [
      { section: "healthcare", key: "medical_poa" },
    ],
  };

  const keys = relevantKeys[docType];
  const matching = keys
    .map(({ section, key }) =>
      decisions.find((dec) => dec.section === section && dec.key === key)
    )
    .filter(Boolean) as Decision[];

  if (matching.length === 0) return null;

  return (
    <div className="mt-3 pt-3 border-t border-[#F0EBE4]">
      <p className="mb-2 text-sm font-semibold text-[#5B4F3E]">From your answers</p>
      <ul className="space-y-1.5">
        {matching.map((dec) => (
          <li key={dec.id} className="flex items-start gap-2">
            <span
              className={`mt-2 size-1.5 shrink-0 rounded-full ${
                dec.confidence === "decisive"
                  ? "bg-[#5B7A5E]"
                  : dec.confidence === "needs_discussion"
                    ? "bg-amber-400"
                    : "bg-red-400"
              }`}
            />
            <span className="text-sm leading-relaxed text-[#5B4F3E]">
              <span className="inline-block font-semibold first-letter:uppercase">
                {decisionLabel(dec.key)}:
              </span>{" "}
              {dec.value.length > 80 ? dec.value.slice(0, 80) + "..." : dec.value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
