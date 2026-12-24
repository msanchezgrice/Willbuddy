"use client";

import { useState } from "react";
import { confirmOwnedDecisions, updateOwnedDecision } from "@/lib/session-children-client";
import type { Decision, Section } from "@/types";
import { SECTIONS, SECTION_LABELS } from "@/types";
import { decisionLabel } from "@/lib/sections/decision-label";

interface DecisionEditorProps {
  decisions: Decision[];
  sessionId: string;
}

export function DecisionEditor({ decisions, sessionId }: DecisionEditorProps) {
  const [localDecisions, setLocalDecisions] = useState<Decision[]>(decisions);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Group decisions by section
  const decisionsBySection: Record<Section, Decision[]> = {} as Record<Section, Decision[]>;
  for (const section of SECTIONS) {
    decisionsBySection[section] = localDecisions.filter((d) => d.section === section);
  }

  const allConfirmed =
    localDecisions.length > 0 && localDecisions.every((d) => d.user_confirmed);

  function startEditing(decision: Decision) {
    setEditingId(decision.id);
    setEditValue(decision.value);
  }

  async function saveEdit(decisionId: string) {
    setSaving(true);
    setErrorMessage(null);
    try {
      const saved = await updateOwnedDecision(sessionId, decisionId, { value: editValue });
      setLocalDecisions((prev) => prev.map((d) => d.id === decisionId ? saved : d));
      setEditingId(null);
    } catch {
      setErrorMessage("We could not save that edit. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleConfirmed(decisionId: string, currentValue: boolean) {
    const newValue = !currentValue;
    setSaving(true);
    setErrorMessage(null);
    try {
      const saved = await updateOwnedDecision(sessionId, decisionId, { userConfirmed: newValue });
      setLocalDecisions((prev) => prev.map((d) => d.id === decisionId ? saved : d));
    } catch {
      setErrorMessage("We could not confirm that decision. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function confirmAll() {
    setSaving(true);
    setErrorMessage(null);
    try {
      setLocalDecisions(await confirmOwnedDecisions(sessionId));
    } catch {
      setErrorMessage("We could not confirm your decisions. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  function getConfidenceBadge(confidence: Decision["confidence"]) {
    switch (confidence) {
      case "decisive":
        return null;
      case "needs_discussion":
        return (
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
            Needs discussion
          </span>
        );
      case "flagged":
        return (
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-red-100 text-red-800">
            Flagged
          </span>
        );
    }
  }

  return (
    <div className="mx-auto w-full max-w-[68rem] px-5 py-12 sm:px-8">
      {errorMessage && <p role="alert" className="mb-4 text-sm text-red-700">{errorMessage}</p>}
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-[family-name:var(--font-heading)] text-2xl tracking-[-0.015em] text-[#5B4F3E]">
          Your decisions
        </h2>
        {allConfirmed && (
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-full bg-[#5B7A5E]/10 text-[#446348]">
            <CheckIcon />
            All decisions confirmed
          </span>
        )}
      </div>

      <div className="space-y-8">
        {SECTIONS.map((section) => {
          const sectionDecisions = decisionsBySection[section];
          if (sectionDecisions.length === 0) return null;

          return (
            <div
              key={section}
              className="bg-white rounded-[16px] border border-[#E8E0D6] p-6"
            >
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#5B4F3E] mb-4">
                {SECTION_LABELS[section]}
              </h3>

              <div>
                {sectionDecisions.map((decision) => (
                  <div
                    key={decision.id}
                    className="flex items-start gap-3 border-t border-[#E8E0D6] py-4 first:border-t-0"
                  >
                    {/* Confirmation checkbox */}
                    <label className="-m-2.5 flex cursor-pointer p-3">
                      <input
                        type="checkbox"
                        aria-label={`Confirm ${decisionLabel(decision.key)}`}
                        checked={decision.user_confirmed}
                        disabled={saving}
                        onChange={() => toggleConfirmed(decision.id, decision.user_confirmed)}
                        className="size-5 cursor-pointer accent-moss"
                      />
                    </label>

                    {/* Decision content */}
                    <div className="flex-1 min-w-0">
                      <div className="mb-1 flex flex-wrap items-center gap-2">
                        <span className="text-[15px] font-semibold text-[#5B4F3E] first-letter:uppercase inline-block">
                          {decisionLabel(decision.key)}
                        </span>
                        {getConfidenceBadge(decision.confidence)}
                      </div>

                      {editingId === decision.id ? (
                        <div className="flex flex-wrap items-center gap-2">
                          <input
                            type="text"
                            aria-label={`Edit ${decisionLabel(decision.key)}`}
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            className="h-11 min-w-0 flex-1 basis-60 rounded-lg border border-moss px-3 text-base text-pen outline-none focus:ring-2 focus:ring-moss/25"
                            autoFocus
                            onKeyDown={(e) => {
                              if (e.key === "Enter") saveEdit(decision.id);
                              if (e.key === "Escape") setEditingId(null);
                            }}
                          />
                          <button
                            onClick={() => saveEdit(decision.id)}
                            disabled={saving}
                            className="min-h-11 rounded-lg bg-pine px-4 text-sm font-semibold text-white transition-colors hover:bg-[#35513F] disabled:opacity-50"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="min-h-11 rounded-lg px-3 text-sm font-semibold text-[#5B4F3E] transition-colors hover:bg-[#F0EBE4]"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <p className="break-words leading-relaxed text-[#2D2A26]">{decision.value}</p>
                      )}
                    </div>
                    {editingId !== decision.id && (
                      <button
                        type="button"
                        onClick={() => startEditing(decision)}
                        aria-label={`Edit ${decisionLabel(decision.key)}`}
                        className="-my-2 min-h-11 shrink-0 px-2 text-[15px] font-semibold text-moss underline decoration-[#A8B9AA] underline-offset-4 hover:decoration-moss"
                      >
                        Edit
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Confirm All button */}
      {!allConfirmed && localDecisions.length > 0 && (
        <div className="mt-8">
          <button
            onClick={confirmAll}
            disabled={saving}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-pine px-6 font-semibold text-white transition-colors hover:bg-[#35513F] disabled:opacity-50"
          >
            <CheckIcon />
            Confirm all decisions
          </button>
          <p className="mt-3 text-sm text-[#6F6455]">
            Check each answer first. You can still edit after confirming.
          </p>
        </div>
      )}
    </div>
  );
}

function CheckIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}
