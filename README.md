# Slack Bolt Bot (TypeScript)

A Slack bot built with [Bolt](https://slack.dev/bolt-js/) in TypeScript that responds to the `/hello` slash command and logs all channel messages.

## Features

- `/hello` slash command — replies with a greeting mentioning the user
- Logs every message sent in channels the bot is in
- Handles Slack URL verification (`url_verification`) for Events API setup

## Prerequisites

- Node.js
- A Slack app created at [api.slack.com/apps](https://api.slack.com/apps)
- ngrok (for local development)

## Setup

### 1. Slack App Configuration

1. Go to [api.slack.com/apps](https://api.slack.com/apps) and create an app
2. Under **OAuth & Permissions**:
   - Add scopes: `chat:write`, `commands`, `channels:history`, `groups:history`, `im:history`, `mpim:history`
   - Install the app to your workspace and copy the **Bot Token** (`xoxb-...`)
3. Under **Slash Commands**:
   - Create a `/hello` command with Request URL: `https://<your-ngrok-id>.ngrok.io/slack/events`
4. Under **Event Subscriptions**:
   - Enable events and set Request URL to the same ngrok URL
   - Subscribe to `message.channels`, `message.groups`, `message.im`, `message.mpim`
5. Under **Basic Information**:
   - Copy the **Signing Secret**

### 2. Environment Variables

Create a `.env` file in the project root:

```env
SLACK_BOT_TOKEN=xoxb-your-bot-token
SLACK_SIGNING_SECRET=your-signing-secret
PORT=3000
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Expose Local Server (ngrok)

```bash
ngrok http 3000
```

Copy the HTTPS URL (e.g. `https://abc123.ngrok.io`) and use it in your Slack app's Request URLs.

### 5. Run the Bot

```bash
npm run dev
```

This compiles TypeScript and starts the server.

## Usage

Type `/hello` in any channel the bot is in. The bot replies with `Hello, @yourname!`.

All messages sent in the channel are logged to the console.

## Project Structure

```
.
├── bot.ts          # Main bot logic (TypeScript)
├── .env            # Environment variables
├── tsconfig.json   # TypeScript configuration
├── package.json    # Dependencies and scripts
└── dist/           # Compiled output (generated)
```

## Scripts

| Command           | Description                  |
| ----------------- | ---------------------------- |
| `npm run build`   | Compile TypeScript → JS      |
| `npm start`       | Run compiled bot from dist   |
| `npm run dev`     | Build then run               |
