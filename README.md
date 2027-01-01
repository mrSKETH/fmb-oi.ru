<div align="center">
  <a href="https://fmb-oi.ru">
    <img src="assets/banner.svg" alt="fmb-oi.ru — социальная сеть для своих" width="100%">
  </a>
</div>

<p align="center">
  <a href="https://fmb-oi.ru"><img src="https://img.shields.io/badge/website-fmb--oi.ru-b77eff?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Сайт"></a>
  <a href="https://fmb-oi.ru"><img src="https://img.shields.io/badge/status-online-3ddc84?style=for-the-badge&logo=statuspage&logoColor=white" alt="Статус"></a>
  <a href="https://github.com/mrSKETH/fmb-oi.ru/releases"><img src="https://img.shields.io/github/v/release/mrSKETH/fmb-oi.ru?style=for-the-badge&logo=github&label=release&color=3ddc84" alt="Релиз"></a>
  <a href="https://github.com/mrSKETH/fmb-oi.ru/commits/main"><img src="https://img.shields.io/github/last-commit/mrSKETH/fmb-oi.ru?style=for-the-badge&logo=git&label=last%20update&color=b77eff" alt="Последнее обновление"></a>
  <a href="docs/entertainment.md"><img src="https://img.shields.io/badge/platform-Web%20%7C%20Android%20%7C%20PWA-7c3aed?style=for-the-badge&logo=android&logoColor=white" alt="Платформы"></a>
  <a href="LICENSE.md"><img src="https://img.shields.io/badge/source-closed%20%E2%80%A2%20docs%20open-ffb347?style=for-the-badge&logo=gitbook&logoColor=black" alt="Код закрыт, документация открыта"></a>
  <a href="https://t.me/fmbOiOfficial"><img src="https://img.shields.io/badge/Telegram-@fmbOiOfficial-2CA5E0?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram"></a>
  <a href="LICENSE.md"><img src="https://img.shields.io/badge/license-proprietary-8b5cf6?style=for-the-badge&logo=creativecommons&logoColor=white" alt="Лицензия"></a>
</p>

<p align="center">
  <b>fmb-oi.ru</b> — социальная сеть для своих: лента и посты, личные чаты и группы, сообщества,<br>
  конструктор ботов, маркет скинов и кейсов, Minecraft-сервер, мини-игры и Android-приложение.
</p>

<p align="center">
  <a href="https://fmb-oi.ru">🌐 Сайт</a> ·
  <a href="docs/README.md">📖 Документация</a> ·
  <a href="bots/README.md">🤖 README для ботов</a> ·
  <a href="NEWS.md">📰 Новости</a> ·
  <a href="CHANGELOG.md">🧾 Changelog</a> ·
  <a href="ROADMAP.md">🗺 Roadmap</a> ·
  <a href="KNOWN_ISSUES.md">🐞 Баги</a> ·
  <a href="https://t.me/fmbOiOfficial">💬 Telegram</a>
</p>

> [!IMPORTANT]
> **Исходный код сайта закрыт.** Этот репозиторий — публичная витрина проекта: новости, история изменений, известные баги, планы и подробные инструкции по всему функционалу. Здесь нет и не будет исходников `fmb-oi.ru`.

---

## ✨ Что такое fmb?

**fmb** — компактная, но насыщенная социальная сеть, сделанная «для своих». В одном месте собрано всё, что нужно для общения и развлечений:

| Раздел | Что внутри |
|---|---|
| 📰 **Лента** | Посты до 5000 символов, фото и видео, лайки, комментарии, репосты, хештеги, рекомендации, подписки, топ авторов и хештегов |
| 💬 **Сообщения** | Личные чаты и группы, ответы, пересылка, реакции, стикеры и стикерпаки, голосовые, видеосообщения, файлы, статусы прочтения, «Избранное» |
| 🤖 **Боты** | Конструктор ботов: JS-код в песочнице, inline/reply-клавиатуры, callback-кнопки, 7 шаблонов, логи, тесты, внешний webhook и Bot API |
| 👥 **Сообщества** | Публичные и приватные клубы, посты внутри, подписки, заявки на вступление, роли и настройки |
| 🛒 **Маркет и поинты** | Поинты за активность, каталог скинов, инвентарь, рынок игроков, кейсы с шансами, подписки Premium и VIP |
| 📁 **Файлы** | Общие файлы сайта: публичные и приватные (по списку пользователей), ссылки, закреплённые файлы |
| ⛏️ **Minecraft** | Ванильный сервер **WiVine**: IP, статус онлайн, список игроков и правила |
| 🕹️ **Развлечения** | Тетрис (одиночный и мультиплеер), музыкальный раздел FMBpoti, кейсы |
| 📱 **Приложение** | Нативное Android-приложение **fmb 2.8.1** и установка сайта как PWA на iPhone |
| 🛟 **Поддержка** | Обращения в поддержку с диалогом и статусами, донаты на развитие проекта |

