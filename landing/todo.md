# Vantx — Pending Gaps

From critique + copywriting review (2026-03-22).

## Copy

- [ ] **Service-specific FAQs for Observability page** — 4-5 questions (e.g., "What tools do you integrate with?", "How do you reduce our telemetry bill?", "Do you replace our current monitoring?")
- [ ] **Service-specific FAQs for Fractional SRE page** — 4-5 questions (e.g., "How embedded is the SRE?", "What happens during a live incident?", "Do you do on-call?")
- [ ] **Service-specific FAQs for QA Tech Lead page** — 4-5 questions (e.g., "What frameworks do you support?", "Do you write tests or teach our team?", "How long until we're autonomous?")
- [ ] **Social proof section** — No testimonials, logos, case studies, or client outcomes anywhere on the site. Biggest conversion blocker for a $5,995/mo B2B service. Options when content is available:
  - Anonymized dashboard screenshot or redacted report excerpt
  - Client testimonial (even 1 is better than 0)
  - "What clients receive in week 1" concrete artifact
  - Place between services section and comparison table on landing page

## Design / Layout

- [ ] **Detail pages are text walls** — 7 deliverables on performance page with no visual break. Options:
  - Break deliverables into 2-3 groups with section dividers or alternating backgrounds
  - Pull one key stat from each deliverable into a visual callout
  - Reduce to 4-5 deliverables, collapse rest into expandable section
  - Use `/arrange` for structural rhythm, `/distill` to reduce to essentials
- [ ] **LATAM banner alignment** — Centered text while rest of page is left-aligned. Feels disconnected when it appears. Align left to match page rhythm.
- [ ] **Hero empty space** — `min-height: 100vh` on desktop means pill-headline-sub-CTAs float in a sea of white surface. Top half is underdressed. Consider reducing min-height or adding subtle visual element.
- [ ] **Dashed border inconsistency** — Service card's "Or start with" one-time section uses a dashed border top — the only dashed border on the site. Replace with solid or a different visual separator.
- [ ] **Credibility bar entrance animation** — 700ms delay causes visible pop-in below hero on fast connections. Consider removing translateY and using fade-only, or reducing delay.

## CTA / Conversion

- [ ] **"Also available" per-row CTAs** — Three identical "Book a Call" buttons in a column reads as template, not design. Consider a single CTA at the bottom of the group instead of per-row buttons.
- [ ] **Stripe checkout transition** — "Start Today" goes to Stripe test link. When live, the jump from warm-parchment-editorial to Stripe's default checkout is a tonal shift. Add a custom Stripe product description that matches brand voice, or add a pre-checkout confirmation step.
- [ ] **`content-visibility: auto` layout jumps** — `contain-intrinsic-size` estimates on `.pain`, `.compare`, `.faq` are rough. If actual sizes differ, users see visible layout jumps when scrolling. Measure and calibrate.

## 2027 transformation — master backlog (free-first)

### P0: release quality
- [ ] Fix CI ESLint noninteractive configuration and pin supported Ubuntu/Node; separate landing from portal tests; never update visual baselines automatically. Authenticated and destructive portal tests require isolated staging and explicit approval.
- [ ] Browser tests EN/ES, mobile/tablet/desktop, navigation, original logo, links, accessibility, screenshots, Lighthouse and budgets; validate Cloudflare preview; no merge without approval.
- [ ] Align individual service pages, catalogue, mission, CTAs, llms.txt, privacy and metadata; remove test checkout links from public paths, validate prices and availability. Regenerate PDF/DOCX/HTML catalogue outputs from v6 source before distribution.
- [ ] Implement transparent local ROI calculator, customer discovery and explicitly simulated Optimize demo; no invented results.

### P0/P1: SEO, GEO, AEO and worldwide discovery
- [ ] Audit indexing, competitors, keywords, backlinks, Core Web Vitals and conversion baseline by country/language.
- [ ] Crawlable static EN/ES URLs, reciprocal hreflang, canonicals, localized titles/descriptions, sitemap, redirects, semantic HTML, accessible content, social previews and valid Organization/Service/Article schema.
- [ ] Google Search Console, Bing Webmaster Tools, DNS verification, sitemap submission; assess free IndexNow. Validate robots, status codes, redirects, noindex on previews and legitimate search-crawler access through Cloudflare. Separate search crawling from AI training choices.
- [ ] Publish buyer-intent pages, technical guides, reproducible benchmarks, calculators, authorized case studies, founder expertise with attribution, sources and clear limitations. No mass AI pages, bought backlinks or invented reviews.
- [ ] Maintain llms.txt as optional informational index, not a ranking guarantee. Measure citations and mentions across Google/Bing, ChatGPT Search, Gemini, Perplexity and Copilot on a fixed bilingual query set. Track qualified leads and referrals; establish targets after baseline.
- [ ] Build authority through open source, talks, relevant directories, industry communities and partner links; use local listings only if eligible; avoid fake offices.

