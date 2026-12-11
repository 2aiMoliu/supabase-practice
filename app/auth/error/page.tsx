import Link from "next/link";

export default function AuthErrorPage() {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-4 px-6 py-16">
      <h1 className="text-2xl font-semibold">Could not confirm your link</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        The link is invalid or expired. Request a new one and try again.
      </p>
      <Link className="text-sm underline" href="/login">
        Back to log in
      </Link>
    </main>
  );
}
