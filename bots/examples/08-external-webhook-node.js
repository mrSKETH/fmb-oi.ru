// 08-external-webhook-node.js — пример внешнего бота на Node.js 18+ без зависимостей.
// Это НЕ код для вкладки «Код»! Запускается на твоём сервере/компьютере.
//
// Запуск:
//   BOT_TOKEN=fmb_bot_... PORT=3000 node 08-external-webhook-node.js
// В настройках бота выбери режим «Внешний» и укажи webhookUrl:
//   https://ваш-домен/webhook (или http://IP:3000/webhook для теста)
//
// Важно: сервер должен быть доступен из интернета по HTTPS,
// а запросы должны проверяться по заголовку X-Bot-Token.

'use strict';
const http = require('http');

const TOKEN = process.env.BOT_TOKEN || '';
const PORT = Number(process.env.PORT || 3000);
const API = 'https://fmb-oi.ru/bot_api.php';

if (!TOKEN) {
  console.error('Укажите BOT_TOKEN=fmb_bot_... в переменных окружения');
  process.exit(1);
}

async function callApi(action, payload) {
  const res = await fetch(`${API}?action=${encodeURIComponent(action)}`, {
    method: 'POST',
    headers: {
      'X-Bot-Token': TOKEN,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload || {})
  });
  const data = await res.json();
  if (!data || !data.ok) throw new Error((data && data.error) || 'Bot API error');
  return data.result;
}

async function handleUpdate(update) {
  try {
    if (update.message) {
      const msg = update.message;
      const chatId = msg.fromUserId;
      const text = String(msg.text || '');

      if (text === '/start') {
        await callApi('sendMessage', {
          chat_id: chatId,
          text: 'Привет из внешнего Node.js-бота!',
          reply_markup: {
            inline_keyboard: [[{ text: 'Нажми меня', callback_data: 'press' }]]
          }
        });
      } else if (text && !text.startsWith('/')) {
        await callApi('sendMessage', { chat_id: chatId, text: 'Эхо: ' + text });
      }
    } else if (update.callback_query) {
      const cb = update.callback_query;
      if (cb.data === 'press') {
        await callApi('answerCallbackQuery', { callback_query_id: cb.id, text: 'Нажато!' });
        await callApi('editMessageText', {
          message_id: cb.message.id,
          text: 'Кнопка нажата ✅',
          reply_markup: { inline_keyboard: [] }
        });
      } else {
        await callApi('answerCallbackQuery', { callback_query_id: cb.id });
      }
    }
  } catch (err) {
    console.error('Ошибка обработки апдейта:', err.message);
  }
}

const server = http.createServer((req, res) => {
  if (req.method !== 'POST' || !req.url.startsWith('/webhook')) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ ok: false, error: 'not found' }));
  }
  if (String(req.headers['x-bot-token'] || '') !== TOKEN) {
    res.writeHead(403, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ ok: false, error: 'forbidden' }));
  }

  let raw = '';
  req.setEncoding('utf8');
  req.on('data', (chunk) => { raw += chunk; });
  req.on('end', () => {
    let update = {};
    try { update = JSON.parse(raw || '{}'); } catch (e) {}

    // Отвечаем 2xx сразу (таймаут вебхука — 10 секунд), обработку делаем асинхронно.
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true }));

    handleUpdate(update);
  });
});

server.listen(PORT, () => {
  console.log('FMB webhook server: http://0.0.0.0:' + PORT + '/webhook');
});
