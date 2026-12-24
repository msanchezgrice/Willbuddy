"use client";

import { useId, useState } from "react";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { PREVIEW_CLAUSES } from "@/lib/marketing-clauses";

type Answers = Record<string, [string, string]>;

const EMPTY: Answers = {
  children: ["", ""],
  estate: ["", ""],
  healthcare: ["", ""],
};

/**
 * Type an answer, watch it land in the real clause. Values live only in
 * component state: never stored, sent, or attached to analytics.
 */
export function DraftPreview({ planHref }: { planHref: string }) {
  const uid = useId();
  const [activeId, setActiveId] = useState(PREVIEW_CLAUSES[0].id);
  const [answers, setAnswers] = useState<Answers>(EMPTY);
  const clause =
    PREVIEW_CLAUSES.find((item) => item.id === activeId) ?? PREVIEW_CLAUSES[0];
  const values = answers[clause.id];

  function setAnswer(index: number, value: string) {
    setAnswers((current) => {
      const next = [...current[clause.id]] as [string, string];
      next[index] = value;
      return { ...current, [clause.id]: next };
    });
  }

  return (
    <section
      aria-label="Try a question"
      data-testid="draft-preview"
      className="ph-no-capture w-full"
    >
      <fieldset>
        <legend className="sr-only">Choose a part of the plan to try</legend>
        <div className="flex gap-1">
          {PREVIEW_CLAUSES.map((item) => {
            const active = item.id === clause.id;
            return (
              <label
                key={item.id}
                className={`flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-t-xl px-3 text-sm font-semibold transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-moss sm:flex-none sm:px-5 ${
                  active
                    ? "bg-[#E6E0D4] text-[#2D2A26]"
                    : "text-[#5B4F3E] hover:bg-[#F0EBE4]"
                }`}
              >
                <input
                  type="radio"
                  name={`${uid}-clause`}
                  value={item.id}
                  checked={active}
                  onChange={() => setActiveId(item.id)}
                  className="sr-only"
                />
                {item.tab}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div
        className={`rounded-b-2xl rounded-tr-2xl bg-[#E6E0D4] p-4 sm:p-6 ${
          clause.id === "children" ? "" : "rounded-tl-2xl"
        }`}
      >
        <div className="grid gap-4">
          {clause.questions.map((question, index) => (
            <label key={question.prompt} className="block">
              <span className="block text-[15px] font-semibold leading-snug text-[#2D2A26]">
                {question.prompt}
              </span>
              <input
                type="text"
                value={values[index]}
                onChange={(event) => setAnswer(index, event.target.value)}
                maxLength={48}
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                data-1p-ignore
                data-lpignore="true"
                placeholder="Type any name to try it"
                className="mt-2 h-12 w-full rounded-lg border border-[#A99D8B] bg-white px-3.5 text-base text-pen outline-none placeholder:text-[#6F6455] focus:border-moss focus:ring-2 focus:ring-moss/25"
              />
            </label>
          ))}
        </div>

        <div className="mt-5 bg-white px-5 pb-5 pt-6 shadow-[0_1px_0_#cfc6b6,0_14px_30px_-18px_rgba(45,42,38,0.45)] sm:px-8 sm:pb-7 sm:pt-8">
          <p className="text-center font-display text-base font-bold text-[#2D2A26] sm:text-lg">
            {clause.document}
          </p>
          <p
            className="mt-4 font-display text-[15px] leading-[2] text-[#2D2A26] sm:mt-5 sm:text-[17px]"
            data-testid="draft-preview-clause"
          >
            {clause.body.map((part, index) => {
              if (typeof part === "string") return part;
              const value = values[part.answer].trim();
              return value ? (
                <span key={index} className="pen">
                  {value}
                </span>
              ) : (
                <span key={index} className="pen-blank">
                  {clause.questions[part.answer].blank}
                </span>
              );
            })}
          </p>
          <p className="mt-5 border-t border-[#DDD4C7] pt-3 text-[13px] leading-snug text-[#6F6455]">
            Excerpt of a draft for attorney review. Not signed, not final.
          </p>
        </div>

        <div className="mt-4 flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[#5B4F3E]">
            What you type here stays on this page. It isn&apos;t saved or sent.
          </p>
          <TrackedLink
            href={planHref}
            event="signup_cta_clicked"
            eventProperties={{ location: "draft_preview", label: "Start the full plan" }}
            className="inline-flex min-h-11 shrink-0 items-center font-semibold text-[#2D2A26] underline decoration-[#8A7F70] underline-offset-4 hover:decoration-[#2D2A26]"
            data-testid="cta-preview-start"
            data-agent-action="start-plan"
          >
            Start the full plan
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
