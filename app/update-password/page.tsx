import { SiteHeader } from "@/components/site-header";
import { UpdatePasswordForm } from "@/components/update-password-form";
import { messages } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

export default async function UpdatePasswordPage() {
  const locale = await getLocale();

  return (
    <>
      <SiteHeader />
      <main className="page auth">
        <h1>{messages[locale].update.title}</h1>
        <UpdatePasswordForm locale={locale} />
      </main>
    </>
  );
}
