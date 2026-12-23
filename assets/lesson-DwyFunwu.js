import{j as e}from"./motion-BrjxoMnS.js";import{u as a}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function d(s){const n={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...a(),...s.components},{AiBug:r,Note:t}=n;return r||c("AiBug"),t||c("Note"),e.jsxs(e.Fragment,{children:[e.jsxs(n.p,{children:["Половина классов в реальных проектах это просто «коробка с полями»: товар, пользователь, настройки. Писать для них ",e.jsx(n.code,{children:"__init__"}),", ",e.jsx(n.code,{children:"__repr__"})," и ",e.jsx(n.code,{children:"__eq__"})," руками скучно, и там легко ошибиться. ",e.jsx(n.code,{children:"@dataclass"})," пишет их за тебя. Claude использует датаклассы постоянно."]}),`
`,e.jsx(n.h2,{children:"Было и стало"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`from dataclasses import dataclass

class ProductOld:
    def __init__(self, name, price, qty=1):
        self.name = name
        self.price = price
        self.qty = qty

    def __repr__(self):
        return f"ProductOld(name={self.name!r}, price={self.price!r}, qty={self.qty!r})"

    def __eq__(self, other):
        return isinstance(other, ProductOld) and (self.name, self.price, self.qty) == (other.name, other.price, other.qty)

@dataclass
class Product:
    name: str
    price: int
    qty: int = 1

print(ProductOld("чай", 100))
print(Product("чай", 100))
print(Product("чай", 100) == Product("чай", 100))
`})}),`
`,e.jsxs(n.p,{children:["Три строки с полями вместо трёх методов. ",e.jsx(n.code,{children:"@dataclass"})," читает список полей и создаёт ",e.jsx(n.code,{children:"__init__"}),", ",e.jsx(n.code,{children:"__repr__"})," и ",e.jsx(n.code,{children:"__eq__"}),". Во всём остальном это обычный класс, методы и свойства добавляются как всегда:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`from dataclasses import dataclass

@dataclass
class Product:
    name: str
    price: int
    qty: int = 1

    @property
    def total(self):
        return self.price * self.qty

p = Product("чай", 100, qty=3)
p.qty += 1
print(p, p.total)
`})}),`
`,e.jsxs(n.p,{children:["Поля без значения по умолчанию должны идти ",e.jsx(n.strong,{children:"раньше"})," полей со значением, как параметры функции."]}),`
`,e.jsx(n.h2,{children:"Тип пишется, но не проверяется"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`from dataclasses import dataclass

@dataclass
class Product:
    name: str
    price: int

p = Product("чай", "100")
print(p)
print(p.price * 2)
`})}),`
`,e.jsxs(n.p,{children:["Мы написали ",e.jsx(n.code,{children:"price: int"}),", передали строку, и Python промолчал. Аннотации это подсказка для людей и редактора. Если данные пришли из файла, формы или ",e.jsx(n.code,{children:"input()"}),", превращать их в нужный тип должен ты."]}),`
`,e.jsx(r,{task:"bug-csv-dataclass"}),`
`,e.jsx(n.h2,{children:"Без аннотации это не поле"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`from dataclasses import dataclass

@dataclass
class Task:
    title: str
    done = False      # забыли «: bool»

print(Task("помыть посуду"))
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"done"})," в выводе нет. ",e.jsx(n.code,{children:"@dataclass"})," видит только строки с аннотацией, а ",e.jsx(n.code,{children:"done = False"})," осталось атрибутом класса, одним на всех. Правильно: ",e.jsx(n.code,{children:"done: bool = False"}),"."]}),`
`,e.jsx(n.h2,{children:"Списки по умолчанию: default_factory"}),`
`,e.jsx(n.p,{children:"Помнишь ловушку с общим списком? Датакласс её замечает и отказывается создавать класс:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run error",children:`from dataclasses import dataclass

@dataclass
class Order:
    client: str
    items: list = []
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"ValueError: mutable default <class 'list'> for field items is not allowed: use default_factory"}),". Сообщение сразу говорит, что делать:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`from dataclasses import dataclass, field

@dataclass
class Order:
    client: str
    items: list = field(default_factory=list)

a = Order("Аня")
b = Order("Борис")
a.items.append("чай")
print(a)
print(b)
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"default_factory=list"})," значит «для каждого нового объекта вызови ",e.jsx(n.code,{children:"list()"}),"». Скобок после ",e.jsx(n.code,{children:"list"})," нет: передаём саму функцию, а не её результат."]}),`
`,e.jsxs(n.h2,{children:["Проверка данных: ",e.jsx(n.strong,{children:"post_init"})]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"__init__"})," написан за тебя, но после него вызывается ",e.jsx(n.code,{children:"__post_init__"}),". Это место для проверок и вычислений:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`from dataclasses import dataclass

@dataclass
class Booking:
    guest: str
    nights: int

    def __post_init__(self):
        self.guest = self.guest.strip()
        if self.nights < 1:
            raise ValueError(f"ночей должно быть не меньше 1, а не {self.nights}")

print(Booking("  Аня ", 2))
try:
    Booking("Борис", 0)
except ValueError as e:
    print("ошибка:", e)
`})}),`
`,e.jsxs(n.p,{children:["Проверка срабатывает только ",e.jsx(n.strong,{children:"при создании"}),". ",e.jsx(n.code,{children:"booking.nights = -5"})," потом пройдёт. Если это важно, бери ",e.jsx(n.code,{children:"@property"})," с setter или ",e.jsx(n.code,{children:"frozen=True"}),"."]}),`
`,e.jsx(n.h2,{children:"frozen: неизменяемый объект"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`from dataclasses import dataclass, replace

