# ZERO SIGNAL

An interactive fictional mystery archive built with Next.js 16, TypeScript and Supabase.

## Current features

- Atmospheric responsive landing page with animated signal visualization.
- Interactive radio tuner (73.4 MHz) and local command terminal.
- Public archive, classified story fragment and in-browser puzzle.
- Voluntary email magic-link registration with a codename and explicit consent.
- Supabase Auth callback and profile creation trigger.
- Server-checked admin area with member registry and archive-entry creation.
- PostgreSQL Row Level Security policies for profiles, admin membership and archive content.
- GitHub Actions checks for type safety, lint and production build.

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The public experience works without Supabase; membership and admin functions require the Supabase setup in docs/DEPLOYMENT.md.

## Important security notes

- Never expose a Supabase secret/service-role key in browser code.
- Admin access is checked on the server and independently protected by RLS.
- The terminal is a fictional command interface; it cannot execute system commands.
- Puzzle codes unlock story content only; they are not security credentials.
- Complete the privacy notice and configure email delivery before public registration.

## Deployment

See docs/DEPLOYMENT.md for Supabase and Vercel instructions.