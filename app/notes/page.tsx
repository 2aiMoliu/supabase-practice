import { io } from "next/cache";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { LogoutButton } from "@/components/logout-button";
import { NoteItem } from "@/components/note-item";
import { SiteHeader } from "@/components/site-header";
import { messages, type Locale } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { createClient } from "@/lib/supabase/server";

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
  // cookies() can resolve during runtime prerendering. Keep the timestamp
  // formatting out of every prerender, including prefetches.
  await io();

  const copy = messages[locale].notes;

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

      {error ? (
        <div className="note">
          <span aria-hidden="true" />
          <p className="note-content note-empty">{copy.loadFailed}</p>
        </div>
      ) : null}

      {!error && !notes?.length ? (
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
