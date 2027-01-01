// 03-counter-session.js — счётчик с reply-клавиатурой и ctx.session.
// ctx.session автоматически сохраняется для каждого чата (бот + пользователь).

const keyboard = bot.replyKeyboard([
  ['➕ Увеличить', '➖ Уменьшить'],
  ['🔄 Сбросить']
]);

bot.command('start', 'Запустить счётчик', async (ctx) => {
  if (typeof ctx.session.count !== 'number') ctx.session.count = 0;
  await ctx.reply('Счётчик: ' + ctx.session.count + '\nНажимай кнопки внизу 👇', { reply_markup: keyboard });
});

bot.hears('➕ Увеличить', async (ctx) => {
  ctx.session.count = (Number(ctx.session.count) || 0) + 1;
  await ctx.reply('Счётчик: ' + ctx.session.count, { reply_markup: keyboard });
});

bot.hears('➖ Уменьшить', async (ctx) => {
  ctx.session.count = (Number(ctx.session.count) || 0) - 1;
  await ctx.reply('Счётчик: ' + ctx.session.count, { reply_markup: keyboard });
});

bot.hears('🔄 Сбросить', async (ctx) => {
  ctx.session.count = 0;
  await ctx.reply('Сброшено. Счётчик: 0', { reply_markup: keyboard });
});

bot.command('count', 'Показать текущее значение', async (ctx) => {
  await ctx.reply('Сейчас на счётчике: ' + (Number(ctx.session.count) || 0));
});
