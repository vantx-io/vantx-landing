---
name: vantx-web-design
description: Design and review VANTX web interfaces using the existing brand, editorial B2B design, accessible responsive layout and measurable web performance.
---
# VANTX web design

Read landing/.impeccable.md, CSS tokens, homepage, shared partials, translations, deployment configuration and skills-lock.json before changes.

## Non-negotiable identity
Never redraw, replace, recolor or modify the official logo, favicon or approved picture/source/img markup. Keep original assets in landing/img/, landing/brand/ and brand/. Preserve forest green #1B6B4A, warm parchment #F8F7F4, DM Sans and JetBrains Mono (data only), tokens and supported theme behavior.

## Editorial quality
Precise, confident, calm. Use left-aligned asymmetric layouts, deliberate typography, purposeful whitespace, section rhythm and one restrained accent. Prefer evidence and meaningful product diagrams over decorative art. Avoid generic SaaS cards, neon gradients, glassmorphism, floating AI icons, oversized pills, fake terminals, fake dashboards, stock images and invented client logos. Do not introduce dependencies for ordinary layout or icons. Preserve static HTML and existing routes unless an ADR justifies a change.

## Release gate
Keep Products and Solutions separate; verify readiness. Reuse partials and EN/ES keys with meaningful fallback. Preserve URLs and compatibility anchors. Use semantic HTML, keyboard navigation, visible focus, contrast and reduced motion. Test 360/390/768/1024/1440px, both languages and supported themes; check overflow, navigation, forms, links and no-JS fallback. Run available tests, accessibility audit and comparable Lighthouse baselines. Targets: LCP <= 2.5s, INP <= 200ms, CLS <= 0.1 at field p75 when data exists. Do not confuse lab and field metrics. Inspect diff to prove logo assets and markup unchanged. Do not claim unrun tests passed. Open a draft PR; no merge or deploy without approval.
