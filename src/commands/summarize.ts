import { SlashCommandBuilder, type Message } from "discord.js";
import { routeAgent } from "../agents/router.js";
import { logAgentRun } from "../logs/logAgentRun.js";
import type { Command } from "./types.js";

export const summarizeCommand: Command = {
  data: new SlashCommandBuilder()
    .setName("summarize")
    .setDescription("Summarize recent messages in this channel.")
    .addIntegerOption((option) =>
      option
        .setName("messages")
        .setDescription("Number of recent messages to summarize.")
        .setMinValue(5)
        .setMaxValue(100)
    ),

  async execute(interaction) {
    const limit = interaction.options.getInteger("messages") ?? 25;
    const channel = interaction.channel;

    if (!channel?.isTextBased() || !("messages" in channel)) {
      await interaction.reply({
        content: "I can only summarize text channels where messages are available.",
        ephemeral: true
      });
      return;
    }

    await interaction.deferReply();

    const messages = await channel.messages.fetch({ limit });
    const transcript = formatTranscript([...messages.values()]);

    if (transcript.length === 0) {
      await interaction.editReply("I could not find any recent text messages to summarize.");
      return;
    }

    const result = await routeAgent({
      intent: "summarize",
      channelId: interaction.channelId,
      input: transcript
    });

    await logAgentRun({
      command: "summarize",
      userId: interaction.user.id,
      guildId: interaction.guildId,
      channelId: interaction.channelId,
      input: transcript,
      output: result.output,
      model: result.model,
      metadata: {
        agentName: result.agentName,
        profileName: result.profileName,
        profileSource: result.profileSource,
        requestedMessageLimit: limit,
        usage: result.usage
      }
    });

    await interaction.editReply(result.output);
  }
};

function formatTranscript(messages: Message[]): string {
  return messages
    .filter((message) => !message.author.bot && message.content.trim().length > 0)
    .sort((a, b) => a.createdTimestamp - b.createdTimestamp)
    .map((message) => `${message.author.username}: ${message.content.trim()}`)
    .join("\n")
    .slice(0, 12000);
}
