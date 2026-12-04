#!/usr/bin/env bash
# VANTX setup helper. Default: inventory only. No sudo, no installs, no deploys.
set -euo pipefail
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$root"
configure=0
start=0
tests=0
for arg in "$@"; do
  case "$arg" in
    --configure-mcp) configure=1 ;;
    --start) start=1 ;;
    --tests) tests=1 ;;
    --help|-h)
      printf '%s\n' 'Usage: bash scripts/bootstrap-codex.sh [--configure-mcp] [--tests] [--start]' 'Default: read-only tool inventory. --configure-mcp registers local MCP names; OAuth may be required. --tests runs static checks. --start launches interactive Codex.'
      exit 0 ;;
    *) printf 'Unknown option: %s\n' "$arg" >&2; exit 2 ;;
  esac
done
printf 'VANTX workspace: %s\n' "$root"
printf 'Operating system: '; uname -srm
if ! command -v git >/dev/null 2>&1; then
  echo 'Git is required; install from https://git-scm.com/downloads'
  exit 1
fi
branch="$(git branch --show-current)"
printf 'Branch: %s\n' "$branch"
git status --short
if [[ "$branch" != 'feat/vantx-product-transformation' ]]; then
  echo 'Switch to the authorized feature branch before configuring or starting. Preserve local changes.'
  if (( configure || start || tests )); then exit 1; fi
fi
if [[ "$(git remote get-url origin 2>/dev/null || true)" != *"vantx-io/vantx-landing"* ]]; then
  echo 'Origin does not match the expected repository; inspect it before proceeding.'
  if (( configure || start || tests )); then exit 1; fi
fi
printf '\nTool inventory (nothing is installed automatically):\n'
for tool in codex git gh node npm python3 docker wrangler k6 supabase libreoffice pandoc pdftoppm jq rg; do
  if command -v "$tool" >/dev/null 2>&1; then
    printf '  %-13s %s\n' "$tool" "$(command -v "$tool")"
  else
    printf '  %-13s %s\n' "$tool" 'missing / project-local / optional'
  fi
done
if command -v node >/dev/null 2>&1; then node --version; fi
if command -v codex >/dev/null 2>&1; then codex --version; fi
if (( configure || start )) && ! command -v codex >/dev/null 2>&1; then
  echo 'Install Codex CLI and authenticate first: https://developers.openai.com/codex/'
  exit 1
fi
if (( configure )); then
  echo 'Registering official MCP servers in local Codex config; existing names are preserved.'
  register() {
    local name="$1"; shift
    if codex mcp get "$name" >/dev/null 2>&1; then
      printf 'Already registered: %s (verify existing URL before use)\n' "$name"
    else
      codex mcp add "$name" "$@"
    fi
  }
  register openaiDeveloperDocs --url https://developers.openai.com/mcp
  register cloudflare --url https://mcp.cloudflare.com/mcp
  register playwright -- npx -y @playwright/mcp@latest
  register calcom --url https://mcp.cal.com/mcp
  codex mcp list
  echo 'Complete OAuth in Codex /mcp. Cloudflare: inspect only until explicit authorization.'
  echo 'Supabase: configure separately for the authorized DEVELOPMENT project in read-only mode.'
fi
if (( tests )); then
  command -v python3 >/dev/null && command -v node >/dev/null || { echo 'Python 3 and Node.js required'; exit 1; }
  python3 scripts/check_landing.py
  for file in landing/js/*.js; do node --check "$file"; done
  node --test scripts/cloud-roi.test.cjs
fi
if (( start )); then
  echo 'Launching interactive Codex with VANTX master brief; use workspace sandbox and review approvals.'
  exec codex "Read AGENTS.md and docs/CODEX-MASTER-PROMPT.md. Execute the brief starting at phase 0 and P0. Keep the user informed with evidence and ask only for essential authorizations."
fi
printf '\nNext: bash scripts/bootstrap-codex.sh --configure-mcp --start\n'
