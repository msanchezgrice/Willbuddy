import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { PREVIEW_CLAUSES } from "../src/lib/marketing-clauses.ts";

const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const read = (relativePath) =>
  readFile(path.join(repoRoot, relativePath), "utf8");
const squash = (text) => text.replace(/\s+/g, " ");

test("homepage preview wording matches the real document templates", async () => {
  for (const clause of PREVIEW_CLAUSES) {
    const template = squash(
      await read(`src/lib/documents/templates/${clause.templateFile}`)
    );
    for (const part of clause.body) {
      if (typeof part !== "string") continue;
      for (const sentence of part.split(/\. (?=[A-Z])/)) {
        const wording = squash(sentence)
          .trim()
          .replace(/^\./, "")
          .replace(/^I hereby/, "hereby")
          .replace(/[.:]$/, "");
        if (wording) {
          assert.ok(
            template.includes(wording),
            `${clause.templateFile} no longer contains: ${wording}`
          );
        }
      }
    }
  }
});

test("homepage preview asks the same questions as the guided plan", async () => {
  const guided = await read("src/lib/guided-plan/questions.ts");
  for (const { prompt } of PREVIEW_CLAUSES.flatMap((c) => c.questions)) {
    assert.ok(guided.includes(prompt), `guided plan no longer asks: ${prompt}`);
  }
});

test("names typed into the preview are never stored, sent, or tracked", async () => {
  const source = await read("src/components/marketing/DraftPreview.tsx");
  assert.doesNotMatch(source, /fetch\(|localStorage|sessionStorage|sendBeacon/);
  assert.doesNotMatch(source, /captureAnalyticsEvent/);
  assert.match(source, /ph-no-capture/);
});

test("public copy makes no unverified compliance or review claim", async () => {
  const [homepage, llms, agents] = await Promise.all([
    read("src/app/(marketing)/page.tsx"),
    read("public/llms.txt"),
    read("public/agents.md"),
  ]);
  for (const source of [homepage, llms, agents]) {
    assert.doesNotMatch(source, /Texas-compliant|attorney-reviewed templates/i);
  }
});

test("only the homepage declares the root canonical", async () => {
  const layout = await read("src/app/layout.tsx");
  assert.doesNotMatch(layout, /canonical/);
  for (const page of ["contact", "privacy", "terms", "refunds"]) {
    const source = await read(`src/app/(marketing)/${page}/page.tsx`);
    assert.match(source, new RegExp(`canonical: "/${page}"`));
  }
});
