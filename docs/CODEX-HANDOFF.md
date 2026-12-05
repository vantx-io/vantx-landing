# VANTX public-safe handoff

Initial baseline for local Codex (2026-12-04). Branch: feat/vantx-product-transformation. PR: https://github.com/vantx-io/vantx-landing/pull/3.

- Previous confirmed head: 0cea655929e429ea0dcf5da529d592e527bbdd79. Landing static, calculator unit tests (in landing job), integration and Workers dry-run passed; Cloudflare actual build and portal lint/typecheck failed. Recheck all jobs on the newest head.
- Cloudflare failing build: https://dash.cloudflare.com/42161f0657d05ef07b798566b85ae016/workers/services/view/vantx-landing/production/builds/7452217e-4e0f-452c-ac5e-f0c3d474720a . Dashboard login required. Never publish secrets from logs.
- Public commercial architecture, bilingual specialized pages, continuous plans, cloud ROI calculator and catalog 6.2 implemented in branch. Logo unchanged by previous work. Latest UI not validated in browser.
- Priority P0: inspect real Cloudflare logs and portal typecheck, validate preview and browser. See master brief and TODO.
- This bootstrap was authored in GitHub, not run on the owner's machine. Local OS installs, OAuth and integration permissions require local verification.
- Do not include private customer names, bid data, personal contacts, credentials or raw private logs in this public handoff.

For subsequent sessions append only date, commit, verified results, blockers, next action; remove stale assumptions as they are resolved.

## Environment verification — 2026-12-04

Baseline: `bd35211d6395672d215068ee80cee5d770141d85`, branch
`feat/vantx-product-transformation`, matching live PR #3. Existing untracked
`.atl/` was preserved and excluded from this change. AGENTS.md and
docs/CODEX-MASTER-PROMPT.md were read. No account settings, production resources,
credentials, database contents or dependencies were changed.

**Result: partially configured, not release-ready.** Tool presence, successful
authentication and project permissions are separate checks below.

### Local tools

| Tool | Verified result |
| --- | --- |
| OS | Linux 7.3.4-arch1-2 x86_64 |
| Git | 2.56.1 |
| GitHub CLI | 2.105.0 |
| Codex CLI | 0.154.0; sandbox warned that PATH aliases could not be created |
| Node / npm default | 24.21.0 / 11.19.0 |
| CI-compatible major | Installed Node 22.18.0 / npm 10.9.3 selected with `ASDF_NODEJS_VERSION=22.18.0`; no global default changed |
| Python | 3.14.10 |
| Docker | CLI 29.9.3-rd; daemon unavailable, socket missing even outside sandbox |
| k6 | Local Docker wrapper exists; runtime version could not be verified because Docker is unavailable |
| Supabase CLI | Default shim has no selected version; `ASDF_SUPABASE_CLI_VERSION=2.120.0 supabase --version` returned 2.120.0 outside sandbox |
| Wrangler | Not installed globally, in the project, or in the inspected npm execution cache; CI dry-run pins 4.50.0, failed Cloudflare build downloaded 4.171.0 |
| Playwright | Cached package versions 1.63.0 and 1.66.0-alpha-2026-11-18; browser MCP responded; portal dependencies are not installed |
| Browser MCP packages | Cached `@playwright/mcp` 0.0.86; `chrome-devtools-mcp` 1.10.1 and 1.15.0; cache presence does not identify the running server version |
| LibreOffice | Not found on PATH |
| Pandoc / PDF renderer | Pandoc 3.11; pdftoppm 26.11.0 |

Inventory: `bash scripts/bootstrap-codex.sh` completed without installation or
MCP configuration changes. Supabase version verification does not verify access
to a development project. No Supabase project or database was contacted.

### Authentication and real MCP connectivity

GitHub: `gh api user` succeeded (identity suppressed); live PR #3 and its failed
CI log were readable. Cloudflare: MCP `whoami` succeeded and the exact VANTX
build metadata and logs were readable. Neither check proves deployment/write
permission; Cloudflare CLI authentication was not checked because Wrangler is
not installed.

All seven entries returned by `codex mcp list` were tested:

