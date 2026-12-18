import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

/**
 * Fresh, uncached session check for Server Actions. Every mutation must
 * authorize itself against the current request, not a cached identity;
 * the data itself stays protected by RLS.
 */
export async function requireUserId(): Promise<string> {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims.sub;

  if (!userId) {
    redirect("/login");
  }

  return userId;
}
