import{j as e}from"./motion-BrjxoMnS.js";import{u as c}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function d(r){const n={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...c(),...r.components},{AiBug:s,Note:i}=n;return s||t("AiBug"),i||t("Note"),e.jsxs(e.Fragment,{children:[e.jsxs(n.p,{children:["С аннотациями ты знаком: ",e.jsx(n.code,{children:"price: int"}),", ",e.jsx(n.code,{children:"-> str | None"}),". Код от Claude покрыт ими целиком, и там встречаются вещи посложнее: ",e.jsx(n.code,{children:"Callable[[str], bool]"}),", ",e.jsx(n.code,{children:'Literal["asc", "desc"]'}),", ",e.jsx(n.code,{children:"Protocol"}),", ",e.jsx(n.code,{children:"TypedDict"}),". Этот урок учит их ",e.jsx(n.strong,{children:"читать"})," и пользоваться ими как картой: сигнатура часто показывает баг раньше, чем тело функции."]}),`
`,e.jsx(n.h2,{children:"Быстрое чтение сигнатур"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`from collections.abc import Callable, Iterable

def pick(items: Iterable[str], test: Callable[[str], bool], limit: int = 10) -> list[str]:
    result = []
    for item in items:
        if test(item):
            result.append(item)
        if len(result) == limit:
            break
    return result

print(pick(["чай", "кофе", "квас"], lambda s: s.startswith("к")))
`})}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Запись"}),e.jsx(n.th,{children:"Читается"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"list[str]"})}),e.jsx(n.td,{children:"список строк"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"dict[str, int]"})}),e.jsx(n.td,{children:"словарь: ключ строка, значение число"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"tuple[int, str]"})}),e.jsx(n.td,{children:"пара: число и строка"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"tuple[int, ...]"})}),e.jsx(n.td,{children:"кортеж чисел любой длины"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"str | None"})}),e.jsxs(n.td,{children:["строка или ",e.jsx(n.code,{children:"None"}),", ",e.jsx(n.strong,{children:"проверь перед использованием"})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"Iterable[str]"})}),e.jsx(n.td,{children:"всё, что можно обойти: список, множество, генератор"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"Callable[[str], bool]"})}),e.jsxs(n.td,{children:["функция: принимает строку, возвращает ",e.jsx(n.code,{children:"bool"})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"Any"})}),e.jsx(n.td,{children:"что угодно, проверки выключены"})]})]})]}),`
`,e.jsxs(n.p,{children:["В старом коде увидишь ",e.jsx(n.code,{children:"Optional[str]"})," (то же, что ",e.jsx(n.code,{children:"str | None"}),"), ",e.jsx(n.code,{children:"List[str]"}),", ",e.jsx(n.code,{children:"Dict[str, int]"}),", ",e.jsx(n.code,{children:"Union[int, str]"}),". Смысл тот же, сейчас пишут короче."]}),`
`,e.jsxs(n.p,{children:["Совет: если функция только ",e.jsx(n.strong,{children:"читает"})," последовательность, в параметре пишут ",e.jsx(n.code,{children:"Iterable"})," или ",e.jsx(n.code,{children:"Sequence"}),". Если меняет её, пишут ",e.jsx(n.code,{children:"list"}),". Увидел ",e.jsx(n.code,{children:"list"})," у функции, которая «просто считает», проверь, не портит ли она твой список."]}),`
`,e.jsx(n.h2,{children:"None в типе это обязательство"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run error",children:`users = [{"id": 1, "name": "Аня"}]

def find_user(user_id: int) -> dict | None:
    for u in users:
        if u["id"] == user_id:
            return u
    return None

print(find_user(1)["name"])
print(find_user(99)["name"])
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"TypeError: 'NoneType' object is not subscriptable"}),". Сигнатура честно предупреждала: ",e.jsx(n.code,{children:"dict | None"}),". Первый вызов сработал, поэтому при ручной проверке баг не видно. Правильный порядок: получил, проверил, использовал."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`users = [{"id": 1, "name": "Аня"}]

def find_user(user_id: int) -> dict | None:
    return next((u for u in users if u["id"] == user_id), None)

user = find_user(99)
if user is None:
    print("нет такого пользователя")
else:
    print(user["name"])
`})}),`
`,e.jsx(s,{task:"bug-optional-ignored"}),`
`,e.jsx(n.h2,{children:"Кто проверяет типы"}),`
`,e.jsxs(n.p,{children:["Python при запуске аннотации не проверяет. Это делает отдельная программа, ",e.jsx(n.code,{children:"mypy"})," или ",e.jsx(n.code,{children:"pyright"})," (она же подчёркивает код в VS Code). Она читает код ",e.jsx(n.strong,{children:"не запуская"})," его:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-text",children:`app.py:9: error: Value of type "dict | None" is not indexable  [index]
app.py:14: error: Argument 1 to "pay" has incompatible type "str"; expected "int"  [arg-type]
app.py:20: error: Missing return statement  [return]
`})}),`
`,e.jsxs(n.p,{children:["Читать просто: файл, строка, что не так, в скобках код правила. Первая ошибка это ровно наш баг с ",e.jsx(n.code,{children:"None"}),", найденный без запуска. Подробно mypy разберём в модуле «Тесты и качество кода»."]}),`
`,e.jsx(i,{tone:"ai",children:e.jsxs(n.p,{children:["ИИ иногда «чинит» жалобы проверяльщика так: ставит ",e.jsx(n.code,{children:"Any"}),", ",e.jsx(n.code,{children:"# type: ignore"})," или ",e.jsx(n.code,{children:"cast(...)"}),". Ошибка исчезает, баг остаётся. Увидел такое в диффе, спроси, что именно оно прячет. А ещё аннотация может просто врать: написано ",e.jsx(n.code,{children:"-> str"}),", а в одной из веток функция ничего не возвращает."]})}),`
`,e.jsx(n.h2,{children:"Literal: только эти значения"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`from typing import Literal

def sort_prices(prices: list[int], order: Literal["asc", "desc"] = "asc") -> list[int]:
    return sorted(prices, reverse=(order == "desc"))

print(sort_prices([3, 1, 2], "desc"))
print(sort_prices([3, 1, 2], "descending"))
`})}),`
`,e.jsxs(n.p,{children:["Вторая строка отсортировала по возрастанию и промолчала. ",e.jsx(n.code,{children:"Literal"})," поможет проверяльщику и подсказкам в редакторе, но при запуске защиты нет. Для данных снаружи нужна настоящая проверка: ",e.jsx(n.code,{children:"if order not in (...)"})," или ",e.jsx(n.code,{children:"Enum"}),"."]}),`
`,e.jsx(n.h2,{children:"Enum как защита"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"Enum"})," ты видел в датаклассах. В отличие от ",e.jsx(n.code,{children:"Literal"}),", он проверяет при запуске:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`from enum import Enum

