"use client";

import { useState, useTransition, type FormEvent } from "react";

import { deleteNote, updateNote } from "@/app/notes/actions";

type NoteItemProps = {
  note: {
    id: string;
    title: string;
    body: string;
    created_at: string;
  };
  date: string;
};

export function NoteItem({ note, date }: NoteItemProps) {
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
    if (!window.confirm("Delete this note?")) {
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
    <article className="note">
      <time className="note-time" dateTime={note.created_at}>
        {date}
      </time>
      <div className="note-content">
        {editing ? (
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
                Cancel
              </button>
              <button className="btn" type="submit" disabled={pending}>
                {pending ? "Saving..." : "Save"}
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
                Edit
              </button>
              <button
                className="text-button"
                type="button"
                onClick={handleDelete}
                disabled={pending}
              >
                Delete
              </button>
            </div>
          </>
        )}

        {error ? <p className="form-error">{error}</p> : null}
      </div>
    </article>
  );
}
