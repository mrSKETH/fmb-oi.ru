// 07-middleware-and-admin.js — middleware, проверка прав, логирование и session.

const ADMIN_ID = '123456789'; // замени на свой ID пользователя fmb (ctx.fromId)

// Middleware выполняется до обработчиков. Без await next() цепочка остановится.
bot.use(async (ctx, next) => {
  console.log('[update]', ctx.fromId, ctx.command ? '/' + ctx.command : ctx.text.slice(0, 60));
  await next();
});

// Пример защиты команды /admin
bot.use(async (ctx, next) => {
  if (ctx.command === 'admin' && ctx.fromId !== ADMIN_ID) {
    return ctx.reply('⛔ Нет доступа');
  }
  await next();
});

bot.command('start', 'Запустить бота', async (ctx) => {
  ctx.session.startedAt = ctx.session.startedAt || Date.now();
  await ctx.reply('Привет! Твой ID: ' + ctx.fromId);
});

bot.command('admin', 'Панель администратора', async (ctx) => {
  ctx.session.adminCalls = (Number(ctx.session.adminCalls) || 0) + 1;
  await ctx.reply('🛠 Панель администратора\nОткрытий панели: ' + ctx.session.adminCalls);
});

// Показать профиль из сообщения (если пользователь передал аргумент)
bot.command('whoami', 'Показать твои данные', async (ctx) => {
  await ctx.reply('ID: ' + ctx.fromId + '\nНик: ' + (ctx.from.username || '—'));
});

bot.catch(async (err, ctx) => {
  console.error('Ошибка в обработчике:', err);
  try { await ctx.reply('Произошла ошибка, попробуй позже.'); } catch (e) {}
});
