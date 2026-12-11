import { io } from "next/cache";
import { Suspense } from "react";

import { LogoutButton } from "@/components/logout-button";
import { createClient } from "@/lib/supabase/server";

import { addNote } from "./actions";

async function NotesPanel() {
  // cookies() can resolve during runtime prerendering. Keep the timestamp
  // formatting out of every prerender, including prefetches.
  await io();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: notes, error } = await supabase
    .from("notes")
    .select("id, title, body, created_at")
    .order("created_at", { ascending: false });

  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Signed in as {user?.email}
        </p>
        <LogoutButton />
      </div>

      <form
        action={addNote}
        className="flex flex-col gap-3 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800"
      >
        <h2 className="font-medium">Add a note</h2>
        <input
          className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          name="title"
          placeholder="Title"
          maxLength={200}
          required
        />
        <textarea
          className="min-h-20 rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          name="body"
          placeholder="Body (optional)"
        />
        <button
          className="self-start rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
          type="submit"
        >
          Save note
        </button>
      </form>

      {error ? (
        <p className="text-sm text-red-600">Could not load notes: {error.message}</p>
      ) : null}

      {!error && !notes?.length ? (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          No notes yet. Add the first one.
        </p>
      ) : null}

      <ul className="flex flex-col gap-3">
        {notes?.map((note) => (
          <li
            className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800"
            key={note.id}
          >
            <h2 className="font-medium">{note.title}</h2>
            {note.body ? (
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {note.body}
              </p>
            ) : null}
            <time className="mt-2 block text-xs text-zinc-500">
              {new Date(note.created_at).toLocaleString()}
            </time>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function NotesPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-12">
      <h1 className="text-2xl font-semibold">Notes</h1>
      <p className="mt-2 mb-8 text-sm text-zinc-600 dark:text-zinc-400">
        Row Level Security limits every query to your own rows.
      </p>

      <Suspense fallback={<p className="text-sm text-zinc-600">Loading notes...</p>}>
        <NotesPanel />
      </Suspense>
    </main>
  );
}
