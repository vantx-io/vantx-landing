# Cloudflare Workers deployment runbook

The landing is a static site served directly from the repository root using wrangler.jsonc. The Next.js platform is a separate application and must not be bundled or deployed by the landing build.

## Dashboard settings to verify (no changes made to dashboard)
- Workers & Pages > vantx-landing > Settings > Build.
- Root directory: repository root (not platform or landing).
- Build command: empty (static assets are already built).
- Production branch: main. Enable non-production preview builds.
- Production deploy command, only after separate approval: `npx --yes wrangler@4.171.0 deploy`.
- Branch Preview command: `npx --yes wrangler@4.171.0 preview`.
- Review build token access for this Worker only; do not share secrets.
- Build watch paths: landing/** and wrangler.jsonc; consider root dependencies if added.
- Keep production untouched until preview checks, visual review and approval.

GitHub Actions workers-dry-run validates local Wrangler configuration without uploading or requiring Cloudflare credentials. A pass does not prove account-level deployment access or available quota.

## Failure diagnosis
Open the failed build log in Cloudflare, find the first actual error (not the final exit code), and record only a redacted excerpt. Determine whether it is dependency install, Wrangler validation, asset upload, API authorization, quota, or worker name mismatch. Do not retry production or change DNS blindly.

## Verification
After successful branch preview, check homepage, /services/cloud-finops, /es/services/cloud-finops, /resources/cloud-savings-calculator, redirects and 404 behavior, Cache-Control, X-Content-Type-Options, and no Calendly links. Verify both languages and logo. Confirm preview noindex separately before launch.

Free-first: no paid features, no secret changes, no new production routes without approval.

## Verified branch build diagnosis (2026-12-04)

The inspected failing build used repository root `/`, no build command, and
`npx wrangler preview`. Its trigger included only
`feat/vantx-product-transformation`. Wrangler 4.171.0 stopped because the
configuration lacked `previews`. This was not an authentication or quota error.
Dashboard settings were read, not changed; the observed command remains unpinned.

The empty `previews` block is intentional: the landing has only static assets,
with no database or service bindings. Assets remain at the top level. CI pins
the observed Wrangler version so validation no longer uses the older 4.50.0.
[Worker Previews requires Wrangler 4.135.0 or later](https://developers.cloudflare.com/workers/previews/).

Use `WRANGLER_SEND_METRICS=false npx --yes wrangler@4.171.0 deploy --dry-run`
for credential-free local configuration validation. It does not upload a Preview
or prove account-side deployment success. Before any authorized Preview upload,
recheck the target branch and Worker and preserve production bindings/routes.
Verify the returned URL serves the exact commit before recording it as current.

Cloudflare documents automatic `X-Robots-Tag: noindex` on workers.dev Preview
URLs. Verify the actual response header; do not add global noindex to production
assets. Custom-domain Previews require separate access/indexing controls and
authorization. Preview URLs are public by default: publish only public-safe
landing assets, never private portal data or credentials.
