# BatchBoss

BatchBoss is a SaaS marketplace connecting concrete contractors, concrete suppliers, and dispatchers.

This repository contains:

- A Next.js 15 MVP application with TypeScript, Tailwind CSS, and shadcn/ui-style components.
- Supabase Auth client/server setup.
- Supabase database migrations for the BatchBoss SaaS marketplace schema.

See [`docs/batchboss-supabase-schema.md`](docs/batchboss-supabase-schema.md) for the schema overview, migration order, security model, and implementation notes.

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy environment variables:

   ```bash
   cp .env.example .env.local
   ```

3. Fill in Supabase values in `.env.local`:

   ```bash
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   SUPABASE_SERVICE_ROLE_KEY=...
   ```

4. Run the app:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## Useful commands

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
```

## App structure

```txt
app/
  (auth)/
  (dashboard)/
  auth/callback/
  globals.css
  layout.tsx
  page.tsx
components/
  auth/
  dashboard/
  layout/
  ui/
lib/
  auth/
  supabase/
  utils.ts
supabase/
  migrations/
```
