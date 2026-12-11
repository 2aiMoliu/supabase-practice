import Link from "next/link";

import { ForgotPasswordForm } from "@/components/forgot-password-form";
import { SiteHeader } from "@/components/site-header";
import { messages } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

export default async function ForgotPasswordPage() {
  const locale = await getLocale();
  const copy = messages[locale];

  return (
    <>
      <SiteHeader />
      <main className="page auth">
        <h1>{copy.forgot.title}</h1>
        <ForgotPasswordForm locale={locale} />
        <div className="form-links">
          <Link className="link" href="/login">
            {copy.login.submit}
          </Link>
        </div>
      </main>
    </>
  );
}
