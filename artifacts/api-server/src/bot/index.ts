import { Telegraf } from "telegraf";
import { logger } from "../lib/logger";

const token = process.env["TELEGRAM_BOT_TOKEN"];

if (!token) {
  throw new Error("TELEGRAM_BOT_TOKEN environment variable is required.");
}

export const bot = new Telegraf(token);

const STEPS = [
  "10–20 минут фокуса на одной задаче. Без переключений.",
  "Разобрать одну небольшую проблему, которая давно висит.",
  "Прочитать или изучить один короткий материал по теме.",
  "Навести порядок в одном цифровом месте: папка, вкладки, заметки.",
  "Сделать одно маленькое улучшение в работе или обучении.",
  "10 минут практики или повторения того, что уже изучал.",
  "Записать 3 мысли по текущей задаче или проекту.",
  "Убрать одно отвлечение из своего окружения.",
  "Сформулировать главную задачу на сегодня в одном предложении.",
  "Выполнить одно откладываемое дело, которое занимает меньше 10 минут.",
  "Пересмотреть свои заметки или задачи за последнюю неделю.",
  "Написать короткое резюме того, над чем работаешь прямо сейчас.",
  "Сделать один шаг в направлении цели, которую ещё не начинал.",
  "Спланировать завтрашний день: три конкретных действия.",
  "Удалить или закрыть то, что больше не нужно.",
];

const DONE_REPLIES = [
  "Принято. Ритм сохранён.",
  "Хорошо. Маленькие шаги работают.",
  "Засчитано. Завтра следующий шаг.",
  "Отлично. Продолжаем.",
  "Готово. Так и держать.",
  "Принято. До завтра.",
  "Сделано. Ритм важнее размера шага.",
];

const userDays = new Map<number, number>();

function getNextDay(userId: number): number {
  const current = userDays.get(userId) ?? 0;
  const next = current + 1;
  userDays.set(userId, next);
  return next;
}

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]!;
}

bot.start((ctx) => {
  ctx.reply(
    `👋 Привет.\n\nЯ бот, который помогает держать ритм через маленькие ежедневные шаги.\n\nЗдесь нет перегруза и сложных систем — только простые действия каждый день.\n\n📌 /today — шаг на сегодня\n✔ /done — отметить выполнение\n🔄 /reset — начать заново\n\nДвигаемся спокойно и последовательно.`,
  );
});

bot.command("reset", (ctx) => {
  const userId = ctx.from?.id ?? 0;
  userDays.set(userId, 0);
  ctx.reply("Счётчик сброшен. Начинаем заново с Дня 1.");
});

bot.command("today", (ctx) => {
  const userId = ctx.from?.id ?? 0;
  const day = getNextDay(userId);
  const step = randomItem(STEPS);
  ctx.reply(`День ${day}\n\n${step}`);
});

bot.command("done", (ctx) => {
  ctx.reply(randomItem(DONE_REPLIES));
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
