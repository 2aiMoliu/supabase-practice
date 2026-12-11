import { SiteHeader } from "@/components/site-header";
import { UpdatePasswordForm } from "@/components/update-password-form";

export default function UpdatePasswordPage() {
  return (
    <>
      <SiteHeader />
      <main className="page auth">
        <h1>New password</h1>
        <UpdatePasswordForm />
      </main>
    </>
  );
}
