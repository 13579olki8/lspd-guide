# LSPD Guide — Complaints Section

## 1. Convex backend (database + file storage)
```
cd lspd-guide
npm install
npx convex login
npx convex deploy
```
Copy the deployment URL (https://....convex.cloud) and set it in `app.js`:
```
var CONVEX_URL = 'https://your-deployment.convex.cloud';
```
Also set the bot secret in Convex env:
```
npx convex env set BOT_SECRET some-random-secret
```
(use the same value in the bot's .env)

## 2. Discord bot
```
cd discord-bot
npm install
```
Create `.env`:
```
DISCORD_TOKEN=your-bot-token
GUILD_ID=your-server-id
CHANNEL_ACADEMY=channel-id
CHANNEL_IA=channel-id
CHANNEL_LEADERSHIP=channel-id
CONVEX_URL=https://your-deployment.convex.cloud
BOT_SECRET=same-as-convex
PORT=3000
```
Create the bot in Discord Developer Portal, enable "Server Members Intent"? Not needed. Invite with scopes: bot, applications.commands. Permissions: Send Messages, Embed Links, Read Message History.

Run: `node bot.js` (or pm2 on your friend's server).

## 3. Guide site
Set `CONVEX_URL` and `DISCORD_BOT_URL` in `app.js`, then push to GitHub Pages.