class Priority(Enum):
    LOW = 1
    NORMAL = 2
    HIGH = 3

print(Priority.HIGH, Priority.HIGH.name, Priority.HIGH.value)
print(Priority(2), Priority["LOW"])
print([p.name for p in Priority])
try:
    Priority["URGENT"]
except KeyError as e:
    print("KeyError:", e)
`})}),`
`,e.jsxs(n.p,{children:["Два способа получить элемент: ",e.jsx(n.code,{children:"Priority(2)"})," по ",e.jsx(n.strong,{children:"значению"})," (иначе ",e.jsx(n.code,{children:"ValueError"}),") и ",e.jsx(n.code,{children:'Priority["LOW"]'})," по ",e.jsx(n.strong,{children:"имени"})," (иначе ",e.jsx(n.code,{children:"KeyError"}),")."]}),`
`,e.jsxs(n.p,{children:["Обычный ",e.jsx(n.code,{children:"Enum"})," не равен своему значению и не умеет сортироваться. Для частых случаев есть ",e.jsx(n.code,{children:"StrEnum"})," и ",e.jsx(n.code,{children:"IntEnum"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`import json
from enum import Enum, IntEnum, StrEnum

class Plain(Enum):
    PAID = "paid"

class Status(StrEnum):
    PAID = "paid"

