"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";

import { requireUserId } from "@/lib/auth";
import { messages } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { createClient } from "@/lib/supabase/server";

export async function addNote(formData: FormData) {
  const userId = await requireUserId();
  const supabase = await createClient();

  const copy = messages[await getLocale()].notes;

  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();

  if (!title) {
    return;
  }

  const { error } = await supabase.from("notes").insert({ title, body });

  if (error) {
    throw new Error(copy.saveFailed);
  }

  updateTag(`notes:${userId}`);
  redirect("/notes");
}

export async function updateNote(formData: FormData) {
  const userId = await requireUserId();
  const supabase = await createClient();

  const copy = messages[await getLocale()].notes;

  const id = String(formData.get("id") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();

  if (!id) {
    return { error: copy.missingNote };
  }

  if (!title) {
    return { error: copy.titleRequired };
  }

  const { error } = await supabase
    .from("notes")
    .update({ title, body })
    .eq("id", id);

  if (error) {
    return { error: copy.saveFailed };
  }

  updateTag(`notes:${userId}`);
  return { error: null };
}

export async function deleteNote(id: string) {
  const userId = await requireUserId();
  const supabase = await createClient();

  const copy = messages[await getLocale()].notes;

  if (!id) {
    return { error: copy.missingNote };
  }

  const { error } = await supabase.from("notes").delete().eq("id", id);

  if (error) {
    return { error: copy.deleteFailed };
  }

  updateTag(`notes:${userId}`);
  return { error: null };
}
