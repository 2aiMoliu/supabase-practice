"use client";

import { useState, type FormEvent } from "react";

import { createClient } from "@/lib/supabase/client";
import { withTimeout } from "@/lib/with-timeout";

const AUTH_TIMEOUT_MS = 15_000;

export function ForgotPasswordForm() {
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

      setMessage("If that email exists, a reset link is on the way.");
      setPending(false);
    } catch {
      setError("Could not send the link. Check your connection and try again.");
      setPending(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label className="field">
        <span>Email</span>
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
        {pending ? "Sending..." : "Send link"}
      </button>
    </form>
  );
}
