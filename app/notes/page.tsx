import { Suspense } from "react";
import { unstable_rethrow } from "next/navigation";

import { LogoutButton } from "@/components/logout-button";
import { NoteItem } from "@/components/note-item";
import { SiteHeader } from "@/components/site-header";
import { messages, type Locale } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { getNotes } from "@/lib/notes";

import { addNote } from "./actions";

function formatDate(value: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "ja" ? "ja-JP" : "en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(value));
}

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

  return (
    <>
      <form action={addNote} className="note note-composer">
        <span aria-hidden="true" />
        <div className="note-content">
          <input
            name="title"
            placeholder={copy.title}
            maxLength={200}
            autoComplete="off"
            required
          />
          <textarea name="body" placeholder={copy.body} rows={3} />
          <div className="composer-actions">
            <button className="btn" type="submit">
              {copy.save}
            </button>
          </div>
        </div>
      </form>

      {!notes ? (
        <div className="note">
          <span aria-hidden="true" />
          <p className="note-content note-empty">{copy.loadFailed}</p>
        </div>
      ) : null}

      {notes && !notes.length ? (
        <div className="note">
          <span aria-hidden="true" />
          <p className="note-content note-empty">{copy.empty}</p>
        </div>
      ) : null}

      {notes?.map((note) => (
        <NoteItem
          key={note.id}
          locale={locale}
          note={note}
          date={formatDate(note.created_at, locale)}
        />
      ))}
    </>
  );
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
