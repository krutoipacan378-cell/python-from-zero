# The game world: a python on a field, driven by the player's code.
# The program runs at full speed and leaves a list of events; the page replays them.
#
#   run_farm(code, world_json) -> JSON {init, events, goals, ok, error, out}
#
import random as _random

_FARM_FILE = "<main.py>"
_MAX_ACTIONS = 1500

_KINDS = {
    ".": "empty",
    "S": "empty",
    "#": "wall",
    "~": "water",
    "H": "home",
    "b": "bug",
    "B": "bug",
    "w": "wheat",
    "c": "carrot",
    "p": "pumpkin",
    "i": "sprout",
    "r": "rotten",
    "?": "sign",
    "G": "gate",
}
_SOLID = {"wall", "water", "gate", "edge"}
_CROPS = {"wheat": 6, "carrot": 10, "pumpkin": 15}  # ticks from planting to harvest
_YIELD = {"wheat": 1, "carrot": 2, "pumpkin": 3}
_DIRS = {"right": (1, 0), "left": (-1, 0), "up": (0, -1), "down": (0, 1)}
_API = (
    "right left up down go eat look harvest plant water ripe wait read open_gate "
    "scan bag sell measure swap pos"
).split()


class FarmError(Exception):
    """Питон не смог выполнить команду."""


class WallError(FarmError):
    """Питон врезался."""


class GateError(FarmError):
    """Ворота не открылись."""


class _TooLong(BaseException):
    pass


class World:
    def __init__(self, spec):
        rows = [r for r in spec["map"].strip("\n").split("\n")]
        self.width = max(len(r) for r in rows)
        self.height = len(rows)
        signs, gates, hp = list(spec.get("signs", [])), list(spec.get("gates", [])), list(spec.get("hp", []))
        self.cells = {}
        self.x = self.y = 0
        for y, row in enumerate(rows):
            for x, ch in enumerate(row.ljust(self.width, ".")):
                cell = {"kind": _KINDS.get(ch, "pumpkin" if ch.isdigit() else "empty")}
                if ch == "S":
                    self.x, self.y = x, y
                elif ch == "?":
                    cell["text"] = str(signs.pop(0)) if signs else ""
                elif ch == "G":
                    cell["code"] = gates.pop(0) if gates else None
                elif ch == "B":
                    cell["hp"] = hp.pop(0) if hp else 3
                elif ch == "b":
                    cell["hp"] = 1
                elif ch == "i":
                    cell.update(crop="wheat", left=_CROPS["wheat"])
                elif ch.isdigit():
                    cell["size"] = int(ch)
                self.cells[x, y] = cell
        self.bugs_total = sum(c["kind"] == "bug" for c in self.cells.values())
        self.ripe_total = sum(c["kind"] in _CROPS for c in self.cells.values())
        self.prices = dict(spec.get("prices", {"wheat": 1, "carrot": 3, "pumpkin": 8}))
        self.bag = []
        self.coins = 0
        self.eaten = 0
        self.spoiled = 0
        self.actions = 0
        self.bumps = 0
        self.gates_open = 0
        self.visited = {(self.x, self.y)}
        self.events = []
        self.vars = {}
        self.out = []
        self.max_actions = int(spec.get("max") or _MAX_ACTIONS)
        self.hidden = set()
        self.snapshot()

    def snapshot(self):
        """The field as the page draws it before the first event."""
        self.init = {
            "w": self.width,
            "h": self.height,
            "x": self.x,
            "y": self.y,
            "cells": [[x, y, *self._pack(c)] for (x, y), c in self.cells.items() if c["kind"] != "empty"],
        }

    # -- events -------------------------------------------------------
    def _pack(self, c):
        kind = c["kind"]
        if kind == "sprout":
            return [kind, 0 if c["left"] > _CROPS[c["crop"]] / 2 else 1]
        if kind == "bug":
            return [kind, c["hp"]]
        if kind == "sign":
            return [kind, c["text"]]
        if kind == "pumpkin":
            return [kind, c.get("size", 0)]
        return [kind, 0]

    def _where(self):
        f = sys._getframe(2)
        while f is not None and f.f_code.co_filename != _FARM_FILE:
            f = f.f_back
        return f

    def _vars(self, frame):
        """Simple variables of the running frame that changed since the last event."""
        seen, diff = {}, {}
        if frame is not None:
            for name, val in frame.f_locals.items():
                if name.startswith("_") or name in self.hidden or callable(val):
                    continue
                if isinstance(val, (int, float, str, bool, list, tuple, dict, set, type(None))):
                    try:
                        text = repr(val)
                    except Exception:
                        continue
                    seen[name] = text if len(text) <= 60 else text[:57] + "..."
        for name, text in seen.items():
            if self.vars.get(name) != text:
                diff[name] = text
        for name in self.vars:
            if name not in seen:
                diff[name] = None
        self.vars = seen
        return diff

    def emit(self, act, **data):
        frame = self._where()
        ev = {"a": act, **data}
        if frame is not None:
            ev["l"] = frame.f_lineno
        diff = self._vars(frame)
        if diff:
            ev["v"] = diff
        self.events.append(ev)
        return ev

    def tick(self):
        self.actions += 1
        if self.actions > self.max_actions:
            raise _TooLong
        changed = []
        for (x, y), c in self.cells.items():
            if c["kind"] == "sprout":
                before = self._pack(c)
                c["left"] -= 1
                if c["left"] <= 0:
                    c["kind"] = c.pop("crop")
                if self._pack(c) != before:
                    changed.append([x, y, *self._pack(c)])
        return changed

    def set_cell(self, x, y, cell):
        self.cells[x, y] = cell
        return [x, y, *self._pack(cell)]

    # -- helpers ------------------------------------------------------
    def cell(self, x=None, y=None):
        return self.cells.get((self.x if x is None else x, self.y if y is None else y), {"kind": "edge"})

    def step(self, name):
        dx, dy = _DIRS[name]
        grown = self.tick()
        x, y = self.x + dx, self.y + dy
        kind = self.cell(x, y)["kind"]
        if kind in _SOLID:
            self.bumps += 1
            self.emit("bump", x=self.x, y=self.y, dx=dx, dy=dy, c=grown)
            what = {"edge": "край поля", "wall": "камень", "water": "вода", "gate": "закрытые ворота"}[kind]
            raise WallError(f"дальше {what}: {name}() из клетки ({self.x}, {self.y}) не выполнить")
        self.x, self.y = x, y
        self.visited.add((x, y))
        self.emit("move", x=x, y=y, c=grown)

    def left_bugs(self):
        return sum(c["kind"] == "bug" for c in self.cells.values())

    def left_ripe(self):
        return sum(c["kind"] in _CROPS for c in self.cells.values())


