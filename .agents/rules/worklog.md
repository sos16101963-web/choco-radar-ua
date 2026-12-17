---
description: Require updating WORKLOG.md for all changes and enforce CrafoHab repository guardrails.
alwaysApply: true
---

# CrafoHab Workspace Rules

1. **Always update `WORKLOG.md`:** After completing any set of code, content, or SEO changes (and before pushing to GitHub), add a concise entry at the top of `## Changelog` in `WORKLOG.md` matching the existing format (`## YYYY-MM-DD — Title`, `What changed`, `Verification`, `GitHub & Deploy`).
2. **Never commit or push without explicit command:** Only run `git commit` / `git push` when the user explicitly instructs you to do so.
3. **Never touch Telegram lead notifications:** Do not modify `src/app/api/lead/route.ts` unless the user explicitly asks to change it.
4. **Never commit secrets:** Never print, commit, or write GitHub PAT tokens, passwords, or authenticated `.git/config` URLs.
5. **Never fabricate prices:** Do not invent `priceMin` / `priceMax` for third-party makers without verified sources; use the existing `"Прайс на сайті" / "Прайс на сайте"` fallback.
