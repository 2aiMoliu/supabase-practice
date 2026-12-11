import Link from "next/link";

import { LoginForm } from "@/components/login-form";
import { SiteHeader } from "@/components/site-header";

export default function LoginPage() {
  return (
    <>
      <SiteHeader />
      <main className="page auth">
        <h1>Sign in</h1>
        <LoginForm />
        <div className="form-links">
          <Link className="link" href="/forgot-password">
            Forgot password
          </Link>
          <Link className="link" href="/sign-up">
            Create account
          </Link>
        </div>
      </main>
    </>
  );
}