| MCP | Actual probe | Result |
| --- | --- | --- |
| engram | Project-scoped search/save | Responded successfully |
| cloudflare | Identity and VANTX build GET requests | Authenticated; project log access verified |
| context7 | Resolve Supabase documentation library | Responded successfully |
| openaiDeveloperDocs | List one documentation entry | Responded successfully |
| playwright | List browser tabs | Responded with an about:blank tab |
| chrome-devtools | List browser pages | Responded with an about:blank page |
| calcom | Initialize through resources/list | Failed: authentication required during initialize |

Cal.com requires owner OAuth before booking operations. Browser connectivity
does not constitute an EN/ES site audit. Supabase is not among the configured
MCP servers. No bookings, emails or external account changes were performed.

### Five project skills

All five SKILL.md files exist, are readable and have matching name/description
frontmatter under `.agents/skills/`: `vantx-commercial`, `vantx-design`,
`vantx-documents`, `vantx-growth`, and `vantx-release-quality`.
The existing brand/copy instructions were also read. No skills were installed
or updated; availability is not a security audit of every upstream skill.

### P0 evidence and next actions

- Live CI at the baseline: `landing-static`, `integration`, and
  `workers-dry-run` passed. `lint-and-typecheck` and the Cloudflare build failed;
  unit tests, i18n and authenticated E2E were skipped. These are baseline
  results, not verification of a later commit.
- Cloudflare's first actual error is a missing `previews` block in
  `wrangler.jsonc`. The observed deploy command is `npx wrangler preview`, not
  the older command documented in the runbook. The trigger includes only
  `feat/vantx-product-transformation`, uses repository root `/`, and has an
  empty build command. No preview artifact URL was returned.
