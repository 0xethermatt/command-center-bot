import { agentConfig, resolveAgentProfile, type AgentName } from "./config.js";
import { generateCompletion, summarizeText, type LlmResult } from "../llm/openai.js";
import type { MemoryRecord } from "../memory/searchMemory.js";

export type RouteAgentInput = {
  intent: "ask" | "summarize";
  input: string;
  channelId?: string | null;
  memories?: MemoryRecord[];
};

export type RouteAgentResult = LlmResult & {
  agentName: AgentName;
  profileName: string;
  profileSource: "channel" | "default";
};

export async function routeAgent(input: RouteAgentInput): Promise<RouteAgentResult> {
  if (input.intent === "summarize") {
    const result = await summarizeText(input.input);
    return {
      ...result,
      agentName: "summarizer",
      profileName: agentConfig.summarizer.name,
      profileSource: "default"
    };
  }

  const profile = resolveAgentProfile(input.channelId);
  const memoryContext = formatMemoryContext(input.memories ?? []);
  const result = await generateCompletion({
    system: profile.systemPrompt,
    user: [memoryContext, `User question:\n${input.input}`].filter(Boolean).join("\n\n")
  });

  return {
    ...result,
    agentName: "assistant",
    profileName: profile.name,
    profileSource: profile.source
  };
}

function formatMemoryContext(memories: MemoryRecord[]): string {
  if (memories.length === 0) {
    return "";
  }

  const lines = memories.map((memory, index) => `${index + 1}. ${memory.content}`);
  return `Relevant saved memory:\n${lines.join("\n")}`;
}
