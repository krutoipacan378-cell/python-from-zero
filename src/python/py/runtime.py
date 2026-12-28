# Runtime helpers loaded once into the Pyodide interpreter.
# Shared by the browser worker and scripts/verify-content.ts (Node).
#
#   run_main(code)              -> JSON  interactive run, streams to real stdout
#   run_tests(code, tests_json) -> JSON  hidden-test harness
#
import builtins
import io
import json
import linecache
import importlib
import math
import os
import shutil
import sys
import traceback

# Recursion through C slots (property setters, __eq__, __str__) overflows the WebAssembly
# stack before Python's default limit of 1000 and kills the interpreter. A lower limit
# turns it into a normal RecursionError.
sys.setrecursionlimit(400)

_ERROR_HINTS = {
    "NameError": "Имя не найдено. Проверь опечатку и то, что переменная создана до использования.",
    "TypeError": "Операция применена к значению неподходящего типа. Посмотри на типы операндов.",
    "ValueError": "Тип подходит, а значение нет. Например, int('abc').",
    "IndexError": "Индекс вне диапазона. Последний индекс равен len(x) - 1.",
    "KeyError": "Такого ключа нет в словаре. Проверь ключ через `in` или используй .get().",
    "ZeroDivisionError": "Деление на ноль.",
    "SyntaxError": "Python не смог разобрать код. Проверь двоеточия, скобки и кавычки.",
    "IndentationError": "Неверный отступ. Тело блока сдвигается на 4 пробела.",
    "AttributeError": "У объекта нет такого атрибута или метода.",
    "RecursionError": "Слишком глубокая рекурсия. Скорее всего, нет базового случая.",
    "EOFError": "input() не получил данных.",
    "UnboundLocalError": "Локальная переменная используется до присваивания.",
}


def _register_source(filename, source):
    """Make the source visible to traceback/linecache so frames show code lines."""
    linecache.cache[filename] = (len(source), None, source.splitlines(True), filename)


def _error_info(exc, filename):
    etype = type(exc).__name__
    tbe = traceback.TracebackException.from_exception(exc)
    frames = [f for f in tbe.stack if f.filename == filename]
    line = None
    if isinstance(exc, SyntaxError) and getattr(exc, "filename", None) == filename:
        line = exc.lineno
    elif frames:
        line = frames[-1].lineno

    out = []
    if frames:
        out.append("Traceback (most recent call last):")
        for f in frames:
            name = "<module>" if f.name == "<module>" else f.name
            out.append(f'  File "{f.filename}", line {f.lineno}, in {name}')
            if f.line:
                out.append("    " + f.line.strip())
    out.extend(s.rstrip("\n") for s in tbe.format_exception_only())
    text = "\n".join(out) + "\n"
    message = str(exc)
    if isinstance(exc, SyntaxError):
        message = exc.msg
    return {
        "type": etype,
        "message": message,
        "line": line,
        "text": text,
        "hint": _ERROR_HINTS.get(etype),
    }


# ----------------------------------------------------------------------
# Working directory: every run starts in a fresh, empty folder
# ----------------------------------------------------------------------
_WORK = "/tmp/work"


def _fresh_workdir(files=None):
    """Recreate the working folder, write task files, forget user modules."""
    try:
        os.chdir("/")
    except OSError:
        pass
    shutil.rmtree(_WORK, ignore_errors=True)
    os.makedirs(_WORK, exist_ok=True)
    os.chdir(_WORK)
    stale = [n for n, m in list(sys.modules.items()) if (getattr(m, "__file__", None) or "").startswith(_WORK)]
    for name in stale:
        del sys.modules[name]
    if _WORK not in sys.path:
        sys.path.insert(0, _WORK)
    importlib.invalidate_caches()
    if "requests" in sys.modules:
        sys.modules["requests"]._reset()
    for name, content in (files or {}).items():
        path = os.path.join(_WORK, name)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "w", encoding="utf-8") as f:
            f.write(content)


# ----------------------------------------------------------------------
# Interactive run
# ----------------------------------------------------------------------
def _interactive_input(prompt=""):
    sys.stdout.flush()
    import _bridge  # registered by the worker

    value = _bridge.readline(str(prompt))
    if value is None:
        raise KeyboardInterrupt
    return value


def run_main(code, files_json="{}"):
    filename = "<main.py>"
    _fresh_workdir(json.loads(files_json))
    _register_source(filename, code)
    ns = {"__name__": "__main__", "__builtins__": builtins}
    old_input = builtins.input
    builtins.input = _interactive_input
    try:
        with _Tools(code, filename, ns, virtual=False):
            exec(compile(code, filename, "exec"), ns)
            _run_pytest(code, ns)
        result = {"ok": True}
    except KeyboardInterrupt:
        result = {"ok": False, "interrupted": True}
    except SystemExit:
        result = {"ok": True}
    except BaseException as e:  # noqa: BLE001 - report every user error
        info = _error_info(e, filename)
        sys.stdout.flush()
        sys.stderr.write(info["text"])
        result = {"ok": False, "error": info}
    finally:
        builtins.input = old_input
        sys.stdout.flush()
        sys.stderr.flush()
    return json.dumps(result)


# ----------------------------------------------------------------------
# Hidden-test harness
# ----------------------------------------------------------------------
class _Mismatch(AssertionError):
    def __init__(self, got, expected, what=""):
        super().__init__(what)
        self.got = got
        self.expected = expected
        self.what = what


