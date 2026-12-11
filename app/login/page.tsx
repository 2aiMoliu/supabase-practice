import Link from "next/link";

import { LoginForm } from "@/components/login-form";
import { SiteHeader } from "@/components/site-header";
import { messages } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

export default async function LoginPage() {
  const locale = await getLocale();
  const copy = messages[locale].login;

  return (
    <>
      <SiteHeader />
      <main className="page auth">
        <h1>{copy.title}</h1>
        <LoginForm locale={locale} />
        <div className="form-links">
          <Link className="link" href="/forgot-password">
            {copy.forgot}
          </Link>
          <Link className="link" href="/sign-up">
            {copy.create}
          </Link>
        </div>
      </main>
    </>
  );
}
