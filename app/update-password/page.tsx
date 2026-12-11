import { UpdatePasswordForm } from "@/components/update-password-form";

export default function UpdatePasswordPage() {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 px-6 py-16">
      <div>
        <h1 className="text-2xl font-semibold">Choose a new password</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          You are signed in through the reset link.
        </p>
      </div>

      <UpdatePasswordForm />
    </main>
  );
}
