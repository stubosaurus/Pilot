# Gamification review for minors

Status: defaults applied 2026-12-07 (see PROGRESS.md Decisions). Reviewed 2026-12-07 against js/app.js (economy, ACH, SHOP, POWER, R.leaderboard, R.shop). Yardsticks: UK ICO Age Appropriate Design Code (standard 13, nudge techniques), FTC guidance on dark patterns, and the site's own rule that practice must serve learning.

## What is already fine
- No real money anywhere. Sparks can't be bought, and there are no ads, accounts or data sent off-device.
- No randomized rewards (no loot boxes, spins or mystery prizes). Every price and reward is shown up front.
- The leaderboard holds only labeled bots ("🤖 …Bot") and the user. No other children are shown, and nothing is compared with real people.
- Test timers match the exam format; they are not used for pressure selling.

## Findings
| # | Severity | Finding | Why it matters for minors | Recommended fix |
|---|---|---|---|---|
| 1 | High | Daily-streak multiplier (×1.0 to ×2.0 on every reward) plus streak achievements (3, 7, 30 days; 30 days pays 1,500) | Loss aversion pulls users back daily for the streak, not for learning; ICO standard 13 (nudge techniques) warns against features that push children to extend use | Drop the multiplier; keep the streak as a plain stat; replace the streak achievements with study-based ones (for example, read all 8 units) |
| 2 | High | Streak Freeze power-up and "Streak Freeze used" toast | Sells relief from the anxiety the streak creates | Remove it along with the multiplier |
| 3 | Medium | Bot leaderboard: bots gain Sparks through the week, so the user's rank drops unless they keep playing | Built-in social comparison that rewards volume over accuracy | Make it opt-in (off by default) or replace it with a personal best-week chart |
| 4 | Medium | No way to turn game features off | Students and teachers who want a plain study tool cannot opt out of rewards, toasts or ranking | Add a "Game features" setting (Sparks, shop, leaderboard, achievement toasts); consider off by default |
| 5 | Medium | "Treat Yourself" achievement rewards buying from the shop; "Saver" rewards hoarding 5,000 Sparks | Rewards spending and accumulation rather than learning | Remove both |
| 6 | Low | "Renaissance" and "Explorer" reward practicing every course (or 5), including draft and on-hold courses such as SAT | Pushes students into unreviewed content | Limit to ready courses, or remove until more courses are ready |
| 7 | Low | Rewards scale with question count (+0.5 per answer in a run, "Grinder" title) | Rewards speed and volume over reflection; "Grinder" glorifies it | Rename the title; cap or remove the run bonus |
| 8 | Low | 50/50 Hint removes two wrong choices | Lowers learning value; fine as a study aid but shouldn't be a reward sink | Keep, but make it free and unlimited in Unlimited mode, or remove |
| 9 | Low | Emoji in toasts, achievements, shop and leaderboard (also a roadmap item) | Off-brand per DESIGN.md; screen readers announce emoji names | Replace with text or icons after the decisions above |

## Decisions needed from the owner
1. Remove the streak multiplier, the Streak Freeze and the streak achievements (findings 1–2)?
2. Add a "Game features" setting, and should it default to off (finding 4)?
3. Keep the bot leaderboard, make it opt-in, or remove it (finding 3)?

Findings 5–9 are small and can follow whichever direction is chosen.

## Status
- 2026-12-07: Findings 5 and 6 applied ("Treat Yourself", "Saver" and "Explorer" removed; "Renaissance" limited to ready courses). Finding 7: "Grinder" renamed "Steady Learner"; run bonus kept pending decision 1.
