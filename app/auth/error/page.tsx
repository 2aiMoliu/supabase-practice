import Link from "next/link";

import { SiteHeader } from "@/components/site-header";
import { messages } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

export default async function AuthErrorPage() {
  const locale = await getLocale();
  const copy = messages[locale];

  return (
    <>
      <SiteHeader />
      <main className="page auth">
        <h1>{copy.authError.title}</h1>
        <p className="form-message">{copy.authError.message}</p>
        <div className="form-links">
          <Link className="link" href="/login">
            {copy.authError.signIn}
          </Link>
        </div>
      </main>
    </>
  );
}
