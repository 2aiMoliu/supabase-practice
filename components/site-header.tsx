import Link from "next/link";
import type { ReactNode } from "react";

export function SiteHeader({ children }: { children?: ReactNode }) {
  return (
    <header className="site-header">
      <div className="page">
        <Link className="wordmark" href="/">
          notes
        </Link>
        {children ? <div>{children}</div> : null}
      </div>
    </header>
  );
}
