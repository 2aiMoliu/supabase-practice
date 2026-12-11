import Link from "next/link";

import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 px-6 py-16">
      <div>
        <h1 className="text-2xl font-semibold">Log in</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Use your email and password.
        </p>
      </div>

      <LoginForm />

      <div className="flex justify-between text-sm">
        <Link className="underline" href="/forgot-password">
          Forgot password?
        </Link>
        <Link className="underline" href="/sign-up">
          Create account
        </Link>
      </div>
    </main>
  );
}
