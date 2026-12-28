# Step-by-step execution tracer (Python Tutor style).
# Loaded after runtime.py, so _register_source and _error_info are available.
#
#   trace_code(code, stdin_json, max_steps) -> JSON
#     {"steps": [...], "error": {...} | None, "limited": bool, "out": str}
#
# Each step: {"line", "event", "stack": [{"name", "vars": [[name, value]]}],
#             "heap": {id: object}, "out", "ret"?, "exc"?}
# A value is either {"p": repr, "t": type} (shown inline) or {"ref": id}.
import builtins as _b
import collections as _collections
import itertools as _itertools
import io as _io
import json as _json
import sys as _sys
import types as _types

_TRACE_FILE = "<main.py>"
_MAX_ITEMS = 50
_MAX_DEPTH = 6


class _StepLimit(BaseException):
    pass


def _safe_repr(v, limit=200):
    try:
        r = repr(v)
    except Exception:  # noqa: BLE001 - broken __repr__ in user code
        r = f"<{type(v).__name__}>"
    return r if len(r) <= limit else r[:limit] + "…"


def _enc(v, heap, depth):
    if v is None or isinstance(v, (bool, int, float, complex)):
        return {"p": repr(v), "t": type(v).__name__}
    if isinstance(v, str):
        return {"p": _safe_repr(v), "t": "str"}
    if isinstance(v, (_types.FunctionType, _types.BuiltinFunctionType, _types.MethodType)):
        return {"p": f"функция {getattr(v, '__name__', '?')}", "t": "function"}
    if isinstance(v, type):
        return {"p": f"класс {v.__name__}", "t": "class"}
    if isinstance(v, _types.ModuleType):
        return {"p": f"модуль {v.__name__}", "t": "module"}
    if isinstance(v, range):
        return {"p": repr(v), "t": "range"}
    oid = str(id(v))
    if oid not in heap:
        if depth >= _MAX_DEPTH:
            heap[oid] = {"kind": "other", "type": type(v).__name__, "repr": "…"}
        else:
            heap[oid] = {"kind": "pending"}  # breaks reference cycles
            heap[oid] = _describe(v, heap, depth + 1)
    return {"ref": oid}


def _describe(v, heap, depth):
    t = type(v).__name__
    if isinstance(v, (list, tuple, _collections.deque)):
        return {
            "kind": "tuple" if isinstance(v, tuple) else "list",
            "type": t,
            "items": [_enc(x, heap, depth) for x in _itertools.islice(v, _MAX_ITEMS)],
            "more": max(0, len(v) - _MAX_ITEMS),
        }
    if isinstance(v, (set, frozenset)):
        items = list(v)
        try:
            items.sort()
        except TypeError:
            pass
        return {
            "kind": "set",
            "type": t,
            "items": [_enc(x, heap, depth) for x in items[:_MAX_ITEMS]],
            "more": max(0, len(items) - _MAX_ITEMS),
        }
    if isinstance(v, dict):
        entries = list(v.items())
        return {
            "kind": "dict",
            "type": t,
            "entries": [[_enc(k, heap, depth), _enc(x, heap, depth)] for k, x in entries[:_MAX_ITEMS]],
            "more": max(0, len(entries) - _MAX_ITEMS),
        }
    attrs = getattr(v, "__dict__", None)
    if isinstance(attrs, dict):
        return {
            "kind": "object",
            "type": t,
            "attrs": [[k, _enc(x, heap, depth)] for k, x in list(attrs.items())[:_MAX_ITEMS]],
        }
    return {"kind": "other", "type": t, "repr": _safe_repr(v)}


def trace_code(code, stdin_json, max_steps=1000, files_json="{}"):
    stdin = [str(x) for x in _json.loads(stdin_json)]
    _fresh_workdir(_json.loads(files_json))  # noqa: F821 - defined in runtime.py
    _register_source(_TRACE_FILE, code)  # noqa: F821 - defined in runtime.py
    try:
        compiled = compile(code, _TRACE_FILE, "exec")
    except SyntaxError as e:
        return _json.dumps({"steps": [], "error": _error_info(e, _TRACE_FILE), "limited": False, "out": ""})  # noqa: F821

    out = _io.StringIO()
    steps = []
    state = {"limited": False}

    def fake_input(prompt=""):
        out.write(str(prompt))
        if not stdin:
            raise EOFError("для пошагового режима укажи ввод заранее (поле «Ввод»)")
        value = stdin.pop(0)
        out.write(value + "\n")
        return value

    def snap(frame, event, arg):
        heap = {}
        frames = []
        f = frame
        while f is not None:
            if f.f_code.co_filename == _TRACE_FILE:
                frames.append(f)
            f = f.f_back
        frames.reverse()
        stack = []
        for fr in frames:
            name = "глобальные" if fr.f_code.co_name == "<module>" else fr.f_code.co_name
            items = [
                [k, _enc(v, heap, 0)]
                for k, v in list(fr.f_locals.items())
                if not (k.startswith("__") and k.endswith("__"))
            ]
            stack.append({"name": name, "line": fr.f_lineno, "vars": items})
        step = {"line": frame.f_lineno, "event": event, "stack": stack, "heap": heap, "out": out.getvalue()}
        if event == "return":
            step["ret"] = _enc(arg, heap, 0)
        elif event == "exception":
            step["exc"] = f"{arg[0].__name__}: {arg[1]}"
        steps.append(step)

    def tracer(frame, event, arg):
        if frame.f_code.co_filename != _TRACE_FILE:
            return None
        if state["limited"]:
            raise _StepLimit()
        if event in ("line", "return", "exception"):
            snap(frame, event, arg)
            if len(steps) >= max_steps:
                state["limited"] = True
                raise _StepLimit()
        return tracer

    ns = {"__name__": "__main__", "__builtins__": _b}
    old_out, old_input = _sys.stdout, _b.input
    _sys.stdout, _b.input = out, fake_input
    error = None
    _sys.settrace(tracer)
    try:
        with _Tools(code, _TRACE_FILE, ns, virtual=True):  # noqa: F821 - defined in tools.py
            exec(compiled, ns)
    except _StepLimit:
        state["limited"] = True
    except KeyboardInterrupt:
        raise
    except SystemExit:
        pass
    except BaseException as e:  # noqa: BLE001
        error = _error_info(e, _TRACE_FILE)  # noqa: F821
    finally:
        _sys.settrace(None)
        _sys.stdout, _b.input = old_out, old_input

    return _json.dumps({"steps": steps, "error": error, "limited": state["limited"], "out": out.getvalue()})
