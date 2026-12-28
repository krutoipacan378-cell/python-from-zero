# Real tools inside the browser: an event loop for asyncio, files for pytest, the practice `requests`.
import asyncio as _asyncio
import time as _time_mod
import types as _types


class _Clock:
    """What the event loop waits on. In tests the time is virtual, so sleep(10) takes no time."""

    def __init__(self, virtual):
        self.virtual = virtual
        self.shift = 0.0

    def time(self):
        return self.shift if self.virtual else _time_mod.monotonic()

    def select(self, timeout=None):
        if timeout is None:
            raise RuntimeError("все корутины ждут друг друга, и разбудить их некому")
        if timeout > 0:
            if self.virtual:
                self.shift += timeout
            else:
                end = _time_mod.monotonic() + timeout
                while (left := end - _time_mod.monotonic()) > 0:
                    _time_mod.sleep(min(left, 0.02))
        return []

    def close(self):
        pass


class _BrowserLoop(_asyncio.BaseEventLoop):
    def __init__(self, virtual):
        super().__init__()
        self._selector = _Clock(virtual)
        self._clock_resolution = 1e-9

    def time(self):
        return self._selector.time()

    def _process_events(self, events):
        pass

    def _write_to_self(self):
        pass

    def run_in_executor(self, executor, func, *args):
        # No threads in the browser: the function runs right here.
        fut = self.create_future()
        try:
            fut.set_result(func(*args))
        except Exception as e:  # noqa: BLE001
            fut.set_exception(e)
        return fut


class _BrowserPolicy(_asyncio.DefaultEventLoopPolicy):
    virtual = False

    def new_event_loop(self):
        return _BrowserLoop(self.virtual)


class _Tools:
    """Wraps one run of a program that uses asyncio or pytest."""

    def __init__(self, code, filename, ns, virtual):
        self.code, self.filename, self.ns, self.virtual = code, filename, ns, virtual

    def __enter__(self):
        if "pytest" in self.code:
            path = os.path.join(_WORK, "main.py")
            if not os.path.exists(path):
                with open(path, "w", encoding="utf-8") as f:
                    f.write(self.code)
            self.ns["__file__"] = path
            os.environ["PYTEST_ADDOPTS"] = "-p no:cacheprovider --color=no --capture=sys"
            os.environ["PYTEST_DISABLE_PLUGIN_AUTOLOAD"] = "1"
        if "asyncio" in self.code:
            self.policy = _asyncio.get_event_loop_policy()
            self.running = _asyncio._get_running_loop()
            mine = _BrowserPolicy()
            mine.virtual = self.virtual
            _asyncio._set_running_loop(None)
            _asyncio.set_event_loop_policy(mine)
        else:
            self.policy = None

    def __exit__(self, *exc):
        if self.policy is not None:
            _asyncio.set_event_loop_policy(self.policy)
            _asyncio._set_running_loop(self.running)
        return False


def _run_pytest(code, ns):
    """The Run button is the `pytest` command for a file with tests."""
    if "pytest" in ns and "pytest.main" not in code and any(n.startswith(("test_", "Test")) for n in ns):
        print("$ pytest -q main.py")
        ns["pytest"].main(["-q", "main.py"])


def _install_requests(source):
    mod = _types.ModuleType("requests")
    mod.__file__ = "requests.py"
    exec(compile(source, "requests.py", "exec"), mod.__dict__)
    sys.modules["requests"] = mod
    sys.modules["requests.exceptions"] = mod.exceptions


def catches(test, **impl):
    """Tests for the user's tests: does `test()` fail when a function is replaced with `impl`?"""
    ns = test.__globals__
    old = {name: ns[name] for name in impl if name in ns}
    ns.update(impl)
    try:
        test()
    except KeyboardInterrupt:
        raise
    except BaseException as e:  # noqa: BLE001 - any failure counts as "caught"
        return type(e).__name__
    finally:
        ns.update(old)
    return ""


def pytest_report(source, files=None):
    """Runs the user's file under pytest next to `files`; returns (passed, failed) test names."""
    import contextlib
    import pytest

    class Collect:
        def __init__(self):
            self.passed, self.failed = [], []

        def pytest_runtest_logreport(self, report):
            name = report.nodeid.split("::", 1)[-1]
            if report.failed:
                self.failed.append(name)
            elif report.when == "call" and report.passed:
                self.passed.append(name)

        def pytest_collectreport(self, report):
            if report.failed:
                self.failed.append(f"{report.nodeid}: {report.longrepr}"[-300:])

    _fresh_workdir({**(files or {}), "test_mine.py": source})
    seen = Collect()
    with contextlib.redirect_stdout(io.StringIO()):
        pytest.main(["-q", "-p", "no:cacheprovider", "test_mine.py"], plugins=[seen])
    return seen.passed, seen.failed
