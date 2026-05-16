import { SlashCommandBuilder } from "discord.js";
import { saveMemory } from "../memory/saveMemory.js";
import type { Command } from "./types.js";

export const saveCommand: Command = {
  data: new SlashCommandBuilder()
    .setName("save")
    .setDescription("Save a memory for future AI responses.")
    .addStringOption((option) =>
      option
        .setName("memory")
        .setDescription("The memory to save.")
        .setRequired(true)
        .setMaxLength(1800)
    ),

  async execute(interaction) {
    const content = interaction.options.getString("memory", true);

    await interaction.deferReply({ ephemeral: true });

    const saved = await saveMemory({
      userId: interaction.user.id,
      guildId: interaction.guildId,
      channelId: interaction.channelId,
      content
    });

    await interaction.editReply(`Saved memory \`${saved.id}\`.`);
  }
};
