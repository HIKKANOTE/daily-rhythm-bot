import { Telegraf } from "telegraf";
import { logger } from "../lib/logger";

const token = process.env["TELEGRAM_BOT_TOKEN"];

if (!token) {
  throw new Error("TELEGRAM_BOT_TOKEN environment variable is required.");
}

export const bot = new Telegraf(token);

const STEPS = [
  "Выпей стакан воды прямо сейчас.",
  "Сделай 10 глубоких вдохов.",
  "Напиши одно предложение о том, что тебя радует сегодня.",
  "Встань и потянись 2 минуты.",
  "Убери одну маленькую вещь со стола.",
  "Отправь короткое доброе сообщение кому-нибудь близкому.",
  "Прочитай одну страницу книги.",
  "Запиши одну вещь, которую хочешь сделать завтра.",
  "Сделай 5 минут тишины — без телефона.",
  "Выйди на свежий воздух хотя бы на 5 минут.",
  "Напиши три вещи, за которые ты благодарен сегодня.",
  "Сделай что-то руками: нарисуй, напиши от руки, сложи бумагу.",
  "Послушай одну любимую песню целиком, не отвлекаясь.",
  "Скажи себе вслух одну хорошую вещь.",
  "Проверь осанку и выпрями спину.",
  "Выпей чай или кофе медленно, без экрана.",
  "Закрой все лишние вкладки в браузере.",
  "Напиши одно слово, которое описывает твоё состояние прямо сейчас.",
  "Сделай небольшую прогулку — хотя бы до соседней комнаты и обратно.",
  "Улыбнись. Просто так.",
];

const DONE_REPLIES = [
  "Сделано. Маленький шаг — это тоже шаг. 🌱",
  "Отлично. Ритм держишь. ✓",
  "Готово. Завтра снова. 🔁",
  "Хорошо. Именно так и работает постоянство.",
  "Принято. Маленькое — тоже считается. 💧",
];

function todayStep(): string {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) /
      86400000,
  );
  return STEPS[dayOfYear % STEPS.length]!;
}

function randomDoneReply(): string {
  return DONE_REPLIES[Math.floor(Math.random() * DONE_REPLIES.length)]!;
}

bot.start((ctx) => {
  const name = ctx.from?.first_name ?? "друг";
  ctx.reply(
    `Привет, ${name}.\n\nЭтот бот помогает держать ритм через маленькие ежедневные шаги.\n\n/today — шаг на сегодня\n/done — отметить, что сделал`,
  );
});

bot.command("today", (ctx) => {
  ctx.reply(`Сегодня:\n\n${todayStep()}`);
});

bot.command("done", (ctx) => {
  ctx.reply(randomDoneReply());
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
