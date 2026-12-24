"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { SignUp } from "@clerk/nextjs";
import { ArrowLeft, Check } from "lucide-react";
import { AuthFormStatus } from "@/components/auth/AuthFormStatus";
import { captureAnalyticsEvent } from "@/lib/analytics/client";
import {
  CANONICAL_ORDER,
  PLAN_PRESETS,
  buildSectionPlan,
  defaultModules,
  sectionIsAvailable,
} from "@/lib/sections/plan";
import { minorChildGuardianshipIsAvailable } from "@/lib/family/children";
import { SECTION_LABELS, type OnboardingQuizAnswers, type Section } from "@/types";

type Question = {
  id: string;
  title: string;
  subtitle?: string;
  options: { value: string; label: string; description?: string }[];
};

const QUESTIONS: Question[] = [
  {
    id: "planning_for",
    title: "Who are you planning for?",
    subtitle: "Your answers decide which questions you see next.",
    options: [
      {
        value: "couple",
        label: "Me and my partner",
        description: "Plan together, or separately and compare answers after.",
      },
      {
        value: "individual",
        label: "Just me",
        description: "An individual plan, on your own timeline.",
      },
    ],
  },
  {
    id: "children",
    title: "Which best describes your children?",
    subtitle:
      "Minor-child guardianship questions only apply when you have or are expecting a child under 18.",
    options: [
      {
        value: "minor_children",
        label: "Minor children only (under 18)",
      },
      {
        value: "adult_children",
        label: "Adult children only (18+)",
        description: "We’ll skip questions about who would raise a minor child.",
      },
      {
        value: "minor_and_adult_children",
        label: "Both minor and adult children",
      },
      { value: "expecting", label: "Expecting a child" },
      { value: "no_children", label: "No children" },
    ],
  },
  {
    id: "texas",
    title: "Do you live in Texas?",
    subtitle:
      "WillBuddy's questions and drafts are written for Texas residents only.",
    options: [
      { value: "yes", label: "Yes, I'm in Texas" },
      { value: "no", label: "Not in Texas" },
    ],
  },
  {
    id: "priority",
    title: "What's most on your mind?",
    subtitle: "You'll answer a few family basics, then start here.",
    options: [
      { value: "guardianship", label: "Naming guardians for my kids" },
      { value: "assets", label: "Deciding who gets what" },
      { value: "healthcare", label: "Healthcare & end-of-life wishes" },
      { value: "getting_started", label: "Honestly, just getting started" },
    ],
  },
];

const RECAP_LABELS: Record<string, string> = {
  planning_for: "Planning for",
  children: "Children",
  texas: "Texas resident",
  priority: "Start with",
};

const STORAGE_KEY = "willbuddy_onboarding";
const GOALS_STORAGE_KEY = "willbuddy_goals";
const PROGRESS_STORAGE_KEY = "willbuddy_onboarding_progress";

type SavedProgress = {
  step: number;
  answers: Record<string, string>;
  planModules: Section[] | null;
  planPreset: string | null;
  continuingOutsideTexas: boolean;
};

const OPTION_LABELS: Record<string, string> = Object.fromEntries(
  QUESTIONS.flatMap((q) => q.options.map((o) => [`${q.id}:${o.value}`, o.label]))
);

// Short, friendly one-liners for the "what do you want to cover" checklist.
const MODULE_BLURBS: Record<Section, string> = {
  family: "The basics — names, kids, and where you live",
  guardianship: "Who would raise your minor children",
  assets: "What you own and who gets what",
  healthcare: "Medical decisions & end-of-life wishes",
  executor: "Who settles your affairs + financial power of attorney",
};

function readSavedProgress(planningFor?: string): SavedProgress | null {
  try {
    const raw = window.sessionStorage.getItem(PROGRESS_STORAGE_KEY);
    const saved = raw ? (JSON.parse(raw) as SavedProgress) : null;
    if (!saved || !(saved.step > 0 && saved.step <= QUESTIONS.length + 1)) {
      return null;
    }
    // A different choice on the homepage means a fresh start.
    if (planningFor && saved.answers.planning_for !== planningFor) return null;
    return saved;
  } catch {
    return null; // Unreadable or blocked storage: start from the beginning.
  }
}

const subscribeNever = () => () => {};

