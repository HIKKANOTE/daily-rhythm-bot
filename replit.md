# Telegram Bot

A Node.js Telegram bot built with Telegraf, running alongside an Express API server.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server + bot (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- Required env: `TELEGRAM_BOT_TOKEN` — bot token from @BotFather

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- Bot: Telegraf (long polling)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/api-server/src/bot/index.ts` — bot logic (commands, handlers)
- `artifacts/api-server/src/index.ts` — server + bot startup
- `lib/api-spec/openapi.yaml` — HTTP API contract

## Architecture decisions

- Bot runs via long polling inside the same Node.js process as the Express server
- Graceful shutdown: SIGINT/SIGTERM stop the bot cleanly before the process exits
- Bot token stored as a Replit secret (`TELEGRAM_BOT_TOKEN`), never hardcoded

## Product

A Telegram bot that responds to `/start`, `/help`, `/echo <text>`, and echoes any free-text message back to the sender.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Bot uses long polling — no webhook setup needed for development
- To add new commands, edit `artifacts/api-server/src/bot/index.ts` and restart the workflow

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
