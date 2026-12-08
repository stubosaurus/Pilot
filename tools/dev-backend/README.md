# Dev backend (development only)

A local stand-in for the Supabase API subset that js/account.js uses: Auth (`/auth/v1` signup, password and refresh-token grants, recover, verify, user, logout) and PostgREST (`/rest/v1` profiles, user_state, `rpc/delete_my_account`). It runs on real Postgres, so the row-level security in `supabase/migrations/0001_accounts.sql` is enforced by the database, as on Supabase.

Synthetic accounts only: the server accepts `.test` and `example.com/org/net` emails and keeps mail in a dev mailbox (`/__dev/mail?to=`). Never point it at real users or expose it publicly. Hosted Supabase has not been verified yet (needs an owner-created project; see docs/LAUNCH_CHECKLIST.md).

## Setup (Debian/Ubuntu)
1. `apt-get install -y postgresql`
2. Create a cluster on port 54322 with its socket in /tmp:
   `su postgres -c "/usr/lib/postgresql/16/bin/initdb -D /var/lib/postgresql/pfdev"`
   `su postgres -c "/usr/lib/postgresql/16/bin/pg_ctl -D /var/lib/postgresql/pfdev -o '-p 54322 -k /tmp' -l /var/lib/postgresql/pfdev/log start"`
3. Load the schema: `psql -h /tmp -p 54322 -U postgres -f tools/dev-backend/bootstrap.sql -f supabase/migrations/0001_accounts.sql`
4. Install the Postgres driver outside the repo: `npm i pg --prefix <scratch dir>`
5. Start: `NODE_PATH=<scratch dir>/node_modules PORT=8790 node tools/dev-backend/server.js`, open http://localhost:8790/#/account
6. Test: `AXE=<path to axe.min.js> node tools/account-check.js` (signup, age screen, migration, two-device sync and merge, recovery, delete, axe)

The server injects a dev `js/config.js` (backend = itself, signup on); the repo's config keeps accounts off. JWTs use a random per-run secret, so restarting signs everyone out.
