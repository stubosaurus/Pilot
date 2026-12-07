# Deploying PolyFive

Deployment is an owner step (public publishing). Everything below is ready; nothing has been deployed.

## Recommended host: Cloudflare Pages (free)
- Applies the repo's `_headers` file as-is (CSP, HSTS, nosniff, no-referrer, frame-ancestors none).
- HTTPS only, automatic certificates; static files need no build step.
- Access logs: Cloudflare keeps request metadata (including IP) for its own operation; disclose it in the privacy policy as the hosting provider.

Steps: Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick the repo and the branch to publish → Framework preset "None", build command empty, output directory `/` → Deploy. Then set "Always Use HTTPS" on.

## Alternatives
- Netlify (free tier): also reads `_headers`. Same steps, publish directory `/`.
- GitHub Pages: works, but ignores `_headers`; only the CSP meta tag in index.html applies, and HSTS and frame-ancestors are lost. Use only if the others are unavailable.

## Before going live
- Fill the `[MISSING: …]` operator details in the policies (owner).
- Legal review of the policy pages (owner).
- Run `node tools/check.js` and `tools/browser-check.js` on the release commit.
- After deploy: check response headers with `curl -sI https://<site>` and confirm the CSP and HSTS lines.
