"use client";

import { useState, type FormEvent } from "react";

import { messages, type Locale } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/client";
import { withTimeout } from "@/lib/with-timeout";

const AUTH_TIMEOUT_MS = 15_000;

export function SignUpForm({ locale }: { locale: Locale }) {
  const copy = messages[locale].signUp;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);
    setPending(true);

    try {
      const supabase = createClient();
      const { data, error } = await withTimeout(
        supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/confirm`,
          },
        }),
        AUTH_TIMEOUT_MS,
      );

      if (error) {
        setError(error.message);
        setPending(false);
        return;
      }

      if (data.session) {
        window.location.replace("/notes");
        return;
      }

      setMessage(copy.confirmEmail);
      setPending(false);
    } catch {
      setError(copy.failed);
      setPending(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label className="field">
        <span>{copy.email}</span>
        <input
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </label>

      <label className="field">
        <span>{copy.password}</span>
        <input
          type="password"
          autoComplete="new-password"
          minLength={6}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
      </label>

      {error ? <p className="form-error">{error}</p> : null}
      {message ? <p className="form-message">{message}</p> : null}

      <button className="btn" type="submit" disabled={pending}>
        {pending ? copy.pending : copy.submit}
      </button>
    </form>
  );
}
