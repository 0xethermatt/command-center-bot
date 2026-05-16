import OpenAI from "openai";
import { env } from "../utils/env.js";

const openai = new OpenAI({
  apiKey: env.OPENAI_API_KEY
});

export type LlmResult = {
  output: string;
  model: string;
  usage?: {
    promptTokens?: number;
    completionTokens?: number;
    totalTokens?: number;
  };
};

type GenerateCompletionInput = {
  system: string;
  user: string;
  temperature?: number;
};

export async function generateCompletion(input: GenerateCompletionInput): Promise<LlmResult> {
  const response = await openai.chat.completions.create({
    model: env.OPENAI_MODEL,
    temperature: input.temperature ?? 0.3,
    messages: [
      { role: "system", content: input.system },
      { role: "user", content: input.user }
    ]
  });

  const output = response.choices[0]?.message?.content?.trim();

  return {
    output: output && output.length > 0 ? output : "I could not generate a response.",
    model: response.model,
    usage: {
      promptTokens: response.usage?.prompt_tokens,
      completionTokens: response.usage?.completion_tokens,
      totalTokens: response.usage?.total_tokens
    }
  };
}

export async function summarizeText(text: string): Promise<LlmResult> {
  return generateCompletion({
    temperature: 0.2,
    system: "You summarize Discord conversations clearly and concisely. Include decisions, action items, and open questions when present.",
    user: text
  });
}
