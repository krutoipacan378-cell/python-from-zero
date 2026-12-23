import{j as e}from"./motion-BrjxoMnS.js";import{u as i}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function d(s){const n={code:"code",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i(),...s.components},{AiBug:r,Note:l}=n;return r||t("AiBug"),l||t("Note"),e.jsxs(e.Fragment,{children:[e.jsxs(n.p,{children:[e.jsx(n.code,{children:"print(obj)"}),", ",e.jsx(n.code,{children:"a == b"}),", ",e.jsx(n.code,{children:"len(x)"}),", ",e.jsx(n.code,{children:"x[0]"}),", ",e.jsx(n.code,{children:"a + b"}),". За каждой такой записью стоит метод с двумя подчёркиваниями: ",e.jsx(n.code,{children:"__str__"}),", ",e.jsx(n.code,{children:"__eq__"}),", ",e.jsx(n.code,{children:"__len__"}),", ",e.jsx(n.code,{children:"__getitem__"}),", ",e.jsx(n.code,{children:"__add__"}),". Их называют ",e.jsx(n.strong,{children:"магическими"})," или dunder-методами (от double underscore). Ты описываешь метод, а вызывает его сам Python."]}),`
`,e.jsx(n.h2,{children:"Объект по умолчанию"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`class Book:
    def __init__(self, title, year):
        self.title = title
        self.year = year

a = Book("Дюна", 1965)
b = Book("Дюна", 1965)
print(type(a).__name__, "Book object at" in str(a))
print(a == b)
`})}),`
`,e.jsxs(n.p,{children:["Если просто напечатать такой объект, увидишь ",e.jsx(n.code,{children:"<__main__.Book object at 0x7f...>"}),": имя класса и адрес в памяти. А два одинаковых на вид объекта ",e.jsx(n.strong,{children:"не равны"}),": по умолчанию ",e.jsx(n.code,{children:"=="})," проверяет, один ли это объект. Оба поведения можно задать самому."]}),`
`,e.jsxs(n.h2,{children:[e.jsx(n.strong,{children:"str"})," и ",e.jsx(n.strong,{children:"repr"})]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`class Book:
    def __init__(self, title, year):
        self.title = title
        self.year = year

    def __str__(self):
        return f"«{self.title}», {self.year}"

    def __repr__(self):
        return f"Book({self.title!r}, {self.year})"

b = Book("Дюна", 1965)
print(b)
print(f"читаю {b}")
print(repr(b))
print([b])
`})}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Метод"}),e.jsx(n.th,{children:"Для кого"}),e.jsx(n.th,{children:"Где используется"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"__str__"})}),e.jsx(n.td,{children:"для пользователя"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"print(x)"}),", ",e.jsx(n.code,{children:"str(x)"}),", f-строка"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"__repr__"})}),e.jsx(n.td,{children:"для программиста"}),e.jsxs(n.td,{children:["внутри списков и словарей, в отладке, в ",e.jsx(n.code,{children:'f"{x!r}"'})]})]})]})]}),`
`,e.jsxs(n.p,{children:["Если есть только ",e.jsx(n.code,{children:"__repr__"}),", ",e.jsx(n.code,{children:"print"})," возьмёт его. Поэтому, когда пишешь один метод, пиши ",e.jsx(n.code,{children:"__repr__"}),": он пригодится и там, и там. Договорились, что ",e.jsx(n.code,{children:"__repr__"})," похож на код, который создаёт объект."]}),`
`,e.jsxs(n.p,{children:["Оба метода обязаны ",e.jsx(n.strong,{children:"вернуть"})," строку. Если внутри ",e.jsx(n.code,{children:"print"})," вместо ",e.jsx(n.code,{children:"return"}),", будет ошибка:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run error",children:`class Book:
    def __str__(self):
        print("Дюна")

print(Book())
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"TypeError: __str__ returned non-string (type NoneType)"}),"."]}),`
`,e.jsxs(n.h2,{children:[e.jsx(n.strong,{children:"eq"}),": что значит «равны»"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __eq__(self, other):
        if not isinstance(other, Point):
            return NotImplemented
        return (self.x, self.y) == (other.x, other.y)

print(Point(1, 2) == Point(1, 2))
print(Point(1, 2) == Point(3, 4))
print(Point(1, 2) == "привет")
print(Point(1, 2) in [Point(5, 5), Point(1, 2)])
`})}),`
`,e.jsxs(n.p,{children:["Проверка ",e.jsx(n.code,{children:"isinstance"})," нужна, чтобы сравнение с чужим типом не падало на ",e.jsx(n.code,{children:"other.x"}),". ",e.jsx(n.code,{children:"NotImplemented"})," значит «я не умею сравнивать с таким», и Python сам вернёт ",e.jsx(n.code,{children:"False"}),". Заметь, что ",e.jsx(n.code,{children:"in"})," для списка тоже пользуется ",e.jsx(n.code,{children:"__eq__"}),"."]}),`
`,e.jsxs(n.h3,{children:["Ловушка: ",e.jsx(n.strong,{children:"eq"})," отключает хеш"]}),`
`,e.jsxs(n.p,{children:["Объект с ",e.jsx(n.code,{children:"__eq__"}),", но без ",e.jsx(n.code,{children:"__hash__"}),", нельзя положить в множество и сделать ключом словаря:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run error",children:`class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __eq__(self, other):
        return (self.x, self.y) == (other.x, other.y)

print({Point(1, 2), Point(1, 2)})
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"TypeError: unhashable type: 'Point'"}),". Множество сначала сравнивает ",e.jsx(n.strong,{children:"хеш"})," (число), потом ",e.jsx(n.code,{children:"=="}),". Равные объекты обязаны иметь одинаковый хеш, и Python не может угадать его за тебя. Чинится одним методом по тем же полям:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __eq__(self, other):
        return isinstance(other, Point) and (self.x, self.y) == (other.x, other.y)

    def __hash__(self):
        return hash((self.x, self.y))

print(len({Point(1, 2), Point(1, 2), Point(0, 0)}))
`})}),`
`,e.jsx(r,{task:"bug-unhashable-user"}),`
`,e.jsxs(n.h2,{children:["Сравнение и сортировка: ",e.jsx(n.strong,{children:"lt"})]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"sorted"}),", ",e.jsx(n.code,{children:"min"})," и ",e.jsx(n.code,{children:"max"})," сравнивают элементы через ",e.jsx(n.code,{children:"<"}),", то есть через ",e.jsx(n.code,{children:"__lt__"})," (less than):"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`class Student:
    def __init__(self, name, score):
        self.name = name
        self.score = score

    def __lt__(self, other):
        return self.score < other.score

    def __repr__(self):
        return f"{self.name}:{self.score}"

group = [Student("Аня", 90), Student("Борис", 70), Student("Вера", 85)]
print(sorted(group))
print(max(group))
`})}),`
`,e.jsxs(n.p,{children:["Если порядок нужен один раз, ",e.jsx(n.code,{children:"sorted(group, key=lambda s: s.score)"})," проще. ",e.jsx(n.code,{children:"__lt__"})," пишут, когда у объектов есть один естественный порядок: версии, даты, карты."]}),`
`,e.jsx(n.h2,{children:"Объект как коллекция"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`class Playlist:
    def __init__(self, songs):
        self._songs = list(songs)

    def __len__(self):
        return len(self._songs)

    def __getitem__(self, index):
        return self._songs[index]

    def __contains__(self, title):
        return title.lower() in [s.lower() for s in self._songs]

p = Playlist(["Утекай", "Кукушка", "Спокойная ночь"])
print(len(p))
print(p[0], p[-1])
print("кукушка" in p)
for song in p:
    print("-", song)
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"for"})," заработал сам: Python вызывает ",e.jsx(n.code,{children:"__getitem__"})," с 0, 1, 2... до ",e.jsx(n.code,{children:"IndexError"}),". Более современный способ это метод ",e.jsx(n.code,{children:"__iter__"}),", который возвращает ",e.jsx(n.code,{children:"iter(self._songs)"}),"."]}),`
`,e.jsxs(n.p,{children:["Есть тонкость. Если у класса есть ",e.jsx(n.code,{children:"__len__"}),", пустой объект считается ",e.jsx(n.strong,{children:"ложным"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`class Playlist:
    def __init__(self, songs):
        self._songs = list(songs)

    def __len__(self):
        return len(self._songs)

def describe(playlist):
    if not playlist:
        return "плейлиста нет"
    return f"песен: {len(playlist)}"

print(describe(None))
print(describe(Playlist([])))
print(describe(Playlist(["Утекай"])))
`})}),`
`,e.jsxs(n.p,{children:["Пустой плейлист есть, но функция сказала «нет». Когда важно отличить «ничего не передали» от «пусто», пиши ",e.jsx(n.code,{children:"if playlist is None"}),"."]}),`
`,e.jsx(n.h2,{children:"Арифметика"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"a + b"})," вызывает ",e.jsx(n.code,{children:"a.__add__(b)"}),". Метод должен вернуть ",e.jsx(n.strong,{children:"новый"})," объект, а не менять ",e.jsx(n.code,{children:"self"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`class Vector:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

    def __mul__(self, k):
        return Vector(self.x * k, self.y * k)

    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

a = Vector(1, 2)
print(a + Vector(10, 20))
print(a * 3)
print(a)
`})}),`
`,e.jsx(l,{tone:"ai",children:e.jsxs(n.p,{children:["Частая ошибка ИИ: в ",e.jsx(n.code,{children:"__add__"})," написать ",e.jsx(n.code,{children:"self.x += other.x; return self"}),". Результат выражения верный, но ",e.jsx(n.code,{children:"a"})," тоже изменился. Никто не ждёт, что ",e.jsx(n.code,{children:"c = a + b"})," испортит ",e.jsx(n.code,{children:"a"}),". Проверка простая: после сложения напечатай исходные объекты."]})}),`
`,e.jsxs(n.h2,{children:["with: ",e.jsx(n.strong,{children:"enter"})," и ",e.jsx(n.strong,{children:"exit"})]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"with open(...)"})," закрывает файл даже при ошибке, потому что у файла есть два метода: ",e.jsx(n.code,{children:"__enter__"})," выполняется на входе в блок, ",e.jsx(n.code,{children:"__exit__"})," на выходе, ",e.jsx(n.strong,{children:"в любом случае"}),". Свой вариант:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`class Section:
    def __init__(self, title):
        self.title = title

    def __enter__(self):
        print(f"начало: {self.title}")
        return self

    def __exit__(self, exc_type, exc, tb):
        print(f"конец: {self.title}, ошибка: {exc_type is not None}")
        return False

