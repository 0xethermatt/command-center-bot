import { supabase } from "../db/supabase.js";

export type LogAgentRunInput = {
  command: string;
  userId: string;
  guildId: string | null;
  channelId: string | null;
  input: string;
  output?: string;
  model?: string;
  metadata?: Record<string, unknown>;
};

export async function logAgentRun(input: LogAgentRunInput): Promise<void> {
  const { error } = await supabase.from("agent_runs").insert({
    command: input.command,
    user_id: input.userId,
    guild_id: input.guildId,
    channel_id: input.channelId,
    input: input.input,
    output: input.output,
    model: input.model,
    metadata: input.metadata ?? {}
  });

  if (error) {
    console.warn(`Failed to log agent run: ${error.message}`);
  }
}