export function OnboardingFlow({
  initialPlanningFor,
}: {
  initialPlanningFor?: string;
}) {
  // If the visitor picked "who are you planning for?" on the landing hero,
  // seed that answer and skip straight to the next question (commitment effect).
  const planningFor =
    initialPlanningFor === "couple" || initialPlanningFor === "individual"
      ? initialPlanningFor
      : undefined;
  // sessionStorage is unavailable during SSR, so remount once after hydration.
  const hydrated = useSyncExternalStore(subscribeNever, () => true, () => false);

  return (
    <OnboardingSteps
      key={hydrated ? "browser" : "server"}
      hydrated={hydrated}
      seededPlanningFor={planningFor}
      saved={hydrated ? readSavedProgress(planningFor) : null}
    />
  );
}

function OnboardingSteps({
  hydrated,
  seededPlanningFor,
  saved,
}: {
  hydrated: boolean;
  seededPlanningFor?: string;
  saved: SavedProgress | null;
}) {
  const startedTrackedRef = useRef(false);
  const [step, setStep] = useState(saved?.step ?? (seededPlanningFor ? 1 : 0));
  const [answers, setAnswers] = useState<Record<string, string>>(
    saved?.answers ??
      (seededPlanningFor ? { planning_for: seededPlanningFor } : {})
  );

  // "What do you want to cover" selection (Phase 2). Null preset means custom.
  const [planModules, setPlanModules] = useState<Section[] | null>(
    saved?.planModules ?? null
  );
  const [planPreset, setPlanPreset] = useState<string | null>(
    saved?.planPreset ?? null
  );

  // Steps: [questions...] -> plan picker -> account.
  const PLAN_STEP = QUESTIONS.length;
  const ACCOUNT_STEP = QUESTIONS.length + 1;
  const totalSteps = QUESTIONS.length + 2;
  const isPlanStep = step === PLAN_STEP;
  const isAccountStep = step === ACCOUNT_STEP;
  const progress = Math.round(((step + 1) / totalSteps) * 100);

  const notInTexas = answers.texas === "no";
  // Outside Texas we stop before sign-up and point to material that still helps.
  const [continuingOutsideTexas, setContinuingOutsideTexas] = useState(
    saved?.continuingOutsideTexas ?? false
  );
  const texasStep = QUESTIONS.findIndex((question) => question.id === "texas");
  const isOutsideTexasStep =
    notInTexas && !continuingOutsideTexas && step === texasStep + 1;
  const onboardingAnswers = answers as OnboardingQuizAnswers;
  const guardianshipAvailable = minorChildGuardianshipIsAvailable(
    onboardingAnswers.children
  );

  // Default coverage inferred from the quiz answers (e.g. no kids → no guardianship).
  const inferredModules = defaultModules(onboardingAnswers);
  const selectedModules = planModules ?? inferredModules;

  useEffect(() => {
    if (!hydrated || startedTrackedRef.current) return;
    startedTrackedRef.current = true;
    captureAnalyticsEvent("onboarding_started", {
      onboarding_version: "2026-07-16",
    });
  }, [hydrated]);

  const persistAnswers = useMemo(
    () => (final: Record<string, string>) => {
      try {
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ ...final, completedAt: new Date().toISOString() })
        );
      } catch {
        // localStorage may be unavailable (private mode); non-fatal.
      }
    },
    []
  );

  // Keep an in-progress setup through a reload (same tab only).
  useEffect(() => {
    if (!hydrated) return;
    try {
      const progressToSave: SavedProgress = {
        step,
        answers,
        planModules,
        planPreset,
        continuingOutsideTexas,
      };
      window.sessionStorage.setItem(
        PROGRESS_STORAGE_KEY,
        JSON.stringify(progressToSave)
      );
    } catch {
      // non-fatal
    }
  }, [answers, continuingOutsideTexas, hydrated, planModules, planPreset, step]);

  function persistGoals(preset: string | null, modules: Section[]) {
    try {
      window.localStorage.setItem(
        GOALS_STORAGE_KEY,
        JSON.stringify({ preset, modules })
      );
    } catch {
      // non-fatal
    }
  }

  function selectOption(question: Question, value: string) {
    const next = { ...answers, [question.id]: value };
    if (
      question.id === "children" &&
      !minorChildGuardianshipIsAvailable(value)
    ) {
      delete next.priority;
      setPlanModules(null);
      setPlanPreset(null);
    }
    setAnswers(next);
    if (question.id === "texas") setContinuingOutsideTexas(false);
    captureAnalyticsEvent("onboarding_step_completed", {
      step: step + 1,
      question: question.id,
      answer: value,
    });

    const nextStep = step + 1;
    if (nextStep === PLAN_STEP) {
      persistAnswers(next);
      captureAnalyticsEvent("onboarding_completed", next);
    }
    setStep(nextStep);
  }

  function selectPreset(presetId: string, modules: Section[]) {
    setPlanPreset(presetId);
    setPlanModules(buildSectionPlan(onboardingAnswers, modules));
  }

  function toggleModule(section: Section) {
    if (section === "family") return; // required
    if (!sectionIsAvailable(section, onboardingAnswers)) return;
    setPlanPreset(null); // customizing → no longer a named preset
    const set = new Set(selectedModules);
    if (set.has(section)) set.delete(section);
    else set.add(section);
    set.add("family");
    setPlanModules(CANONICAL_ORDER.filter((s) => set.has(s)));
  }

  function confirmPlan() {
    const modules = buildSectionPlan(onboardingAnswers, selectedModules);
    persistGoals(planPreset, modules);
    captureAnalyticsEvent("onboarding_plan_selected", {
      preset: planPreset,
      modules,
    });
    setStep(ACCOUNT_STEP);
  }

  function goBack() {
    if (step > 0) setStep(step - 1);
  }

  // Each step replaces the last in place, so move focus (and the reader's
  // scroll position) to the new heading. Skipped on first paint.
  const stepRegionRef = useRef<HTMLDivElement>(null);
  const viewKey = `${step}-${isOutsideTexasStep}`;
  const lastViewRef = useRef(viewKey);
  useEffect(() => {
    if (lastViewRef.current === viewKey) return;
    lastViewRef.current = viewKey;
    window.scrollTo({ top: 0 });
    stepRegionRef.current?.focus({ preventScroll: true });
  }, [viewKey]);

  return (
    <main className="flex min-h-[100dvh] flex-col bg-[#FAF8F5]">
      <header className="border-b border-[#E8E0D6]">
        <div className="mx-auto flex h-16 max-w-2xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center font-display text-xl font-bold text-[#2D2A26]"
          >
            WillBuddy
          </Link>
          <Link
            href="/sign-in"
            className="inline-flex min-h-11 items-center text-[15px] font-semibold text-moss underline decoration-[#A8B9AA] underline-offset-4 hover:decoration-moss"
          >
            I have an account
          </Link>
        </div>
      </header>

      <div className="mx-auto w-full max-w-2xl px-5 pb-16 pt-8 sm:px-8 md:pt-12">
        <p className="text-sm font-medium text-[#6F6455]" aria-live="polite">
          Step {step + 1} of {totalSteps}
        </p>
        <div
          className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E8E0D6]"
          role="progressbar"
          aria-label="Setup progress"
          aria-valuemin={1}
          aria-valuemax={totalSteps}
          aria-valuenow={step + 1}
        >
          <div
            className="h-full rounded-full bg-moss transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div ref={stepRegionRef} tabIndex={-1} className="mt-8 outline-none md:mt-10">
          {isAccountStep ? (
            <div>
              <h1 className="font-display text-[1.75rem] leading-tight tracking-[-0.015em] text-[#2D2A26] md:text-4xl">
                Create your free account
              </h1>
              <p className="mt-4 max-w-xl leading-relaxed text-[#5B4F3E]">
                An account keeps your plan private and lets you come back to it.
                You only pay, $49 once, if you want to download the drafts.
              </p>

              <dl className="mt-8 border-t border-[#DDD4C7] text-[15px]">
                {QUESTIONS.map((q, index) => {
                  const val = answers[q.id];
                  if (!val) return null;
                  return (
                    <div
                      key={q.id}
                      className="flex items-center justify-between gap-4 border-b border-[#DDD4C7] py-2"
                    >
                      <div className="min-w-0 sm:flex sm:gap-4">
                        <dt className="text-[#6F6455] sm:w-36 sm:shrink-0">
                          {RECAP_LABELS[q.id]}
                        </dt>
                        <dd className="font-medium text-[#2D2A26]">
                          {OPTION_LABELS[`${q.id}:${val}`] ?? val}
                        </dd>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep(index)}
                        aria-label={`Change: ${RECAP_LABELS[q.id]}`}
                        className="min-h-11 shrink-0 px-2 font-semibold text-moss underline decoration-[#A8B9AA] underline-offset-4 hover:decoration-moss"
                      >
                        Change
                      </button>
                    </div>
                  );
                })}
                <div className="flex items-center justify-between gap-4 border-b border-[#DDD4C7] py-2">
                  <div className="min-w-0 sm:flex sm:gap-4">
                    <dt className="text-[#6F6455] sm:w-36 sm:shrink-0">Sections</dt>
                    <dd className="font-medium text-[#2D2A26]">
                      {buildSectionPlan(onboardingAnswers, selectedModules)
                        .map((s) => SECTION_LABELS[s])
                        .join(", ")}
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(PLAN_STEP)}
                    aria-label="Change: Sections"
                    className="min-h-11 shrink-0 px-2 font-semibold text-moss underline decoration-[#A8B9AA] underline-offset-4 hover:decoration-moss"
                  >
                    Change
                  </button>
                </div>
              </dl>

              {notInTexas && (
                <p className="mt-6 rounded-xl bg-[#F0EBE4] px-4 py-3 text-[15px] leading-relaxed text-[#5B4F3E]">
                  You told us you don&apos;t live in Texas. The drafts are
                  written for Texas residents, so please don&apos;t buy them for
                  use in another state.
                </p>
              )}

              <div className="mt-8 flex justify-center">
                <AuthFormStatus
                  formName="sign-up form"
                  note="Your answers are kept in this tab, so you can reload and try again."
                />
                <SignUp
                  forceRedirectUrl="/session"
                  signInUrl="/sign-in"
                  appearance={{
                    elements: { rootBox: "mx-auto", card: "shadow-none" },
                  }}
                />
              </div>
              <BackButton onClick={goBack} />
            </div>
          ) : isOutsideTexasStep ? (
            <OutsideTexasStep
              onContinue={() => setContinuingOutsideTexas(true)}
              onBack={goBack}
            />
          ) : isPlanStep ? (
            <PlanStep
              selected={selectedModules}
              activePreset={planPreset}
              onSelectPreset={selectPreset}
              onToggleModule={toggleModule}
              onContinue={confirmPlan}
              onBack={goBack}
              guardianshipAvailable={guardianshipAvailable}
            />
          ) : (
            <QuestionStep
              question={questionForAnswers(QUESTIONS[step], onboardingAnswers)}
              selected={answers[QUESTIONS[step].id]}
              onSelect={(value) => selectOption(QUESTIONS[step], value)}
              onBack={step > 0 ? goBack : undefined}
            />
          )}
        </div>
      </div>
    </main>
  );
}

