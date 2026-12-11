import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Supabase Practice",
  description: "Next.js 16 + Supabase starter",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="border-b border-zinc-200 dark:border-zinc-800">
          <nav className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-4 text-sm">
            <Link className="font-semibold" href="/">
              Supabase Practice
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/notes">Notes</Link>
              <Link href="/login">Log in</Link>
              <Link href="/sign-up">Sign up</Link>
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
