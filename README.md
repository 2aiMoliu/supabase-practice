# supabase-practice

Next.js 16 + Supabase practice app: cookie-based auth, server-side sessions, Row Level Security, and generated database types.

## Setup

```bash
bun install
cp .env.example .env.local   # then fill in the two values
bun dev
```

Get the values from the Supabase Dashboard: **Connect**, or **Settings → API Keys**. Use the publishable key (`sb_publishable_...`), never the secret key.

## Scripts

| Command | What it does |
| --- | --- |
| `bun dev` | Start the dev server |
| `bun build` | Production build |
| `bun lint` | ESLint |
| `bun run db:link` | Link this repo to the hosted project (asks for the DB password) |
| `bun run db:push` | Push `supabase/migrations` to the hosted project |
| `bun run db:types` | Regenerate `lib/supabase/database.types.ts` |

Run `db:link` once. After that, `db:push` and `db:types` work.

## Layout

```
app/                 Pages, auth routes, server actions
components/          Forms and buttons
lib/supabase/        Browser client, server client, proxy, DB types
proxy.ts             Session refresh + /notes guard (Next.js 16 name)
supabase/migrations/ Schema changes, applied with db:push
```

Change the schema only in `supabase/migrations/`. Dashboard edits bypass migration history and break `db:push`.

## Data model

`public.notes` has one row per note. RLS limits `select`, `insert`, `update`, and `delete` to `auth.uid() = user_id`.
