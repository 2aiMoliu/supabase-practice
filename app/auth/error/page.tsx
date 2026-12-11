import Link from "next/link";

import { SiteHeader } from "@/components/site-header";

export default function AuthErrorPage() {
  return (
    <>
      <SiteHeader />
      <main className="page auth">
        <h1>Link expired</h1>
        <p className="form-message">Request a new link and try again.</p>
        <div className="form-links">
          <Link className="link" href="/login">
            Sign in
          </Link>
        </div>
      </main>
    </>
  );
}
