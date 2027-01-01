<div align="center">
  <a href="https://fmb-oi.ru/bots.html">
    <img src="assets/banner.svg" alt="FMB Bots — README разработчика ботов" width="100%">
  </a>
</div>

<p align="center">
  <a href="https://fmb-oi.ru/bots.html"><img src="https://img.shields.io/badge/конструктор-fmb--oi.ru%2Fbots.html-b77eff?style=for-the-badge&logo=robotframework&logoColor=white" alt="Конструктор ботов"></a>
  <a href="https://fmb-oi.ru/messages.html"><img src="https://img.shields.io/badge/chat-Messages-7c3aed?style=for-the-badge&logo=probot&logoColor=white" alt="Чат с ботом"></a>
  <a href="examples/"><img src="https://img.shields.io/badge/examples-9%20files-3ddc84?style=for-the-badge&logo=javascript&logoColor=black" alt="Примеры"></a>
  <a href="#8-внешний-режим-webhook-и-bot-api"><img src="https://img.shields.io/badge/Bot%20API-webhook%20%2B%20X--Bot--Token-ffb347?style=for-the-badge&logo=openai&logoColor=black" alt="Bot API"></a>
  <a href="../LICENSE.md"><img src="https://img.shields.io/badge/source-closed%20%E2%80%A2%20docs%20open-8b5cf6?style=for-the-badge&logo=gitbook&logoColor=white" alt="Код закрыт"></a>
</p>

<p align="center">
  <b>FMB Bots</b> — платформа ботов социальной сети <a href="https://fmb-oi.ru">fmb-oi.ru</a>.<br>
  Пиши логику на JavaScript прямо в браузере или подключай свой сервер через webhook и Bot API.
</p>

<p align="center">
  🚀 <a href="#создание-бота-за-60-секунд">Создать бота</a> ·
  📖 <a href="#шпаргалка-по-синтаксису">Шпаргалка</a> ·
  🧩 <a href="#примеры-кода">Примеры</a> ·
  🌐 <a href="#8-внешний-режим-webhook-и-bot-api">Bot API</a> ·
  ⚠️ <a href="#9-лимиты-и-ограничения">Лимиты</a> ·
  🐞 <a href="https://github.com/mrSKETH/fmb-oi.ru/issues/new?template=bug_report.yml">Сообщить о баге</a>
</p>

> [!TIP]
> Это отдельный **README для разработчиков ботов**. Здесь — создание бота с нуля, правильный синтаксис, полный справочник `bot.*` и `ctx.*`, готовые рецепты и примеры внешнего Bot API.
> Исходный код самой платформы закрыт, а примеры из папки [`examples/`](examples/) можно смело использовать в своих ботах на fmb-oi.ru.

---

## 🤖 Что такое FMB Bots?

Бот — это пользователь fmb с пометкой **«бот»**. Он живёт в разделе **«Сообщения» → «Боты»**, ему можно писать как обычному человеку, а он отвечает сообщениями, inline-кнопками и reply-клавиатурой — как в Telegram.

| Режим | Где выполняется логика | Когда выбирать |
|---|---|---|
| **Встроенный** (`internal`) | JavaScript на сервере fmb в изолированной песочнице | Быстрый старт, большинство задач: команды, меню, кнопки, викторины, заметки, запросы к API |
| **Внешний** (`external`) | На твоём сервере (Node.js, Python, PHP, Go…) | Нужны библиотеки, база данных, cron, интеграции и полный контроль |

**Что умеет бот:**

- команды `/start`, `/help`, `/save текст` и любые другие;
- реакция на текст, ссылки, фото, видео, голосовые, стикеры, документы;
- inline-кнопки (callback и ссылки) и reply-кнопки внизу экрана;
- редактирование и удаление своих сообщений, ответы на нажатия (`answerCallbackQuery`);
- состояние на каждый чат (`ctx.session`) и общее JSON-хранилище (`ctx.storage`);
- безопасные HTTP-запросы через `fetch` к публичным API;
- внешний режим: webhook + Bot API с токеном `X-Bot-Token`.

---

## Создание бота за 60 секунд