def _farm_api(w):
    def walk(name):
        def move(steps=1):
            if isinstance(steps, bool) or not isinstance(steps, int):
                raise TypeError(f"{name}() ждёт целое число шагов, а получила {type(steps).__name__}: {steps!r}")
            for _ in range(steps):
                w.step(name)

        move.__name__ = name
        return move

    def go(direction, steps=1):
        if direction not in _DIRS:
            raise ValueError(f"нет направления {direction!r}: есть 'right', 'left', 'up', 'down'")
        for _ in range(steps):
            w.step(direction)

    def eat():
        grown = w.tick()
        c = w.cell()
        if c["kind"] != "bug":
            w.emit("miss", x=w.x, y=w.y, c=grown)
            return False
        c["hp"] -= 1
        if c["hp"] <= 0:
            w.eaten += 1
            grown.append(w.set_cell(w.x, w.y, {"kind": "empty"}))
        else:
            grown.append([w.x, w.y, *w._pack(c)])
        w.emit("eat", x=w.x, y=w.y, c=grown, k="bug")
        return True

    def look(direction=None):
        dx, dy = (0, 0) if direction is None else _DIRS.get(direction, (None, None))
        if dx is None:
            raise ValueError(f"нет направления {direction!r}: есть 'right', 'left', 'up', 'down'")
        w.tick_quiet()
        kind = w.cell(w.x + dx, w.y + dy)["kind"]
        w.emit("look", x=w.x + dx, y=w.y + dy, k=kind)
        return "wall" if kind == "edge" else kind

    def harvest():
        grown = w.tick()
        c = w.cell()
        kind = c["kind"]
        if kind == "rotten" or kind == "sprout":
            w.spoiled += 1
            grown.append(w.set_cell(w.x, w.y, {"kind": "empty"}))
            w.emit("spoil", x=w.x, y=w.y, c=grown, k=kind)
            return 0
        if kind not in _CROPS:
            w.emit("miss", x=w.x, y=w.y, c=grown)
            return 0
        amount = c.get("size") or _YIELD[kind]
        w.bag.append(kind)
        grown.append(w.set_cell(w.x, w.y, {"kind": "empty"}))
        w.emit("harvest", x=w.x, y=w.y, c=grown, k=kind, n=amount)
        return amount

    def plant(kind="wheat"):
        if kind not in _CROPS:
            raise ValueError(f"нет семян {kind!r}: есть 'wheat', 'carrot', 'pumpkin'")
        grown = w.tick()
        if w.cell()["kind"] != "empty":
            w.emit("miss", x=w.x, y=w.y, c=grown)
            return False
        grown.append(w.set_cell(w.x, w.y, {"kind": "sprout", "crop": kind, "left": _CROPS[kind]}))
        w.emit("plant", x=w.x, y=w.y, c=grown, k=kind)
        return True

    def water():
        grown = w.tick()
        c = w.cell()
        if c["kind"] != "sprout":
            w.emit("miss", x=w.x, y=w.y, c=grown)
            return False
        c["left"] = max(1, c["left"] - 3)
        grown.append([w.x, w.y, *w._pack(c)])
        w.emit("water", x=w.x, y=w.y, c=grown)
        return True

    def ripe():
        kind = w.cell()["kind"]
        w.tick_quiet()
        w.emit("look", x=w.x, y=w.y, k=kind)
        return kind in _CROPS

    def wait(ticks=1):
        for _ in range(ticks):
            grown = w.tick()
            w.emit("wait", x=w.x, y=w.y, c=grown)

    def read():
        c = w.cell()
        if c["kind"] != "sign":
            raise FarmError(f"в клетке ({w.x}, {w.y}) нет таблички, читать нечего")
        w.tick_quiet()
        w.emit("read", x=w.x, y=w.y, k=c["text"])
        return c["text"]

    def open_gate(code=None):
        grown = w.tick()
        for dx, dy in _DIRS.values():
            c = w.cell(w.x + dx, w.y + dy)
            if c["kind"] != "gate":
                continue
            if type(c["code"]) is type(code) and c["code"] == code:
                w.gates_open += 1
                grown.append(w.set_cell(w.x + dx, w.y + dy, {"kind": "empty"}))
                w.emit("gate", x=w.x + dx, y=w.y + dy, c=grown)
                return True
            w.emit("locked", x=w.x + dx, y=w.y + dy, c=grown)
            why = ""
            if type(c["code"]) is not type(code):
                why = f" Нужен тип {type(c['code']).__name__}, а пришёл {type(code).__name__}."
            raise GateError(f"код {code!r} не подошёл.{why}")
        raise FarmError("рядом нет ворот")

    def scan():
        w.tick_quiet()
        w.emit("scan", x=w.x, y=w.y)
        found = []
        for (x, y), c in w.cells.items():
            if c["kind"] in ("bug", "rotten", "sprout", "home") or c["kind"] in _CROPS:
                item = {"kind": c["kind"], "x": x, "y": y}
                if "size" in c:
                    item["size"] = c["size"]
                found.append(item)
        return found

    def bag():
        return list(w.bag)

    def sell(item):
        if item not in w.bag:
            raise FarmError(f"в сумке нет {item!r}")
        grown = w.tick()
        w.bag.remove(item)
        price = w.prices.get(item, 0)
        w.coins += price
        w.emit("sell", x=w.x, y=w.y, c=grown, k=item, n=price)
        return price

    def measure():
        c = w.cell()
        w.tick_quiet()
        w.emit("look", x=w.x, y=w.y, k=c["kind"])
        return c.get("size", 0)

    def swap(direction):
        dx, dy = _DIRS[direction]
        a, b = (w.x, w.y), (w.x + dx, w.y + dy)
        if w.cell(*b)["kind"] in _SOLID:
            raise WallError(f"с этой стороны нечем меняться: {direction!r}")
        grown = w.tick()
        ca, cb = w.cells[a], w.cells[b]
        grown += [w.set_cell(*a, cb), w.set_cell(*b, ca)]
        w.emit("swap", x=w.x, y=w.y, c=grown, dx=dx, dy=dy)

    def pos():
        return (w.x, w.y)

    api = {name: walk(name) for name in _DIRS}
    api.update(
        go=go, eat=eat, look=look, harvest=harvest, plant=plant, water=water, ripe=ripe, wait=wait, read=read,
        open_gate=open_gate, scan=scan, bag=bag, sell=sell, measure=measure, swap=swap, pos=pos,
    )
    return api


