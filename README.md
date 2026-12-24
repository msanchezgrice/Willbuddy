# WillBuddy

Guided Texas estate planning: plain-English questions, saved answers, and draft
documents for a licensed attorney to review. WillBuddy is not a law firm.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm test
npm run build
```

Copy `.env.local.example` to `.env.local` and fill it in. Clerk and Supabase keys are required for signed-in
pages; marketing pages, tools, and articles render without real data.

## Where things live

- `src/app/(marketing)` - homepage, tools, guides, articles, policies
- `src/app/onboarding`, `session`, `summary`, `couple`, `share` - the product flow
- `src/lib/documents/templates` - fixed document templates
- `src/lib/marketing-clauses.ts` - the clauses shown in the homepage preview
- `tests` - `node:test` suites; run them all with `npm test`

Voice planning is paused: `/api/gemini/token` always returns 503. See
`AGENTS.md` for content rules and page conventions.