@dataclass(frozen=True)
class Settings:
    theme: str
    font_size: int = 14

s = Settings("dark")
try:
    s.theme = "light"
except AttributeError as e:
    print(type(e).__name__, e)

s2 = replace(s, theme="light")
print(s, s2)
print({s, Settings("dark")})
`})}),`
`,e.jsxs(n.p,{children:["Изменить замороженный объект нельзя, зато ",e.jsx(n.code,{children:"replace"})," делает копию с новыми значениями. Бонус: ",e.jsx(n.code,{children:"frozen=True"})," добавляет ",e.jsx(n.code,{children:"__hash__"}),", и объект можно класть в ",e.jsx(n.code,{children:"set"})," и использовать ключом словаря."]}),`
`,e.jsxs(n.p,{children:["Замораживаются только сами атрибуты. Если поле это список, в него по-прежнему можно делать ",e.jsx(n.code,{children:"append"}),"."]}),`
`,e.jsx(n.h2,{children:"Сортировка: order=True"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`from dataclasses import dataclass

@dataclass(order=True)
class Score:
    points: int
    name: str

print(sorted([Score(70, "Борис"), Score(90, "Аня"), Score(70, "Алла")]))
`})}),`
`,e.jsxs(n.p,{children:["Объекты сравниваются как кортежи полей: сначала ",e.jsx(n.code,{children:"points"}),", при равенстве ",e.jsx(n.code,{children:"name"}),". Порядок полей в классе решает всё."]}),`
`,e.jsx(n.h2,{children:"В словарь, в JSON и обратно"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`import json
from dataclasses import dataclass, asdict, field

@dataclass
class Item:
    name: str
    price: int

@dataclass
class Order:
    client: str
    items: list = field(default_factory=list)

order = Order("Аня", [Item("чай", 100), Item("хлеб", 50)])
text = json.dumps(asdict(order), ensure_ascii=False)
print(text)

data = json.loads(text)
restored = Order(data["client"], [Item(**d) for d in data["items"]])
print(restored == order)
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"asdict"})," превращает в словари и сам объект, и всё, что внутри. Обратно само ничего не собирается: если написать ",e.jsx(n.code,{children:"Order(**data)"}),", в ",e.jsx(n.code,{children:"items"})," окажутся словари, и ",e.jsx(n.code,{children:"order.items[0].price"})," упадёт с ",e.jsx(n.code,{children:"AttributeError"}),". Вложенные объекты собирают явно: ",e.jsx(n.code,{children:"Item(**d)"})," раскладывает словарь по именам параметров."]}),`
`,e.jsx(t,{tone:"ai",children:e.jsxs(n.p,{children:["Типичная связка в коде от ИИ: «прочитал JSON, сделал ",e.jsx(n.code,{children:"Order(**data)"}),", дальше работаю как с объектами». Проверь две вещи: собраны ли вложенные объекты и что будет, если в JSON есть лишний ключ (",e.jsx(n.code,{children:"TypeError: ... got an unexpected keyword argument"}),") или не хватает нужного."]})}),`
`,e.jsx(n.h2,{children:"Enum: выбор из списка"}),`
`,e.jsxs(n.p,{children:["Статус заказа строкой легко написать с опечаткой. ",e.jsx(n.code,{children:"Enum"})," разрешает только заданные варианты:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`from dataclasses import dataclass
from enum import Enum

class Status(Enum):
    NEW = "new"
    PAID = "paid"

@dataclass
class Order:
    client: str
    status: Status = Status.NEW

o = Order("Аня")
o.status = Status("paid")
print(o.status, o.status.value, o.status is Status.PAID)
print(o.status == "paid")
try:
    Status("payed")
except ValueError as e:
    print("ошибка:", e)
`})}),`
`,e.jsxs(n.p,{children:["Предпоследняя проверка дала ",e.jsx(n.code,{children:"False"}),": ",e.jsx(n.code,{children:"Status.PAID"})," это не строка ",e.jsx(n.code,{children:'"paid"'}),". Сравнивай с ",e.jsx(n.code,{children:"Status.PAID"})," или бери ",e.jsx(n.code,{children:".value"}),". Это частая причина условий, которые «никогда не срабатывают»."]}),`
`,e.jsx(n.h2,{children:"Что выбрать"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Ситуация"}),e.jsx(n.th,{children:"Бери"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Пара значений на пять строк кода"}),e.jsx(n.td,{children:"кортеж или словарь"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Данные с известными полями"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"@dataclass"})})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"То же, но менять нельзя"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"@dataclass(frozen=True)"})})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Много правил и поведения"}),e.jsx(n.td,{children:"обычный класс"})]})]})]}),`
`,e.jsx(n.h2,{children:"Итог"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"@dataclass"})," создаёт ",e.jsx(n.code,{children:"__init__"}),", ",e.jsx(n.code,{children:"__repr__"})," и ",e.jsx(n.code,{children:"__eq__"})," по списку полей с аннотациями."]}),`
`,e.jsxs(n.li,{children:["Типы не проверяются. Проверки и очистка данных живут в ",e.jsx(n.code,{children:"__post_init__"}),"."]}),`
`,e.jsxs(n.li,{children:["Список по умолчанию: ",e.jsx(n.code,{children:"field(default_factory=list)"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"frozen=True"})," запрещает менять поля, копию с правкой делает ",e.jsx(n.code,{children:"replace"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"asdict"})," готовит к JSON. Обратно вложенные объекты собирай сам."]}),`
`]})]})}function h(s={}){const{wrapper:n}={...a(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(d,{...s})}):d(s)}function c(s,n){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}export{h as default};
