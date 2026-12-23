var m=`# Runtime helpers loaded once into the Pyodide interpreter.\r
# Shared by the browser worker and scripts/verify-content.ts (Node).\r
#\r
#   run_main(code)              -> JSON  interactive run, streams to real stdout\r
#   run_tests(code, tests_json) -> JSON  hidden-test harness\r
#\r
import builtins\r
import io\r
import json\r
import linecache\r
import importlib\r
import math\r
import os\r
import shutil\r
import sys\r
import traceback\r
\r
# Recursion through C slots (property setters, __eq__, __str__) overflows the WebAssembly\r
# stack before Python's default limit of 1000 and kills the interpreter. A lower limit\r
# turns it into a normal RecursionError.\r
sys.setrecursionlimit(400)\r
\r
_ERROR_HINTS = {\r
    "NameError": "Имя не найдено. Проверь опечатку и то, что переменная создана до использования.",\r
    "TypeError": "Операция применена к значению неподходящего типа. Посмотри на типы операндов.",\r
    "ValueError": "Тип подходит, а значение нет. Например, int('abc').",\r
    "IndexError": "Индекс вне диапазона. Последний индекс равен len(x) - 1.",\r
    "KeyError": "Такого ключа нет в словаре. Проверь ключ через \`in\` или используй .get().",\r
    "ZeroDivisionError": "Деление на ноль.",\r
    "SyntaxError": "Python не смог разобрать код. Проверь двоеточия, скобки и кавычки.",\r
    "IndentationError": "Неверный отступ. Тело блока сдвигается на 4 пробела.",\r
    "AttributeError": "У объекта нет такого атрибута или метода.",\r
    "RecursionError": "Слишком глубокая рекурсия. Скорее всего, нет базового случая.",\r
    "EOFError": "input() не получил данных.",\r
    "UnboundLocalError": "Локальная переменная используется до присваивания.",\r
}\r
\r
\r
def _register_source(filename, source):\r
    """Make the source visible to traceback/linecache so frames show code lines."""\r
    linecache.cache[filename] = (len(source), None, source.splitlines(True), filename)\r
\r
\r
def _error_info(exc, filename):\r
    etype = type(exc).__name__\r
    tbe = traceback.TracebackException.from_exception(exc)\r
    frames = [f for f in tbe.stack if f.filename == filename]\r
    line = None\r
    if isinstance(exc, SyntaxError) and getattr(exc, "filename", None) == filename:\r
        line = exc.lineno\r
    elif frames:\r
        line = frames[-1].lineno\r
\r
    out = []\r
    if frames:\r
        out.append("Traceback (most recent call last):")\r
        for f in frames:\r
            name = "<module>" if f.name == "<module>" else f.name\r
            out.append(f'  File "{f.filename}", line {f.lineno}, in {name}')\r
            if f.line:\r
                out.append("    " + f.line.strip())\r
    out.extend(s.rstrip("\\n") for s in tbe.format_exception_only())\r
    text = "\\n".join(out) + "\\n"\r
    message = str(exc)\r
    if isinstance(exc, SyntaxError):\r
        message = exc.msg\r
    return {\r
        "type": etype,\r
        "message": message,\r
        "line": line,\r
        "text": text,\r
        "hint": _ERROR_HINTS.get(etype),\r
    }\r
\r
\r
# ----------------------------------------------------------------------\r
# Working directory: every run starts in a fresh, empty folder\r
# ----------------------------------------------------------------------\r
_WORK = "/tmp/work"\r
\r
\r
def _fresh_workdir(files=None):\r
    """Recreate the working folder, write task files, forget user modules."""\r
    try:\r
        os.chdir("/")\r
    except OSError:\r
        pass\r
    shutil.rmtree(_WORK, ignore_errors=True)\r
    os.makedirs(_WORK, exist_ok=True)\r
    os.chdir(_WORK)\r
    stale = [n for n, m in list(sys.modules.items()) if (getattr(m, "__file__", None) or "").startswith(_WORK)]\r
    for name in stale:\r
        del sys.modules[name]\r
    if _WORK not in sys.path:\r
        sys.path.insert(0, _WORK)\r
    importlib.invalidate_caches()\r
    for name, content in (files or {}).items():\r
        path = os.path.join(_WORK, name)\r
        os.makedirs(os.path.dirname(path), exist_ok=True)\r
        with open(path, "w", encoding="utf-8") as f:\r
            f.write(content)\r
\r
\r
# ----------------------------------------------------------------------\r
# Interactive run\r
# ----------------------------------------------------------------------\r
def _interactive_input(prompt=""):\r
    sys.stdout.flush()\r
    import _bridge  # registered by the worker\r
\r
    value = _bridge.readline(str(prompt))\r
    if value is None:\r
        raise KeyboardInterrupt\r
    return value\r
\r
\r
def run_main(code, files_json="{}"):\r
    filename = "<main.py>"\r
    _fresh_workdir(json.loads(files_json))\r
    _register_source(filename, code)\r
    ns = {"__name__": "__main__", "__builtins__": builtins}\r
    old_input = builtins.input\r
    builtins.input = _interactive_input\r
    try:\r
        exec(compile(code, filename, "exec"), ns)\r
        result = {"ok": True}\r
    except KeyboardInterrupt:\r
        result = {"ok": False, "interrupted": True}\r
    except SystemExit:\r
        result = {"ok": True}\r
    except BaseException as e:  # noqa: BLE001 - report every user error\r
        info = _error_info(e, filename)\r
        sys.stdout.flush()\r
        sys.stderr.write(info["text"])\r
        result = {"ok": False, "error": info}\r
    finally:\r
        builtins.input = old_input\r
        sys.stdout.flush()\r
        sys.stderr.flush()\r
    return json.dumps(result)\r
\r
\r
# ----------------------------------------------------------------------\r
# Hidden-test harness\r
# ----------------------------------------------------------------------\r
class _Mismatch(AssertionError):\r
    def __init__(self, got, expected, what=""):\r
        super().__init__(what)\r
        self.got = got\r
        self.expected = expected\r
        self.what = what\r
\r
\r
def _equal(a, b):\r
    # True == 1 in Python; in tests a bool must be a bool.\r
    if isinstance(a, bool) or isinstance(b, bool):\r
        return type(a) is type(b) and a == b\r
    if isinstance(a, float) or isinstance(b, float):\r
        try:\r
            return math.isclose(a, b, rel_tol=1e-9, abs_tol=1e-9)\r
        except TypeError:\r
            return False\r
    return a == b\r
\r
\r
def expect_eq(got, expected, what=""):\r
    """Test helper: compare and report both values on mismatch."""\r
    if not _equal(got, expected):\r
        raise _Mismatch(got, expected, what)\r
\r
\r
def _norm(text):\r
    lines = [ln.rstrip() for ln in text.replace("\\r\\n", "\\n").split("\\n")]\r
    while lines and lines[-1] == "":\r
        lines.pop()\r
    return lines\r
\r
\r
def _no_input(prompt=""):\r
    raise EOFError("input() в этом тесте не ожидается")\r
\r
\r
def _exec_solution(code, stdin):\r
    filename = "<solution>"\r
    buf = io.StringIO()\r
    feed = list(stdin)\r
\r
    def fake_input(prompt=""):\r
        if not feed:\r
            raise EOFError("тест не подал больше строк ввода: input() вызван лишний раз")\r
        return str(feed.pop(0))\r
\r
    ns = {"__name__": "__main__", "__builtins__": builtins}\r
    old_out, old_input = sys.stdout, builtins.input\r
    sys.stdout, builtins.input = buf, fake_input\r
    err = None\r
    try:\r
        exec(compile(code, filename, "exec"), ns)\r
    except KeyboardInterrupt:\r
        raise\r
    except SystemExit:\r
        pass\r
    except BaseException as e:  # noqa: BLE001\r
        err = _error_info(e, filename)\r
    finally:\r
        sys.stdout, builtins.input = old_out, old_input\r
    return ns, buf.getvalue(), err\r
\r
\r
def _compare_output(expected_text, got_text):\r
    exp, got = _norm(expected_text), _norm(got_text)\r
    if exp == got:\r
        return None\r
    n = max(len(exp), len(got))\r
    for i in range(n):\r
        e = exp[i] if i < len(exp) else None\r
        g = got[i] if i < len(got) else None\r
        if e != g:\r
            if g is None:\r
                msg = f"Строка {i + 1}: ожидалось {e!r}, но вывод закончился"\r
            elif e is None:\r
                msg = f"Строка {i + 1}: лишний вывод {g!r}"\r
            else:\r
                msg = f"Строка {i + 1}: ожидалось {e!r}, получено {g!r}"\r
            return {\r
                "passed": False,\r
                "kind": "output",\r
                "message": msg,\r
                "expected": "\\n".join(exp),\r
                "got": "\\n".join(got),\r
            }\r
    return None\r
\r
\r
def _run_one(code, test):\r
    _fresh_workdir(test.get("files"))\r
    ns, out, err = _exec_solution(code, test.get("stdin", []))\r
    if err:\r
        return {\r
            "passed": False,\r
            "kind": "error",\r
            "message": f"{err['type']}: {err['message']}",\r
            "traceback": err["text"],\r
            "line": err["line"],\r
            "hint": err["hint"],\r
        }\r
\r
    if "output" in test:\r
        bad = _compare_output(test["output"], out)\r
        if bad:\r
            return bad\r
\r
    if "code" in test:\r
        test_src = test["code"]\r
        _register_source("<test>", test_src)\r
        test_buf = io.StringIO()\r
        test_ns = dict(ns)\r
        test_ns.update(\r
            expect_eq=expect_eq,\r
            OUTPUT=out,\r
            SOURCE=code,\r
            printed=lambda: test_buf.getvalue(),\r
        )\r
        old_out, old_input = sys.stdout, builtins.input\r
        sys.stdout, builtins.input = test_buf, _no_input\r
        try:\r
            exec(compile(test_src, "<test>", "exec"), test_ns)\r
        except _Mismatch as m:\r
            return {\r
                "passed": False,\r
                "kind": "mismatch",\r
                "message": m.what or "Значение не совпало с ожидаемым",\r
                "expected": repr(m.expected),\r
                "got": repr(m.got),\r
            }\r
        except AssertionError as e:\r
            frames = [f for f in traceback.extract_tb(e.__traceback__) if f.filename == "<test>"]\r
            where = frames[-1].line.strip() if frames and frames[-1].line else ""\r
            msg = str(e) or (f"Не выполнено: {where}" if where else "Проверка не прошла")\r
            return {"passed": False, "kind": "assert", "message": msg}\r
        except KeyboardInterrupt:\r
            raise\r
        except BaseException as e:  # noqa: BLE001 - error inside user's function\r
            info = _error_info(e, "<solution>")\r
            return {\r
                "passed": False,\r
                "kind": "error",\r
                "message": f"{info['type']}: {info['message']}",\r
                "traceback": info["text"],\r
                "line": info["line"],\r
                "hint": info["hint"],\r
            }\r
        finally:\r
            sys.stdout, builtins.input = old_out, old_input\r
\r
    return {"passed": True}\r
\r
\r
def run_tests(code, tests_json):\r
    tests = json.loads(tests_json)\r
    _register_source("<solution>", code)\r
    try:\r
        compile(code, "<solution>", "exec")\r
    except SyntaxError as e:\r
        return json.dumps({"compileError": _error_info(e, "<solution>"), "results": []})\r
\r
    results = []\r
    for i, t in enumerate(tests):\r
        base = {"name": t["name"], "hidden": bool(t.get("hidden", False))}\r
        try:\r
            base.update(_run_one(code, t))\r
        except KeyboardInterrupt:\r
            base.update(\r
                passed=False,\r
                kind="timeout",\r
                message="Время вышло. Похоже на бесконечный цикл.",\r
            )\r
            results.append(base)\r
            for rest in tests[i + 1 :]:\r
                results.append(\r
                    {\r
                        "name": rest["name"],\r
                        "hidden": bool(rest.get("hidden", False)),\r
                        "passed": False,\r
                        "kind": "skipped",\r
                        "message": "Не запущен после таймаута",\r
                    }\r
                )\r
            break\r
        results.append(base)\r
    return json.dumps({"results": results})\r
`,y=`# Step-by-step execution tracer (Python Tutor style).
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
        out.write(value + "\\n")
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
`;let t=null,i=null,u=null,_=0;const s=n=>self.postMessage(n),h=new TextDecoder,x=new TextDecoder;let p="",l="",c=0;function o(){p&&s({type:"stdout",id:_,text:p}),l&&s({type:"stderr",id:_,text:l}),p="",l="",c=performance.now()}function f(){(p.length+l.length>4096||performance.now()-c>40)&&o()}function g(n){if(o(),!i||!u)throw new Error("input() недоступен: браузер не дал SharedArrayBuffer");if(Atomics.store(i,0,0),s({type:"stdin-request",id:_,prompt:n}),Atomics.wait(i,0,0),Atomics.load(i,0)===2)return null;const e=Atomics.load(i,1);return new TextDecoder().decode(u.slice(0,e))}async function b(n){try{const e=new URL("/python-from-zero/pyodide/",self.location.origin).href;t=await(await import(e+"pyodide.mjs")).loadPyodide({indexURL:e}),t.setStdout({write:a=>(p+=h.decode(a,{stream:!0}),f(),a.length)}),t.setStderr({write:a=>(l+=x.decode(a,{stream:!0}),f(),a.length)}),n.interrupt&&t.setInterruptBuffer(new Int32Array(n.interrupt)),n.ctrl&&n.data&&(i=new Int32Array(n.ctrl),u=new Uint8Array(n.data)),t.registerJsModule("_bridge",{readline:g}),t.runPython(m),t.runPython(y),s({type:"ready",version:t.version})}catch(e){s({type:"init-error",message:e instanceof Error?e.message:String(e)})}}function d(n,...e){const r=t.globals.get(n);try{return r(...e)}finally{r.destroy()}}self.onmessage=async n=>{const e=n.data;if(e.type==="init")return b(e);if(!t)return s({type:"fatal",id:e.id,message:"Python ещё не загружен"});_=e.id,c=performance.now();try{if(e.type==="run"){const r=JSON.parse(d("run_main",e.code,JSON.stringify(e.files??{})));o(),s({type:"run-done",id:e.id,result:r})}else if(e.type==="test"){const r=JSON.parse(d("run_tests",e.code,JSON.stringify(e.tests)));o(),s({type:"test-done",id:e.id,report:r})}else if(e.type==="trace"){const r=JSON.parse(d("trace_code",e.code,JSON.stringify(e.stdin),1e3,JSON.stringify(e.files??{})));o(),s({type:"trace-done",id:e.id,result:r})}}catch(r){o(),s({type:"fatal",id:e.id,message:r instanceof Error?r.message:String(r)})}};