- Official [Preview configuration documentation](https://developers.cloudflare.com/workers/previews/configuration/)
  confirms the block is required and can be empty for top-level-only assets.
  Next: reconcile the runbook and intended preview configuration, validate
  with the appropriate Wrangler version, and independently verify isolation
  and noindex before claiming preview readiness. No deploy or trigger update
  was executed.
- The failed GitHub job reports three TS2352 errors in admin billing/tasks:
  missing typed relationships from `payments`, `subscriptions`, and `tasks`
  to `clients`. `platform/src/lib/types.ts` declares empty `Relationships`
  for these tables; `platform/supabase/migrations/001_schema.sql` declares
  their client foreign keys. Next: install locked portal dependencies with
  Node 22, reproduce locally, restore schema-backed relationship metadata
  without `any`/`unknown` escape casts, and run lint/typecheck/mocked tests.
  Live database schema equivalence has not been checked.
- Local checks passed: `python3 scripts/check_landing.py` (1 test),
  `node --test scripts/cloud-roi.test.cjs` (1 test file), `node --check` for all
  landing JavaScript files, and `bash -n scripts/bootstrap-codex.sh`.
- Local portal lint/typecheck/unit tests, Wrangler dry-run, browser site
  smoke tests and Lighthouse were not run. No dependencies were installed.
- Delegation remains blocked: the prescribed ODD explorer/worker model
  `gpt-6.1-luna` was rejected by this runtime; the prescribed verifier
  `gpt-6.1-sol` is also absent from its advertised model list. Available
  overrides are `gpt-6-astra` and `gpt-5.6-luna`. Obtain an explicit supported
  model substitution before required mapping/independent verification;
  do not silently bypass the repository's delegation rules.

The preceding environment-only update had structural checks only. The local P0
correction below includes observed RED/GREEN evidence and the independent
visual audit evidence follows it.

## Local P0 correction — 2026-12-04

Baseline for this correction: `3d851c4`. The owner approved `gpt-6-astra` as
the available substitute for required ODD mapping and verification. The earlier
model blocker is resolved for this work; no harness configuration was edited.

- Installed the existing portal lockfile using Node 22.18.0 and
  `npm ci --ignore-scripts --no-audit --no-fund`. No dependency versions or
  lockfiles changed. npm warned about the existing Next.js 14.2.18 version;
  security remediation requires a separate scoped investigation before release.
- Restored three client FK `Relationships` tuples in `platform/src/lib/types.ts`,
  matching committed migrations. No SQL, queries, runtime logic, credentials or
  permissions changed. Added a compile-only `.ts` regression fixture for joins
  and unchanged plain query results; it does not execute database requests.
- Added empty static-only `previews`, updated CI's Wrangler pin to 4.171.0,
  and reconciled the deployment runbook. Dashboard command remains unchanged.
- RED observed: the new Preview test failed on missing configuration; typecheck
  reproduced all three original TS2352 errors plus the three new join assertions.
- GREEN observed: Python landing checks (2), calculator test file (1), all landing
  JS syntax checks, TypeScript including the regression fixture, i18n parity
  (313 keys), and lint (zero errors, 17 existing warnings).
- Mocked portal suite: 109 tests in 11 files passed with an environment cleared
  of credentials. The first sandboxed run failed 13 local HTTP tests with
  `listen EPERM`; the authorized outside-sandbox rerun passed. No test timeout,
  security check or assertion was weakened.
- Wrangler 4.171.0 local dry-run passed: 93 assets read, no bindings, no upload.
  npm metadata verified Node >=22.12.0 and MIT OR Apache-2.0 licensing before
  fetching this exact version into temporary cache.
- Independent verification reproduced the baseline TS errors and confirmed the
  candidate typecheck; its second verifier run stopped at the runtime usage
  limit before its optional scratch probes completed. Native review assessment
  remains unavailable because this environment's read-only `.git` filesystem
  cannot create the review index. Commit `2792f39` was pushed to the authorized
  feature branch. Remote noindex/HTTP checks remain pending; local checks are
  not release approval.

Risk: item 3 (shared Database inference) and item 5 (CI/Preview configuration).

### Browser and audit evidence — 2026-12-04

- Local static server was inspected through both Playwright MCP and Chrome
  DevTools MCP at `http://127.0.0.1:4173/index.html`. Both exposed the expected
  bilingual navigation, one H1, semantic main/footer landmarks, original logo,
  service/product links, calculator link, legal links and keyboard skip link.
- Chrome DevTools Lighthouse on the local landing scored Accessibility 100,
  Best Practices 100 and SEO 100. Agentic Browsing scored 67: the only failed
  agentic audit was the llms.txt recommendation. The accessibility audit found
  one label-content-name mismatch on the language toggle; its localized aria
  labels now include the visible `EN`/`ES` text. Re-run Lighthouse after this
  correction before release. No client data or external analytics were used.
- No remote Preview URL was returned. Wrangler CLI Preview creation was not
  attempted with a token: Cloudflare MCP authentication is valid, but no
  `CLOUDFLARE_API_TOKEN` is present for non-interactive Wrangler. No token was
  requested or written. The Preview remains unverified remotely.
- Performance, accessibility, SEO, GEO and AEO are audited here as a bounded
  local baseline, not a field ranking or conversion claim. Lighthouse lab
  scores do not establish Core Web Vitals p75. GEO/AEO content review confirms
  explicit scope, availability, limitations and bilingual links; no ranking or
  citation guarantee is made.

### Delivery status

- Parallel Vitest execution intermittently timed out the first digest auth test
  when all CPU workers were used. The isolated test and two-worker run passed;
  `platform/vitest.config.mts` now caps Vitest at two workers to keep the
  existing 109-test suite deterministic. Node 22 verification passed 11 files
  and 109 tests after the change. Commit: `bfbc35c`.
- Follow-up PR #4 merged into `main` at merge commit `bf2f369` after all
  required CI checks passed: lint/typecheck, landing-static, integration,
  unit-tests, workers-dry-run, i18n-check and Workers Builds. Visual regression
  and E2E remained skipped by the repository workflow.
- Cloudflare MCP readback after the merge shows Worker version 44 with
  `has_preview: true`; no preview URL or HTTP header response was returned, so
  remote browser/noindex validation remains explicitly pending.
- P0 correction commit: `2792f39eed700d4b0dc003780ac915f434bbed84`.
- Remote branch was verified at this exact SHA after push. PR #3 checks were
  queued at the time of this handoff update; final CI conclusions must be read
  from GitHub rather than inferred locally.
- Cloudflare Preview creation is blocked only at the CLI authentication
  boundary: Cloudflare MCP has read access, but Wrangler needs a token in a
  non-interactive shell. Do not request or commit that token; owner OAuth/API
  setup is the remaining authorization for remote Preview validation.

### Delegation compatibility

The runtime does not advertise the originally prescribed `gpt-6.1-luna` and
`gpt-6.1-sol` identifiers. The owner authorized this compatibility mapping for
this project session:

| Work | Compatible model |
| --- | --- |
| Architecture, high-complexity implementation, independent verification | `gpt-6-astra` |
| Exploration and bounded implementation | `gpt-5.6-luna` |

This changes model selection only. The existing controls remain mandatory:
read-only mapping before writes, exact skill-path injection, explicit edit
surfaces, RED/GREEN evidence where applicable, risk classification, independent
verification for named high-risk items, no production deployment, and parent
spot-checks before delivery. If a compatible model is unavailable, stop the
affected delegated unit and report it rather than silently bypassing delegation.

## Partner growth workstream — 2026-12-05

Separate branch `feat/partner-network-growth` from main f5e1c4d. Public EN/ES Partner Network and local self-assessment implemented with discovery links and tests. No confidential commercial terms or production changes. CI and browser verification pending. Public crawl available to ChatGPT was stale. Private partner portal and authorized case studies remain pending; coordinate with local Codex on this branch and avoid concurrent edits.

### PR #7 completion evidence — 2026-12-05

- Playwright validated EN/ES Partner Network and technology assessment pages in
  desktop and 390px mobile layouts. Navigation, language switching, contact
  mailto links, footer localization and assessment result focus worked.
- Assessment answers remain client-only. The guidance report is generated from
  the in-memory result with a Blob download; no fetch, localStorage,
  sessionStorage or answer payload is used.
- Chrome DevTools Lighthouse mobile for Partner Network: Accessibility 100,
  Best Practices 100, SEO 100 and Agentic Browsing 100, with zero failed
  audits. Node assessment tests and `check_landing.py` passed.
- CI required checks and Cloudflare Workers Build passed. Visual regression and
  E2E jobs remain skipped. No remote Preview URL was exposed for independent
  HTTP validation.
- Added `docs/PARTNER-PORTAL-ARCHITECTURE.md` as a public-safe baseline. It
  defines tenant-scoped RLS, least-privilege roles, opportunity and quote
  workflows, private catalog isolation and cross-tenant tests. No private rates
  or partner data are included.
- Replaced page-specific inline navigation with the shared `partials/nav.html`
  loader across all 33 public EN/ES pages, including legal, About, Partners and
  the home/welcome pages. Static checks and Playwright confirmed the same five
  links and localized routes in desktop and mobile navigation.

## Labs and economic intelligence — 2026-12-05

Workstream `feat/vantx-labs-intelligence` is stacked on PR #7 baseline `0b14dc7`. Public EN/ES Labs hub and business impact calculator implemented; nav, footer, static locale routing, Optimize roadmap and catalogue source updated. No API keys, external accounts, paid resources, private partner terms or production deployments. Tests added; independently verify current CI, mobile/desktop, print and remote HTTP before release. Do not merge out of order. Claude Code should use docs/LABS-INTEGRATION.md for shared routes, statuses and data contracts; coordinate branches to avoid overlapping files.

## Executive acquisition and capability portfolio — 2026-12-05

PR #7 was observed merged; PR #8 baseline `191139d8` remained draft with seven executed CI checks passing and browser/E2E skipped. Workstream `feat/vantx-executive-portfolio` depends on that Labs baseline. Added public EN/ES executive hub, CEO/CFO/CTO pages and capability portfolio of explicitly illustrative scenarios, plus home/footer discovery and SEO/tests. No real customer evidence, private commercial terms or production changes. CI and actual browser/remote HTTP verification pending for the new commit. See docs/CASE-STUDY-PUBLICATION.md before adding case studies. Integrate after PR #8, reconcile upstream, and require owner approval.

## Commercial intake — 2026-12-05

Observed PR #9 landing-static failed on /executives directory collision. Corrected hub to directory index pages at /executives/ and /es/executives/ in PR #9 commit `00b3627`; recheck current CI. New `feat/vantx-commercial-intake` workstream stacked on that correction. Implements local bilingual request builder and discoverability from public tools, with no personal contact fields, no automatic submission/storage and fixed-recipient user-initiated email draft. CRM backend, delivery, anti-abuse and quote approvals remain planned; no external account or database changes. Review docs/COMMERCIAL-INTAKE.md. CI, browser/remote HTTP and owner release approval required. Integrate PR #8, then #9, then this workstream after reconciliation.

## Cal.com readiness

Prepared opt-in direct-link scheduling on EN/ES contact pages in PR #10. Links remain intentionally empty pending the owner's exact public event URL(s); no Cal.com account changes, automatic reservations, paid resources or production merge. Unit/static tests added; verify actual calendar availability and CI/browser behavior before enabling.
