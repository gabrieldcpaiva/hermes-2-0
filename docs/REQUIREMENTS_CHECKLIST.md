# Requirements Checklist — Hermes Agent Free-First Learning Hub

Last updated: 2026-12-04
Status legend: **Done** | **Blocked / Not testable in sandbox**

## Priority Order
1. Safety and truthful claims
2. Complete zero-additional-spend pathways (no local LLMs on 8 GB MacBook Air)
3. Runnable local app
4. Required content completeness
5. Accessibility and usability
6. Optional extras

---

## Phase 1 & 2: Inspection, Checklist, and Research Ledger
- [x] **Done** — Inspect workspace (`/home/user/hermes-2-0`), git status, Node/Python runtimes, and existing files.
- [x] **Done** — Conduct live primary-source research on Hermes Agent, Hermes Desktop, Bot Mode / Hermes Bots, Skills System, Security, Providers, Nous Portal, OpenRouter, and Google Gemini API.
- [x] **Done** — Create auditable requirements checklist (`docs/REQUIREMENTS_CHECKLIST.md`).
- [x] **Done** — Create source ledger (`docs/SOURCE_LEDGER.md`) with URLs, publishers, access date (2026-12-04), exact claims, and evidence labels.

## Phase 3 & 4: Hard Rules, Evidence Policy, and Free-First Guardrails
- [x] **Done** — Enforce **Free-first**: zero additional monetary spend, no paid APIs, subscriptions, trials, card-required free tiers, paid hosting, or hidden paid integrations in any required path.
- [x] **Done** — Enforce **No local LLMs**: explicitly rule out local LLM inference for the 8 GB RAM MacBook Air learner and explain why (64K context + >=4-bit quantization floor + macOS memory footprint).
- [x] **Done** — Enforce **Truthful evidence labels**: label claims as `Verified`, `Version-dependent`, `Unverified`, or `Recommendation` with inline/contextual citations (`[S1]`–`[S23]`).
- [x] **Done** — Address **Hosted zero-cost model caveat**: prominently state limits/privacy terms of OpenRouter `:free` (50 req/day, no data-policy routing), Gemini API Free Tier (data review outside EEA/UK/CH), and Nous Portal Free (unverified card/quota status); make every use case 100% completable with $0 non-LLM tools and human steps.
- [x] **Done** — Teach **Safe operation**: shell/code execution, browser access, untrusted files, prompt injection, third-party skills, permissions, credentials, data retention, backups, copyright, client data, and disclosure obligations.

## Required Content Sections
- [x] **Done** — **A. Start Here**: Plain-language analogy, suitable tasks/limitations/effort/misconceptions, 8 GB MacBook Air & free-first options, SVG + text architecture diagram, and Hermes Bots verified status & ambiguity.
- [x] **Done** — **B. Installation & First Success**: Verified prerequisites & supported environments (Apple Silicon `arm64` vs Intel `x86_64` Desktop rule), labeled commands, provider truth table, and non-LLM/portable first-success fallback exercise.
- [x] **Done** — **C. Configure Safely**: Minimal safe setup, `~/.hermes/` file map, progressive autonomy (`approvals.mode`, `HERMES_WRITE_SAFE_ROOT`, `skills.write_approval`), task-based tool selection, backups, Day-1 checklist, Week-1 schedule, and repeatable test-before-trusting procedure.
- [x] **Done** — **D. Skills & Integrations**: Terminology, 5 verified native bundled/optional skills + 1 labeled portable prompt, I/O/permissions/limitations/safe test/install instructions, and 10-point skill security review checklist.
- [x] **Done** — **E. Exactly 10 Use Cases**:
  - [x] **Done** — Case 1 (`uc-01-ugc-concept-production`): UGC Concepting & Ethical Production Support (prohibits fake testimonials, undisclosed sponsorship, impersonation).
  - [x] **Done** — Case 2 (`uc-02-video-editing-workflow`): Video-Editing Workflow Support & Handoff Orchestration (explicitly separates Hermes `kanban-video-orchestrator` orchestration from standalone NLE editing in Shotcut/Kdenlive/Resolve Free/FFmpeg).
  - [x] **Done** — Cases 3–10: Eight distinct practical cases, with 6 having credible, ethical secondary monetization routes (no earnings promises).
  - [x] **Done** — All 10 cases share identical 20-field schema, verified programmatically.
- [x] **Done** — **F. Resource Library**: First-run checklist, safe operating policy, data-minimizing client intake form, source-check workflow, content QA workflow, video handoff/QC checklist, secure permissions/secrets checklist, verified configs (`config.yaml`, `SOUL.md`, `.hermes.md`) with target/rollback/security/cost metadata, and portable prompts.
- [x] **Done** — **G. Troubleshooting & Responsible Operation**: 9 diagnostic flows + emergency stop/revoke/rotate/restore protocol + provider pricing/terms change fallback.

## Interface & Accessibility Requirements
- [x] **Done** — Responsive, calm SPA (`src/App.tsx`, `src/styles/app.css`) with path picker (`Quick Start`, `I Have 5 Minutes`, `Deep Dive`, `Where Was I?`), Course Map, global search, searchable glossary, contextual citations, 10 filterable case cards, copy controls with manual-selection fallback, localStorage checklists with disclosure & reset, semantic HTML, focus-visible styles, reduced-motion CSS, and `@media print` / `Print / Save as PDF` button.

## Companion Files & Verification
- [x] **Done** — Created 6 companion files under `companions/`.
- [x] **Done** — Ran automated validation (`npm run validate:data` via `scripts/validate-catalog.mjs`).
- [x] **Done** — Ran TypeScript check + production build (`npm run build` -> `tsc -b && vite build`).
- [x] **Done** — Ran React SSR smoke test (`node scripts/test-render.mjs`) and verified Vite dev server HTTP 200 (`http://127.0.0.1:5173`).
- [ ] **Blocked / Not testable in sandbox** — Live interactive headless-browser E2E tests (clicking clipboard/localStorage/print dialog/mobile viewport in Chromium) could not run because no Chromium/Firefox browser binary is installed in this sandbox environment. Verified instead via TypeScript strict compilation, SSR render tests, `validate-catalog.mjs`, and live HTTP check on the running Vite dev server.
