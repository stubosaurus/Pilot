# PolyFive: Claude Code instructions

Shared rules for every agent are in AGENTS.md (imported below). Keep this file to Claude-specific notes; change shared rules only in AGENTS.md.

@AGENTS.md

## Fallback summary (if the import above did not load, read AGENTS.md first)
- Address the owner as "stubosaurus"; proper grammar; concise, answer first.
- Owner approval required for public deployment, real accounts or student data, paid services, credentials, legal agreements, production personal data, destructive actions outside the repo, a change of purpose.
- Guide quality: one coherent pass per topic revised in place; specific, verified evidence and significance; propagate fact fixes to questions, cards and evidence; `node tools/guide-lint.js <course>` (docs/guide-quality.md).
- Integration branch `claude/determined-pascal-32w6xk`; claim tasks in the HANDOFF.md Task board before editing; never force-push, reset or rebase shared history.

## Claude-specific
- Session startup: follow AGENTS.md "Before any work", then `node tools/check.js`, then resume the top task you own or the next unclaimed one in HANDOFF.md.
- Agents: single agent, sequential. At most ONE narrowly scoped Haiku `explorer` subagent at a time, only when Grep/Glob/Read are insufficient; the web-fetch agent may read pages. `.claude/settings.json` denies the rest.
- Models: Sonnet medium by default; the owner switches models with `/model`. Never enable paid usage.
- Context: compact manually at about 60%; first update HANDOFF.md and PROGRESS.md (state, verification, exact next task).
- Skills: load only when relevant (unslop only for UI polish; DESIGN.md wins).
- In cloud sessions the harness may restrict pushes to one branch; that branch is the integration branch above. Push with `git push -u origin <branch>`; a 403 means GitHub access was lost (owner reconnects at claude.ai/connect-github).
