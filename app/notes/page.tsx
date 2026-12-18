import { Suspense } from "react";
import { unstable_rethrow } from "next/navigation";

import { LogoutButton } from "@/components/logout-button";
import { NotesBoard } from "@/components/notes-board";
import { SiteHeader } from "@/components/site-header";
import { messages, type Locale } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { getNotes } from "@/lib/notes";

import { addNote } from "./actions";

async function NotesPanel({ locale }: { locale: Locale }) {
  const copy = messages[locale].notes;

  // No io() here: the auth read is a browser-private cache and the notes
  // query is a tagged cache, so both can be served from the prefetched
  // shell and the click lands instantly. Timestamps derive from
  // note.created_at, never from the clock, so they are safe to reuse.
  let notes: Awaited<ReturnType<typeof getNotes>> | undefined;
  try {
    notes = await getNotes();
  } catch (error) {
    // redirect() from the auth layer must keep unwinding to /login.
    unstable_rethrow(error);
  }

  if (!notes) {
    return (
      <div className="note">
        <span aria-hidden="true" />
        <p className="note-content note-empty">{copy.loadFailed}</p>
      </div>
    );
  }

  return <NotesBoard notes={notes} locale={locale} addNote={addNote} />;
}

export default async function NotesPage() {
  const locale = await getLocale();

  return (
    <>
      <SiteHeader>
        <LogoutButton label={messages[locale].common.logOut} />
      </SiteHeader>
      <main className="page notes-main">
        <div className="notes">
          <Suspense
            fallback={
              <p className="loading">{messages[locale].notes.loading}</p>
            }
          >
            <NotesPanel locale={locale} />
          </Suspense>
        </div>
      </main>
    </>
  );
}
