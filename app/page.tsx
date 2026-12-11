import Link from "next/link";

export default function Home() {
  return (
    <main className="page home">
      <h1>notes</h1>
      <nav className="home-links">
        <Link className="link" href="/notes">
          Write
        </Link>
        <Link className="link" href="/login">
          Sign in
        </Link>
      </nav>
    </main>
  );
}
