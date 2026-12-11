import Link from "next/link";
import type { ReactNode } from "react";

import { LanguageSwitcher } from "@/components/language-switcher";
import { getLocale } from "@/lib/locale";

export async function SiteHeader({ children }: { children?: ReactNode }) {
  const locale = await getLocale();

  return (
    <header className="site-header">
      <div className="page">
        <Link className="wordmark" href="/">
          notes
        </Link>
        <div className="header-tools">
          {children}
          <LanguageSwitcher locale={locale} />
        </div>
      </div>
    </header>
  );
}
