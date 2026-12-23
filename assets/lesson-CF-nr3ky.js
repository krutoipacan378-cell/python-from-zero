import{j as n}from"./motion-BrjxoMnS.js";import{u as c}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function d(r){const e={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...c(),...r.components},{AiBug:t,Note:i}=e;return t||s("AiBug"),i||s("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:["Открыл файл, закрой. Начал транзакцию, заверши или откати. Поменял настройку на время, верни обратно. Везде один рисунок: «начало, работа, ",n.jsx(e.strong,{children:"обязательный"})," конец». В Python за обязательный конец отвечает ",n.jsx(e.code,{children:"with"}),". Свой вариант с классом и ",n.jsx(e.code,{children:"__enter__"}),"/",n.jsx(e.code,{children:"__exit__"})," ты писал в прошлом модуле. Теперь короткий способ, который встречается в коде чаще."]}),`
`,n.jsx(e.h2,{children:"Что гарантирует with"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from pathlib import Path

Path("a.txt").write_text("привет", encoding="utf-8")

try:
    with open("a.txt", encoding="utf-8") as f:
        print(f.read())
        raise ValueError("сбой посреди работы")
except ValueError:
    print("файл закрыт?", f.closed)
`})}),`
`,n.jsxs(e.p,{children:["Ошибка случилась внутри блока, а файл всё равно закрыт. Это то же самое, что ",n.jsx(e.code,{children:"try/finally"}),", только забыть нельзя."]}),`
`,n.jsxs(e.p,{children:["Заметь, что имя ",n.jsx(e.code,{children:"f"})," после блока существует, но файл уже закрыт:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`from pathlib import Path

Path("a.txt").write_text("привет", encoding="utf-8")

with open("a.txt", encoding="utf-8") as f:
    pass
print(f.read())
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"ValueError: I/O operation on closed file"}),". Всё чтение должно происходить внутри блока."]}),`
`,n.jsx(e.h2,{children:"@contextmanager: генератор с одним yield"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from contextlib import contextmanager

@contextmanager
def section(title):
    print(f"=== {title}")
    try:
        yield
    finally:
        print(f"=== конец: {title}")

with section("загрузка"):
    print("работаю")
`})}),`
`,n.jsxs(e.p,{children:["Генератор делится точкой ",n.jsx(e.code,{children:"yield"})," на две части:"]}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Часть"}),n.jsx(e.th,{children:"Когда выполняется"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:["до ",n.jsx(e.code,{children:"yield"})]}),n.jsxs(e.td,{children:["при входе в ",n.jsx(e.code,{children:"with"})]})]}),n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:["сам ",n.jsx(e.code,{children:"yield"})]}),n.jsx(e.td,{children:"здесь работает тело блока"})]}),n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:["после ",n.jsx(e.code,{children:"yield"}),", в ",n.jsx(e.code,{children:"finally"})]}),n.jsx(e.td,{children:"при выходе, даже если была ошибка"})]})]})]}),`
`,n.jsxs(e.p,{children:["Значение, которое отдал ",n.jsx(e.code,{children:"yield"}),", попадает в переменную после ",n.jsx(e.code,{children:"as"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from contextlib import contextmanager

@contextmanager
def collecting():
    items = []
    try:
        yield items
    finally:
        print("собрано:", len(items))

with collecting() as bag:
    bag.append("чай")
    bag.append("хлеб")
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"yield"})," должен сработать ",n.jsx(e.strong,{children:"ровно один раз"}),"."]}),`
`,n.jsx(e.h2,{children:"Почему нельзя без try/finally"}),`
`,n.jsxs(e.p,{children:["Если в теле ",n.jsx(e.code,{children:"with"})," случилась ошибка, она возникает внутри генератора прямо на строке ",n.jsx(e.code,{children:"yield"}),". Без ",n.jsx(e.code,{children:"try/finally"})," код после ",n.jsx(e.code,{children:"yield"})," просто не выполнится:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from contextlib import contextmanager

settings = {"debug": False}

@contextmanager
def debug_mode():
    settings["debug"] = True
    yield
    settings["debug"] = False     # при ошибке сюда не дойдём

try:
    with debug_mode():
        raise ValueError("сбой")
except ValueError:
    pass

print(settings)
`})}),`
`,n.jsx(e.p,{children:"Режим отладки остался включён. Пока ошибок нет, код работает идеально, поэтому такой баг легко проходит ревью."}),`
`,n.jsx(i,{tone:"ai",children:n.jsxs(e.p,{children:["Увидел ",n.jsx(e.code,{children:"@contextmanager"}),", ищи ",n.jsx(e.code,{children:"try"})," и ",n.jsx(e.code,{children:"finally"})," вокруг ",n.jsx(e.code,{children:"yield"}),". Нет их, значит уборка не произойдёт именно тогда, когда она важнее всего, при сбое. Это одно из самых частых упущений ИИ в таком коде."]})}),`
`,n.jsx(t,{task:"bug-no-finally"}),`
`,n.jsx(e.h2,{children:"Откат при ошибке"}),`
`,n.jsxs(e.p,{children:["Иногда при ошибке нужно сделать не то же, что при успехе. Тогда используют ",n.jsx(e.code,{children:"except"})," и ",n.jsx(e.code,{children:"else"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from contextlib import contextmanager

@contextmanager
def transaction(db):
    saved = list(db)
    try:
        yield db
    except Exception:
        db[:] = saved
        print("откат")
        raise
    else:
        print("сохранено")

db = ["старое"]
with transaction(db):
    db.append("новое")

try:
    with transaction(db):
        db.append("лишнее")
        raise ValueError("сбой")
except ValueError:
    print("ошибка дошла")
print(db)
`})}),`
`,n.jsxs(e.p,{children:["Здесь важно слово ",n.jsx(e.code,{children:"raise"}),". Без него ошибка исчезнет, и программа решит, что всё удалось. Так устроены транзакции в базах данных, ты встретишь их в модуле «Реальные инструменты»."]}),`
`,n.jsx(e.h2,{children:"Несколько менеджеров сразу"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from contextlib import contextmanager

@contextmanager
def step(name):
    print("вход", name)
    try:
        yield
    finally:
        print("выход", name)

with step("A"), step("B"):
    print("тело")
`})}),`
`,n.jsxs(e.p,{children:["Закрываются в обратном порядке, как вложенные скобки. Типичный случай: ",n.jsx(e.code,{children:'with open("in.txt") as src, open("out.txt", "w") as dst:'}),"."]}),`
`,n.jsx(e.h2,{children:"Готовые менеджеры"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`import io
from contextlib import suppress, redirect_stdout
from pathlib import Path

with suppress(FileNotFoundError):
    Path("нет-такого.txt").unlink()
    print("эта строка не выполнится")
print("идём дальше")

buffer = io.StringIO()
with redirect_stdout(buffer):
    print("это ушло в буфер")
print("поймано:", buffer.getvalue().strip())
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"suppress(Ошибка)"})," это вежливая форма ",n.jsx(e.code,{children:"try/except/pass"}),": сразу видно, какую ошибку разрешили пропустить. Но запомни: после ошибки ",n.jsx(e.strong,{children:"остаток блока не выполняется"}),". Поэтому внутри держат одну строку. ",n.jsx(e.code,{children:"suppress(Exception)"})," так же плох, как голый ",n.jsx(e.code,{children:"except: pass"}),"."]}),`
`,n.jsxs(e.p,{children:["Другие, которые ты встретишь: ",n.jsx(e.code,{children:"tempfile.TemporaryDirectory()"})," (временная папка, которая сама удалится), ",n.jsx(e.code,{children:"threading.Lock()"})," (замок между потоками), соединения с базой."]}),`
`,n.jsx(e.h2,{children:"Ловушка: генератор и with"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from pathlib import Path

Path("log.txt").write_text("a\\nb\\n", encoding="utf-8")

def read_lines(path):
    with open(path, encoding="utf-8") as f:
        return (line.strip() for line in f)

try:
    print(list(read_lines("log.txt")))
except ValueError as e:
    print("ValueError:", e)
`})}),`
`,n.jsxs(e.p,{children:["Здесь встретились две темы. Генератор ленивый: строки он прочитает потом. Но ",n.jsx(e.code,{children:"return"})," завершает блок ",n.jsx(e.code,{children:"with"}),", и к моменту чтения файл закрыт. Верни список ",n.jsx(e.code,{children:"[...]"})," или сделай саму функцию генератором с ",n.jsx(e.code,{children:"yield"})," внутри ",n.jsx(e.code,{children:"with"}),"."]}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"with"})," гарантирует уборку при любом исходе."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"@contextmanager"}),": до ",n.jsx(e.code,{children:"yield"})," вход, после выход, вокруг ",n.jsx(e.code,{children:"yield"})," обязательно ",n.jsx(e.code,{children:"try/finally"}),"."]}),`
`,n.jsxs(e.li,{children:["Откат делается в ",n.jsx(e.code,{children:"except"}),", и там нужен ",n.jsx(e.code,{children:"raise"}),"."]}),`
`,n.jsx(e.li,{children:"Несколько менеджеров закрываются в обратном порядке."}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"suppress(КонкретнаяОшибка)"})," с одной строкой внутри."]}),`
`,n.jsxs(e.li,{children:["Не возвращай ленивый генератор из блока ",n.jsx(e.code,{children:"with open(...)"}),"."]}),`
`]})]})}function h(r={}){const{wrapper:e}={...c(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(d,{...r})}):d(r)}function s(r,e){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{h as default};
