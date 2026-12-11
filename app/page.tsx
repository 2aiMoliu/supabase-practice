import Link from "next/link";
import { io } from "next/cache";
import { Suspense } from "react";

import { LogoutButton } from "@/components/logout-button";
import { createClient } from "@/lib/supabase/server";

export default function Home() {
  return (
    <main className="page home">
      <h1>notes</h1>
      <nav className="home-links">
        <Link className="link" href="/notes">
          Write
        </Link>
        <Suspense
          fallback={<span className="home-session" aria-hidden="true" />}
        >
          <SessionLinks />
        </Suspense>
      </nav>
    </main>
  );
}

async function SessionLinks() {
  // The Supabase client reads the clock while it checks the session. Resolve
  // the request first so this read happens at request time, not prerender.
  await io();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <Link className="link" href="/login">
        Sign in
      </Link>
    );
  }

  return (
    <div className="home-session">
      <span className="home-email">Signed in as {user.email}</span>
      <LogoutButton />
    </div>
  );
}