with Section("загрузка"):
    print("работаю")

try:
    with Section("деление"):
        1 / 0
except ZeroDivisionError:
    print("ошибка дошла до меня")
`})}),`
`,e.jsxs(n.p,{children:["Три параметра ",e.jsx(n.code,{children:"__exit__"})," описывают ошибку (или равны ",e.jsx(n.code,{children:"None"}),"). Важен ",e.jsx(n.code,{children:"return"}),": если вернуть ",e.jsx(n.code,{children:"True"}),", ошибка будет ",e.jsx(n.strong,{children:"проглочена"}),", как с ",e.jsx(n.code,{children:"except: pass"}),". Обычно возвращают ",e.jsx(n.code,{children:"False"})," или ничего."]}),`
`,e.jsx(n.h2,{children:"Итог"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Dunder-методы вызывает Python: ",e.jsx(n.code,{children:"print(x)"})," это ",e.jsx(n.code,{children:"__str__"}),", ",e.jsx(n.code,{children:"a == b"})," это ",e.jsx(n.code,{children:"__eq__"}),", ",e.jsx(n.code,{children:"len(x)"})," это ",e.jsx(n.code,{children:"__len__"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"__str__"})," и ",e.jsx(n.code,{children:"__repr__"})," возвращают строку. Если пишешь один, пиши ",e.jsx(n.code,{children:"__repr__"}),"."]}),`
`,e.jsxs(n.li,{children:["Без ",e.jsx(n.code,{children:"__eq__"})," два одинаковых объекта не равны. С ",e.jsx(n.code,{children:"__eq__"})," без ",e.jsx(n.code,{children:"__hash__"})," объект не положить в ",e.jsx(n.code,{children:"set"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"__add__"})," возвращает новый объект и не трогает ",e.jsx(n.code,{children:"self"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"__exit__"}),", вернувший ",e.jsx(n.code,{children:"True"}),", глотает ошибки."]}),`
`]})]})}function h(s={}){const{wrapper:n}={...i(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(d,{...s})}):d(s)}function t(s,n){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}export{h as default};
