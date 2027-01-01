// 05-notes-storage.js — личные заметки в ctx.storage (общее хранилище бота).
// Ключ включает ID пользователя, чтобы у каждого были свои заметки.

function notesKey(ctx) {
  return 'notes:' + ctx.fromId;
}

async function loadNotes(ctx) {
  const notes = await ctx.storage.get(notesKey(ctx));
  return Array.isArray(notes) ? notes : [];
}

bot.command('start', 'Помощь по заметкам', async (ctx) => {
  await ctx.reply(
    '📝 Заметки:\n' +
    '/save текст — сохранить\n' +
    '/get 1 — показать заметку\n' +
    '/list — все заметки\n' +
    '/del 1 — удалить'
  );
});

bot.command('save', 'Сохранить заметку: /save текст', async (ctx) => {
  const text = ctx.argsText.trim();
  if (!text) return ctx.reply('Напиши текст: /save купить хлеб');
  const notes = await loadNotes(ctx);
  notes.push({ text: text.slice(0, 1000), at: Date.now() });
  await ctx.storage.set(notesKey(ctx), notes);
  await ctx.reply('Сохранено под номером ' + notes.length + ' ✅');
});

bot.command('list', 'Список заметок', async (ctx) => {
  const notes = await loadNotes(ctx);
  if (!notes.length) return ctx.reply('Заметок пока нет. Добавь: /save текст');
  await ctx.reply(notes.map((n, i) => (i + 1) + '. ' + n.text).join('\n'));
});

bot.command('get', 'Показать заметку: /get 1', async (ctx) => {
  const notes = await loadNotes(ctx);
  const idx = parseInt(ctx.args[0], 10);
  if (!idx || !notes[idx - 1]) return ctx.reply('Нет заметки с таким номером. /list — список.');
  await ctx.reply('📝 Заметка ' + idx + ':\n' + notes[idx - 1].text);
});

bot.command('del', 'Удалить заметку: /del 1', async (ctx) => {
  const notes = await loadNotes(ctx);
  const idx = parseInt(ctx.args[0], 10);
  if (!idx || !notes[idx - 1]) return ctx.reply('Нет заметки с таким номером.');
  const removed = notes.splice(idx - 1, 1)[0];
  await ctx.storage.set(notesKey(ctx), notes);
  await ctx.reply('Удалено: ' + removed.text);
});
