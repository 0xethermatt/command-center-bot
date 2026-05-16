import { z } from "zod";
import { env } from "../utils/env.js";

export type AgentProfile = {
  name: string;
  systemPrompt: string;
};

export const agentConfig = {
  assistant: {
    name: "Command Center Assistant",
    systemPrompt: [
      "You are the AI assistant for a Discord command center.",
      "Answer clearly, be concise, and use saved memory only as context.",
      "Do not take autonomous actions.",
      "Do not send emails, write to GitHub, execute trades, or claim that you performed external actions.",
      "If a request requires an external action, explain what the user can do manually."
    ].join(" ")
  },
  summarizer: {
    name: "Channel Summarizer",
    systemPrompt: [
      "You summarize Discord channel messages.",
      "Focus on useful signal: key points, decisions, action items, and unresolved questions.",
      "Do not invent details that are not in the transcript."
    ].join(" ")
  }
} as const;

export type AgentName = keyof typeof agentConfig;

const channelAgentProfilesSchema = z.record(
  z.object({
    name: z.string().min(1),
    systemPrompt: z.string().min(1)
  })
);

const channelAgentProfiles = parseChannelAgentProfiles(env.CHANNEL_AGENT_PROFILES);

export function resolveAgentProfile(channelId: string | null | undefined): AgentProfile & { source: "channel" | "default" } {
  if (channelId) {
    const profile = channelAgentProfiles[channelId];

    if (profile) {
      return {
        ...profile,
        source: "channel"
      };
    }
  }

  return {
    ...agentConfig.assistant,
    source: "default"
  };
}

function parseChannelAgentProfiles(raw: string): Record<string, AgentProfile> {
  let parsed: unknown;

  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error("CHANNEL_AGENT_PROFILES must be valid JSON.");
  }

  const result = channelAgentProfilesSchema.safeParse(parsed);

  if (!result.success) {
    const details = result.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("\n");
    throw new Error(`Invalid CHANNEL_AGENT_PROFILES configuration:\n${details}`);
  }

  return result.data;
}
