import { redirect } from "next/navigation";
import { cacheLife, cacheTag } from "next/cache";

import { createClient } from "@/lib/supabase/server";

/**
 * The notes list, cached in a browser-private scope: the Supabase SSR
 * client reads the session cookie deep in its own code, which only
 * "use cache: private" may access. The result is keyed to this browser's
 * cookies and never stored in a server cache.
 *
 * stale: 30 bounds how long the client may reuse the list for changes
 * made elsewhere; the server entry refreshes in the background after
 * revalidate and expires after five minutes. cacheTag pairs with
 * updateTag in the note actions, so the user's own writes show
 * immediately.
 */
export async function getNotes() {
  "use cache: private";

  cacheLife({ stale: 30, revalidate: 60, expire: 300 });

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims.sub;

  if (!userId) {
    redirect("/login");
  }

  cacheTag(`notes:${userId}`);

  const { data: notes, error } = await supabase
    .from("notes")
    .select("id, title, body, created_at")
    .order("created_at", { ascending: false });

  // Throw instead of returning the error so a failed query is never
  // cached; the page renders its load-failed note.
  if (error) {
    throw new Error("notes query failed");
  }

  return notes;
}
