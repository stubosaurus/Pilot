# Pre-launch compliance and security checklist

Status of the static prototype (AP Biology baseline). This is not legal advice and does not certify compliance; items marked unresolved need an owner or professional review before public launch.

## Completed
- [x] No accounts, passwords, school credentials, analytics, ads, cookies or third-party scripts, fonts or embeds.
- [x] Storage choice shown before anything is saved; "Don't save" keeps progress in memory only. localStorage holds only progress, settings and the choice.
- [x] Users can download, import and delete all their data (Privacy & your data page).
- [x] Pages: Privacy, Terms, Cookies/storage, Refunds (no payments), Accessibility, About and attribution.
- [x] AP, SAT and College Board trademark and non-affiliation notice in the footer and the About page.
- [x] No guaranteed scores, fake reviews or testimonials; the leaderboard is labeled as practice bots; draft courses are labeled as drafts.
- [x] Images: original SVGs (36), OpenStax Biology 2e figures under CC BY 4.0, credited in `img/ap-bio/photo/CREDITS.md` and the guide's Sources. System fonts only.
- [x] Explanations and practice questions are original; no College Board released items copied.
- [x] No secrets or API keys in the client (repo grep clean). No AI features.
- [x] XSS: all user and imported strings are escaped or stripped (`esc`, `clean`); share-link configs are validated; crafted payload test passes. No `eval`, `new Function` or `document.write`.
- [x] CSP meta tag; full security headers in `_headers` (CSP with `frame-ancestors 'none'`, HSTS, nosniff, Referrer-Policy, Permissions-Policy, COOP, X-Frame-Options).
- [x] Dependencies: none at runtime. axe-core was used only as a local test tool.
- [x] CSRF, SQL injection, session management and rate limiting: not applicable (no backend, no forms that submit anywhere).
- [x] Accessibility: axe WCAG 2.2 AA shows 0 violations on 13 routes in both themes; keyboard pass (skip link, visible focus, dialogs, menus); reduced motion; shortcut toggle (2.1.4); alt text on all images.
- [x] Responsive: no horizontal overflow at 390px; quiz flow and progress tracking verified on desktop and mobile.

## Unresolved (before public launch)
### Accounts (built for development only; off in the repo)
None of this is a compliance claim. Each item needs the owner and, where noted, a lawyer.
- [ ] **Owner approval** to enable real registration. Until then `js/config.js` keeps `backend: null` and only synthetic accounts exist (tools/dev-backend).
- [ ] **Supabase project** (owner): account, region choice, data processing agreement, plan limits; then set `PF_CONFIG.backend` and add the project URL to `connect-src` in index.html and `_headers`. Verify account-check.js against it.
- [ ] **Email**: Supabase's default sender is rate-limited; a custom SMTP provider means another processor and agreement.
- [ ] **COPPA**: a neutral age screen declines under-13 sign-ups and stores only an age band. Accounts for under-13 users need verifiable parental consent, which is not built (the `age_band` check leaves room for it). Review whether the site is "directed to children". The age screen is self-declared and can be bypassed by calling the signup API directly; the privacy policy should say so.
- [ ] **GDPR / UK GDPR**: lawful basis for account data, digital age of consent per member state (13–16), retention periods, data subject rights (export and delete exist in the app), international transfers.
- [ ] **State laws**: CCPA/CPRA, state student-privacy laws (e.g. SOPIPA-style) and age-appropriate design codes.
- [ ] **FERPA**: only if schools adopt the site under contract.
- [ ] **Policies**: rewrite Privacy, Terms and Children's Privacy pages for accounts (they currently say there are no accounts, which is accurate for the shipped build).
- [ ] **Security**: tokens are kept in localStorage only when the user allows saving; XSS remains the main risk (strict CSP in place). Confirm Supabase rate limits, password policy (≥10 characters in the client), leaked-password protection, breach-response plan and a deletion SLA.
- [ ] **Accessibility**: account forms pass axe (account-check.js); a real screen-reader pass is still needed.

### General
- [ ] **Operator details missing**: legal name, contact email, mailing address, governing law and venue, hosting provider. Marked `[MISSING: …]` in the policies.
- [ ] **Legal review** of all policy pages by a qualified attorney.
- [ ] **COPPA**: the site targets teens and some users may be under 13. No personal data is collected today, but any future accounts, email or analytics need a COPPA review (age gate or verifiable parental consent).
- [ ] **GDPR / UK GDPR**: localStorage under ePrivacy is arguably "strictly necessary"; a consent prompt is shown anyway. Confirm the lawful basis and whether the hosting provider's access logs (IP addresses) need disclosure and a processor agreement.
- [ ] **CCPA/CPRA**: likely below thresholds and no sale or sharing; recheck if analytics or monetization are added.
- [ ] **FERPA**: not applicable while no school contracts or student records exist; schools adopting the site would need a review and possibly a data-privacy agreement.
- [ ] **Hosting**: serve over HTTPS only; confirm the host applies `_headers` (or port them); check what access logs it keeps and for how long. Recommendation and steps: docs/DEPLOY.md (Cloudflare Pages; owner deploys).
- [x] **CSP without `'unsafe-inline'` for scripts** (verified 2026-12-07: index.html meta and `_headers` use `script-src 'self'`; no inline handlers in index.html; browser-check runs with 0 CSP errors).
- [ ] **Assistive technology**: test with real screen readers (NVDA, VoiceOver, TalkBack); automated checks do not cover this.
- [ ] **Content accuracy**: AP Biology reviewed against the CED and OpenStax; draft courses are not yet reviewed and should stay labeled as drafts.
- [ ] **Monetization**: none. If added, disclose pricing, billing, renewal, cancellation and refund terms before purchase, and update the Refunds page.
- [ ] **Trademark use**: have counsel confirm course names and the non-affiliation wording.
