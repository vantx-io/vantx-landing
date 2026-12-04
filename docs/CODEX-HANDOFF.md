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

This documentation-only update has structural checks, not a runtime RED/GREEN
test. Implementation of the diagnosed P0 fixes remains pending.
