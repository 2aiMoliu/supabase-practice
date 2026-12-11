"use client";

import { useRouter } from "next/navigation";
import { Fragment, useTransition } from "react";

import { locales, messages, type Locale } from "@/lib/i18n";
import { writeLocaleCookie } from "@/lib/locale-cookie";

const labels: Record<Locale, string> = { en: "EN", ja: "JA" };

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function select(next: Locale) {
    if (next === locale) {
      return;
    }

    writeLocaleCookie(next);
    startTransition(() => router.refresh());
  }

  return (
    <div
      className="lang-switch"
      role="group"
      aria-label={messages[locale].common.language}
    >
      {locales.map((option, index) => (
        <Fragment key={option}>
          {index > 0 ? (
            <span className="lang-sep" aria-hidden="true">
              /
            </span>
          ) : null}
          <button
            className="lang-button"
            type="button"
            onClick={() => select(option)}
            aria-pressed={option === locale}
            disabled={pending}
          >
            {labels[option]}
          </button>
        </Fragment>
      ))}
    </div>
  );
}
