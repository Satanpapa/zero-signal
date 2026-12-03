# ZERO SIGNAL

An interactive fictional mystery archive built with Next.js, TypeScript, Tailwind CSS and Supabase.

## Local development

1. Install Node.js 20.9+.
2. Copy `.env.example` to `.env.local` and fill in Supabase project values.
3. Run `npm install`.
4. Run `npm run dev` and open http://localhost:3000.

The public experience works without Supabase. Membership and the admin console require a Supabase project and the SQL in `supabase/schema.sql`.

## Security

- Admin access is enforced server-side with Supabase Auth and `admin_users`.
- Row Level Security protects profile and archive data.
- Never expose a Supabase secret/service-role key in browser code.
- Puzzle codes are fictional game mechanics, not security credentials.

See `docs/DEPLOYMENT.md` for setup and deployment.