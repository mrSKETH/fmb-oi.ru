// 02-menu-buttons.js — inline-меню, callback-кнопки и reply-клавиатура.
// Показывает: inlineKeyboard, button, urlButton, action, answerCallbackQuery,
// editMessageText, editMessageReplyMarkup, replyKeyboard, hears.

const mainMenu = bot.inlineKeyboard([
  [bot.button('👋 Привет', 'hello'), bot.button('ℹ️ О боте', 'about')],
  [bot.urlButton('🌐 Сайт fmb', 'https://fmb-oi.ru')],
  [bot.button('🧹 Убрать меню', 'clear')]
]);

const replyMenu = bot.replyKeyboard([['Помощь'], ['Счёт']]);

bot.command('start', 'Открыть меню', async (ctx) => {
  await ctx.reply('Выбери пункт меню:', { reply_markup: mainMenu });
  await ctx.reply('Или нажми кнопку внизу 👇', replyMenu); // клавиатуру можно передать без обёртки
});

bot.command('menu', 'Показать меню', async (ctx) => {
  await ctx.reply('Меню:', { reply_markup: mainMenu });
});

bot.action('hello', async (ctx) => {
  await ctx.answerCallbackQuery('Привет! 👋');
  await ctx.editMessageText('Привет! Рад тебя видеть 😊', { reply_markup: mainMenu });
});

bot.action('about', async (ctx) => {
  await ctx.answerCallbackQuery('Это демо-бот на платформе fmb');
  await ctx.editMessageText('Я бот платформы fmb-oi.ru.\nМеня создали за пару минут в разделе «Боты».', {
    reply_markup: mainMenu
  });
});

// Кнопка «Убрать меню» — пример удаления inline-клавиатуры.
bot.action('clear', async (ctx) => {
  await ctx.editMessageText('Клавиатура убрана. Вернуть: /menu');
  await ctx.editMessageReplyMarkup({});
  await ctx.answerCallbackQuery();
});

// Reply-кнопка отправляет свой текст как обычное сообщение.
bot.hears('Помощь', async (ctx) => {
  await ctx.reply('Команды:\n/start — меню\n/menu — показать меню');
});

bot.hears('Счёт', async (ctx) => {
  ctx.session.count = (Number(ctx.session.count) || 0) + 1;
  await ctx.reply('Ты нажал «Счёт» раз: ' + ctx.session.count);
});
