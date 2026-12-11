import Link from "next/link";

import { SignUpForm } from "@/components/sign-up-form";
import { SiteHeader } from "@/components/site-header";

export default function SignUpPage() {
  return (
    <>
      <SiteHeader />
      <main className="page auth">
        <h1>Create account</h1>
        <SignUpForm />
        <div className="form-links">
          <span />
          <Link className="link" href="/login">
            Sign in
          </Link>
        </div>
      </main>
    </>
  );
}
