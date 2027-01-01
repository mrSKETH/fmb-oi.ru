# 09-external-webhook-python.py — пример внешнего бота на Python 3 без зависимостей.
# Это НЕ код для вкладки «Код»! Запускается на твоём сервере.
#
# Запуск:
#   BOT_TOKEN=fmb_bot_... PORT=3000 python3 09-external-webhook-python.py
# В настройках бота: режим «Внешний», webhookUrl = https://ваш-домен/webhook
#
# Обязательно проверяй X-Bot-Token и отвечай на вебхук кодом 2xx быстро (до 10 секунд).

import json
import os
import threading
import urllib.parse
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

TOKEN = os.environ.get("BOT_TOKEN", "")
PORT = int(os.environ.get("PORT", "3000"))
API = "https://fmb-oi.ru/bot_api.php"

if not TOKEN:
    raise SystemExit("Укажите BOT_TOKEN=fmb_bot_... в переменных окружения")


def call_api(action, **payload):
    url = API + "?action=" + urllib.parse.quote(action)
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=data,
        method="POST",
        headers={"X-Bot-Token": TOKEN, "Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=10) as resp:
        body = json.loads(resp.read().decode("utf-8"))
    if not body.get("ok"):
        raise RuntimeError(body.get("error") or "Bot API error")
    return body.get("result")


def handle_update(update):
    try:
        msg = update.get("message")
        cb = update.get("callback_query")

        if msg:
            chat_id = msg["fromUserId"]
            text = str(msg.get("text") or "")
            if text == "/start":
                call_api(
                    "sendMessage",
                    chat_id=chat_id,
                    text="Привет из внешнего Python-бота!",
                    reply_markup={
                        "inline_keyboard": [[
                            {"text": "Нажми меня", "callback_data": "press"}
                        ]]
                    },
                )
            elif text and not text.startswith("/"):
                call_api("sendMessage", chat_id=chat_id, text="Эхо: " + text)

        elif cb:
            if cb.get("data") == "press":
                call_api("answerCallbackQuery", callback_query_id=cb["id"], text="Нажато!")
                call_api(
                    "editMessageText",
                    message_id=cb["message"]["id"],
                    text="Кнопка нажата ✅",
                    reply_markup={"inline_keyboard": []},
                )
            else:
                call_api("answerCallbackQuery", callback_query_id=cb["id"])
    except Exception as exc:  # noqa: BLE001
        print("Ошибка обработки апдейта:", exc, flush=True)


class WebhookHandler(BaseHTTPRequestHandler):
    def _json(self, code, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        if not self.path.startswith("/webhook"):
            return self._json(404, {"ok": False, "error": "not found"})
        if self.headers.get("X-Bot-Token") != TOKEN:
            return self._json(403, {"ok": False, "error": "forbidden"})

        length = int(self.headers.get("Content-Length") or 0)
        raw = self.rfile.read(length) if length else b"{}"
        try:
            update = json.loads(raw.decode("utf-8"))
        except Exception:  # noqa: BLE001
            update = {}

        # Отвечаем 2xx сразу, обработку делаем в фоне.
        self._json(200, {"ok": True})
        threading.Thread(target=handle_update, args=(update,), daemon=True).start()

    def log_message(self, fmt, *args):  # тише логи
        print("%s - %s" % (self.address_string(), fmt % args), flush=True)


if __name__ == "__main__":
    server = ThreadingHTTPServer(("0.0.0.0", PORT), WebhookHandler)
    print(f"FMB webhook server: http://0.0.0.0:{PORT}/webhook", flush=True)
    server.serve_forever()
