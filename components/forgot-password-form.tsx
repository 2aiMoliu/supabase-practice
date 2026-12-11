"use client";

import { useState, type FormEvent } from "react";

import { messages, type Locale } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/client";
import { withTimeout } from "@/lib/with-timeout";

const AUTH_TIMEOUT_MS = 15_000;

export function ForgotPasswordForm({ locale }: { locale: Locale }) {
  const copy = messages[locale].forgot;
  const [email, setEmail] = useState("");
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
      const { error } = await withTimeout(
        supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/auth/confirm?next=/update-password`,
        }),
        AUTH_TIMEOUT_MS,
      );

      if (error) {
        setError(error.message);
        setPending(false);
        return;
      }

      setMessage(copy.sent);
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

      {error ? <p className="form-error">{error}</p> : null}
      {message ? <p className="form-message">{message}</p> : null}

      <button className="btn" type="submit" disabled={pending}>
        {pending ? copy.pending : copy.submit}
      </button>
    </form>
  );
}
