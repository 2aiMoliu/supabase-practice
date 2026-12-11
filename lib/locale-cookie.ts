import { LOCALE_COOKIE, type Locale } from "./i18n";

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

export function writeLocaleCookie(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${ONE_YEAR_IN_SECONDS}; samesite=lax`;
}
