# VANTX Private Partner Portal — Architecture Baseline

## Scope

The portal is a separate authenticated application under `platform/`. The public
static landing never serves partner records, private catalog data or pricing.

## Core model

- `partner_orgs`: tenant boundary and lifecycle.
- `partner_members`: user membership and role.
- `opportunities` / `opportunity_events`: auditable opportunity register.
- `quotes` / `quote_items`: versioned commercial proposals.
- `private_catalog_items`: authenticated catalog entries and visibility rules.
- `audit_log`: immutable security and workflow events.

Every partner-owned row carries `partner_org_id`. All reads and writes require
server-side authorization plus Supabase/Postgres RLS; client-provided tenant IDs
are never trusted.

## Permissions

`partner_owner` manages membership, `partner_manager` manages opportunities and
quotes, `partner_sales` manages assigned opportunities, `vantx_admin` manages
tenants and policy, and `vantx_delivery` sees delivery context only. Default
deny applies to new roles and tables.

## Workflows and confidentiality

Opportunities use an auditable `draft → qualified → proposed → won/lost` state
machine. Quotes are immutable versions with `draft/sent/accepted/expired`
states. The private catalog is exposed only through authenticated server routes
or short-lived signed URLs. Private rates are excluded from static assets,
sitemap, `llms.txt`, logs and public emails.

## Required validation before implementation

- Cross-tenant read/write denial tests for every table and API route.
- Role matrix tests for each transition and quote action.
- Storage path isolation and signed URL expiry tests.
- Audit event coverage for membership, opportunity, quote and catalog access.
- Development-only Supabase project and seeded synthetic data; no production
  migrations or real partner information.