class Level(IntEnum):
    LOW = 1
    HIGH = 3

print(Plain.PAID == "paid", Status.PAID == "paid")
print(json.dumps({"status": Status.PAID}))
print(Level.HIGH > Level.LOW, max(Level).name)
try:
    json.dumps({"status": Plain.PAID})
except TypeError as e:
    print("TypeError:", e)
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"StrEnum"})," это одновременно и элемент перечисления, и строка. Он удобен, когда данные уходят в JSON или приходят из него."]}),`
`,e.jsx(n.h2,{children:"TypedDict: форма словаря"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`from typing import TypedDict

class User(TypedDict):
    name: str
    age: int

def label(user: User) -> str:
    return f"{user['name']}, {user['age']}"

u: User = {"name": "Аня", "age": 20}
print(label(u), type(u))
`})}),`
`,e.jsxs(n.p,{children:["При запуске это самый обычный ",e.jsx(n.code,{children:"dict"}),". ",e.jsx(n.code,{children:"TypedDict"})," только описывает, какие ключи в нём ждут. Встретишь его там, где данные приходят готовым словарём, например из API."]}),`
`,e.jsx(n.h2,{children:"Protocol: утиная типизация с подписью"}),`
`,e.jsxs(n.p,{children:["Функции нужен «кто угодно с методом ",e.jsx(n.code,{children:"send"}),"». Наследование не требуется, это описывает ",e.jsx(n.code,{children:"Protocol"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`from typing import Protocol

class Sender(Protocol):
    def send(self, text: str) -> bool: ...

class Email:
    def send(self, text: str) -> bool:
        print("письмо:", text)
        return True

class Sms:
    def send(self, text: str) -> bool:
        print("смс:", text[:5])
        return True

def broadcast(senders: list[Sender], text: str) -> int:
    return sum(s.send(text) for s in senders)

print(broadcast([Email(), Sms()], "привет всем"))
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"Email"})," и ",e.jsx(n.code,{children:"Sms"})," ничего не знают про ",e.jsx(n.code,{children:"Sender"}),", но подходят, потому что у них есть нужный метод. Читай ",e.jsx(n.code,{children:"Protocol"})," как список требований: «передай сюда объект, который умеет вот это»."]}),`
`,e.jsx(n.h2,{children:"Сколько типов нужно"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Подписывай функции: параметры и результат. Это самое полезное."}),`
`,e.jsxs(n.li,{children:["Локальные переменные обычно не нужно: по ",e.jsx(n.code,{children:"total = 0"})," и так всё видно."]}),`
`,e.jsxs(n.li,{children:["Пустую коллекцию стоит подписать: ",e.jsx(n.code,{children:"seen: set[str] = set()"}),"."]}),`
`,e.jsxs(n.li,{children:["Тип длиннее половины строки вынеси в имя: ",e.jsx(n.code,{children:"type Prices = dict[str, list[int]]"}),"."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Итог"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Сигнатура это обещание, но при запуске его никто не проверяет."}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"X | None"})," в результате: сначала проверь на ",e.jsx(n.code,{children:"None"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"Literal"})," и ",e.jsx(n.code,{children:"TypedDict"})," помогают редактору, ",e.jsx(n.code,{children:"Enum"})," защищает и при запуске."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:'Status("paid")'})," ищет по значению, ",e.jsx(n.code,{children:'Status["PAID"]'})," по имени."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"StrEnum"})," равен строке и пишется в JSON, обычный ",e.jsx(n.code,{children:"Enum"})," нет."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"Any"}),", ",e.jsx(n.code,{children:"cast"})," и ",e.jsx(n.code,{children:"# type: ignore"})," в диффе: повод спросить, что спрятали."]}),`
`]})]})}function x(r={}){const{wrapper:n}={...c(),...r.components};return n?e.jsx(n,{...r,children:e.jsx(d,{...r})}):d(r)}function t(r,n){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{x as default};
