import Link from "next/link";

import { ForgotPasswordForm } from "@/components/forgot-password-form";
import { SiteHeader } from "@/components/site-header";

export default function ForgotPasswordPage() {
  return (
    <>
      <SiteHeader />
      <main className="page auth">
        <h1>Reset password</h1>
        <ForgotPasswordForm />
        <div className="form-links">
          <Link className="link" href="/login">
            Sign in
          </Link>
        </div>
      </main>
    </>
  );
}