### P0/P1: Cloudflare free-tier infrastructure and email
- [ ] Inventory plan, DNS, Workers, domains, quotas, current mail provider and billing; export rollback configuration. No paid services, add-ons, purchases or quota increases without approval.
- [ ] Verify production branch main, preview isolation/noindex, canonical host, HTTPS redirects, TLS coverage and Full (strict) where applicable; evaluate DNSSEC with registrar DS and rollback; no HSTS preload until all hosts audited.
- [ ] Audit free WAF/DDoS protections, rate-limit availability, bot policies, access controls, 2FA and least privilege. Test legitimate crawlers; do not weaken security globally.
- [ ] Optimize compression, HTTP/3, ETags, cache hit ratio, revalidation for mutable HTML/CSS/JS, long TTL only for immutable assets, asset exclusions and security headers. Do not cache private APIs.
- [ ] Evaluate free Cloudflare Web Analytics, request/cache metrics and privacy consent; separate staging from production analytics. Confirm current quotas and features before enabling.
- [ ] Audit MX/SPF/DKIM/DMARC and existing inboxes before touching DNS. Evaluate free Email Routing for hello@, sales@, support@, billing@ with verified destinations if compatible. Routing forwards inbound messages; it does not provide a hosted inbox or ordinary SMTP sending. Evaluate existing outbound provider/free limits separately. Preserve one SPF record, valid DKIM and phased DMARC; test inbound/outbound/replies. Never put secrets or personal forwarding addresses in repo.

### P1: LinkedIn and commercial distribution
- [ ] Check whether official VANTX Company Page already exists; if not, create free page under authorized founder profile (no Premium/ads). Verify slug availability, truthful company size/type, official logo, website, bilingual description, specialties and contact details.
- [ ] Add verified LinkedIn URL to footer and Organization sameAs; publish launch post, editorial calendar, case studies and technical posts. Maintain consistent branding. Review other free industry directories and GitHub organization profile.
- [ ] Track monthly search impressions, indexed pages, clicks, AI mentions/citations, discovery calls, qualified leads and conversions. No guarantee of rankings or AI citations.

- [x] Update bilingual About, mission, vision, purpose and values; shared footer with products, solutions, company and contact. Static translation and logo checks passed; browser review pending.
- [ ] Add verified official LinkedIn link and new resource links only once published.

- [x] Configure noninteractive ESLint, pin Ubuntu 24.04 and Node 22, add independent static landing tests and isolate authenticated portal CI. Pending actual CI results, browser tests and approved staging credentials.
- [x] Update mutable asset cache rules and llms.txt on branch. Verify response headers and preview before release.

### Booking transition
- [x] Remove Calendly links, widget and preconnect from active landing pages and current v6 catalog source. Use direct email links; count clicks as intent, not confirmed leads.
- [ ] Verify hello@vantx.io inbound and outbound delivery; confirm public Cal.com URL and create centralized /book route only after validation.
- [ ] Regenerate current catalogue exports; historical v5 retained unchanged.

- [x] Replace subscription-first service detail pages; add assessment, cloud/FinOps, AI, software, training and Optimize product pages. Independent English/Spanish HTML, canonical and reciprocal hreflang, sitemap and discovery links. Pending browser validation and full localization of homepage/company/legal.
- [x] Register already locked TypeScript ESLint plugin; CI results pending.

- [x] Implement bilingual cloud savings and ROI calculator with explicit assumptions, local processing and unit tests. CI and visual review pending.

### Deployment stabilization
- [x] Fix Playwright baseURL placement, Supabase notification row structural type and PromiseLike error handling in Stripe webhook; verify typecheck in CI (not yet confirmed).
- [x] Add credential-free Wrangler dry-run job, exclude internal landing notes from asset upload, deduplicate headers, and document Cloudflare build settings.
- [ ] Inspect actual Cloudflare failure log and verify dashboard build root, command, token and preview deployment. Dry-run does not establish account-side deploy success.
- [x] Inspect actual branch build log: root `/`, empty build command, branch-only trigger, `npx wrangler preview` failing on missing `previews`. Add isolated static Preview configuration and align CI dry-run to observed Wrangler 4.171.0; local dry-run passed. Remote Preview/noindex validation remains pending.
- [x] Restore client foreign-key relationship metadata for payments, subscriptions and tasks from committed SQL migrations. Observe failing type regression before correction, then passing typecheck, mocked unit tests (109), lint (17 warnings) and i18n (313 keys). Live development schema comparison remains pending.
- [ ] Review the installation warning for the existing Next.js 14.2.18 dependency separately; no dependency upgrades were included in the P0 type/configuration correction.

