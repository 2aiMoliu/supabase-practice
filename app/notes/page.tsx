import { io } from "next/cache";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { LogoutButton } from "@/components/logout-button";
import { SiteHeader } from "@/components/site-header";
import { createClient } from "@/lib/supabase/server";

import { addNote } from "./actions";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
  }).format(new Date(value));
}

async function NotesPanel() {
  // cookies() can resolve during runtime prerendering. Keep the timestamp
  // formatting out of every prerender, including prefetches.
  await io();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: notes, error } = await supabase
    .from("notes")
    .select("id, title, body, created_at")
    .order("created_at", { ascending: false });

  return (
    <>
      <form action={addNote} className="note note-composer">
        <span aria-hidden="true" />
        <div className="note-content">
          <input
            name="title"
            placeholder="Title"
            maxLength={200}
            autoComplete="off"
            required
          />
          <textarea name="body" placeholder="Write" rows={3} />
          <div className="composer-actions">
            <button className="btn" type="submit">
              Save
            </button>
          </div>
        </div>
      </form>

      {error ? (
        <div className="note">
          <span aria-hidden="true" />
          <p className="note-content note-empty">Could not load notes.</p>
        </div>
      ) : null}

      {!error && !notes?.length ? (
        <div className="note">
          <span aria-hidden="true" />
          <p className="note-content note-empty">No notes yet.</p>
        </div>
      ) : null}

      {notes?.map((note) => (
        <article className="note" key={note.id}>
          <time className="note-time" dateTime={note.created_at}>
            {formatDate(note.created_at)}
          </time>
          <div className="note-content">
            <h2>{note.title}</h2>
            {note.body ? <p>{note.body}</p> : null}
          </div>
        </article>
      ))}
    </>
  );
}

export default function NotesPage() {
  return (
    <>
      <SiteHeader>
        <LogoutButton />
      </SiteHeader>
      <main className="page notes-main">
        <div className="notes">
          <Suspense fallback={<p className="loading">Loading</p>}>
            <NotesPanel />
          </Suspense>
        </div>
      </main>
    </>
  );
}
