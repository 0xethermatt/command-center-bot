# Discord AI Command Center Bot

Initial MVP for a Discord bot with slash commands, OpenAI responses, Supabase memory, and TypeScript.

## Features

- `/ask` asks the AI assistant a question with relevant saved memory.
- `/save` stores a memory in Supabase.
- `/summarize` summarizes recent channel messages.
- `/help` lists commands and operating guardrails.
- Channel-specific agent profiles can change the `/ask` system prompt per Discord channel.

This MVP does not perform autonomous actions, send email, write to GitHub, or execute trading actions.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create an environment file:

```bash
cp .env.example .env
```

3. Fill in the environment variables:

- `DISCORD_TOKEN`: Discord bot token.
- `DISCORD_CLIENT_ID`: Discord application client ID.
- `DISCORD_GUILD_ID`: Optional guild ID for fast development command registration.
- `CHANNEL_AGENT_PROFILES`: Optional JSON object keyed by Discord channel ID. Each value must include `name` and `systemPrompt`.
- `OPENAI_API_KEY`: OpenAI API key.
- `OPENAI_MODEL`: OpenAI model used for chat completions.
- `SUPABASE_URL`: Supabase project URL.
- `SUPABASE_SERVICE_ROLE_KEY`: Supabase service role key for server-side inserts and reads.

4. Apply the database schema in Supabase SQL editor:

```sql
-- See src/db/schema.sql
```

5. Register slash commands:

```bash
npm run register-commands
```

6. Start the bot:

```bash
npm run dev
```

## Scripts

- `npm run dev`: Run the bot with `tsx` watch mode.
- `npm run build`: Compile TypeScript to `dist`.
- `npm start`: Run the compiled bot.
- `npm run register-commands`: Register Discord slash commands.
- `npm run lint`: Type-check without emitting files.

## Discord Intents

Enable these intents in the Discord developer portal for the bot:

- Server Members Intent is not required.
- Message Content Intent is required for `/summarize` to read message text.

The code requests `Guilds`, `GuildMessages`, and `MessageContent` gateway intents.

## Channel Agent Profiles

Set `CHANNEL_AGENT_PROFILES` to customize `/ask` behavior per channel:

```json
{
  "123456789012345678": {
    "name": "Engineering Agent",
    "systemPrompt": "You help with technical planning. Stay concise, cite assumptions, and do not take autonomous actions."
  }
}
```

Channels not listed use the default Command Center Assistant profile.