1. Открой **[fmb-oi.ru/bots.html](https://fmb-oi.ru/bots.html)** под своим аккаунтом (или меню сайта → **Боты**).
2. Нажми **«Новый бот»**.
3. Заполни:
   - **Username** — 2–24 символа: буквы (латиница/кириллица), цифры и `_`, начинается с буквы; имя свободно и не служебное;
   - **Аватар** — эмодзи или ссылка на картинку;
   - **Описание** — до 300 символов;
   - **Режим** — «Встроенный» или «Внешний»;
   - **Шаблон** — для встроенного режима доступны 7 стартовых шаблонов.
4. Нажми **«Создать бота»** — откроется вкладка **«Код»**.
5. Вставь свой код (или начни с шаблона), сохрани `Ctrl+S` (или кнопка **«Сохранить»**).
6. Вверху в поле **«Тест»** введи `/start` и нажми **«Запустить»**.
7. Открой вкладку **«Обновления»** — там статус, ошибка или результат; в **«Логах»** — вывод `console.log()`.
8. Нажми **«Открыть чат»** — бот готов к общению 🎉

---

## 🧠 Мини-пример: эхо-бот

```js
// Команда /start с описанием для списка команд
bot.command('start', 'Запустить бота', async (ctx) => {
  await ctx.reply('Привет! Я эхо-бот. Напиши что-нибудь.', {
    reply_markup: bot.inlineKeyboard([
      [bot.button('👋 Поздороваться', 'hello')],
      [bot.urlButton('🌐 Сайт fmb', 'https://fmb-oi.ru')]
    ])
  });
});

// Нажатие inline-кнопки
bot.action('hello', async (ctx) => {
  await ctx.answerCallbackQuery('Привет! 👋');
  await ctx.editMessageText('Привет! Рад тебя видеть 😊');
});

// Обычный текст (на нажатия кнопок событие text не срабатывает)
bot.on('text', async (ctx) => {
  if (ctx.text.startsWith('/')) return;
  await ctx.reply('Ты написал: ' + ctx.text);
});
```

> Важно: **каждый `ctx.*`-метод асинхронный** — вызывай его с `await`. Обработчики объявляй `async (ctx) => { ... }`.

---

## 📚 Содержание

**Быстрый справочник**

- [Шпаргалка по синтаксису](#шпаргалка-по-синтаксису)
- [Правильный синтаксис: главное](#правильный-синтаксис-главное)
- [Основы JavaScript для ботов](#основы-javascript-для-ботов)
- [Примеры кода](#примеры-кода)

**Подробное руководство**

1. [Быстрый старт](#1-быстрый-старт)
2. [Как это работает](#2-как-это-работает)
3. [Встроенный режим: синтаксис кода](#3-встроенный-режим-синтаксис-кода)
4. [Клавиатуры и кнопки](#4-клавиатуры-и-кнопки)
5. [Состояние: ctx.session и ctx.storage](#5-состояние-ctxsession-и-ctxstorage)
6. [fetch, таймеры, утилиты и песочница](#6-fetch-таймеры-утилиты-и-песочница)
7. [Примеры кода](#7-примеры-кода)
8. [Внешний режим: webhook и Bot API](#8-внешний-режим-webhook-и-bot-api)
9. [Лимиты и ограничения](#9-лимиты-и-ограничения)
10. [Ошибки, логи и отладка](#10-ошибки-логи-и-отладка)
11. [Безопасность](#11-безопасность)
12. [Шаблоны ботов](#12-шаблоны-ботов)
13. [Частые вопросы](#13-частые-вопросы)

---

## Шпаргалка по синтаксису

### Обработчики и клавиатуры — `bot.*`

| Метод | Что делает |
|---|---|
| `bot.command(names, [description], handler)` | Команда `/start` или массив `['help', 'info']`; `description` попадает в список команд |
| `bot.hears(pattern, handler)` | Текст сообщения: строка (точное совпадение без регистра), `RegExp` (`ctx.match`), массив |
| `bot.action(pattern, handler)` | Нажатие inline-кнопки: `ctx.callbackQuery.data` (строка — точно, `RegExp` — в `ctx.match`) |
| `bot.on(event или [events], handler)` | События: `callback_query`, `message`, `text`, `photo`, `video`, `media_group`, `voice`, `sticker`, `video_note`, `document` |
| `bot.use(async (ctx, next) => {})` | Middleware перед обработчиками; без `await next()` цепочка останавливается |
| `bot.catch(async (err, ctx) => {})` | Перехват ошибок: апдейт станет `done` с полем `caught` |
| `bot.setMyCommands([{ command, description }])` | Явный список команд (до 100) |
| `bot.inlineKeyboard(rows)` | Inline-клавиатура: `[[bot.button('Текст', 'data')], [bot.urlButton('Сайт', 'https://...')]]` |
| `bot.replyKeyboard(rows, opts)` / `bot.keyboard(...)` | Reply-клавиатура: `[['Кнопка 1', 'Кнопка 2'], ['Кнопка 3']]`; `opts`: `one_time_keyboard`, `resize_keyboard` |
| `bot.button(text, data)` | Inline-кнопка с `callback_data` (до 128 байт) |
| `bot.urlButton(text, url)` | Inline-кнопка-ссылка (`http://` / `https://`) |
| `bot.removeKeyboard()` | Убрать reply-клавиатуру у пользователя |

### Контекст апдейта — `ctx.*`

| Поле / метод | Описание |
|---|---|
| `ctx.fromId`, `ctx.from` | ID и объект автора (`id`, `username`, `avatar`) |
| `ctx.chatId`, `ctx.chat` | ID чата (`{ id, type: 'private' }`) |
| `ctx.text` | Текст сообщения; у callback-нажатий — пустая строка |
| `ctx.command`, `ctx.args`, `ctx.argsText` | Команда без `/`, массив аргументов и строка аргументов |
| `ctx.match` | Результат регулярного выражения в `hears`/`action`, иначе `null` |
| `ctx.message`, `ctx.callbackQuery`, `ctx.update` | Исходные объекты сообщения, нажатия и апдейта |
| `ctx.botId`, `ctx.botUsername`, `ctx.botInfo` | Данные бота |
| `ctx.reply(text, opts?)` / `ctx.send(...)` | Отправить сообщение (до 4096 символов; > 4000 режется на части). `opts`: `{ reply_markup }` или клавиатура |
| `ctx.replyWithPhoto(url, { caption, reply_markup })` | Отправить фото по публичному http(s) URL |
| `ctx.replyWithVideo(url, { caption, reply_markup })` | Отправить видео по публичному http(s) URL |
| `ctx.editMessageText(text, { reply_markup, message_id? })` | Изменить текст сообщения бота (по умолчанию — сообщение нажатой кнопки) |
| `ctx.editMessageReplyMarkup(markup, { message_id? })` | Заменить inline-клавиатуру; `{}` — убрать клавиатуру |
| `ctx.deleteMessage(id?)` | Удалить своё сообщение |
| `ctx.answerCallbackQuery(text \| { text, show_alert })` | Ответ на нажатие inline-кнопки (тост или `alert`), до 200 символов |
| `ctx.session` | Объект состояния чата (сохраняется автоматически) |
| `ctx.storage.get(key)` / `.set(key, value)` / `.delete(key)` | Общее JSON-хранилище бота (до 64 КБ на ключ) |

---

## Правильный синтаксис: главное

- **Код — это JavaScript.** Файлы не нужны: всё пишется во вкладке «Код». Сохраняй `Ctrl+S`; при синтаксической ошибке код не сохранится, а ошибка покажется под редактором.
- **Обработчики объявляй `async (ctx) => { ... }`** и используй `await` для всех методов `ctx.*` и `bot.*`-действий:
  ```js
  // ✅ правильно
  bot.command('start', async (ctx) => {
    await ctx.reply('Привет!');
  });

  // ❌ неправильно: без async/await ответ может не успеть отправиться
  bot.command('start', (ctx) => {
    ctx.reply('Привет!');
  });
  ```
- **Код выполняется заново на каждом апдейте.** Переменные, объявленные через `const`/`let` на верхнем уровне, **не сохраняются** между сообщениями. Для состояния — `ctx.session` (для каждого чата) или `ctx.storage` (общее).
- **Регистрируй обработчики на верхнем уровне**, а не внутри других обработчиков.
- **Имена команд** — только латиница, цифры и `_`, в нижнем регистре, 1–32 символа: `bot.command('help', ...)`. Кириллица в имени команды не поддерживается (описание может быть на русском).
- **Нажатия inline-кнопок не вызывают** `bot.hears`, `bot.command` и `bot.on('text')`. Для них — `bot.action(...)` или `bot.on('callback_query')`.
- **Reply-кнопка отправляет свой текст** как обычное сообщение — лови его через `bot.hears('Текст кнопки', ...)`.
- **Inline-клавиатуру нельзя очистить через `bot.inlineKeyboard([])`** (вернётся `undefined`). Используй `await ctx.editMessageReplyMarkup({})`.
- **`ctx.editMessageText` без `reply_markup` сохраняет старую inline-клавиатуру.** Передай новую или сначала вызови `editMessageReplyMarkup({})`.
- **`callback_data`** — строка до 128 байт. Не клади туда длинный текст; используй короткие коды (`'menu:profile'`, `'quiz:0:1'`).
- **`ctx.session` и `ctx.storage`** должны быть JSON-совместимыми: строки, числа, массивы, объекты, `boolean`, `null`. Никаких функций, `Date`, `undefined`, `Map`/`Set`.
- **`fetch` только для публичных http(s)-адресов**; всегда обрабатывай ошибки через `try/catch` и проверяй `res.ok`.
- **Недоступны** `require`, `import`, `process`, `Buffer`, `eval`, `new Function`. Нет npm-пакетов — только чистый JavaScript и встроенные глобалы песочницы.
- **Таймеры** (`setTimeout`/`setInterval`) работают только внутри обработки одного апдейта и очищаются после её завершения. Для расписаний — внешний режим.
- **Проверяй в «Обновлениях» и «Логах»**: `console.log()` пишет в логи, ошибки — в карточку апдейта.

---

## Основы JavaScript для ботов

Если ты раньше не писал(а) на JavaScript — этого минимума достаточно для большинства ботов.

```js
// Переменные
const name = 'fmb';      // нельзя переприсвоить
let count = 0;           // можно менять
count = count + 1;

// Строки: + и шаблонные литералы
const text = 'Привет, ' + name + '!';
const text2 = `Привет, ${name}! Счёт: ${count}`;

// Массивы и объекты
const items = ['Москва', 'Казань', 'Сочи'];
const user = { id: '123', name: 'Иван' };
items[0];           // 'Москва'
user.name;          // 'Иван'

// Условия
if (count > 10) {
  // ...
} else if (count === 0) {
  // ...
} else {
  // ...
}

// Циклы
for (const item of items) {
  console.log(item);
}
items.forEach((item, index) => console.log(index, item));

// Функции и стрелочные функции
function sum(a, b) { return a + b; }
const double = (x) => x * 2;

// Асинхронность: await ждёт результата
bot.command('start', async (ctx) => {
  const userName = ctx.from.username || 'друг';
  await ctx.reply(`Привет, ${userName}!`);
});

// Объекты-кнопки и массивы рядов
const keyboard = bot.inlineKeyboard([
  [bot.button('Да', 'yes'), bot.button('Нет', 'no')]
]);

// Регулярные выражения
const m = /^item:(\d+)$/.exec('item:42');
if (m) {
  const id = m[1]; // '42'
}

// JSON и try/catch
try {
  const res = await fetch('https://api.example.com/data');
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const data = await res.json();
  await ctx.reply('Ответ: ' + JSON.stringify(data).slice(0, 300));
} catch (err) {
  console.error('Ошибка запроса:', err);
  await ctx.reply('Сервис временно недоступен.');
}
```

Полезные встроенные функции: `parseInt('42', 10)`, `Number(x)`, `String(x)`, `Math.random()`, `Math.floor(x)`, `JSON.stringify(obj)`, `JSON.parse(str)`, `encodeURIComponent(str)`, `String(x).slice(0, 100)`, `String(x).replace(/.../g, '')`.

---

## Примеры кода

Готовые файлы лежат в папке **[`examples/`](examples/)** — их можно копировать целиком в редактор кода бота:

| Файл | Что показывает |
|---|---|
| [`01-echo.js`](examples/01-echo.js) | `bot.command`, `bot.on('text')`, эхо-бот |
| [`02-menu-buttons.js`](examples/02-menu-buttons.js) | Inline-меню, callback-кнопки, `answerCallbackQuery`, `editMessageText`, `editMessageReplyMarkup`, reply-клавиатура, `hears` |
| [`03-counter-session.js`](examples/03-counter-session.js) | Reply-клавиатура и счётчик в `ctx.session` |
| [`04-quiz.js`](examples/04-quiz.js) | Викторина: `bot.action(/regex/)`, `ctx.match`, `show_alert`, очки в сессии |
| [`05-notes-storage.js`](examples/05-notes-storage.js) | Заметки в `ctx.storage`, аргументы команд `ctx.args` / `ctx.argsText` |
| [`06-fetch-and-catch.js`](examples/06-fetch-and-catch.js) | `fetch` к внешнему API, `try/catch`, `bot.catch` |
| [`07-middleware-and-admin.js`](examples/07-middleware-and-admin.js) | `bot.use`, проверка прав по ID, логирование |
| [`08-external-webhook-node.js`](examples/08-external-webhook-node.js) | Внешний бот на Node.js 18+ (без зависимостей) |
| [`09-external-webhook-python.py`](examples/09-external-webhook-python.py) | Внешний бот на Python 3 (стандартная библиотека) |

> ⚠️ Файлы `08-...` и `09-...` — это **не код для вкладки «Код»**, а отдельные серверы для внешнего режима. Запусти их у себя, укажи в настройках бота `webhookUrl` и выбери режим «Внешний».

---

## 1. Быстрый старт

### Шаг 1. Создай бота

1. Войди на сайт под своим аккаунтом и открой **Боты** (через меню навигации или по адресу `https://fmb-oi.ru/bots.html`).
2. Нажми **«Новый бот»**.
3. Заполни поля:
   - **Username** — имя бота, 2–24 символа: латинские или русские буквы, цифры и `_`, начинается с буквы. Имя должно быть свободно среди ботов и пользователей и не входить в список служебных (`admin`, `support`, `fmb`, `bot`, `api`, `messages` и т. п.).
   - **Аватар** — эмодзи, 1–2 символа или ссылка на картинку (до 16 символов; если пусто — `🤖`).
   - **Описание** — до 300 символов, видно в списке диалогов и в карточке бота.
   - **Режим работы**:
     - **Встроенный** — код выполняется на сервере в изолированной песочнице (рекомендуется для старта).
     - **Внешний** — события уходят POST-запросом на ваш `webhookUrl`, отвечать нужно через Bot API.
   - **Стартовый шаблон** (для встроенного режима) — один из 7 готовых примеров.
4. Нажми **«Создать бота»**. Сразу откроется редактор кода, бот появится в списке слева, а также в разделе «Сообщения» у всех пользователей.

### Шаг 2. Напиши код и сохрани

Во вкладке **«Код»** редактируй JavaScript:

- `Ctrl+S` — сохранить (или кнопка **«Сохранить»**).
- `Tab` — вставить два пробела.
- Счётчик символов и индикатор «Сохранено / Есть несохранённые изменения» — под редактором.
- Код до 256 КБ. При синтаксической ошибке сервер не сохранит код и покажет текст ошибки.

### Шаг 3. Проверь кнопкой «Тест»

Вверху панели есть блок **Тест**: введи команду или текст (по умолчанию `/start`) и нажми **«Запустить»** (или Enter). Через 1–2 секунды открой вкладку **«Обновления»** — увидишь статус апдейта (`готово` / `ошибка`), а во вкладке **«Логи»** — сообщения из `console.log()`. Ответ бота появится в чате.

### Шаг 4. Открой чат с ботом

Нажми **«Открыть чат»** в шапке бота (или зайди в **Сообщения** → раздел **Боты**). В чате:

- под сообщениями бота показываются **inline-кнопки**;
- над полем ввода — **reply-клавиатура** (кнопки отправляют свой текст как сообщение);
- нажатие inline-кнопки отправляет `callback_data` в `bot.action(...)`, бот может ответить всплывающим уведомлением/alert и отредактировать сообщение;
- статус в шапке чата: `🤖 Бот · отвечает автоматически`.

Готово! Бот работает.

---

## 2. Как это работает

1. Пользователь пишет боту в личные сообщения (поддерживаются `text`, `link`, `image`, `video`; группы игнорируются, сообщения от других ботов тоже).
2. Сервер сохраняет сообщение и ставит **апдейт** в очередь `fmb_bot_updates` (если бот включён, сообщение не старше 10 минут, не было дубля и не превышены лимиты).
3. Постоянный воркер `fmb-bot-worker` (systemd) забирает апдейты по одному:
   - **встроенный бот** — запускает отдельный процесс-песочницу `sandbox.js`, тот выполняет код бота в `vm`-контексте без доступа к Node.js, БД и приватным сетям. Наружу — только разрешённые функции (`ctx.*`, `bot.*`, `fetch`, `console`, таймеры, storage и т. д.);
   - **внешний бот** — отправляет POST на `webhookUrl` с JSON апдейта и заголовком `X-Bot-Token`.
4. Ответы бота (сообщения, правки, удаления, клавиатуры) сохраняются в `direct_messages` (клавиатура — в поле `botKeyboard`) и подхватываются страницей «Сообщения».
5. Нажатия inline-кнопок идут через `POST /bot_api.php?action=callback`, проверяются по клавиатуре сообщения и ставятся в очередь как `callback_query`.

> Боты — это пользователи сайта с пометкой `isBot: true`: они отображаются в разделе «Боты» в «Сообщениях», но не показываются в обычном списке диалогов и не имеют доступа к управлению ботами.

---

## 3. Встроенный режим: синтаксис кода

### 3.1. Как выполняется код

- Код выполняется **на каждом апдейте заново**: сначала регистрируются обработчики `bot.*` и вспомогательные функции, затем вызывается подходящий обработчик.
- Код оборачивается в `(async () => { ... })()`, поэтому доступен `async/await`, в том числе `await` на верхнем уровне (например, если нужно что-то загрузить до регистрации обработчиков).
- **Переменные верхнего уровня между апдейтами не сохраняются.** Для состояния используй `ctx.session` (на каждый чат) и `ctx.storage` (общее хранилище бота).
- В верхнем уровне только регистрируй обработчики и объявляй функции/константы — не пытайся вызывать `ctx.reply()` вне обработчика (объект `ctx` существует только внутри обработки апдейта).
- Обработчики могут быть `async`; `await` внутри них поддерживается.
- Ограничения времени: синхронный таймаут `vm` — 3 секунды, общий лимит на апдейт — 20 секунд (после чего процесс песочницы принудительно завершается).
- Код проверяется на синтаксис при сохранении. `eval`, `new Function`, `require`, `process`, `Buffer` недоступны.

### 3.2. Регистрация обработчиков

#### `bot.command(names, [description], handler)`

Обрабатывает команды `/start`, `/help` и т. п.

```js
bot.command('start', 'Запустить бота', async (ctx) => {
  await ctx.reply('Привет!');
});

bot.command(['help', 'info'], 'Справка', async (ctx) => {
  await ctx.reply('Напиши /start, чтобы начать.');
});
```

- `names` — строка или массив имён (без `/`, регистр не важен; `@имя_бота` отбрасывается). Допустимы латинские буквы, цифры и `_` (имя команды в нижнем регистре, 1–32 символа); кириллические имена команд не поддерживаются.
- `description` — необязательное описание (до 120 символов), попадает в список команд бота.
- Команда `/start@имя_бота` срабатывает только у этого бота; `/start@другой_бот` — игнорируется.
- Аргументы после команды: `ctx.args` (массив слов) и `ctx.argsText` (строка целиком). Например, для `/save купить хлеб`: `ctx.args = ['купить', 'хлеб']`, `ctx.argsText = 'купить хлеб'`.

#### `bot.hears(pattern, handler)`

Реакция на текст обычного сообщения (а также сообщения-ссылки).

```js
bot.hears('Помощь', async (ctx) => {
  await ctx.reply('Чем помочь?');
});

bot.hears(/^заказ\s+(\d+)$/i, async (ctx) => {
  const orderId = ctx.match[1];
  await ctx.reply('Заказ №' + orderId);
});
```

- Строка — точное совпадение после обрезки пробелов по краям, без учёта регистра.
- `RegExp` — проверяется через `exec`; результат доступен в `ctx.match` (массив), `lastIndex` сбрасывается перед каждым вызовом.
- Массив — подходит любой из элементов (строки/регулярки).
- Нажатия inline-кнопок **не запускают** `bot.hears`, `bot.command` и событие `text`.

#### `bot.action(pattern, handler)`

Реакция на нажатие inline-кнопки. Проверяется `ctx.callbackQuery.data`.

```js
bot.action('yes', async (ctx) => {
  await ctx.answerCallbackQuery('Отлично!');
  await ctx.editMessageText('Вы согласились ✅');
});

bot.action(/^item:(\d+)$/, async (ctx) => {
  const id = ctx.match[1];
  await ctx.answerCallbackQuery('Товар ' + id);
});
```

- Строка — точное совпадение (`callback_data === pattern`, регистр и пробелы важны).
- `RegExp` — результат в `ctx.match`; массив — любой из вариантов.
- Внутри `bot.action` доступны `ctx.callbackQuery.data`, `ctx.callbackQuery.messageId`, `ctx.callbackQuery.from`, а также методы `ctx.answerCallbackQuery`, `ctx.editMessageText`, `ctx.editMessageReplyMarkup`, `ctx.deleteMessage`.

#### `bot.on(event | events, handler)`

События сообщений:

| Событие | Когда срабатывает |
|---|---|
| `callback_query` | нажатие inline-кнопки (то же, что `bot.action`) |
| `message` | любое входящее сообщение (кроме callback-нажатий) |
| `text` | текст или ссылка (`kind` = `text` / `link`) |
| `photo` | изображение (`kind` = `image`) |
| `video` | видео (`kind` = `video`) |
| `media_group` | медиагруппа: `image`/`video` с несколькими вложениями `media` |
| `voice` | голосовое или аудио (`kind` = `voice` / `audio`) |
| `sticker` | стикер |
| `video_note` | видеосообщение (кружок) |
| `document` | документ |
| другое | сработает, если `kind` сообщения совпадает с именем события (например `link`, `audio`) |

```js
bot.on('photo', async (ctx) => {
  await ctx.reply('Классное фото!');
});

bot.on(['voice', 'video_note'], async (ctx) => {
  await ctx.reply('Голосовые и кружки я пока не понимаю 🙈');
});
```

> `bot.on('document')` / `sticker` / `voice` сработают, только если такое сообщение реально доставлено боту. Очередь сообщений принимает `text`, `link`, `image`, `video`; медиагруппы приходят как `image`/`video` с несколькими `media`.

#### `bot.use(middleware)`

Middleware выполняется **до** обработчиков, в порядке регистрации. Сигнатура `(ctx, next)`.

```js
bot.use(async (ctx, next) => {
  console.log('апдейт от', ctx.fromId, 'текст:', ctx.text);
  await next(); // если не вызвать next(), обработка остановится
});

// Пример «админ-проверки»
bot.use(async (ctx, next) => {
  if (ctx.command === 'admin' && ctx.fromId !== '123') {
    return ctx.reply('Нет доступа');
  }
  await next();
});
```

- Если middleware не вызывает `await next()`, дальнейшие middleware и обработчики не выполняются.
- Внутри middleware `ctx.match` равен `null`.

#### `bot.catch(handler)`

Перехват ошибок обработчиков. Сигнатура `(err, ctx)`.

```js
bot.catch(async (err, ctx) => {
  console.error('Ошибка бота:', err);
  try { await ctx.reply('Произошла ошибка, попробуй ещё раз.'); } catch (e) {}
});
```

- Если `bot.catch` обработал ошибку (не бросил исключение), апдейт получает статус `done`, а в результате сохраняется поле `caught` с текстом ошибки.
- Если `catch` не задан или сам бросил ошибку — статус апдейта `error`, текст и стек (до 1500 символов) видны во вкладке «Обновления».
- Ошибка в любом случае пишется в логи.

#### `bot.setMyCommands(list)`

Явный список команд для отображения (если нужно управлять им вручную):

```js
bot.setMyCommands([
  { command: 'start', description: 'Запустить бота' },
  { command: 'help', description: 'Справка' }
]);
```

- До 100 команд; имя — `[a-z0-9_]{1,32}` (без `/`), описание — до 120 символов.
- Если `setMyCommands` не вызывать, список строится автоматически из описаний в `bot.command(...)` (команды без описания не попадают).
- Синхронизация выполняется после каждого апдейта; изменения видны во вкладке «Команды» и в чате.

#### Порядок обработки

1. Все middleware в порядке регистрации.
2. Затем **все подходящие маршруты** (`command`, `hears`, `action`, `on`) в порядке регистрации.
3. Каждый обработчик получает `(ctx, next)`; если он не вызвал `next()`, цепочка останавливается. Если вызвал — выполняются следующие подходящие обработчики.
4. После цепочки (даже при ошибке) сохраняется `ctx.session`, если он изменился, и синхронизируется список команд.

---

### 3.3. Контекст `ctx`

#### Поля

| Поле | Описание |
|---|---|
| `ctx.update` | Исходный апдейт (`update_id`, `message` / `callback_query`, `from`) |
| `ctx.message` | Сообщение: `id`, `fromUserId`, `toUserId`, `kind`, `text`, `media`, `linkUrl`, `timestamp`; у callback — сообщение бота, на котором нажата кнопка |
| `ctx.callbackQuery` | Для callback: `{ id, data, messageId, fromId, from, message }`, иначе `null` |
| `ctx.chat` | `{ id: chatId, type: 'private' }` |
| `ctx.chatId` | ID чата (совпадает с ID пользователя для личных сообщений) |
| `ctx.from` | Автор: `{ id, username, avatar }` |
| `ctx.fromId` | ID автора (строка) |
| `ctx.botId`, `ctx.botUsername`, `ctx.botInfo` | Данные бота (`botInfo` = `{ id, username }`) |
| `ctx.text` | Текст входящего сообщения; у callback-нажатия пустая строка |
| `ctx.command` | Имя команды без `/` (для командных сообщений) |
| `ctx.args`, `ctx.argsText` | Аргументы команды: массив слов и строка |
| `ctx.match` | Результат `RegExp` для `hears`/`action`; иначе `null` |
| `ctx.session` | Объект состояния текущего чата (автосохранение) |
| `ctx.storage` | Глобальное JSON-хранилище бота |

#### Методы

##### `ctx.reply(text, opts?)` / `ctx.send(...)`

Отправляет сообщение в чат. Возвращает последнее отправленное сообщение (с `id`) или `null`.

```js
await ctx.reply('Привет!', { reply_markup: keyboard });
await ctx.reply('Привет!', keyboard); // клавиатуру можно передать сразу
```

- Текст длиннее 4000 символов автоматически режется на части (до 4096 символов каждая), клавиатура ставится на последнюю часть. Каждая часть — отдельное исходящее действие.
- `opts` поддерживает `reply_markup` (объект клавиатуры); прочие поля игнорируются.

##### `ctx.replyWithPhoto(url, opts?)` и `ctx.replyWithVideo(url, opts?)`

Отправляет изображение или видео по публичному http(s) URL.

```js
await ctx.replyWithPhoto('https://example.com/cat.jpg', {
  caption: 'Котик 🐱',
  reply_markup: bot.inlineKeyboard([[bot.button('Ещё', 'more')]])
});
```

- Подпись: `opts.caption` или `opts.text`.
- `opts.reply_markup` поддерживается. Ссылка должна быть доступна получателю (обычно https).

##### `ctx.editMessageText(text, opts?)`

Редактирует текст сообщения **бота**.

```js
await ctx.editMessageText('Новый текст', { reply_markup: newKeyboard });
await ctx.editMessageText('Новый текст', { message_id: someMessageId });
```

- По умолчанию редактируется сообщение, на котором нажата inline-кнопка (в `bot.action`), либо последнее отправленное в этом апдейте.
- `opts.message_id` / `opts.messageId` — явный ID сообщения бота.
- `opts.reply_markup` — новая клавиатура; чтобы убрать inline-клавиатуру, используй `ctx.editMessageReplyMarkup({})`.
- Нельзя редактировать сообщения пользователя или чужие сообщения — вернётся ошибка.

##### `ctx.editMessageReplyMarkup(markup, opts?)`

Заменяет inline-клавиатуру сообщения бота.

```js
await ctx.editMessageReplyMarkup(bot.inlineKeyboard([[bot.button('Готово', 'done')]]));
await ctx.editMessageReplyMarkup({}); // убрать inline-клавиатуру
```

- Цель по умолчанию — сообщение нажатой кнопки или последнее отправленное; можно указать `opts.message_id` / `opts.messageId`.

##### `ctx.deleteMessage(id?)`

Удаляет сообщение бота.

```js
await ctx.deleteMessage();          // последнее отправленное / сообщение нажатой кнопки
await ctx.deleteMessage(messageId); // конкретное сообщение бота
```

##### `ctx.answerCallbackQuery(text | { text, show_alert })`

Ответ на нажатие inline-кнопки. Доступно только в `bot.action` / `bot.on('callback_query')`.

```js
await ctx.answerCallbackQuery('Сохранено!');
await ctx.answerCallbackQuery({ text: 'Это важное предупреждение', show_alert: true });
```

- Текст до 200 символов.
- Без `show_alert` показывается всплывающее уведомление (тост) в чате; с `show_alert: true` — модальное окно `alert`.
- `answerCallbackQuery` не считается исходящим действием в лимите 20.

---

## 4. Клавиатуры и кнопки

### 4.1. Inline-клавиатура

Кнопки под сообщением. Нажатие отправляет `callback_data` в `bot.action` / `bot.on('callback_query')` и **не** отправляет сообщение в чат.

```js
const inline = bot.inlineKeyboard([
  [bot.button('Да', 'yes'), bot.button('Нет', 'no')],
  [bot.urlButton('Открыть сайт', 'https://fmb-oi.ru')]
]);

await ctx.reply('Выбери ответ:', { reply_markup: inline });
```

- `bot.button(text, data)` — кнопка с `callback_data` (если `data` не указан, используется `text`).
- `bot.urlButton(text, url)` — ссылка (http/https), открывается в новой вкладке.
- Можно передавать строки/числа вместо объектов — они станут кнопками с `callback_data`, равным тексту.
- До 12 рядов, до 8 кнопок в ряду, всего до 100 кнопок; текст кнопки — до 64 символов, `callback_data` — до 128 байт.
- Inline-клавиатура привязана к конкретному сообщению бота.

### 4.2. Reply-клавиатура (внизу экрана)

Обычные кнопки над полем ввода в чате. Нажатие **отправляет текст кнопки как сообщение** — лови его в `bot.hears('Текст', ...)`.

```js
const menu = bot.replyKeyboard([
  ['Помощь', 'Настройки'],
  ['Назад']
], { one_time_keyboard: false, resize_keyboard: true });

await ctx.reply('Меню:', menu);
```

- `bot.keyboard(rows, opts)` — псевдоним `bot.replyKeyboard`.
- `opts.one_time_keyboard: true` — клавиатура скрывается после первого нажатия (в интерфейсе сайта кнопка одноразово исчезает после клика).
- `opts.resize_keyboard` — по умолчанию `true`.
- `bot.removeKeyboard()` — убрать reply-клавиатуру:

```js
await ctx.reply('Клавиатура убрана', bot.removeKeyboard());
```

- Reply-клавиатура в интерфейсе сайта берётся из последнего сообщения бота с `keyboard`; `remove_keyboard` её скрывает. Если последнее сообщение бота — только с inline-клавиатурой, reply-клавиатура остаётся от предыдущего сообщения.

### 4.3. Удаление и замена inline-клавиатуры

- `bot.inlineKeyboard([])` возвращает `undefined`, поэтому пустую клавиатуру через него передать нельзя. Для очистки inline-клавиатуры используй `ctx.editMessageReplyMarkup({})` (это отдельное исходящее действие).
- При правке сообщения `ctx.editMessageText(text, { reply_markup: newKb })` старая клавиатура заменяется новой; если `reply_markup` не передать, клавиатура **останется прежней**.
- Если кнопка устарела (её `callback_data` больше нет в текущей клавиатуре сообщения), нажатие вернёт ошибку `409` «Кнопка устарела…».

---

## 5. Состояние: ctx.session и ctx.storage

### `ctx.session` — состояние чата

Обычный JSON-объект, привязанный к паре **(бот, чат)**. Автоматически сохраняется после обработки апдейта, если изменился.

```js
bot.command('start', 'Начать опрос', async (ctx) => {
  ctx.session.step = 'name';
  await ctx.reply('Как тебя зовут?');
});

bot.on('text', async (ctx) => {
  if (ctx.session.step === 'name') {
    ctx.session.name = ctx.text.trim();
    ctx.session.step = 'done';
    await ctx.reply('Приятно познакомиться, ' + ctx.session.name + '!');
  }
});
```

- Не храни в `session` функции, даты, `undefined` — только JSON-совместимые значения (строки, числа, массивы, объекты, `null`/`boolean`).
- Размер — в пределах лимита значения storage (64 КБ).

### `ctx.storage` — общее хранилище бота

Доступно из всех чатов бота. Асинхронные методы:

```js
await ctx.storage.set('key', value);   // сохранить JSON-значение
const value = await ctx.storage.get('key'); // вернёт значение или null
await ctx.storage.delete('key');       // удалить
```

- Ключ: 1–64 символа из `A-Z a-z 0-9 _ . : -` (регулярное выражение `^[A-Za-z0-9_.:-]{1,64}$`).
- Значение — любой JSON до 64 КБ.
- Для личных данных пользователя включай в ключ его ID: `'notes:' + ctx.fromId`.
- `storage` удобно использовать для «базы» заметок, рейтингов, списков пользователей.

---

## 6. fetch, таймеры, утилиты и песочница

### `fetch(url, init?)`

Работает как браузерный `fetch`:

```js
const res = await fetch('https://api.example.com/data?city=' + encodeURIComponent(ctx.argsText), {
  method: 'GET',
  headers: { 'Accept': 'application/json', 'User-Agent': 'fmb-bot' }
});
if (!res.ok) throw new Error('HTTP ' + res.status);
const data = await res.json();
```

- Поддерживаются `method`, `headers` (объект или массив пар), `body` (строка / `URLSearchParams` / `Uint8Array`), `redirect`: `'follow'` (по умолчанию), `'manual'`, `'error'`.
- Ответ: `ok`, `status`, `statusText`, `url`, `redirected`, `headers.get(name)`, `text()`, `json()`, `arrayBuffer()`.
- **Безопасность сети**: только `http://` и `https://`; нельзя использовать логин/пароль в URL; запрещены localhost, приватные сети (10/8, 172.16/12, 192.168/16, 127/8, link-local, CGNAT, multicast и т. п.), IPv6 ULA/link-local/loopback/NAT64, домены `.local`, `.internal`, `.home.arpa`, `.lan` и односоставные имена. Домен резолвится, проверяются **все** адреса, соединение идёт на проверенный IP; редиректы (до 3) проверяются заново.
- Лимиты: до **10** fetch-запросов за один апдейт; тело запроса ≤ 64 КБ; ответ ≤ 2 МБ; таймаут 15 секунд; общий лимит — **600 запросов в минуту на бота**.
- При ошибке сети/блокировки `fetch` бросает `TypeError('fetch failed: ...')` — оборачивай в `try/catch`.

### Другие глобальные объекты

| Объект | Описание |
|---|---|
| `URL`, `URLSearchParams` | Стандартные классы для работы с URL |
| `TextEncoder`, `TextDecoder` | Кодирование/декодирование UTF-8 |
| `atob`, `btoa` | Base64 |
| `crypto.randomUUID()` | UUID v4 |
| `crypto.getRandomValues(arr)` | Криптослучайные байты |
| `setTimeout`, `clearTimeout`, `setInterval`, `clearInterval` | Таймеры внутри обработки апдейта (задержка до 600 000 мс). Очищаются при завершении апдейта — не используй их для отложенных действий «после ответа» |
| `console.log/info/warn/error/debug` | Запись в «Логи» бота (строка до 1800 символов; объекты сериализуются в JSON) |
| `bot`, `ctx` | API бота и контекст апдейта |

### Чего нет в песочнице

- `require`, `import`, `process`, `Buffer`, `module`, `__dirname`, `fs`, `child_process`, `net`, `http` (Node.js API).
- `eval`, `new Function`, `AsyncFunction`, `GeneratorFunction` — генерация кода из строк запрещена на уровне процесса Node.js.
- Нет доступа к базе данных и файлам сервера напрямую — только через `ctx`, `bot`, `fetch` и `storage`.
- Нет npm-пакетов: пиши на чистом JavaScript.

---

## 7. Примеры кода

### 7.1. Эхо-бот с меню

```js
const menu = bot.inlineKeyboard([
  [bot.button('👋 Привет', 'hello'), bot.button('ℹ️ О боте', 'about')],
  [bot.urlButton('🌐 Сайт fmb', 'https://fmb-oi.ru')]
]);

bot.command('start', 'Открыть меню', async (ctx) => {
  await ctx.reply('Выбери пункт меню:', { reply_markup: menu });
});

bot.action('hello', async (ctx) => {
  await ctx.answerCallbackQuery('Привет! 👋');
  await ctx.editMessageText('Привет! Рад тебя видеть 😊', { reply_markup: menu });
});

bot.action('about', async (ctx) => {
  await ctx.answerCallbackQuery('Это демо-бот');
  await ctx.editMessageText('Я бот платформы fmb-oi.ru.', { reply_markup: menu });
});

bot.on('text', async (ctx) => {
  if (ctx.text.startsWith('/')) return;
  await ctx.reply('Ты написал: ' + ctx.text);
});
```

### 7.2. Счётчик с reply-клавиатурой и сессией

```js
const kb = bot.replyKeyboard([
  ['➕ Увеличить', '➖ Уменьшить'],
  ['🔄 Сбросить']
]);

bot.command('start', 'Запустить счётчик', async (ctx) => {
  if (typeof ctx.session.count !== 'number') ctx.session.count = 0;
  await ctx.reply('Счётчик: ' + ctx.session.count, { reply_markup: kb });
});

bot.hears('➕ Увеличить', async (ctx) => {
  ctx.session.count = (Number(ctx.session.count) || 0) + 1;
  await ctx.reply('Счётчик: ' + ctx.session.count, { reply_markup: kb });
});

bot.hears('➖ Уменьшить', async (ctx) => {
  ctx.session.count = (Number(ctx.session.count) || 0) - 1;
  await ctx.reply('Счётчик: ' + ctx.session.count, { reply_markup: kb });
});

bot.hears('🔄 Сбросить', async (ctx) => {
  ctx.session.count = 0;
  await ctx.reply('Сброшено. Счётчик: 0', { reply_markup: kb });
});
```

### 7.3. Пошаговый диалог (визард)

```js
bot.command('order', 'Оформить заказ', async (ctx) => {
  ctx.session.order = { step: 'item' };
  await ctx.reply('Что хотите заказать?');
});

bot.on('text', async (ctx) => {
  const o = ctx.session.order;
  if (!o || ctx.text.startsWith('/')) return;

  if (o.step === 'item') {
    o.item = ctx.text.slice(0, 200);
    o.step = 'address';
    return ctx.reply('Куда доставить?');
  }
  if (o.step === 'address') {
    o.address = ctx.text.slice(0, 300);
    delete ctx.session.order;
    return ctx.reply('Заказ принят:\n' + o.item + '\nАдрес: ' + o.address + '\nСпасибо!');
  }
});

bot.command('cancel', 'Отменить заказ', async (ctx) => {
  delete ctx.session.order;
  await ctx.reply('Оформление отменено.');
});
```

### 7.4. Заметки в storage

```js
function key(ctx) { return 'notes:' + ctx.fromId; }

bot.command('save', 'Сохранить заметку: /save текст', async (ctx) => {
  const text = ctx.argsText.trim();
  if (!text) return ctx.reply('Напиши: /save купить хлеб');
  const notes = (await ctx.storage.get(key(ctx))) || [];
  notes.push({ text: text.slice(0, 1000), at: Date.now() });
  await ctx.storage.set(key(ctx), notes);
  await ctx.reply('Сохранено под номером ' + notes.length);
});

bot.command('list', 'Список заметок', async (ctx) => {
  const notes = (await ctx.storage.get(key(ctx))) || [];
  if (!notes.length) return ctx.reply('Заметок пока нет.');
  await ctx.reply(notes.map((n, i) => (i + 1) + '. ' + n.text).join('\n'));
});
```

### 7.5. Внешний HTTP-запрос + обработка ошибок

```js
bot.command('rate', 'Курс валют: /rate USD', async (ctx) => {
  const code = (ctx.args[0] || 'USD').toUpperCase();
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/RUB', {
      headers: { 'Accept': 'application/json' }
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const rate = data && data.rates && data.rates[code];
    if (!rate) return ctx.reply('Валюта не найдена');
    await ctx.reply('1 ' + code + ' = ' + (1 / rate).toFixed(2) + ' ₽');
  } catch (err) {
    console.error('fetch error:', err);
    await ctx.reply('Не удалось получить курс, попробуй позже.');
  }
});

bot.catch(async (err, ctx) => {
  console.error('Необработанная ошибка:', err);
  if (ctx) { try { await ctx.reply('Ой, что-то пошло не так 😔'); } catch (e) {} }
});
```

### 7.6. Кнопка с всплывающим alert

```js
bot.action('delete', async (ctx) => {
  await ctx.answerCallbackQuery({ text: 'Удалено навсегда!', show_alert: true });
  await ctx.editMessageText('Запись удалена');
  await ctx.editMessageReplyMarkup({});
});
```

---

## 8. Внешний режим: webhook и Bot API

Внешний режим выбирают, когда логика бота живёт на **вашем** сервере (на любом языке: Node.js, Python, PHP, Go…). Платформа сама не запускает код, а пересылает апдейты на `webhookUrl` и даёт Bot API для ответов.

### 8.1. Настройка

1. В настройках бота выбери режим **«Внешний»** и укажи `webhookUrl` — корректный `http://` или `https://` адрес (до 500 символов). Без него сохранение не пройдёт.
2. В панели «Настройки» скопируй **токен бота** (`fmb_bot_...`). Он нужен для заголовка `X-Bot-Token`.
3. Бот включён (`enabled`), иначе апдейты не обрабатываются.

### 8.2. Формат webhook-запроса

Worker делает `POST` на `webhookUrl`:

```http
POST https://example.com/my-bot/webhook HTTP/1.1
Content-Type: application/json
User-Agent: FMB-Bots-Worker/1.0
X-Bot-Token: fmb_bot_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

Тело (сообщение):

```json
{
  "update_id": "message:1798803331883-0.wgugfcycqf9",
  "message": {
    "id": "1798803331883-0.wgugfcycqf9",
    "fromUserId": "1798803018-6b378e4aa725b2.81674989",
    "toUserId": "bot_515fba422a88",
    "kind": "text",
    "text": "/start",
    "media": [],
    "timestamp": 1798803331883
  }
}
```

Тело (нажатие inline-кнопки):

```json
{
  "update_id": "callback:cbq_...",
  "message": { "...": "сообщение бота с кнопкой" },
  "callback_query": {
    "id": "cbq_...",
    "from": { "id": "123", "username": "user", "avatar": "U" },
    "message": { "...": "сообщение бота" },
    "data": "press"
  }
}
```

- **Проверяй `X-Bot-Token`** на своём сервере — он совпадает с токеном бота.
- Ответ должен быть с кодом **2xx** (тело — до 500 символов попадает в `result.response`). Таймаут — **10 секунд**.
- Если ответ не 2xx или сеть недоступна: ошибка сохраняется в апдейте (`error`), а повторная попытка делается для сетевых ошибок, `408`, `429`, `5xx` — всего до **3 попыток** (поле «попыток» в «Обновлениях»). Для `400/401/403/404` повторов нет.
- `chat_id` для ответа — это ID пользователя fmb, который взаимодействует с ботом: для сообщения бери `message.fromUserId`, для нажатия кнопки — `callback_query.from.id`.

### 8.3. Внешний Bot API

Базовый URL: **`https://fmb-oi.ru/bot_api.php`**  
Заголовок: **`X-Bot-Token: fmb_bot_...`** (токен конкретного бота)  
Формат: JSON-тело, `action` можно указать в query (`?action=sendMessage`) или в JSON (`"action": "sendMessage"`).  
Ответ всегда обёрнут:

```json
{ "ok": true, "result": { } }
```

или

```json
{ "ok": false, "error": "Текст ошибки" }
```

Лимит: **600 запросов в минуту на бота**. Неверный токен → `401`, отключённый бот → `403` (кроме `getMe`), не-POST для действий кроме `getMe` → `405`.

| action | Метод | Параметры | `result` |
|---|---|---|---|
| `getMe` | GET/POST | — | `{ id, is_bot: true, username, description, avatar, mode, enabled }` |
| `sendMessage` | POST | `chat_id`, `text?`, `reply_markup?`, `media?`, `kind?`, `linkUrl?` | объект сообщения + `message_id` |
| `editMessageText` | POST | `message_id`, `text`, `reply_markup?`, `chat_id?` | обновлённое сообщение |
| `editMessageReplyMarkup` | POST | `message_id`, `reply_markup` (обязателен; `{}` убирает), `chat_id?` | обновлённое сообщение |
| `deleteMessage` | POST | `message_id`, `chat_id?` | `true` |
| `answerCallbackQuery` | POST | `callback_query_id`, `text?`, `show_alert?` | `true` |

Пояснения:

- `chat_id` — ID пользователя fmb (строка). `sendMessage` работает только с зарегистрированным пользователем (не с ботом).
- `text` в `sendMessage` — до 4096 символов; можно передать только `media` без текста. `media` — массив до 10 вложений вида `[{ "type": "image", "url": "https://..." }]` (или `video`); `kind` можно задать `image`/`video`/`text`, иначе определяется по `media`.
- `reply_markup` — объект как у встроенных ботов: `{ "inline_keyboard": [[{ "text": "Кнопка", "callback_data": "x" }]] }` или `{ "keyboard": [[{ "text": "Текст" }]], "resize_keyboard": true, "one_time_keyboard": false }`; для удаления reply-клавиатуры — `{ "remove_keyboard": true }`. Можно передавать JSON-строкой.
- `editMessageText` / `editMessageReplyMarkup` / `deleteMessage` работают только с сообщениями **этого бота**; при указании `chat_id` сообщение должно принадлежать этому чату.
- `answerCallbackQuery.callback_query_id` — значение `callback_query.id` из вебхука (например `cbq_...`). Текст до 200 символов, `show_alert: true` — модальное окно.
- Лимит отправки в один чат: **30 сообщений за 10 секунд**.
- Внешний API также можно использовать из встроенного бота (но внутри песочницы проще `ctx.*`).

### 8.4. Пример ответа из webhook на Node.js (Express)

```js
const express = require('express');
const app = express();
app.use(express.json());

const TOKEN = process.env.BOT_TOKEN; // fmb_bot_...
const API = 'https://fmb-oi.ru/bot_api.php';

async function callApi(action, payload) {
  const r = await fetch(`${API}?action=${action}`, {
    method: 'POST',
    headers: { 'X-Bot-Token': TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await r.json();
  if (!data.ok) throw new Error(data.error || 'Bot API error');
  return data.result;
}

app.post('/webhook', async (req, res) => {
  if (req.headers['x-bot-token'] !== TOKEN) return res.status(403).end();
  const upd = req.body || {};
  res.status(200).json({ ok: true }); // отвечаем платформе сразу

  try {
    if (upd.message) {
      const chatId = upd.message.fromUserId;
      const text = String(upd.message.text || '');
      if (text === '/start') {
        await callApi('sendMessage', {
          chat_id: chatId,
          text: 'Привет из внешнего бота!',
          reply_markup: {
            inline_keyboard: [[{ text: 'Нажми меня', callback_data: 'press' }]]
          }
        });
      }
    } else if (upd.callback_query) {
      const cb = upd.callback_query;
      await callApi('answerCallbackQuery', { callback_query_id: cb.id, text: 'Нажато!' });
      if (cb.data === 'press') {
        await callApi('editMessageText', {
          message_id: cb.message.id,
          text: 'Кнопка нажата ✅',
          reply_markup: { inline_keyboard: [] }
        });
      }
    }
  } catch (e) {
    console.error('bot error:', e);
  }
});

app.listen(3000);
```

### 8.5. Пример на Python (Flask)

```python
import os, requests
from flask import Flask, request

app = Flask(__name__)
TOKEN = os.environ["BOT_TOKEN"]
API = "https://fmb-oi.ru/bot_api.php"

def call_api(action, **payload):
    r = requests.post(API, params={"action": action}, json=payload,
                      headers={"X-Bot-Token": TOKEN}, timeout=10)
    data = r.json()
    if not data.get("ok"):
        raise RuntimeError(data.get("error", "Bot API error"))
    return data["result"]

@app.post("/webhook")
def webhook():
    if request.headers.get("X-Bot-Token") != TOKEN:
        return "forbidden", 403
    upd = request.get_json(silent=True) or {}
    msg = upd.get("message")
    if msg and msg.get("text") == "/start":
        call_api("sendMessage", chat_id=msg["fromUserId"], text="Привет из Python-бота!")
    return {"ok": True}
```

---

## 9. Лимиты и ограничения

| Что | Лимит |
|---|---|
| Username бота | 2–24 символа, `[a-zа-яё][a-zа-яё0-9_]{1,23}` (регистр не важен), уникален среди ботов и пользователей |
| Описание бота | 300 символов |
| Аватар | 16 символов (эмодзи/текст/URL), пусто → `🤖` |
| Кодовый редактор | 256 КБ (262 144 байта) |
| Ботов на аккаунт | 20 |
| Создание ботов | 10 за 10 минут на владельца |
| Текст сообщения | 4096 символов; `ctx.reply` режет текст > 4000 на части |
| Исходящие действия за апдейт | 20 (отправка/правка/удаление сообщений; `answerCallbackQuery` не считается) |
| Очередь апдейтов | 300 на бота, 25 на один чат |
| Сообщения пользователя боту | 60 в минуту на пару пользователь+бот |
| Сообщения бота в чат | 30 за 10 секунд |
| Время выполнения кода | 20 секунд на апдейт; синхронный таймаут `vm` — 3 секунды |
| `fetch` | 10 запросов за апдейт, тело запроса ≤ 64 КБ, ответ ≤ 2 МБ, таймаут 15 с, до 3 редиректов, 600 запросов/мин на бота |
| `ctx.storage` | ключ 1–64 символа `[A-Za-z0-9_.:-]`, значение ≤ 64 КБ |
| Команды | до 100, имя `[a-z0-9_]{1,32}`, описание ≤ 120 символов |
| Клавиатуры | 12 рядов, 8 кнопок в ряду, 100 кнопок всего, текст ≤ 64 символов, `callback_data` ≤ 128 байт |
| `answerCallbackQuery` | текст ≤ 200 символов |
| Webhook | таймаут 10 секунд, ответ 2xx, повторы до 3 попыток (сеть, 408, 429, 5xx) |
| Внешний Bot API | 600 запросов в минуту на бота |
| API владельца (`bots.html`) | 240 запросов в минуту; тест — 12 за 10 с на бота; нажатия кнопок — 40 за 10 с |

---

## 10. Ошибки, логи и отладка

### Вкладка «Обновления»

- Карточки статистики: **В очереди**, **В работе**, **Выполнено**, **Ошибки**, **Сообщений от бота**.
- Список апдейтов: тип (Сообщение / Кнопка / Тест), статус, ID, чат, пользователь, число попыток, время.
- Раскрой **«Детали апдейта»**, чтобы увидеть:
  - `payloadPreview` — JSON входящего события (до 1500 символов);
  - ответ на нажатие кнопки (`answerCallbackQuery`);
  - **Ошибка** — текст и стек (до 1500 символов), карточка ошибки раскрыта автоматически;
  - **Результат** — что сделал бот: `messages` (ID отправленных), `edits`, `deletes`, `answer`, `alert`, `caught`, а для внешнего режима — `{ webhook: статус, response: тело ответа }`.
- Обновления подтягиваются автоматически каждые 4 секунды, пока вкладка открыта.

### Вкладка «Логи»

- Сюда пишут `console.log/info/warn/error/debug(...)` из кода бота, а также служебные записи: создание бота, сохранение кода, перевыпуск токена, ошибки таймеров.
- Можно фильтровать по уровню (`info`, `warn`, `error`, `debug`), очистить логи кнопкой **«Очистить»**.
- Логи хранятся в БД (`fmb_bot_logs`) и удаляются вместе с ботом.

### Типичные ошибки

| Ошибка / симптом | Причина и решение |
|---|---|
| `Ошибка синтаксиса: ...` при сохранении | Опечатка в JS. Исправь по тексту ошибки (строка/символ указаны в выводе Node.js). |
| Апдейт в статусе `error`, `fetch failed: ...` | Сеть заблокирована правилами безопасности (приватный адрес, localhost, `.local`) или внешний сервис недоступен/вернул ошибку. Проверь URL и обработай ошибку в `try/catch`. |
| `Слишком много fetch-запросов за один апдейт (максимум 10)` | Уменьши число запросов или объедини их. |
| `Слишком много исходящих действий за один апдейт (максимум 20)` | Слишком длинный текст разбился на много частей или цикл рассылает много сообщений. |
| `Превышено время выполнения (20 с)` | Код завис (например, бесконечный цикл или слишком долгие запросы). Сократи время работы. |
| `Не удалось сохранить session` / ошибка storage | Значение не JSON-совместимо (например, `undefined`, функция, циклический объект) или превышен размер. |
| Команды не появились во вкладке «Команды» | Запусти тест или напиши боту: список синхронизируется после первого апдейта. Проверь, что у `bot.command` задано описание. |
| Бот не отвечает в чате | Проверь: бот включён; сообщение отправлено в личном чате (не в группе), тип `text`/`link`/`image`/`video`; код сохранён; смотри «Обновления» и «Логи». |
| `409 Кнопка устарела...` | Кнопки с таким `callback_data` больше нет в клавиатуре сообщения (сообщение отредактировано/клавиатура заменена). |
| В панели старые данные | Обнови страницу (`Ctrl+F5`). Service worker теперь не кэширует `/bot_api.php` (версия кэша v82). |
| `429 Слишком часто...` | Сработал лимит (тест, нажатия, API, сообщения). Подожди несколько секунд/минут. |

### Отладка по шагам

1. Вставляй `console.log('шаг 1', ctx.text, ctx.session)` — смотри «Логи».
2. Используй кнопку **«Тест»** с разными командами (`/start`, `/help`, текст, `/save привет`) — не нужно открывать чат.
3. Для callback-кнопок нажимай кнопки в чате и смотри «Обновления» (тип «Кнопка»).
4. Если ошибка внутри `try/catch` — логируй `console.error(err)`; для неперехваченных ошибок смотри текст в карточке «Обновления».
5. После больших правок кода сохраняй и запускай тест заново: каждый апдейт запускает свежий процесс с актуальным кодом из БД.

---

## 11. Безопасность

- **Токен бота** (`fmb_bot_...`) — секрет. Он не попадает в общий state сайта и не показывается другим пользователям; в панели скрыт по умолчанию (кнопка «Показать»). Перевыпуск токена мгновенно ломает старый токен.
- **Владелец** определяется по `X-FMB-Token` (сессия сайта). Управлять ботом может только владелец (и администратор сайта). Панель `bots.html` передаёт токен сессии в каждом запросе.
- **Внешний Bot API** требует `X-Bot-Token`; чужой бот не сможет отправить сообщение от твоего имени. Для webhook проверяй `X-Bot-Token` у себя — иначе любой сможет подделать запрос.
- **Песочница встроенного режима**:
  - каждый апдейт — отдельный дочерний процесс Node.js с `--disallow-code-generation-from-strings`;
  - `vm`-контекст без Node.js API и с `codeGeneration: { strings: false, wasm: false }`;
  - нет `require`/`import`/`process`/`Buffer`/`eval`/`Function`;
  - жёсткий лимит времени 20 секунд, синхронный лимит 3 секунды;
  - сеть — только через проверенный `fetch` (SSRF-защита: блокировка приватных/локальных адресов, проверка всех A/AAAA, привязка к проверенному IP, лимиты размера и времени);
  - запросы к БД — только через разрешённые операции бриджа, привязанные к боту и чату из задания.
- **XSS**: панель экранирует все данные (username, описание, логи, payload, ответы) перед вставкой в HTML; inline-кнопки с `url` открываются с `rel="noopener noreferrer"`.
- **Персональные данные**: не проси у пользователей пароли/платёжные данные; помни, что `ctx.storage` и `ctx.session` хранятся на сервере платформы.

---

## 12. Шаблоны ботов

При создании встроенного бота доступны 7 шаблонов (их можно менять после создания):

| Шаблон | Чему учит |
|---|---|
| 💬 **Эхо-бот** | `bot.command`, `bot.on('text')`, базовый ответ |
| 📋 **Меню с кнопками** | `bot.inlineKeyboard`, `bot.button`, `bot.urlButton`, `bot.action`, `ctx.answerCallbackQuery`, `ctx.editMessageText` |
| 🔢 **Счётчик** | Reply-клавиатура `bot.replyKeyboard`, `bot.hears`, хранение значения в `ctx.session` |
| 🧠 **Викторина** | Inline-кнопки с параметрами, `ctx.match` в `bot.action(/regex/)`, подсчёт очков в сессии, `show_alert` |
| 🧮 **Калькулятор** | Inline-клавиатура-калькулятор, парсер выражений без `eval`, редактирование сообщения на месте |
| 📝 **Заметки** | `ctx.argsText`, `ctx.storage.get/set`, персональные ключи `notes:<id>` |
| 🎲 **Рандомайзер** | Аргументы команд `ctx.args`, случайные числа |

---

## 13. Частые вопросы

**Можно ли изменить бота после создания?**  
Да: вкладка «Настройки» — username, аватар, описание, режим, webhookUrl, вкл/выкл. Вкладка «Код» — логика. Изменения применяются со следующего апдейта; username и аватар сразу обновляются в списке диалогов.

**Бот появится у всех пользователей?**  
Да, включённые и выключенные боты видны в разделе «Боты» в «Сообщениях» (пока бот не удалён). Выключенный бот просто не принимает новые сообщения.

**Чем отличаются inline-кнопки от reply-кнопок?**  
Inline-кнопки живут под конкретным сообщением и отправляют `callback_data` в `bot.action`; сообщение в чат не уходит. Reply-кнопки находятся над полем ввода, при нажатии отправляется текст кнопки как обычное сообщение — его ловит `bot.hears`.

**Почему после редактирования сообщения кнопки пропали/изменились?**  
`ctx.editMessageText(text, { reply_markup })` заменяет разметку. Если не передать `reply_markup`, старая inline-клавиатура сохранится. Для удаления клавиатуры используй `ctx.editMessageReplyMarkup({})`.

**Как отправить фото или видео?**  
`await ctx.replyWithPhoto('https://.../pic.jpg', { caption: 'Подпись' })` или `ctx.replyWithVideo('https://.../video.mp4')`. Для внешнего бота — `sendMessage` с `media: [{ type: 'image', url: '...' }]`.

**Можно ли использовать базу данных или файлы сервера?**  
Нет, встроенный код изолирован. Для внешних данных используй `fetch` (только публичные http/https) или `ctx.storage`. Если нужна полноценная БД — используй внешний режим и свой сервер.

**Как сделать рассылку по расписанию?**  
В встроенном режиме таймеры живут только внутри обработки одного апдейта и очищаются после него. Для расписаний используй внешний режим (cron на своём сервере + Bot API) или запускай действие командой/кнопкой.

**Почему бот не видит моё сообщение в группе?**  
Боты работают только в личных сообщениях; сообщения из групп и от других ботов в очередь не попадают.

**Что будет при удалении бота?**  
Удаляются бот, его код, токен, логи, обновления, состояние (`session`/`storage`), вся переписка с ботом и пользователь-бот из списка. Действие необратимо.

**Где хранится токен и безопасно ли его показывать?**  
Токен хранится в БД на сервере и выдаётся только владельцу по сессии сайта. Не пересылай его третьим лицам; при утечке нажми «Перевыпустить» в настройках.

---

<p align="center">
  <sub>FMB Bots README · <a href="../README.md">витрина проекта</a> · <a href="../docs/README.md">вся документация</a> · <a href="https://fmb-oi.ru/bots.html">открыть конструктор ботов</a></sub>
</p>
