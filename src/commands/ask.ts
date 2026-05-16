import { SlashCommandBuilder } from "discord.js";
import { routeAgent } from "../agents/router.js";
import { logAgentRun } from "../logs/logAgentRun.js";
import { searchMemory } from "../memory/searchMemory.js";
import type { Command } from "./types.js";

export const askCommand: Command = {
  data: new SlashCommandBuilder()
    .setName("ask")
    .setDescription("Ask the AI command center a question.")
    .addStringOption((option) =>
      option
        .setName("question")
        .setDescription("What do you want to ask?")
        .setRequired(true)
        .setMaxLength(1800)
    ),

  async execute(interaction) {
    const question = interaction.options.getString("question", true);

    await interaction.deferReply();

    const memories = await searchMemory({
      userId: interaction.user.id,
      guildId: interaction.guildId,
      query: question,
      limit: 5
    });

    const result = await routeAgent({
      intent: "ask",
      input: question,
      channelId: interaction.channelId,
      memories
    });

    await logAgentRun({
      command: "ask",
      userId: interaction.user.id,
      guildId: interaction.guildId,
      channelId: interaction.channelId,
      input: question,
      output: result.output,
      model: result.model,
      metadata: {
        agentName: result.agentName,
        profileName: result.profileName,
        profileSource: result.profileSource,
        memoryCount: memories.length,
        usage: result.usage
      }
    });

    await interaction.editReply(result.output);
  }
};
