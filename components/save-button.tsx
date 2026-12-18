"use client";

import { useFormStatus } from "react-dom";

/**
 * Submit button for the composer form. React queues form-action
 * submissions made while an action is still pending, so an unguarded
 * button turns every impatient click into another note. Disabling while
 * pending collapses that queue to one insert and tells the user the save
 * is on its way.
 */
export function SaveButton({
  label,
  saving,
}: {
  label: string;
  saving: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button className="btn" type="submit" disabled={pending}>
      {pending ? saving : label}
    </button>
  );
}
