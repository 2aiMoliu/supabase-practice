"use client";

import { useState, useTransition, type FormEvent } from "react";

import { deleteNote, updateNote } from "@/app/notes/actions";
import { messages, type Locale } from "@/lib/i18n";

type NoteItemProps = {
  note: {
    id: string;
    title: string;
    body: string;
    created_at: string;
  };
  date: string;
  locale: Locale;
  /** Optimistic row: not yet confirmed by the server, so not editable. */
  pending?: boolean;
};

export function NoteItem({ note, date, locale, pending: optimistic = false }: NoteItemProps) {
  const copy = messages[locale].notes;
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    startTransition(async () => {
      const result = await updateNote(formData);

      if (result.error) {
        setError(result.error);
        return;
      }

      setError(null);
      setEditing(false);
    });
  }

  function handleDelete() {
    if (!window.confirm(copy.confirmDelete)) {
      return;
    }

    startTransition(async () => {
      const result = await deleteNote(note.id);

      if (result.error) {
        setError(result.error);
      }
    });
  }

  function handleCancel() {
    setError(null);
    setEditing(false);
  }

  return (
    <article
      className={optimistic ? "note note-pending" : "note"}
      aria-busy={optimistic || undefined}
    >
      <time className="note-time" dateTime={note.created_at}>
        {date}
      </time>
      <div className="note-content">
        {optimistic ? (
          <>
            <h2>{note.title}</h2>
            {note.body ? <p>{note.body}</p> : null}
          </>
        ) : editing ? (
          <form className="note-form" onSubmit={handleSave}>
            <input type="hidden" name="id" value={note.id} />
            <input
              name="title"
              defaultValue={note.title}
              maxLength={200}
              autoComplete="off"
              required
            />
            <textarea name="body" defaultValue={note.body} rows={3} />
            <div className="note-form-actions">
              <button
                className="text-button"
                type="button"
                onClick={handleCancel}
                disabled={pending}
              >
                {copy.cancel}
              </button>
              <button className="btn" type="submit" disabled={pending}>
                {pending ? copy.saving : copy.save}
              </button>
            </div>
          </form>
        ) : (
          <>
            <h2>{note.title}</h2>
            {note.body ? <p>{note.body}</p> : null}
            <div className="note-actions">
              <button
                className="text-button"
                type="button"
                onClick={() => setEditing(true)}
              >
                {copy.edit}
              </button>
              <button
                className="text-button"
                type="button"
                onClick={handleDelete}
                disabled={pending}
              >
                {copy.delete}
              </button>
            </div>
          </>
        )}

        {error ? <p className="form-error">{error}</p> : null}
      </div>
    </article>
  );
}
