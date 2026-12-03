# Setup and deployment

## Requirements
- Node.js 20.9 or newer; Node.js 22 LTS is recommended.
- GitHub, Supabase and Vercel accounts.

## 1. Local setup

```bash
git clone https://github.com/Satanpapa/zero-signal.git
cd zero-signal
npm install
cp .env.example .env.local
```

Set the Supabase Project URL and publishable key in .env.local, then set NEXT_PUBLIC_SITE_URL to http://localhost:3000. Run npm run dev and open http://localhost:3000. The public puzzle interface works without Supabase; registration and admin features require it.

## 2. Supabase

1. Create a project at https://supabase.com/dashboard.
2. Open SQL Editor and run the complete supabase/schema.sql file once.
3. In Project Settings → API, copy the Project URL and publishable key.
4. In Authentication → URL Configuration, set Site URL to your local URL and add redirect URL http://localhost:3000/auth/callback.
5. Enable email OTP / magic-link authentication and configure SMTP before inviting real users. The default Supabase email sender is rate-limited and intended for testing.

The SQL creates profile rows from auth.users, a public read-only published archive, and an admin-only content table protected by RLS.

## 3. Create the first administrator

Create your own Auth user in Supabase Authentication → Users and set a password (or create the account through the site, then configure password login). Copy that user's UUID, then run:

```sql
insert into public.admin_users (user_id)
values ('YOUR_AUTH_USER_UUID');
```

The admin login is at /admin/login. A valid Supabase account is not sufficient by itself: the account must also exist in public.admin_users. The server checks that membership on every admin request and PostgreSQL RLS independently protects the data.

## 4. Deploy to Vercel

1. Import https://github.com/Satanpapa/zero-signal in Vercel.
2. Framework preset: Next.js; leave build command and output directory at their defaults.
3. Add these Environment Variables to **Production, Preview and Development** as appropriate:
   - `NEXT_PUBLIC_SUPABASE_URL`: Supabase Project URL.
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: Supabase publishable key (safe for browser use; never use a secret/service-role key here).
   - `NEXT_PUBLIC_SITE_URL`: canonical HTTPS URL for the environment. Set the Production value to the production domain; for Preview, use the intended preview URL or a stable preview domain if auth email links must work there.
4. Deploy.
5. In Supabase Authentication → URL Configuration, set Site URL to the production URL and add the production callback URL `https://YOUR_DOMAIN/auth/callback`. Add Preview callback URLs only if Preview authentication is required.
6. Send a test registration and confirm the email flow before sharing the site.

Do not paste environment variable values into GitHub, commit them, or send them in chat. Configure them in Vercel → Project → Settings → Environment Variables. After changing variables, create a new deployment so the build/runtime receives them.

Vercel Hobby is intended for personal, non-commercial use. Review current plan terms before monetizing or running a commercial service.

## 5. Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Security and launch checklist

- Never add the Supabase secret/service-role key to NEXT_PUBLIC variables or commit it.
- Keep RLS enabled. Do not remove admin membership checks.
- The public terminal runs only pre-defined commands in the browser. It is not a shell on the hosting server.
- The puzzle phrase is a narrative game mechanic, not an access-control secret.
- The Privacy page is a template. Before public registration, add the real owner contact, retention period, deletion process and required legal disclosures for your audience.
- Configure custom SMTP and abuse protections before a public launch.
- Review the legal/privacy requirements applicable to the countries where you invite users.

## Troubleshooting: Vercel cannot find the GitHub repository

If Vercel says `The repository "zero-signal" couldn't be found`, do not recreate or rename the GitHub repository. Confirm all of the following:

1. The GitHub account connected to the Vercel team is the account that owns `Satanpapa/zero-signal`.
2. Open https://github.com/settings/installations, find the Vercel GitHub App, and choose Configure.
3. Under Repository access, either allow all repositories or select `Satanpapa/zero-signal` explicitly. Save the change.
4. In Vercel, open Account Settings → Integrations / Git and reconnect GitHub if the installation is attached to a different GitHub user.
5. Return to https://vercel.com/new, refresh the repository list, and import `Satanpapa/zero-signal`.
6. Select the intended Vercel team. Set Production Branch to `main`.

The repository is public, but Vercel's Git integration still needs an authorized GitHub App installation to list and deploy it.

## CLI setup (optional)

The Vercel CLI can be used from a local checkout when the developer has authenticated their own account:

```bash
npm install --global vercel@latest
vercel login
vercel link
vercel project inspect --non-interactive
vercel deploy
```

Inspect the linked owner and project before deploying. The first `vercel deploy` creates a Preview deployment. Deploy to production with `vercel deploy --prod` only after the Preview has been checked and the project/environment settings are correct. Do not paste personal access tokens into chat or commit them to this repository.
