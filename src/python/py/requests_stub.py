"""Учебная замена библиотеки requests.

Настоящего интернета у Python в браузере нет, поэтому запросы уходят не в сеть, а в маленький
сервер ниже. Имена функций, ошибок и полей такие же, как в настоящей библиотеке: этот код
заработает и на своём компьютере, если поменять адрес.
"""

import json as _json
import re as _re
from urllib.parse import parse_qsl, urlencode, urlsplit


class RequestException(OSError):
    pass


class ConnectionError(RequestException):  # noqa: A001 - same name as in the real library
    pass


class Timeout(RequestException):
    pass


class HTTPError(RequestException):
    def __init__(self, message, response=None):
        super().__init__(message)
        self.response = response


class JSONDecodeError(RequestException, ValueError):
    pass


class exceptions:
    RequestException = RequestException
    ConnectionError = ConnectionError
    Timeout = Timeout
    HTTPError = HTTPError
    JSONDecodeError = JSONDecodeError


_REASONS = {200: "OK", 201: "Created", 204: "No Content", 400: "Bad Request", 401: "Unauthorized",
            404: "Not Found", 429: "Too Many Requests", 500: "Internal Server Error"}


class Response:
    def __init__(self, status, body, url, headers=None):
        self.status_code = status
        self.reason = _REASONS.get(status, "")
        self.url = url
        self.text = body if isinstance(body, str) else _json.dumps(body, ensure_ascii=False)
        self.headers = {"Content-Type": "text/html" if isinstance(body, str) else "application/json", **(headers or {})}

    @property
    def ok(self):
        return self.status_code < 400

    @property
    def content(self):
        return self.text.encode()

    def json(self):
        try:
            return _json.loads(self.text)
        except ValueError as e:
            raise JSONDecodeError(str(e)) from None

    def raise_for_status(self):
        if self.status_code >= 400:
            who = "Client" if self.status_code < 500 else "Server"
            raise HTTPError(f"{self.status_code} {who} Error: {self.reason} for url: {self.url}", response=self)

    def __repr__(self):
        return f"<Response [{self.status_code}]>"


# ------------------------------------------------------------------ the practice server
HOST = "farm.test"
calls = []  # every request made, as "METHOD /path"
_BUGS = [
    {"id": 1, "title": "Счётчик начинается с единицы", "level": 1, "fixed": True},
    {"id": 2, "title": "Список по умолчанию общий", "level": 2, "fixed": False},
    {"id": 3, "title": "Файл не закрывается", "level": 1, "fixed": False},
    {"id": 4, "title": "Пустой список роняет среднее", "level": 2, "fixed": False},
    {"id": 5, "title": "Пароль лежит в коде", "level": 3, "fixed": False},
]
_state = {"flaky": 0, "limited": 0}


def _reset():
    calls.clear()
    _state.update(flaky=0, limited=0)


def _serve(method, path, query, body, headers, timeout):
    if path == "/api/bugs" and method == "GET":
        rows = [dict(b) for b in _BUGS]
        if "level" in query:
            rows = [b for b in rows if str(b["level"]) == query["level"]]
        page = int(query.get("page", 1))
        size = 2 if "page" in query else len(rows) or 1
        part = rows[(page - 1) * size:page * size]
        return 200, {"items": part, "next": page + 1 if page * size < len(rows) else None}, {}
    if path == "/api/bugs" and method == "POST":
        if not isinstance(body, dict) or not body.get("title"):
            return 400, {"error": "нужно поле title"}, {}
        return 201, {"id": 6, "level": 1, "fixed": False, **body}, {}
    m = _re.fullmatch(r"/api/bugs/(\d+)", path)
    if m:
        for b in _BUGS:
            if b["id"] == int(m[1]):
                return 200, dict(b), {}
        return 404, {"error": "нет такого бага"}, {}
    if path == "/api/secret":
        if headers.get("Authorization") == "Bearer practice-token":
            return 200, {"coins": 42}, {}
        return 401, {"error": "нужен токен"}, {}
    if path == "/api/flaky":
        _state["flaky"] += 1
        return (500, {"error": "сервер упал"}, {}) if _state["flaky"] < 3 else (200, {"ok": True}, {})
    if path == "/api/limited":
        _state["limited"] += 1
        return (429, {"error": "слишком часто"}, {"Retry-After": "2"}) if _state["limited"] == 1 else (200, {"ok": True}, {})
    if path == "/api/slow":
        if timeout is not None and timeout < 30:
            raise Timeout(f"Read timed out. (read timeout={timeout})")
        raise Timeout("сервер молчит, а timeout не задан: на своём компьютере программа ждала бы вечно")
    if path == "/":
        return 200, "<html><h1>Ферма</h1></html>", {}
    return 404, "<html><h1>404</h1></html>", {}


def request(method, url, params=None, json=None, data=None, headers=None, timeout=None):
    parts = urlsplit(url)
    if not parts.scheme:
        raise RequestException(f"Invalid URL {url!r}: No scheme supplied. Perhaps you meant https://{url}?")
    if parts.hostname != HOST:
        raise ConnectionError(f"в браузере нет сети: учебный сервер живёт на https://{HOST}, а запрос ушёл на {parts.hostname}")
    query = dict(parse_qsl(parts.query))
    query.update({k: str(v) for k, v in (params or {}).items() if v is not None})
    full = f"{parts.scheme}://{HOST}{parts.path}" + (f"?{urlencode(query)}" if query else "")
    calls.append(f"{method} {parts.path}")
    status, body, extra = _serve(method, parts.path or "/", query, json if json is not None else data, headers or {}, timeout)
    return Response(status, body, full, extra)


def get(url, params=None, **kw):
    return request("GET", url, params=params, **kw)


def post(url, data=None, json=None, **kw):
    return request("POST", url, data=data, json=json, **kw)


class Session:
    def __init__(self):
        self.headers = {}

    def request(self, method, url, headers=None, **kw):
        return request(method, url, headers={**self.headers, **(headers or {})}, **kw)

    def get(self, url, **kw):
        return self.request("GET", url, **kw)

    def post(self, url, **kw):
        return self.request("POST", url, **kw)

    def __enter__(self):
        return self

    def __exit__(self, *a):
        return None
