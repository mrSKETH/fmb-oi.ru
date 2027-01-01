// 06-fetch-and-catch.js — безопасный fetch к внешнему API и обработка ошибок.
// Внешний запрос разрешён только к публичным http(s)-адресам.

bot.command('rate', 'Курс валют: /rate USD', async (ctx) => {
  const code = (ctx.args[0] || 'USD').toUpperCase();

  try {
    const res = await fetch('https://open.er-api.com/v6/latest/RUB', {
      headers: { 'Accept': 'application/json' }
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);

    const data = await res.json();
    const rate = data && data.rates && data.rates[code];
    if (!rate) return ctx.reply('Валюта не найдена. Пример: /rate USD');

    await ctx.reply('1 ' + code + ' = ' + (1 / rate).toFixed(2) + ' ₽');
  } catch (err) {
    console.error('fetch error:', err);
    await ctx.reply('Не удалось получить курс, попробуй позже.');
  }
});

bot.command('random', 'Случайное число: /random 1 100', async (ctx) => {
  const a = parseInt(ctx.args[0], 10);
  const b = parseInt(ctx.args[1], 10);
  if (!Number.isFinite(a) || !Number.isFinite(b) || a >= b) {
    return ctx.reply('Формат: /random 1 100 (A меньше B)');
  }
  const value = a + Math.floor(Math.random() * (b - a + 1));
  await ctx.reply('🎲 ' + value);
});

// Глобальный перехват ошибок: апдейт получит статус done с полем caught,
// а текст ошибки попадёт в логи и в карточку обновления.
bot.catch(async (err, ctx) => {
  console.error('Ошибка бота:', err);
  try {
    await ctx.reply('Ой, что-то пошло не так 😔 Попробуй ещё раз.');
  } catch (e) {}
});
