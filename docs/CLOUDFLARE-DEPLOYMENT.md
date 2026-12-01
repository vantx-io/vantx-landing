# Cloudflare Workers deployment runbook

The landing is a static site served directly from the repository root using wrangler.jsonc. The Next.js platform is a separate application and must not be bundled or deployed by the landing build.

## Dashboard settings to verify (no changes made to dashboard)
- Workers & Pages > vantx-landing > Settings > Build.
- Root directory: repository root (not platform or landing).
- Build command: empty (static assets are already built).
- Production branch: main. Enable non-production preview builds.
- Deploy command: npx --yes wrangler@4.50.0 deploy
- Preview command: npx --yes wrangler@4.50.0 versions upload
- Review build token access for this Worker only; do not share secrets.
- Build watch paths: landing/** and wrangler.jsonc; consider root dependencies if added.
- Keep production untouched until preview checks, visual review and approval.

GitHub Actions workers-dry-run validates local Wrangler configuration without uploading or requiring Cloudflare credentials. A pass does not prove account-level deployment access or available quota.

## Failure diagnosis
Open the failed build log in Cloudflare, find the first actual error (not the final exit code), and record only a redacted excerpt. Determine whether it is dependency install, Wrangler validation, asset upload, API authorization, quota, or worker name mismatch. Do not retry production or change DNS blindly.

## Verification
After successful branch preview, check homepage, /services/cloud-finops, /es/services/cloud-finops, /resources/cloud-savings-calculator, redirects and 404 behavior, Cache-Control, X-Content-Type-Options, and no Calendly links. Verify both languages and logo. Confirm preview noindex separately before launch.

Free-first: no paid features, no secret changes, no new production routes without approval.
