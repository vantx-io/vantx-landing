# Run VANTX locally with Codex

From a local clone of this repository, preserve any uncommitted changes first. Use the authorized feature branch, fetch latest remote and fast-forward only:

```bash
git fetch origin
git switch feat/vantx-product-transformation
git merge --ff-only origin/feat/vantx-product-transformation
bash scripts/bootstrap-codex.sh --configure-mcp --start
```

If the branch is not local, use `git switch --track origin/feat/vantx-product-transformation`. If the checkout or fast-forward fails, inspect rather than reset. If you use fish, invoke the Bash script as shown.

Or open Codex in the repository and ask it to read AGENTS.md and execute docs/CODEX-MASTER-PROMPT.md. The script performs inventory by default; --configure-mcp registers local servers, --start opens interactive Codex, --tests runs the static checks. It does not install OS packages, overwrite server configs, deploy, or change account settings. The Playwright package is resolved by npx when invoked; review/pin the resolved version before sustained use. Existing MCP entries are not verified automatically.

Authenticate as needed: `gh auth login`, `gh auth setup-git`, `npx wrangler@4.50.0 login`. Check `gh auth status`, `npx wrangler@4.50.0 whoami`, `codex mcp list`. In Codex, /mcp for auth and /plugins for the official Cloudflare plugin, if available. Avoid duplicate servers and grants. For Supabase, set the DEVELOPMENT project reference only: `codex mcp add supabase --url "https://mcp.supabase.com/mcp?project_ref=YOUR_DEV_PROJECT_REF&read_only=true"`. Do not use production.

Use workspace-scoped permissions and interactive approvals. Do not expose secrets or use approval/sandbox bypass flags. The master brief and AGENTS.md define the permitted tasks; local Codex is a separate session from ChatGPT. It must authenticate locally; this chat cannot inherit its terminal access. Sync by incremental commits and the handoff, not by sharing credentials.

Official documentation:
- https://developers.openai.com/codex/
- https://developers.openai.com/learn/docs-mcp
- https://developers.cloudflare.com/agent-setup/codex/
- https://github.com/microsoft/playwright-mcp
- https://site.cal.com/mcp
- https://supabase.com/docs/guides/ai-tools/mcp

No production release or paid actions without approval.
