import{j as n}from"./motion-BrjxoMnS.js";import{u as i}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function s(r){const e={code:"code",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...i(),...r.components},{AiBug:c,Note:d}=e;return c||l("AiBug"),d||l("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:[n.jsx(e.code,{children:'@app.get("/users")'}),", ",n.jsx(e.code,{children:"@dataclass"}),", ",n.jsx(e.code,{children:"@property"}),", ",n.jsx(e.code,{children:"@cache"}),", ",n.jsx(e.code,{children:"@retry(3)"}),". Строчки с собакой над функцией стоят в каждом проекте. Это ",n.jsx(e.strong,{children:"декораторы"}),": они берут твою функцию и возвращают вместо неё другую. Чтобы понять их без магии, нужны две идеи: функция это обычное значение, и внутренняя функция помнит переменные внешней."]}),`
`,n.jsx(e.h2,{children:"Функция это значение"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def hello(name):
    return f"привет, {name}"

f = hello
print(f("Аня"))

def twice(func, x):
    return func(func(x))

print(twice(lambda x: x * 10, 5))
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"hello"})," без скобок это сама функция, её можно положить в переменную или передать дальше. ",n.jsx(e.code,{children:'hello("Аня")'})," со скобками это ",n.jsx(e.strong,{children:"результат"})," вызова. Половина ошибок с декораторами и обработчиками событий это лишние или забытые скобки."]}),`
`,n.jsx(e.h2,{children:"Замыкание: функция с памятью"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def make_multiplier(k):
    def multiply(x):
        return x * k
    return multiply

double = make_multiplier(2)
triple = make_multiplier(3)
print(double(10), triple(10))
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"make_multiplier"})," уже закончилась, но внутренняя функция помнит свой ",n.jsx(e.code,{children:"k"}),". Функцию вместе с запомненными переменными называют ",n.jsx(e.strong,{children:"замыканием"}),"."]}),`
`,n.jsxs(e.p,{children:["Чтобы внутренняя функция могла ",n.jsx(e.strong,{children:"менять"})," переменную внешней, нужно слово ",n.jsx(e.code,{children:"nonlocal"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def make_counter():
    count = 0
    def tick():
        nonlocal count
        count += 1
        return count
    return tick

a = make_counter()
b = make_counter()
print(a(), a(), a(), b())
`})}),`
`,n.jsxs(e.p,{children:["Без ",n.jsx(e.code,{children:"nonlocal"})," будет ",n.jsx(e.code,{children:"UnboundLocalError"}),": Python решит, что ",n.jsx(e.code,{children:"count"})," это новая локальная переменная. У каждого счётчика своя память."]}),`
`,n.jsx(e.h3,{children:"Ловушка: замыкание помнит переменную, а не значение"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`buttons = []
for i in range(3):
    buttons.append(lambda: i)

print([b() for b in buttons])

fixed = []
for i in range(3):
    fixed.append(lambda i=i: i)

print([b() for b in fixed])
`})}),`
`,n.jsxs(e.p,{children:["Все три функции смотрят на ",n.jsx(e.strong,{children:"одну"})," переменную ",n.jsx(e.code,{children:"i"}),", а к моменту вызова в ней уже 2. Запись ",n.jsx(e.code,{children:"i=i"})," запоминает текущее значение как параметр по умолчанию. Так ломаются кнопки, обработчики и отложенные задачи, созданные в цикле."]}),`
`,n.jsx(e.h2,{children:"Первый декоратор"}),`
`,n.jsx(e.p,{children:"Хотим печатать имя каждой вызванной функции, не трогая её код:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def logged(func):
    def wrapper(*args, **kwargs):
        print("вызов", func.__name__, args)
        result = func(*args, **kwargs)
        print("вернула", result)
        return result
    return wrapper

@logged
def add(a, b):
    return a + b

print(add(2, 3))
`})}),`
`,n.jsxs(e.p,{children:["Строка ",n.jsx(e.code,{children:"@logged"})," это короткая запись для ",n.jsx(e.code,{children:"add = logged(add)"}),". Ничего больше. После неё имя ",n.jsx(e.code,{children:"add"})," указывает на ",n.jsx(e.code,{children:"wrapper"}),", а настоящая ",n.jsx(e.code,{children:"add"})," живёт внутри него под именем ",n.jsx(e.code,{children:"func"}),"."]}),`
`,n.jsx(e.p,{children:"Шаблон всегда один:"}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsxs(e.li,{children:["Внешняя функция получает ",n.jsx(e.code,{children:"func"}),"."]}),`
`,n.jsxs(e.li,{children:["Внутренняя ",n.jsx(e.code,{children:"wrapper(*args, **kwargs)"})," принимает любые аргументы."]}),`
`,n.jsxs(e.li,{children:["Внутри вызывает ",n.jsx(e.code,{children:"func"})," и ",n.jsx(e.strong,{children:"возвращает его результат"}),"."]}),`
`,n.jsxs(e.li,{children:["Внешняя возвращает ",n.jsx(e.code,{children:"wrapper"})," ",n.jsx(e.strong,{children:"без скобок"}),"."]}),`
`]}),`
`,n.jsx(d,{tone:"ai",children:n.jsxs(e.p,{children:["Проверка декоратора от ИИ занимает полминуты. Есть ли ",n.jsx(e.code,{children:"return"})," у результата ",n.jsx(e.code,{children:"func(...)"}),"? Есть ли ",n.jsx(e.code,{children:"*args, **kwargs"})," и там, и там? Написано ",n.jsx(e.code,{children:"return wrapper"}),", а не ",n.jsx(e.code,{children:"return wrapper()"}),"? Стоит ли ",n.jsx(e.code,{children:"@wraps(func)"}),"? Первый пункт забывают чаще всего, и все функции под декоратором начинают возвращать ",n.jsx(e.code,{children:"None"}),"."]})}),`
`,n.jsx(c,{task:"bug-decorator-none"}),`
`,n.jsx(e.h2,{children:"functools.wraps"}),`
`,n.jsx(e.p,{children:"После декоратора у функции чужое имя:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from functools import wraps

def plain(func):
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper

def polite(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper

@plain
def one():
    """Первая."""

@polite
def two():
    """Вторая."""

print(one.__name__, one.__doc__)
print(two.__name__, two.__doc__)
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"@wraps(func)"})," копирует имя и docstring. Без него в логах и traceback все функции называются ",n.jsx(e.code,{children:"wrapper"}),", а некоторые фреймворки ругаются на одинаковые имена."]}),`
`,n.jsx(e.h2,{children:"Декоратор с параметрами"}),`
`,n.jsxs(e.p,{children:["Если у декоратора есть скобки, добавляется ещё один уровень: функция, которая ",n.jsx(e.strong,{children:"возвращает декоратор"}),"."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from functools import wraps

def repeat(times):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            for _ in range(times):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(times=2)
def ping():
    print("ping")
    return "ok"

print(ping())
`})}),`
`,n.jsxs(e.p,{children:["Читай изнутри наружу: ",n.jsx(e.code,{children:"repeat(times=2)"})," вызывается первой и возвращает ",n.jsx(e.code,{children:"decorator"}),", а он уже получает ",n.jsx(e.code,{children:"ping"}),". То есть ",n.jsx(e.code,{children:"ping = repeat(times=2)(ping)"}),"."]}),`
`,n.jsx(e.h2,{children:"Порядок нескольких декораторов"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def bold(func):
    def wrapper():
        return "<b>" + func() + "</b>"
    return wrapper

def italic(func):
    def wrapper():
        return "<i>" + func() + "</i>"
    return wrapper

@bold
@italic
def text():
    return "привет"

print(text())
`})}),`
`,n.jsxs(e.p,{children:["Ближайший к функции применяется первым: ",n.jsx(e.code,{children:"text = bold(italic(text))"}),". Порядок важен: если проверка прав стоит под кешем, кеш отдаст чужой ответ, и проверка не выполнится."]}),`
`,n.jsx(e.h2,{children:"Готовый кеш: functools.cache"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from functools import cache

calls = 0

@cache
def slow_square(n):
    global calls
    calls += 1
    return n * n

print(slow_square(9), slow_square(9), slow_square(9))
print("настоящих вызовов:", calls)
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"@cache"})," запоминает ответ для каждого набора аргументов. У него есть правила:"]}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["аргументы должны быть хешируемыми: список передать нельзя, будет ",n.jsx(e.code,{children:"TypeError: unhashable type: 'list'"}),";"]}),`
`,n.jsxs(e.li,{children:["функция должна зависеть ",n.jsx(e.strong,{children:"только от аргументов"}),". Кешировать «текущую погоду» или «баланс счёта» нельзя, ответ застынет;"]}),`
`,n.jsxs(e.li,{children:["если функция возвращает список, все получат ",n.jsx(e.strong,{children:"один и тот же"})," список, и правка одного испортит кеш."]}),`
`]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from functools import cache

@cache
def default_tags():
    return ["новое"]

mine = default_tags()
mine.append("моё")
print(default_tags())
`})}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"@deco"})," над ",n.jsx(e.code,{children:"def f"})," это ",n.jsx(e.code,{children:"f = deco(f)"}),"."]}),`
`,n.jsxs(e.li,{children:["Внутри: ",n.jsx(e.code,{children:"wrapper(*args, **kwargs)"}),", вызов ",n.jsx(e.code,{children:"func"}),", ",n.jsxs(e.strong,{children:[n.jsx(e.code,{children:"return"})," результата"]}),", ",n.jsx(e.code,{children:"@wraps(func)"}),"."]}),`
`,n.jsx(e.li,{children:"Скобки у декоратора значат ещё один уровень вложенности."}),`
`,n.jsx(e.li,{children:"Несколько декораторов применяются снизу вверх."}),`
`,n.jsxs(e.li,{children:["Замыкание помнит переменную, а не её значение. В цикле спасает ",n.jsx(e.code,{children:"i=i"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"@cache"})," только для функций, чей ответ зависит лишь от аргументов."]}),`
`]})]})}function h(r={}){const{wrapper:e}={...i(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(s,{...r})}):s(r)}function l(r,e){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{h as default};
