// Deployment configuration. Accounts are off: backend is null, so the site runs in guest mode only.
// To enable accounts later (owner approval required): set backend to { url: 'https://<project>.supabase.co', anonKey: '<public anon key>' },
// add that URL to connect-src in index.html and _headers, and keep signup null until registration is approved.
// signup: null (closed) | 'dev' (synthetic .test accounts only; used by tools/dev-backend) | 'open'.
window.PF_CONFIG = { backend: null, signup: null };