function questionForAnswers(
  question: Question,
  onboarding: OnboardingQuizAnswers
): Question {
  if (
    question.id !== "priority" ||
    minorChildGuardianshipIsAvailable(onboarding.children)
  ) {
    return question;
  }

  return {
    ...question,
    options: question.options.filter((option) => option.value !== "guardianship"),
  };
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="-ml-2 mt-6 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-[15px] font-semibold text-[#5B4F3E] hover:text-[#2D2A26]"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      Back
    </button>
  );
}

function OutsideTexasStep({
  onContinue,
  onBack,
}: {
  onContinue: () => void;
  onBack: () => void;
}) {
  const links = [
    ["Talking to your partner about estate planning", "/blog/talk-to-partner-about-estate-planning"],
    ["The big decisions for new parents", "/blog/big-decisions-new-parents"],
    ["Starting the conversation with aging parents", "/blog/talk-to-aging-parents"],
  ] as const;

  return (
    <div>
      <h1 className="font-display text-[1.75rem] leading-tight tracking-[-0.015em] text-[#2D2A26] md:text-4xl">
        Our drafts only work for Texas
      </h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#5B4F3E]">
        Estate law differs by state, so we don&apos;t recommend using WillBuddy
        documents where you live. These articles are a useful start in any state:
      </p>
      <ul className="mt-6 border-t border-[#DDD4C7]">
        {links.map(([label, href]) => (
          <li key={href} className="border-b border-[#DDD4C7]">
            <Link
              href={href}
              className="flex min-h-14 items-center py-3 font-semibold text-moss underline-offset-4 hover:underline"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-6 leading-relaxed text-[#5B4F3E]">
        Moving to Texas, or planning for someone there?
      </p>
      <button
        type="button"
        onClick={onContinue}
        className="mt-3 min-h-13 rounded-lg border-[1.5px] border-pine bg-white px-6 font-semibold text-pine transition-colors hover:bg-[#F0EBE4]"
      >
        Continue with a Texas plan
      </button>
      <div>
        <BackButton onClick={onBack} />
      </div>
    </div>
  );
}

function QuestionStep({
  question,
  selected,
  onSelect,
  onBack,
}: {
  question: Question;
  selected?: string;
  onSelect: (value: string) => void;
  onBack?: () => void;
}) {
  return (
    <div>
      <h1 className="font-display text-[1.75rem] leading-tight tracking-[-0.015em] text-[#2D2A26] md:text-4xl">
        {question.title}
      </h1>
      {question.subtitle && (
        <p className="mt-3 text-lg leading-relaxed text-[#5B4F3E]">{question.subtitle}</p>
      )}

      <div className="mt-8 space-y-3">
        {question.options.map((opt) => {
          const isSelected = selected === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onSelect(opt.value)}
              className={`flex w-full items-center justify-between gap-4 min-h-16 rounded-xl border-[1.5px] bg-white px-5 py-4 text-left transition-colors hover:border-moss ${
                isSelected
                  ? "border-moss ring-2 ring-moss/20"
                  : "border-[#CFC4B4]"
              }`}
            >
              <span>
                <span className="block font-semibold text-[#2D2A26]">
                  {opt.label}
                </span>
                {opt.description && (
                  <span className="mt-0.5 block text-sm text-[#6F6455]">
                    {opt.description}
                  </span>
                )}
              </span>
              <span
                className={`flex size-6 shrink-0 items-center justify-center rounded-full border ${
                  isSelected
                    ? "border-moss bg-moss text-white"
                    : "border-[#A99D8B] text-transparent"
                }`}
              >
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
            </button>
          );
        })}
      </div>

      {onBack && <BackButton onClick={onBack} />}
    </div>
  );
}

function PlanStep({
  selected,
  activePreset,
  onSelectPreset,
  onToggleModule,
  onContinue,
  onBack,
  guardianshipAvailable,
}: {
  selected: Section[];
  activePreset: string | null;
  onSelectPreset: (presetId: string, modules: Section[]) => void;
  onToggleModule: (section: Section) => void;
  onContinue: () => void;
  onBack: () => void;
  guardianshipAvailable: boolean;
}) {
  const selectedSet = new Set(selected);
  const visiblePresets = PLAN_PRESETS.filter(
    (preset) =>
      guardianshipAvailable ||
      (preset.id !== "essentials" && preset.id !== "guardianship")
  );
  const visibleSections = CANONICAL_ORDER.filter(
    (section) => guardianshipAvailable || section !== "guardianship"
  );

  return (
    <div>
      <h1 className="font-display text-[1.75rem] leading-tight tracking-[-0.015em] text-[#2D2A26] md:text-4xl">
        What do you want to cover?
      </h1>
      <p className="mt-3 text-lg leading-relaxed text-[#5B4F3E]">
        We&apos;ve pre-selected what most people in your situation need. Pick a
        starting point or fine-tune it — you can always add more later.
      </p>

      {/* Presets */}
      <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {visiblePresets.map((preset) => {
          const isActive = activePreset === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onSelectPreset(preset.id, preset.modules)}
              className={`rounded-xl border-[1.5px] bg-white px-4 py-3 text-left transition-colors hover:border-moss ${
                isActive
                  ? "border-moss ring-2 ring-moss/20"
                  : "border-[#CFC4B4]"
              }`}
            >
              <span className="block text-sm font-semibold text-[#2D2A26]">
                {preset.label}
              </span>
              <span className="mt-0.5 block text-sm text-[#6F6455]">
                {preset.description}
              </span>
            </button>
          );
        })}
      </div>

      {/* Fine-tune checklist */}
      <p className="mt-8 font-semibold text-[#2D2A26]">
        Or choose sections yourself
      </p>
      <div className="mt-3 space-y-2">
        {visibleSections.map((section) => {
          const isSelected = selectedSet.has(section);
          const isRequired = section === "family";
          return (
            <button
              key={section}
              type="button"
              onClick={() => onToggleModule(section)}
              disabled={isRequired}
              className={`flex w-full items-center justify-between gap-3 rounded-xl border bg-white px-4 py-3 text-left transition-all ${
                isSelected ? "border-moss" : "border-[#CFC4B4]"
              } ${isRequired ? "opacity-90" : "hover:border-[#5B7A5E]/50"}`}
            >
              <span>
                <span className="block text-sm font-semibold text-[#2D2A26]">
                  {SECTION_LABELS[section]}
                  {isRequired && (
                    <span className="ml-2 text-xs font-normal text-[#6F6455]">
                      (always included)
                    </span>
                  )}
                </span>
                <span className="mt-0.5 block text-sm text-[#6F6455]">
                  {MODULE_BLURBS[section]}
                </span>
              </span>
              <span
                className={`flex size-6 shrink-0 items-center justify-center rounded-md border ${
                  isSelected
                    ? "border-moss bg-moss text-white"
                    : "border-[#A99D8B] text-transparent"
                }`}
              >
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="mt-8 min-h-13 w-full rounded-lg bg-pine px-8 font-semibold text-white transition-colors hover:bg-[#35513F]"
      >
        Continue
      </button>

      <BackButton onClick={onBack} />
    </div>
  );
}
