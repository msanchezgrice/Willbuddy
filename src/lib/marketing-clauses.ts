/**
 * Clauses shown in the homepage draft preview. The fixed wording is copied from
 * the document templates in src/lib/documents/templates, so visitors see what
 * the product really produces. tests/homepage-draft-preview.test.mjs fails if
 * either side drifts.
 */
export type ClausePart = string | { answer: 0 | 1 };

export type PreviewClause = {
  id: "children" | "estate" | "healthcare";
  tab: string;
  document: string;
  templateFile: string;
  questions: { prompt: string; blank: string }[];
  body: ClausePart[];
};

export const PREVIEW_CLAUSES: PreviewClause[] = [
  {
    id: "children",
    tab: "Your kids",
    document: "Guardianship Designation",
    templateFile: "guardianship.ts",
    questions: [
      {
        prompt: "Who would you want to raise your children if you could not?",
        blank: "your first choice",
      },
      { prompt: "Who would be your backup guardian?", blank: "your backup" },
    ],
    body: [
      "We designate ",
      { answer: 0 },
      " as the primary guardian of our minor children. If ",
      { answer: 0 },
      " is unable or unwilling to serve as guardian, we designate ",
      { answer: 1 },
      " as the backup guardian with the same responsibilities.",
    ],
  },
  {
    id: "estate",
    tab: "Your estate",
    document: "Last Will and Testament",
    templateFile: "will.ts",
    questions: [
      {
        prompt: "Who should carry out your wishes and handle estate paperwork?",
        blank: "your executor",
      },
      { prompt: "Who would be your backup executor?", blank: "your backup" },
    ],
    body: [
      "I appoint ",
      { answer: 0 },
      " as the independent executor of this will. If ",
      { answer: 0 },
      " is unable or unwilling to serve, I appoint ",
      { answer: 1 },
      " as the successor executor with the same powers.",
    ],
  },
  {
    id: "healthcare",
    tab: "Your care",
    document: "Medical Power of Attorney",
    templateFile: "medical-poa.ts",
    questions: [
      {
        prompt: "Who should make medical decisions for you if you cannot?",
        blank: "your medical agent",
      },
    ],
    body: [
      "I hereby designate the following person as my agent to make healthcare decisions on my behalf if I become unable to make or communicate my own healthcare decisions: ",
      { answer: 0 },
      ".",
    ],
  },
];
