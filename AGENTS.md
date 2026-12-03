# Agent instructions for ZERO SIGNAL

## Project
- This repository is a Next.js App Router application using TypeScript, React, Supabase SSR and Tailwind-free custom CSS.
- Keep the public mystery experience fictional. The browser terminal must remain a fixed in-app puzzle, never a real shell.
- Keep signup voluntary and transparent. Do not add fingerprinting, covert tracking or unconsented mailing lists.

## Local checks
- Use Node.js 22 LTS.
- Install dependencies with `npm install`.
- Run `npm run typecheck`, `npm run lint` and `npm run build` before committing.
- Do not commit `.env.local`, Vercel credentials, Supabase secret/service-role keys or access tokens.

## Vercel setup and deployment
- Use Vercel's official CLI and MCP only: https://vercel.com/docs/cli and https://mcp.vercel.com.
- Install the CLI in the developer's own environment with `npm install --global vercel`; authenticate interactively with `vercel login`. Never request that the user paste a Vercel token into chat or commit one to this repository.
- For a local checkout, run `vercel link` and select the user's existing Vercel team/project. Use `vercel env pull .env.local` only when the user explicitly wants local secrets copied to that machine.
- For an initial Git deployment, import `Satanpapa/zero-signal` in the Vercel dashboard and leave framework/build defaults detected for Next.js. The production branch is `main`; pushes to that branch should deploy production, while PR/branch changes should produce previews.
- If CLI deployment is explicitly needed, deploy a preview first with `vercel deploy`, inspect it, then deploy production with `vercel deploy --prod` only after user approval.
- For the Vercel MCP connection, verify the endpoint is exactly `https://mcp.vercel.com` and use the provider's OAuth flow. The user must authorize the connection. Do not attempt to bypass or automate OAuth.
- Add only the app's public Supabase project URL and publishable key as the required Vercel environment variables. Keep any future privileged secrets server-only and never prefix them with `NEXT_PUBLIC_`.
- Set `NEXT_PUBLIC_SITE_URL` to the actual Vercel production URL after the first deployment, then add the matching `/auth/callback` redirect URL to Supabase Auth.
- Keep Vercel Hobby use personal/non-commercial. Check plan terms before any monetized or commercial launch.

## Security and data
- Admin routes must call the server-side `requireAdmin()` guard.
- Preserve PostgreSQL RLS policies from `supabase/schema.sql`; never weaken them to make the UI work.
- The story passphrase is not an authentication secret. Real restricted data must be protected by Supabase Auth and RLS.
- Complete the real operator contact, data-retention details and deletion process in the privacy notice before collecting registrations publicly.
