import { askCommand } from "./ask.js";
import { helpCommand } from "./help.js";
import { saveCommand } from "./save.js";
import { summarizeCommand } from "./summarize.js";
import type { Command } from "./types.js";

export const commands: Command[] = [askCommand, saveCommand, summarizeCommand, helpCommand];
