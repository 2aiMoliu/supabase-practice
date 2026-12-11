"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

export async function addNote(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();

  if (!title) {
    return;
  }

  const { error } = await supabase.from("notes").insert({ title, body });

  if (error) {
    throw new Error(error.message);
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

  const id = String(formData.get("id") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();

  if (!id) {
    return { error: "Missing note." };
  }

  if (!title) {
    return { error: "A title is required." };
  }

  const { error } = await supabase
    .from("notes")
    .update({ title, body })
    .eq("id", id);

  if (error) {
    return { error: "Could not save the note." };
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

  if (!id) {
    return { error: "Missing note." };
  }

  const { error } = await supabase.from("notes").delete().eq("id", id);

  if (error) {
    return { error: "Could not delete the note." };
  }

  revalidatePath("/notes");
  return { error: null };
}