def _tick_quiet(self):
    """Looking around takes no time on the field, but still counts towards the limit."""
    self.actions += 1
    if self.actions > self.max_actions:
        raise _TooLong


World.tick_quiet = _tick_quiet


class _FarmOut(io.TextIOBase):
    def __init__(self, world):
        self.w = world
        self.line = ""

    def writable(self):
        return True

    def write(self, text):
        self.w.out.append(text)
        self.line += text
        while "\n" in self.line:
            head, self.line = self.line.split("\n", 1)
            if len(self.w.events) < 4000:
                self.w.emit("print", x=self.w.x, y=self.w.y, k=head)
        return len(text)


def _goal_list(w, spec, ns, code):
    """[(text, done)]: what the mission asks for, as the page shows it."""
    g = spec.get("goal", {})
    out = "".join(w.out)
    goals = []
    if g.get("bugs"):
        goals.append((f"Съесть всех багов: {w.eaten} из {w.bugs_total}", w.left_bugs() == 0))
    if g.get("crops"):
        goals.append((f"Собрать весь урожай: {w.ripe_total - w.left_ripe() if w.ripe_total else 0} из {w.ripe_total}", w.left_ripe() == 0))
    if g.get("home"):
        goals.append(("Дойти до флага", w.cell()["kind"] == "home"))
    if g.get("gate"):
        goals.append(("Открыть ворота", w.gates_open > 0 and not any(c["kind"] == "gate" for c in w.cells.values())))
    names = {"wheat": "пшеница", "carrot": "морковь", "pumpkin": "тыква"}
    for kind, n in (g.get("bag") or {}).items():
        have = w.bag.count(kind)
        goals.append((f"В сумке {names.get(kind, kind)}: {have} из {n}", have >= n))
    if "coins" in g:
        goals.append((f"Заработать монет: {w.coins} из {g['coins']}", w.coins >= g["coins"]))
    if g.get("clean"):
        goals.append(("Не трогать гнилое и незрелое", w.spoiled == 0))
    if "actions" in g:
        goals.append((f"Уложиться в {g['actions']} действий: сейчас {w.actions}", w.actions <= g["actions"]))
    if "printed" in g:
        goals.append((g.get("printed_text", "Напечатать верный ответ"), _norm(str(g["printed"])) == _norm(out)))
    for item in g.get("check", []):
        env = dict(ns)
        env.update(world=w, OUTPUT=out, SOURCE=code, expect_eq=expect_eq)
        note = ""
        try:
            exec(compile(item["code"], "<check>", "exec"), env)
            done = True
        except AssertionError as e:
            done, note = False, str(e)
        except _TooLong:
            done = False
        except Exception as e:  # noqa: BLE001 - e.g. the function was never defined
            done, note = False, f"{type(e).__name__}: {e}"
        goals.append((item["text"] + (f". {note}" if note else ""), done))
    return goals