### 🗺 Карта проекта

```mermaid
flowchart LR
  FMB["fmb-oi.ru"] --> FEED["Лента и посты"]
  FMB --> MSG["Сообщения"]
  MSG --> DM["Личные чаты"]
  MSG --> GRP["Группы"]
  MSG --> BOTS["Боты"]
  BOTS --> BOTJS["JS-песочница"]
  BOTS --> BOTAPI["Webhook и Bot API"]
  FMB --> COM["Сообщества"]
  FMB --> MARKET["Маркет и поинты"]
  FMB --> FILES["Файлы"]
  FMB --> GAMES["Minecraft / Тетрис / FMBpoti"]
  FMB --> SUPPORT["Поддержка и донаты"]
  FMB --> APPS["Android APK / PWA"]
```

---

## 🖼 Скриншоты

<p align="center">
  <a href="assets/screenshots/bots-panel.png"><img src="assets/screenshots/bots-panel.png" alt="Конструктор ботов fmb" width="300"></a>
  &nbsp;
  <a href="assets/screenshots/bot-chat.png"><img src="assets/screenshots/bot-chat.png" alt="Чат с ботом: inline-кнопки" width="300"></a>
  &nbsp;
  <a href="assets/screenshots/navigation.png"><img src="assets/screenshots/navigation.png" alt="Навигация по разделам fmb" width="300"></a>
</p>

<p align="center">
  <sub>Нажми на скриншот, чтобы открыть полностью · конструктор ботов · чат с ботом · все разделы сайта</sub>
</p>

---

## 📰 Что нового

### 01.01.2027 — платформа ботов 🤖
Запущен полноценный конструктор ботов на `fmb-oi.ru/bots.html`:
- встроенный режим — JavaScript в изолированной песочнице, без доступа к серверу и приватным сетям;
- 7 готовых шаблонов: эхо-бот, меню, счётчик, викторина, калькулятор, заметки, рандомайзер;
- inline-кнопки и reply-клавиатуры прямо в чате, callback-нажатия с редактированием сообщений;
- внешний режим: webhook + Bot API (`X-Bot-Token`) для ботов на своём сервере;
- в панели: редактор кода, тест, команды, логи, обновления, настройки, токен и документация.

→ Подробнее: [NEWS.md](NEWS.md) · [README для разработчиков ботов](bots/README.md)

### 26.11.2026 — пятая волна 🚀
- репосты постов со счётчиком и списком репостнувших;
- умные рекомендации на основе лайков и прочитанного;
- отдельная страница навигации на телефоне, полноэкранный просмотр фото с зумом.

→ Все изменения: [CHANGELOG.md](CHANGELOG.md)

---

## 🤖 Хочешь создать своего бота?

Для разработчиков ботов есть **отдельный большой README**: **[bots/README.md](bots/README.md)**.

В нём:
- 🚀 пошаговое создание бота за 60 секунд;
- 📖 полный справочник синтаксиса `bot.*` и `ctx.*` + шпаргалка;
- 🧩 9 готовых примеров в [`bots/examples/`](bots/examples/) (эхо, меню, счётчик, викторина, заметки, fetch, middleware, webhook на Node.js и Python);
- 🌐 внешний режим: webhook и Bot API;
- ⚠️ лимиты, ошибки, логи, безопасность и FAQ.

```js
bot.command('start', 'Запустить бота', async (ctx) => {
  await ctx.reply('Привет! Я бот.', {
    reply_markup: bot.inlineKeyboard([[bot.button('Меню', 'menu')]])
  });
});
```

