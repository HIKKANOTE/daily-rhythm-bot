import { Telegraf, Context } from "telegraf";
import { logger } from "../lib/logger";

const token = process.env["TELEGRAM_BOT_TOKEN"];

if (!token) {
  throw new Error("TELEGRAM_BOT_TOKEN environment variable is required.");
}

export const bot = new Telegraf(token);

bot.start((ctx: Context) => {
  const name = ctx.from?.first_name ?? "there";
  ctx.reply(
    `👋 Hello, ${name}!\n\nI'm your bot. Here's what I can do:\n\n/start — show this message\n/help — list available commands\n/echo <text> — repeat your text back\n\nJust send me any message and I'll echo it back!`,
  );
});

bot.help((ctx: Context) => {
  ctx.reply(
    `Available commands:\n\n/start — welcome message\n/help — show this help\n/echo <text> — repeat text back to you\n\nOr just send any message and I'll echo it.`,
  );
});

bot.command("echo", (ctx) => {
  const text = ctx.message && "text" in ctx.message ? ctx.message.text : "";
  const args = text.replace(/^\/echo\s*/i, "").trim();
  if (!args) {
    ctx.reply("Usage: /echo <some text>");
  } else {
    ctx.reply(args);
  }
});

bot.on("text", (ctx) => {
  const text = ctx.message.text;
  ctx.reply(`You said: ${text}`);
});

export async function startBot(): Promise<void> {
  try {
    await bot.launch();
    logger.info("Telegram bot started (long polling)");
  } catch (err) {
    logger.error({ err }, "Failed to start Telegram bot");
    throw err;
  }
}

export function stopBot(): void {
  bot.stop("SIGTERM");
  logger.info("Telegram bot stopped");
}