def _equal(a, b):
    # True == 1 in Python; in tests a bool must be a bool.
    if isinstance(a, bool) or isinstance(b, bool):
        return type(a) is type(b) and a == b
    if isinstance(a, float) or isinstance(b, float):
        try:
            return math.isclose(a, b, rel_tol=1e-9, abs_tol=1e-9)
        except TypeError:
            return False
    return a == b


def expect_eq(got, expected, what=""):
    """Test helper: compare and report both values on mismatch."""
    if not _equal(got, expected):
        raise _Mismatch(got, expected, what)


def _norm(text):
    lines = [ln.rstrip() for ln in text.replace("\r\n", "\n").split("\n")]
    while lines and lines[-1] == "":
        lines.pop()
    return lines


def _no_input(prompt=""):
    raise EOFError("input() в этом тесте не ожидается")


def _exec_solution(code, stdin):
    filename = "<solution>"
    buf = io.StringIO()
    feed = list(stdin)

    def fake_input(prompt=""):
        if not feed:
            raise EOFError("тест не подал больше строк ввода: input() вызван лишний раз")
        return str(feed.pop(0))

    ns = {"__name__": "__main__", "__builtins__": builtins}
    old_out, old_input = sys.stdout, builtins.input
    sys.stdout, builtins.input = buf, fake_input
    err = None
    try:
        with _Tools(code, filename, ns, virtual=True):
            exec(compile(code, filename, "exec"), ns)
    except KeyboardInterrupt:
        raise
    except SystemExit:
        pass
    except BaseException as e:  # noqa: BLE001
        err = _error_info(e, filename)
    finally:
        sys.stdout, builtins.input = old_out, old_input
    return ns, buf.getvalue(), err


def _compare_output(expected_text, got_text):
    exp, got = _norm(expected_text), _norm(got_text)
    if exp == got:
        return None
    n = max(len(exp), len(got))
    for i in range(n):
        e = exp[i] if i < len(exp) else None
        g = got[i] if i < len(got) else None
        if e != g:
            if g is None:
                msg = f"Строка {i + 1}: ожидалось {e!r}, но вывод закончился"
            elif e is None:
                msg = f"Строка {i + 1}: лишний вывод {g!r}"
            else:
                msg = f"Строка {i + 1}: ожидалось {e!r}, получено {g!r}"
            return {
                "passed": False,
                "kind": "output",
                "message": msg,
                "expected": "\n".join(exp),
                "got": "\n".join(got),
            }
    return None


def _run_one(code, test):
    _fresh_workdir(test.get("files"))
    ns, out, err = _exec_solution(code, test.get("stdin", []))
    if err:
        return {
            "passed": False,
            "kind": "error",
            "message": f"{err['type']}: {err['message']}",
            "traceback": err["text"],
            "line": err["line"],
            "hint": err["hint"],
        }

    if "output" in test:
        bad = _compare_output(test["output"], out)
        if bad:
            return bad

    if "code" in test:
        test_src = test["code"]
        _register_source("<test>", test_src)
        test_buf = io.StringIO()
        test_ns = dict(ns)
        test_ns.update(
            expect_eq=expect_eq,
            OUTPUT=out,
            SOURCE=code,
            printed=lambda: test_buf.getvalue(),
            catches=catches,
            pytest_report=pytest_report,
        )
        old_out, old_input = sys.stdout, builtins.input
        sys.stdout, builtins.input = test_buf, _no_input
        try:
            with _Tools(test_src, "<test>", test_ns, virtual=True):
                exec(compile(test_src, "<test>", "exec"), test_ns)
        except _Mismatch as m:
            return {
                "passed": False,
                "kind": "mismatch",
                "message": m.what or "Значение не совпало с ожидаемым",
                "expected": repr(m.expected),
                "got": repr(m.got),
            }
        except AssertionError as e:
            frames = [f for f in traceback.extract_tb(e.__traceback__) if f.filename == "<test>"]
            where = frames[-1].line.strip() if frames and frames[-1].line else ""
            msg = str(e) or (f"Не выполнено: {where}" if where else "Проверка не прошла")
            return {"passed": False, "kind": "assert", "message": msg}
        except KeyboardInterrupt:
            raise
        except BaseException as e:  # noqa: BLE001 - error inside user's function
            info = _error_info(e, "<solution>")
            return {
                "passed": False,
                "kind": "error",
                "message": f"{info['type']}: {info['message']}",
                "traceback": info["text"],
                "line": info["line"],
                "hint": info["hint"],
            }
        finally:
            sys.stdout, builtins.input = old_out, old_input

    return {"passed": True}


def run_tests(code, tests_json):
    tests = json.loads(tests_json)
    _register_source("<solution>", code)
    try:
        compile(code, "<solution>", "exec")
    except SyntaxError as e:
        return json.dumps({"compileError": _error_info(e, "<solution>"), "results": []})

    results = []
    for i, t in enumerate(tests):
        base = {"name": t["name"], "hidden": bool(t.get("hidden", False))}
        try:
            base.update(_run_one(code, t))
        except KeyboardInterrupt:
            base.update(
                passed=False,
                kind="timeout",
                message="Время вышло. Похоже на бесконечный цикл.",
            )
            results.append(base)
            for rest in tests[i + 1 :]:
                results.append(
                    {
                        "name": rest["name"],
                        "hidden": bool(rest.get("hidden", False)),
                        "passed": False,
                        "kind": "skipped",
                        "message": "Не запущен после таймаута",
                    }
                )
            break
        results.append(base)
    return json.dumps({"results": results})
