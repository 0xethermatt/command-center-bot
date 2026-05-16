import { supabase } from "../db/supabase.js";

export type MemoryRecord = {
  id: string;
  content: string;
  createdAt: string;
};

export type SearchMemoryInput = {
  userId: string;
  guildId: string | null;
  query: string;
  limit?: number;
};

export async function searchMemory(input: SearchMemoryInput): Promise<MemoryRecord[]> {
  const limit = input.limit ?? 5;
  const pattern = `%${escapeLikePattern(input.query.trim().slice(0, 120))}%`;

  let query = supabase
    .from("memories")
    .select("id, content, created_at")
    .eq("user_id", input.userId)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (input.guildId) {
    query = query.eq("guild_id", input.guildId);
  }

  if (input.query.trim().length > 0) {
    query = query.ilike("content", pattern);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(`Failed to search memory: ${error.message}`);
  }

  return (data ?? []).map((row) => ({
    id: row.id as string,
    content: row.content as string,
    createdAt: row.created_at as string
  }));
}

function escapeLikePattern(value: string): string {
  return value.replaceAll("\\", "\\\\").replaceAll("%", "\\%").replaceAll("_", "\\_");
}
