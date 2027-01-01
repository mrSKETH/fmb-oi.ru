// 01-echo.js — самый простой бот: команды /start, /help и эхо на текст.
// Вставь код во вкладку «Код» бота на https://fmb-oi.ru/bots.html и сохрани (Ctrl+S).

bot.command('start', 'Запустить бота', async (ctx) => {
  await ctx.reply('Привет! Я эхо-бот. Напиши что-нибудь, и я повторю.');
});

bot.command('help', 'Справка', async (ctx) => {
  await ctx.reply('Просто напиши мне любой текст — я верну его обратно.');
});

// Событие text срабатывает на текстовые сообщения и ссылки.
// Нажатия inline-кнопок сюда не попадают.
bot.on('text', async (ctx) => {
  if (ctx.text.startsWith('/')) return; // команды обрабатываются выше
  await ctx.reply('Ты написал: ' + ctx.text);
});
