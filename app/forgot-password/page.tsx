import Link from "next/link";

import { ForgotPasswordForm } from "@/components/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 px-6 py-16">
      <div>
        <h1 className="text-2xl font-semibold">Reset your password</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          We will email you a reset link.
        </p>
      </div>

      <ForgotPasswordForm />

      <Link className="text-sm underline" href="/login">
        Back to log in
      </Link>
    </main>
  );
}
