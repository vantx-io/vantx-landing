# VANTX Labs — product factory integration contract

## Scope and current state
VANTX Labs is a public research and acquisition channel across Advisory, Solutions, Continuous and Products, not a fifth delivery unit. The static landing is the public shell. The existing authenticated platform is separate; do not expose its tenants or private partner catalog through Labs.

Implemented in this workstream:
- /labs and /es/labs — public hub.
- /resources/cloud-savings-calculator and ES counterpart — existing scenario tool.
- /resources/technology-assessment and ES counterpart — existing self-assessment (PR #7 dependency).
- /resources/business-impact-calculator and ES counterpart — local economic scenario model. No real RUM or business data.
- /products/optimize and ES counterpart — in-development product positioning, including proposed Business Impact Intelligence.

## Tools served by the vantx-labs Worker
Repository `vantx-io/vantx-labs` deploys Worker `vantx-labs-web` on these vantx.io routes (owner approval 2026-12-05): `/labs/{web-vitals,cloud-economics,perf-test-planner,slo-error-budget}*`, the same under `/es/labs/`, `/labs/assets/*` and `/labs/api/*`. `/labs` and `/es/labs` stay this landing's hub. The hub links the tools with absolute `https://vantx.io/labs/<tool>` URLs because no landing file backs them; `scripts/check_landing.py` (`test_labs_worker_tools`) pins those links, the sitemap and llms.txt entries. Do not add landing files under `landing/labs/` or `landing/es/labs/` for these tools: the Worker route takes precedence. `/labs/cloud-economics` extends `/resources/cloud-savings-calculator`; the hub still links the existing calculator until the owner decides which one to keep.

## Product Factory integration
Use the existing design tokens, shared nav/footer, bilingual static page routes and original logo. Avoid framework rewrites or duplicate calculators. For new tools, use /labs/<tool> and /es/labs/<tool> or existing /resources/ paths; decide once and maintain reciprocal hreflang, canonical, sitemap, llms.txt, and route tests. Any redirects must preserve localization and preview host. Each tool has explicit state: roadmap, synthetic demo, preview, or validated release. Do not mark a tool as available merely because a static shell exists.

Suggested sequence:
1. Official CrUX adapter, Web Vitals Explorer and history; validate real coverage and error states.
2. Experimental Soft Navigation metrics (clearly labeled), cohort comparison, then reproducible LATAM index and dated public studies.
3. Local telemetry/Kubernetes/AI/load/downtime/SLO calculators with explicit formulas and sensitivity.
4. Authorized first-party business/RUM data ingestion and statistical attribution; separate authenticated development environment.
5. Optimize recommendation workflows, read-only AI investigation and authenticated read-only MCP tools.

## Data and automation quality gates
Before coding each data adapter inspect current official docs, licensing, supported metrics, data granularity and quotas. Record source URL, retrieval time, observation period, metric definitions, units, device/cohort scope, sample and coverage metadata where available, API/version, methodology revision and data status (observed/estimated/synthetic/unavailable). Distinguish missing coverage from failure and from poor performance. Never infer conversion or revenue from CrUX alone. Never publish unsupported rankings or causal claims. Do not scrape commercial competitor dashboards or clone their branding.

Keep API credentials server-side. Use validated inputs, host allowlists and no arbitrary server-side URL fetch; use bounded retries, caching, circuit breakers, quotas, explicit costs and fail-closed budget limits. Scheduled ingestion must be idempotent, incremental, observable, versioned, and able to preserve the last verified dataset with a stale marker. No paid resources or external automation activated without owner approval; local calculator inputs stay client-only. No live customer data without explicit authority, data minimization, retention and tenant isolation.

## Release checklist
Unit/formula tests, missing-data and limit tests, data provenance, privacy and security checks, EN/ES parity, responsive browser tests and keyboard accessibility, Lighthouse/performance baseline, real preview HTTP, print/report rendering if applicable. Publish evidence and limitations in the handoff. Update product status only after acceptance. Separate worktrees/branches for Claude Code and Codex; check upstream before writing. This branch depends on PR #7 and must not be merged until that dependency and release approval are satisfied.
