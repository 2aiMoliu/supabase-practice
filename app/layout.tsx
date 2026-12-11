import type { Metadata } from "next";
import { Archivo, Literata } from "next/font/google";
import "./globals.css";

import { getLocale } from "@/lib/locale";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "notes",
  description: "Private notes.",
};

// The language comes from a cookie, so every route renders per request.
export const instant = false;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      className={`${archivo.variable} ${literata.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
