---
name: vantx-release-quality
description: Use for debugging CI, Workers previews, security, portal typecheck and release readiness.
---

Read AGENTS.md and docs/CLOUDFLARE-DEPLOYMENT.md. Check current PR and first actual failure. Reproduce locally, make minimal fixes, run static checks, calculator tests, portal checks and Wrangler dry-run. Verify browser and isolated preview; no production deploy, account changes or auth bypass. Keep read-only account access until authorized. Report exact checks and commit.