def run_farm(code, spec_json):
    spec = json.loads(spec_json)
    _random.seed(spec.get("seed", 7))
    _fresh_workdir(spec.get("files"))
    _register_source(_FARM_FILE, code)
    w = World(spec)
    ns = {"__name__": "__main__", "__builtins__": builtins}
    ns.update(_farm_api(w), WIDTH=w.width, HEIGHT=w.height, FarmError=FarmError, WallError=WallError, GateError=GateError)
    feed = [str(x) for x in spec.get("stdin", [])]

    def farm_input(prompt=""):
        if prompt:
            sys.stdout.write(str(prompt) + "\n")
        if not feed:
            raise EOFError("больше ввода нет")
        return feed.pop(0)

    if spec.get("setup"):
        setup_ns = dict(ns)
        setup_ns["world"] = w
        exec(compile(spec["setup"], "<setup>", "exec"), setup_ns)
        ns.update({k: v for k, v in setup_ns.items() if k not in ("world", "__builtins__") and not k.startswith("_")})
    w.hidden = set(ns)
    w.events.clear()
    w.actions = 0
    w.snapshot()
    old_out, old_input = sys.stdout, builtins.input
    writer = _FarmOut(w)
    sys.stdout, builtins.input = writer, farm_input
    error, too_long, interrupted = None, False, False
    try:
        with _Tools(code, _FARM_FILE, ns, virtual=True):  # noqa: F821 - defined in tools.py
            exec(compile(code, _FARM_FILE, "exec"), ns)
    except KeyboardInterrupt:
        interrupted = True
    except SystemExit:
        pass
    except _TooLong:
        too_long = True
    except BaseException as e:  # noqa: BLE001
        error = _error_info(e, _FARM_FILE)
        if isinstance(e, FarmError):
            error["hint"] = None
    finally:
        sys.stdout, builtins.input = old_out, old_input
    if writer.line:
        w.emit("print", x=w.x, y=w.y, k=writer.line)
    shown = list(w.events)
    if error:
        plain = {k: v for k, v in spec.get("goal", {}).items() if k != "check"}
        goals = _goal_list(w, {"goal": plain}, ns, code)
        goals += [(item["text"], False) for item in spec.get("goal", {}).get("check", [])]
    else:
        goals = _goal_list(w, spec, ns, code)
    return json.dumps(
        {
            "init": w.init,
            "events": shown,
            "goals": [{"text": t, "done": bool(d)} for t, d in goals],
            "interrupted": interrupted,
            "ok": error is None and not too_long and not interrupted and all(d for _, d in goals),
            "error": error,
            "tooLong": too_long,
            "out": "".join(w.out),
            "actions": w.actions,
            "coins": w.coins,
            "bag": w.bag,
        }
    )
