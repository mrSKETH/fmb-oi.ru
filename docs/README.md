# 📖 Документация fmb-oi.ru

Полное руководство по функционалу сайта **fmb-oi.ru**. Документация описывает, как пользоваться разделами, какие есть лимиты и возможности, и что делать в спорных ситуациях.

> 🔒 Исходный код сайта закрыт. Здесь — только инструкции и описание функционала.

---

## Карта документации

| Раздел | Документ | Коротко |
|---|---|---|
| 🚀 **Старт** | [getting-started.md](getting-started.md) | Регистрация, вход, первый вход, профиль, ID, безопасность |
| 📰 **Лента** | [feed.md](feed.md) | Посты, медиа, комментарии, лайки, репосты, рекомендации, хештеги |
| 💬 **Сообщения** | [messages.md](messages.md) | Личные чаты, группы, стикеры, голосовые, реакции, «Избранное» |
| 🤖 **Боты** | [README для ботов](../bots/README.md) | Отдельный README разработчика: создание, синтаксис JS, клавиатуры, примеры, webhook и Bot API |
| 👥 **Сообщества** | [communities.md](communities.md) | Клубы, посты, подписки, заявки, роли и настройки |
| 🛒 **Маркет и поинты** | [market.md](market.md) | Поинты, скины, инвентарь, рынок, кейсы, Premium и VIP |
| 👤 **Профиль и настройки** | [profile-settings.md](profile-settings.md) | Профиль, подписки, уведомления, меню, приватность, пароль |
| 📁 **Файлы и поиск** | [files-search.md](files-search.md) | Общие файлы, ссылки, поиск людей, постов и хештегов |
| 🎮 **Развлечения и приложения** | [entertainment.md](entertainment.md) | Minecraft, Тетрис, FMBpoti, Android-приложение, PWA |
| 🛟 **Поддержка и донаты** | [support-donate.md](support-donate.md) | Обращения, статусы, донаты, Telegram |
| ❓ **FAQ** | [faq.md](faq.md) | Частые вопросы и ответы |

### 🧭 Навигатор: что вам нужно?

| Задача | Куда идти |
|---|---|
| Зарегистрироваться, войти, оформить профиль, получить ID | [getting-started.md](getting-started.md) |
| Опубликовать пост, лайкнуть, прокомментировать, сделать репост | [feed.md](feed.md) |
| Написать другу, создать группу, отправить стикер или голосовое | [messages.md](messages.md) |
| Создать своего бота, настроить кнопки, подключить webhook | [README для ботов](../bots/README.md) · [примеры](../bots/examples/) |
| Создать сообщество или вступить в приватный клуб | [communities.md](communities.md) |
| Получить поинты, купить скин, открыть кейс, оформить Premium/VIP | [market.md](market.md) |
| Изменить аватар, пароль, уведомления, приватность, меню сайта | [profile-settings.md](profile-settings.md) |
| Найти человека, пост или хештег; разобраться с общими файлами | [files-search.md](files-search.md) |
| Установить приложение, поиграть в Minecraft/Тетрис, послушать FMBpoti | [entertainment.md](entertainment.md) |
| Задать вопрос администрации, создать обращение, поддержать донатом | [support-donate.md](support-donate.md) |
| Что-то не работает или непонятно | [faq.md](faq.md) → [KNOWN_ISSUES.md](../KNOWN_ISSUES.md) → [поддержка](https://fmb-oi.ru/support.html) |

---

## Как всё связано

```mermaid
flowchart TD
  ACC["Аккаунт и профиль"] --> FEED["Лента и посты"]
  ACC --> MSG["Сообщения"]
  ACC --> COM["Сообщества"]
  ACC --> MARKET["Маркет и поинты"]
  ACC --> FILES["Файлы и поиск"]
  FEED -->|"посты и репосты"| MSG
  FEED -->|"посты клубов"| COM
  FEED -->|"лайки и комментарии"| MARKET
  MSG --> BOTS["Боты"]
  MSG --> GAMES["Minecraft / Тетрис / FMBpoti"]
  ACC --> APPS["Android-приложение / PWA"]
  MARKET --> ACC
  SUPPORT["Поддержка и донаты"] -.-> ACC
```

---

Дополнительно в корне репозитория:

- [README для разработчиков ботов](../bots/README.md) — создание ботов, синтаксис, примеры и Bot API
- [Примеры кода ботов](../bots/examples/) — 9 готовых файлов
- [NEWS.md](../NEWS.md) — новости и анонсы
- [CHANGELOG.md](../CHANGELOG.md) — все изменения по датам
- [ROADMAP.md](../ROADMAP.md) — планы развития
- [KNOWN_ISSUES.md](../KNOWN_ISSUES.md) — известные баги и ограничения
- [SUPPORT.md](../SUPPORT.md) — куда обращаться
- [SECURITY.md](../SECURITY.md) — сообщение об уязвимостях

---

## Быстрая навигация по сайту

| Раздел | Адрес |
|---|---|
| Лента | [fmb-oi.ru](https://fmb-oi.ru) / `index.html` |
| Сообщения | [fmb-oi.ru/messages.html](https://fmb-oi.ru/messages.html) |
| Боты | [fmb-oi.ru/bots.html](https://fmb-oi.ru/bots.html) |
| Сообщества | [fmb-oi.ru/communities.html](https://fmb-oi.ru/communities.html) |
| Поиск | [fmb-oi.ru/search.html](https://fmb-oi.ru/search.html) |
| Профиль | [fmb-oi.ru/profile.html](https://fmb-oi.ru/profile.html) |
| Магазин и кейсы | [fmb-oi.ru/shop.html](https://fmb-oi.ru/shop.html) |
| Файлы | [fmb-oi.ru/files.html](https://fmb-oi.ru/files.html) |
| Minecraft | [fmb-oi.ru/minecraft.html](https://fmb-oi.ru/minecraft.html) |
| Тетрис | [fmb-oi.ru/tetris.html](https://fmb-oi.ru/tetris.html) |
| Приложение | [fmb-oi.ru/app.html](https://fmb-oi.ru/app.html) |
| Поддержка | [fmb-oi.ru/support.html](https://fmb-oi.ru/support.html) |
| Донаты | [fmb-oi.ru/donate.html](https://fmb-oi.ru/donate.html) |
| Настройки | [fmb-oi.ru/settings.html](https://fmb-oi.ru/settings.html) |
| Обновления | [fmb-oi.ru/updates.html](https://fmb-oi.ru/updates.html) |
| Все разделы | [fmb-oi.ru/navigation.html](https://fmb-oi.ru/navigation.html) |
| Правила | [fmb-oi.ru/terms.html](https://fmb-oi.ru/terms.html) |
| Конфиденциальность | [fmb-oi.ru/privacy.html](https://fmb-oi.ru/privacy.html) |

---

## Как читать документацию

- **Новичкам** — начни с [getting-started.md](getting-started.md), затем [feed.md](feed.md) и [messages.md](messages.md).
- **Тем, кто хочет своего бота** — [README для ботов](../bots/README.md): создание, полный синтаксис, шпаргалка, 9 примеров и Bot API.
- **Тем, кто зарабатывает поинты** — [market.md](market.md).
- **Если что-то сломалось** — [KNOWN_ISSUES.md](../KNOWN_ISSUES.md), [faq.md](faq.md), затем [поддержка](https://fmb-oi.ru/support.html).

Документация обновляется вместе с сайтом. Если заметили неточность — создайте Issue с меткой `documentation`.
