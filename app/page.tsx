import Link from "next/link";

import { hasEnvVars } from "@/lib/utils";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 px-6 py-16">
      <div>
        <p className="text-sm font-medium text-zinc-500">Next.js 16 + Supabase</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Practice the full stack
        </h1>
        <p className="mt-3 max-w-lg text-zinc-600 dark:text-zinc-400">
          Cookie-based auth, server-side sessions, Row Level Security, and typed
          database queries. Create an account, then add notes that only you can
          read.
        </p>
      </div>

      {!hasEnvVars ? (
        <p className="rounded-md border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
          Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
          in .env.local, then restart the dev server.
        </p>
      ) : null}

      <div className="flex gap-3">
        <Link
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
          href="/sign-up"
        >
          Create account
        </Link>
        <Link
          className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium dark:border-zinc-700"
          href="/notes"
        >
          Open notes
        </Link>
      </div>
    </main>
  );
}
