import type { ChatInputCommandInteraction } from "discord.js";

type SlashCommandData = {
  readonly name: string;
  toJSON(): unknown;
};

export type Command = {
  data: SlashCommandData;
  execute(interaction: ChatInputCommandInteraction): Promise<void>;
};
