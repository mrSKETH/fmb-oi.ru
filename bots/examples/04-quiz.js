// 04-quiz.js — викторина: regex в bot.action, ctx.match, счёт в ctx.session,
// show_alert и удаление inline-клавиатуры после ответа.

const questions = [
  { q: 'Столица России?', options: ['Москва', 'Санкт-Петербург', 'Казань'], answer: 0 },
  { q: 'Сколько будет 7 × 8?', options: ['54', '56', '64'], answer: 1 },
  { q: 'На каком языке пишется код бота?', options: ['Python', 'JavaScript', 'PHP'], answer: 1 }
];

function questionKeyboard(qi) {
  return bot.inlineKeyboard(
    questions[qi].options.map((opt, i) => [bot.button(opt, 'quiz:' + qi + ':' + i)])
  );
}

async function ask(ctx, qi) {
  ctx.session.qi = qi;
  const q = questions[qi];
  await ctx.reply('Вопрос ' + (qi + 1) + '/' + questions.length + ': ' + q.q, {
    reply_markup: questionKeyboard(qi)
  });
}

bot.command('start', 'Начать викторину', async (ctx) => {
  ctx.session.score = 0;
  await ask(ctx, 0);
});

// Регулярное выражение: ctx.match[1] = номер вопроса, ctx.match[2] = номер ответа.
bot.action(/^quiz:(\d+):(\d+)$/, async (ctx) => {
  const qi = parseInt(ctx.match[1], 10);
  const oi = parseInt(ctx.match[2], 10);
  const q = questions[qi];
  if (!q) return ctx.answerCallbackQuery('Вопрос устарел');

  if (oi === q.answer) {
    ctx.session.score = (Number(ctx.session.score) || 0) + 1;
    await ctx.answerCallbackQuery('Верно! ✅');
    await ctx.editMessageText('✅ Верно: ' + q.options[q.answer]);
  } else {
    await ctx.answerCallbackQuery('Неверно ❌', { show_alert: true });
    await ctx.editMessageText('❌ Неверно. Правильный ответ: ' + q.options[q.answer]);
  }
  // Убираем inline-клавиатуру у отвеченного вопроса.
  await ctx.editMessageReplyMarkup({});

  if (qi + 1 < questions.length) {
    await ask(ctx, qi + 1);
  } else {
    await ctx.reply('🏁 Викторина окончена! Твой результат: ' + (Number(ctx.session.score) || 0) + ' из ' + questions.length);
    ctx.session.qi = -1;
  }
});
