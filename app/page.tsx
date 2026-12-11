import Link from "next/link";
import { io } from "next/cache";
import { Suspense } from "react";

import { LanguageSwitcher } from "@/components/language-switcher";
import { LogoutButton } from "@/components/logout-button";
import { messages, type Locale } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const locale = await getLocale();
  const copy = messages[locale];

  return (
    <main className="page home">
      <h1>notes</h1>
      <nav className="home-links">
        <Link className="link" href="/notes">
          {copy.home.write}
        </Link>
        <Suspense
          fallback={<span className="home-session" aria-hidden="true" />}
        >
          <SessionLinks locale={locale} />
        </Suspense>
        <LanguageSwitcher locale={locale} />
      </nav>
    </main>
  );
}

async function SessionLinks({ locale }: { locale: Locale }) {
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
        {messages[locale].home.signIn}
      </Link>
    );
  }

  return (
    <div className="home-session">
      <span className="home-email">
        {messages[locale].home.signedInAs} {user.email}
      </span>
      <LogoutButton label={messages[locale].common.logOut} />
    </div>
  );
}