### Expanded public service portfolio
- [x] Add independent technical audits, debt and maintainability, cost allocation, performance maturity, QA assessment and testing implementation; 30/60/90-day roadmap and five-step methodology. EN/ES pages and commercial catalogue v6.1 updated.
- [x] Add continuity options (QA Base/Pro, Performance Base/Pro, AI-assisted Fractional SRE, observability implementation) with conditional scope and human approval; no client-specific rates or commitments published.
- [ ] Confirm generalized pricing, limits, availability, package naming and optional combinations before publishing a rate card.
- [ ] Prepare public portfolio with authorized case studies and clearly separate founder experience, partner work and direct clients. Obtain permission before publishing client or associate names, logos, metrics or testimonials.
- [ ] Regenerate PDF/DOCX catalogue and verify all pages visually; production release remains subject to approval.

### Commercial architecture
- [x] Organize public positioning around Advisory, Solutions, Continuous and Products; update homepage and bilingual catalog v6.2, retain independence and product development status.
- [ ] Dedicated buyer-oriented landing pages, portfolio with publication authorization, commercial catalog exports and complete browser validation.

### Local Codex handoff
- [x] Commit AGENTS.md, executable bootstrap, master brief, quickstart, public-safe handoff and project-local skills. Local execution and authentication still pending.
- [ ] Run bootstrap locally; verify MCP permissions and official skill provenance. Resume P0 in master brief and update handoff.

### Partner and acquisition workstream
- [x] Bilingual Partner Network with four collaboration models, contact CTA, scope and confidentiality; no private rates, names or tender data.
- [x] Bilingual six-dimension self-assessment with local processing, explicit unknowns, service links and tests. CI and browser review pending.
- [ ] Verify production HTTP, remote preview, email and Cal.com. Address legacy GitHub Pages root build separately; do not publish internal docs. Review Next.js security separately.
- [ ] Authorized portfolio evidence and private partner portal: deal registration, tenant isolation, RBAC, approval workflow, confidential rate cards. No account writes or production changes until approval.

### VANTX Labs workstream
- [x] Bilingual Labs hub, linked to three public tools. Explicit roadmap statuses for research and enterprise modules.
- [x] Local business impact calculator with revenue/contribution separation, rollout timing, recurring costs, currency labels, ROI/payback, sensitivity and browser print. Automated math and page tests added; CI/browser checks pending.
- [x] Shared Labs nav/footer discovery, static bilingual navigation via hreflang, Optimize roadmap and catalogue v6.4 source.
- [ ] Validate PR #7 first; review stacked Labs PR, mobile layouts, language routing, print output and no input transmission. Do not publish or merge without approval.
- [ ] Product Factory: implement Web Vitals/History and Soft Navigation data adapters with official-source coverage, quotas, provenance and fail-closed budget controls; no fake live data. Follow docs/LABS-INTEGRATION.md.

### Executive acquisition and portfolio
- [x] Five bilingual routes (executive hub, CEO, CFO, CTO, capability portfolio) with home/footer discovery, canonical/hreflang, sitemap and static tests.
- [x] Describe illustrative scenarios and deliverables only; no actual case metrics, client names or logos without permission.
- [ ] Review public pages in desktop/mobile, locale navigation, mailto, print and actual preview. Reconcile dependency PR #8 and obtain release approval.
- [ ] Obtain documented authorization for real case evidence; follow docs/CASE-STUDY-PUBLICATION.md. Keep private evidence outside public repository.

### Commercial intake
- [x] Correct executive hub directory routing in PR #9; re-run full route checks.
- [x] Local EN/ES assessment request builder with explicit choices, safe route suggestions, editable brief, copy and user-controlled email draft. No automatic submissions, tracking, CRM persistence or quotes.
- [x] Add discoverability from navigation, homepage, tools, executive pages and partner page; preserve allowlisted source labels.
- [ ] Verify mail delivery, browser behavior, privacy and production/preview HTTP. Do not claim lead capture until received and registered.
- [ ] Implement authorized server-side CRM intake in separate development environment after portal dependency/security review, consent, retention, rate limits, anti-abuse, opportunity attribution and approval workflow. See docs/COMMERCIAL-INTAKE.md.

### Cal.com
- [x] Central configuration and hidden-by-default booking options on EN/ES contact pages; email fallback retained, no inputs passed.
- [ ] Owner confirms exact public discovery, assessment and partner event link(s), calendar connections, availability and timezone. Verify links and booking confirmation before activation; no invented URLs or paid resources.
