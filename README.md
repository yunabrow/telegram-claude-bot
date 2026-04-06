# Claude Telegram Bot

A Telegram bot powered by Claude AI, deployable to Railway.

## Deploy to Railway

1. **Create a GitHub repo** and push these files to it
2. Go to [railway.app](https://railway.app) and sign in with GitHub
3. Click **"New Project"** → **"Deploy from GitHub repo"** → select your repo
4. Go to your project's **Variables** tab and add:
   - `TELEGRAM_TOKEN` = your Telegram bot token
   - `ANTHROPIC_API_KEY` = your Anthropic API key
5. Railway will auto-deploy — your bot will be live in ~1 minute!

## Commands

- `/start` — Start the bot / reset conversation
- `/clear` — Clear conversation history

## Features

- Remembers conversation context (last 20 messages)
- Typing indicator while Claude is thinking
- Easy to reset with /clear
