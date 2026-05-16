import { supabase } from "../db/supabase.js";

export type SaveMemoryInput = {
  userId: string;
  guildId: string | null;
  channelId: string | null;
  content: string;
};

export async function saveMemory(input: SaveMemoryInput): Promise<{ id: string }> {
  const { data, error } = await supabase
    .from("memories")
    .insert({
      user_id: input.userId,
      guild_id: input.guildId,
      channel_id: input.channelId,
      content: input.content.trim()
    })
    .select("id")
    .single();

  if (error) {
    throw new Error(`Failed to save memory: ${error.message}`);
  }

  return { id: data.id as string };
}
