"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { messages } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { createClient } from "@/lib/supabase/server";

export async function addNote(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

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

  redirect("/notes");
}

export async function updateNote(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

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

  revalidatePath("/notes");
  return { error: null };
}

export async function deleteNote(id: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const copy = messages[await getLocale()].notes;

  if (!id) {
    return { error: copy.missingNote };
  }

  const { error } = await supabase.from("notes").delete().eq("id", id);

  if (error) {
    return { error: copy.deleteFailed };
  }

  revalidatePath("/notes");
  return { error: null };
}