<p>
  <a href="bots/README.md"><img src="https://img.shields.io/badge/📖_открыть-README_для_ботов-b77eff?style=for-the-badge" alt="README для ботов"></a>
  <a href="bots/examples/"><img src="https://img.shields.io/badge/🧩_примеры-9_файлов-3ddc84?style=for-the-badge" alt="Примеры ботов"></a>
  <a href="https://fmb-oi.ru/bots.html"><img src="https://img.shields.io/badge/🚀_создать_бота-fmb--oi.ru%2Fbots.html-7c3aed?style=for-the-badge" alt="Создать бота"></a>
</p>

---

## 🚀 Быстрый старт

1. **Открой сайт** — [fmb-oi.ru](https://fmb-oi.ru).
2. **Создай аккаунт** (или войди). Пароль — от 6 символов. При первом входе подтверди согласие с правилами и политикой конфиденциальности.
3. **Настрой профиль** — аватар, цвет рамки (для Premium/VIP/админов), био; при желании подтверди email.
4. **Пиши посты и общайся** — лента, комментарии, лайки, репосты, личные сообщения и группы.
5. **Зарабатывай поинты** — за посты, комментарии, лайки и время на сайте; трать в маркете на скины, кейсы, Premium и VIP.
6. **Попробуй ботов** — создай своего бота в разделе **«Боты»** или напиши уже существующим в «Сообщениях».
7. **Установи приложение** — APK для Android на странице [fmb-oi.ru/app.html](https://fmb-oi.ru/app.html) или PWA на iPhone.

Пошаговая инструкция со всеми деталями: **[docs/getting-started.md](docs/getting-started.md)**

---

## 📖 Документация

Полный гид по функционалу сайта — в папке [`docs/`](docs/README.md):

| Документ | О чём |
|---|---|
| [🚀 Начало работы](docs/getting-started.md) | Регистрация, вход, профиль, ID, безопасность аккаунта |
| [📰 Лента и посты](docs/feed.md) | Посты, медиа, комментарии, лайки, репосты, хештеги, рекомендации |
| [💬 Сообщения](docs/messages.md) | Личные чаты, группы, стикеры, голосовые, реакции, «Избранное» |
| [🤖 Боты](bots/README.md) | Отдельный README разработчика ботов: создание, синтаксис кода, клавиатуры, примеры, Bot API, лимиты |
| [👥 Сообщества](docs/communities.md) | Клубы, посты, подписки, заявки, роли |
| [🛒 Маркет и поинты](docs/market.md) | Поинты, скины, инвентарь, рынок, кейсы, Premium и VIP |
| [👤 Профиль и настройки](docs/profile-settings.md) | Профиль, подписки, уведомления, меню, приватность, пароль |
| [📁 Файлы и поиск](docs/files-search.md) | Общие файлы, ссылки, поиск людей, постов и хештегов |
| [🎮 Развлечения и приложения](docs/entertainment.md) | Minecraft, Тетрис, FMBpoti, Android-приложение, PWA |
| [🛟 Поддержка и донаты](docs/support-donate.md) | Обращения, статусы, донаты, Telegram |
| [❓ FAQ](docs/faq.md) | Частые вопросы и ответы |

---

## 🗂 Что внутри репозитория

```text
fmb-oi.ru/
├── README.md              витрина проекта: баннер, разделы, скриншоты, быстрый старт
├── NEWS.md                новости и анонсы
├── CHANGELOG.md           вся история изменений по датам
├── ROADMAP.md             планы: сейчас · дальше · идеи
├── KNOWN_ISSUES.md        известные баги и ограничения
├── SUPPORT.md             куда обращаться по разным вопросам
├── SECURITY.md            ответственное раскрытие уязвимостей
├── CONTRIBUTING.md        как помочь проекту (без кода сайта)
├── CODE_OF_CONDUCT.md     правила общения
├── LICENSE.md             закрытый исходный код и правовая информация
├── .github/
│   ├── ISSUE_TEMPLATE/    формы «баг», «идея», «вопрос» + ссылки на поддержку
│   ├── pull_request_template.md
│   └── FUNDING.yml        ссылка на донаты
├── assets/
│   ├── banner.svg         шапка README
│   ├── logo.svg           логотип проекта
│   ├── social-preview.png превью для соцсетей
│   └── screenshots/       реальные скриншоты сайта
├── bots/
│   ├── README.md          отдельный README разработчика ботов: создание, синтаксис, Bot API
│   ├── assets/
│   │   └── banner.svg     шапка README ботов
│   └── examples/          9 готовых примеров кода (7 для встроенного режима + 2 внешних)
└── docs/
    ├── README.md          индекс документации и быстрая навигация
    ├── getting-started.md
    ├── feed.md
    ├── messages.md
    ├── bots.md            ссылка-перенаправление на bots/README.md
    ├── communities.md
    ├── market.md
    ├── profile-settings.md
    ├── files-search.md
    ├── entertainment.md
    ├── support-donate.md
    └── faq.md
```

---

## 🗺 Дорожная карта

Коротко о планах (полностью — в [ROADMAP.md](ROADMAP.md)):

- **Сейчас:** стабильность, развитие платформы ботов, документация и обратная связь.
- **Дальше:** новые возможности ботов (расширенные события, медиа-ответы, каталог ботов), улучшение мобильного веба и PWA, поиск по сообщениям.
- **Идеи:** папки чатов, опросы в постах, темы оформления, веб-пуши, расширенная статистика сообществ.

> Планы могут меняться — приоритет всегда у стабильности, безопасности и удобства.

---

## 🐞 Баги и предложения

Нашли ошибку или есть идея? Мы рады обратной связи!

- 🐛 **[Сообщить о баге](https://github.com/mrSKETH/fmb-oi.ru/issues/new?template=bug_report.yml)** — опиши шаги, устройство и ожидаемое поведение.
- 💡 **[Предложить идею](https://github.com/mrSKETH/fmb-oi.ru/issues/new?template=feature_request.yml)** — расскажи, что улучшить.
- ❓ **[Задать вопрос](https://github.com/mrSKETH/fmb-oi.ru/issues/new?template=question.yml)** — по функционалу сайта.
- 🛟 **Проблемы с аккаунтом, доступом или модерацией** — только через [поддержку на сайте](https://fmb-oi.ru/support.html) или [Telegram](https://t.me/fmbOiOfficial).
- 🔐 **Уязвимости** — не публикуй детали в открытых Issues, напиши приватно (см. [SECURITY.md](SECURITY.md)).
- 💬 **Discussions** — [обсуждения и идеи сообщества](https://github.com/mrSKETH/fmb-oi.ru/discussions).

Перед созданием Issue прочитай [KNOWN_ISSUES.md](KNOWN_ISSUES.md) — возможно, ответ уже есть. Пожалуйста, не прикладывай пароли, токены и личные данные.

---

## 📊 Статус проекта

| Компонент | Статус |
|---|---|
| Сайт **fmb-oi.ru** | 🟢 Онлайн 24/7 |
| Лента, сообщества, сообщения, маркет | 🟢 Работают |
| Платформа ботов | 🟢 Доступна всем пользователям |
| Android-приложение fmb 2.8.1 | 🟢 Доступно на `app.html` |
| Исходный код сайта | 🔒 Закрыт |
| Документация и changelog | 🟢 Открыты |

---

## 💜 Поддержать проект

fmb развивается на энтузиазме. Если хочется помочь:

- **Донат** — [fmb-oi.ru/donate.html](https://fmb-oi.ru/donate.html) (добровольно, без бонусов и ролей; идёт на хостинг, домен, разработку и исправление багов).
- **Бесплатно** — расскажи о сайте друзьям, сообщи о баге, предложи идею или помоги с документацией.
- **Telegram-канал** — [@fmbOiOfficial](https://t.me/fmbOiOfficial): новости и анонсы обновлений.

---

<details>
<summary>🇬🇧 About fmb-oi.ru in English</summary>

<br>

**fmb-oi.ru** is a cozy social network for friends: a feed with posts, media, comments, reactions, reposts and hashtags; private and group chats with stickers, voice and video notes; public and private communities; a full-featured bot platform with sandboxed JavaScript, inline/reply keyboards, webhooks and an external Bot API; a points-based marketplace with skins, cases, Premium and VIP; shared files, search, a vanilla Minecraft server, Tetris and an Android app.

This repository is a **public showcase** — source code is closed. Here you will find news, a detailed changelog, roadmap, known issues, issue templates and complete user documentation in Russian.

🌐 Website: [fmb-oi.ru](https://fmb-oi.ru) · 💬 Telegram: [@fmbOiOfficial](https://t.me/fmbOiOfficial)

</details>

---

<p align="center">
  <sub>© 2026–2027 fmb-oi.ru · социальная сеть для своих · исходный код закрыт, документация открыта</sub>
</p>
