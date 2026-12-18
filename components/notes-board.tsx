"use client";

import { useOptimistic } from "react";

import { NoteItem } from "@/components/note-item";
import { SaveButton } from "@/components/save-button";
import { messages, type Locale } from "@/lib/i18n";

export type NoteRow = {
  id: string;
  title: string;
  body: string;
  created_at: string;
};

type VisibleNote = NoteRow & { pending?: boolean };

function formatDate(value: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "ja" ? "ja-JP" : "en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(value));
}

/**
 * The composer and the list live in one client component so a save can
 * render optimistically: the note appears the instant the button is
 * pressed, then reconciles with the server-rendered list when the action
 * lands and the panel re-renders with fresh data.
 */
export function NotesBoard({
  notes,
  locale,
  addNote,
}: {
  notes: NoteRow[];
  locale: Locale;
  addNote: (formData: FormData) => Promise<void>;
}) {
  const copy = messages[locale].notes;

  const [visibleNotes, addOptimisticNote] = useOptimistic<
    VisibleNote[],
    VisibleNote
  >(notes, (state, note) => [note, ...state]);

  async function handleAdd(formData: FormData) {
    const title = String(formData.get("title") ?? "").trim();
    const body = String(formData.get("body") ?? "").trim();

    if (!title) {
      return;
    }

    addOptimisticNote({
      id: crypto.randomUUID(),
      title,
      body,
      created_at: new Date().toISOString(),
      pending: true,
    });

    await addNote(formData);
  }

  return (
    <>
      <form action={handleAdd} className="note note-composer">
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
            <SaveButton label={copy.save} saving={copy.saving} />
          </div>
        </div>
      </form>

      {!visibleNotes.length ? (
        <div className="note">
          <span aria-hidden="true" />
          <p className="note-content note-empty">{copy.empty}</p>
        </div>
      ) : null}

      {visibleNotes.map((note) => (
        <NoteItem
          key={note.id}
          locale={locale}
          note={note}
          date={formatDate(note.created_at, locale)}
          pending={Boolean(note.pending)}
        />
      ))}
    </>
  );
}
