import Link from "next/link";

import { SignUpForm } from "@/components/sign-up-form";
import { SiteHeader } from "@/components/site-header";
import { messages } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

export default async function SignUpPage() {
  const locale = await getLocale();
  const copy = messages[locale];

  return (
    <>
      <SiteHeader />
      <main className="page auth">
        <h1>{copy.signUp.title}</h1>
        <SignUpForm locale={locale} />
        <div className="form-links">
          <span />
          <Link className="link" href="/login">
            {copy.login.submit}
          </Link>
        </div>
      </main>
    </>
  );
}
