import { SlashCommandBuilder } from "discord.js";
import type { Command } from "./types.js";

export const helpCommand: Command = {
  data: new SlashCommandBuilder().setName("help").setDescription("Show command center bot help."),

  async execute(interaction) {
    await interaction.reply({
      ephemeral: true,
      content: [
        "**Command Center Bot**",
        "`/ask question:<text>` - Ask the AI assistant a question.",
        "`/save memory:<text>` - Save a memory for future answers.",
        "`/summarize messages:<number>` - Summarize recent channel messages.",
        "`/help` - Show this help message.",
        "Channel-specific agent profiles can be configured with `CHANNEL_AGENT_PROFILES`.",
        "",
        "Guardrails: I do not take autonomous actions, send emails, write to GitHub, or execute trades."
      ].join("\n")
    });
  }
};
