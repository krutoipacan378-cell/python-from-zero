import{j as n}from"./motion-BrjxoMnS.js";import{u as t}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function d(r){const e={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t(),...r.components},{AiBug:i,Note:s}=e;return i||c("AiBug"),s||c("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:["Цикл ",n.jsx(e.code,{children:"for"})," работает со списком, строкой, словарём, файлом. Как он понимает, что делать с такими разными вещами? У них общий договор: ",n.jsx(e.strong,{children:"итератор"}),". А ",n.jsx(e.strong,{children:"генератор"})," это самый простой способ сделать свой итератор. Генераторы есть почти в любом коде от Claude, который читает большие файлы или ходит в API, и у них есть одна коварная особенность, из-за которой данные «пропадают»."]}),`
`,n.jsx(e.h2,{children:"Что for делает на самом деле"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`letters = ["а", "б"]

it = iter(letters)
print(next(it))
print(next(it))
try:
    next(it)
except StopIteration:
    print("элементы кончились")
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"iter()"})," просит у списка ",n.jsx(e.strong,{children:"итератор"}),": объект-закладку, который помнит, где остановился. ",n.jsx(e.code,{children:"next()"})," отдаёт следующий элемент. Когда элементов нет, бросается ",n.jsx(e.code,{children:"StopIteration"}),". Цикл ",n.jsx(e.code,{children:"for"})," делает ровно это, только ",n.jsx(e.code,{children:"StopIteration"})," ловит сам."]}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Слово"}),n.jsx(e.th,{children:"Что это"}),n.jsx(e.th,{children:"Примеры"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.strong,{children:"итерируемое"})}),n.jsx(e.td,{children:"то, по чему можно пройти"}),n.jsx(e.td,{children:"список, строка, словарь, файл"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.strong,{children:"итератор"})}),n.jsx(e.td,{children:"закладка в середине прохода"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"iter(список)"}),", генератор, ",n.jsx(e.code,{children:"map"}),", ",n.jsx(e.code,{children:"zip"}),", файл"]})]})]})]}),`
`,n.jsxs(e.p,{children:["Список можно обойти сколько угодно раз: каждый ",n.jsx(e.code,{children:"for"})," берёт новую закладку. Сам итератор ",n.jsx(e.strong,{children:"одноразовый"}),"."]}),`
`,n.jsx(e.h2,{children:"Генератор: функция с yield"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def countdown(n):
    print("старт")
    while n > 0:
        yield n
        n -= 1
    print("финиш")

g = countdown(2)
print("генератор создан")
print(next(g))
print(next(g))
for x in g:
    print("сюда не попадём", x)
`})}),`
`,n.jsxs(e.p,{children:["Посмотри на порядок вывода. Вызов ",n.jsx(e.code,{children:"countdown(2)"})," ",n.jsx(e.strong,{children:"ничего не выполнил"}),": слово «старт» появилось только после первого ",n.jsx(e.code,{children:"next"}),". ",n.jsx(e.code,{children:"yield"})," отдаёт значение и ставит функцию на паузу вместе со всеми переменными. Следующий ",n.jsx(e.code,{children:"next"})," продолжает с этого же места. Пройди пример «По шагам», это лучший способ увидеть паузу."]}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"return"})," заканчивает функцию навсегда, ",n.jsx(e.code,{children:"yield"})," только приостанавливает."]}),`
`,n.jsx(e.h2,{children:"Зачем это нужно: лень"}),`
`,n.jsx(e.p,{children:"Генератор считает по одному элементу, и только когда попросят. Поэтому он может быть даже бесконечным:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def numbers():
    n = 1
    while True:
        yield n
        n += 1

for n in numbers():
    if n * n > 50:
        print("первый квадрат больше 50:", n * n)
        break
`})}),`
`,n.jsx(e.p,{children:"Со списком так нельзя: он пытался бы построиться целиком. По той же причине генератор экономит память. Лог на 10 гигабайт не влезет в список, а построчно читается спокойно:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from pathlib import Path

Path("app.log").write_text("INFO старт\\nERROR нет сети\\nINFO ок\\nERROR диск полон\\n", encoding="utf-8")

def read_errors(path):
    with open(path, encoding="utf-8") as f:
        for line in f:
            if line.startswith("ERROR"):
                yield line.strip()

for error in read_errors("app.log"):
    print(error)
`})}),`
`,n.jsx(e.h2,{children:"Генераторное выражение"}),`
`,n.jsx(e.p,{children:"Как списковое включение, только в круглых скобках:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`squares_list = [x * x for x in range(5)]
squares_gen = (x * x for x in range(5))
print(squares_list)
print("generator object" in str(squares_gen))
print(sum(x * x for x in range(5)))
print(any(x > 3 for x in [1, 5, 1000]))
`})}),`
`,n.jsxs(e.p,{children:["Внутри вызова функции вторые скобки не нужны. ",n.jsx(e.code,{children:"any"})," остановится на первом подходящем элементе и не станет проверять остальные."]}),`
`,n.jsx(e.h2,{children:"Главная ловушка: генератор одноразовый"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`prices = (p for p in [100, 250, 50])

print("сумма:", sum(prices))
print("сумма:", sum(prices))
print("список:", list(prices))
`})}),`
`,n.jsxs(e.p,{children:["Первый ",n.jsx(e.code,{children:"sum"})," прочитал всё до конца. Дальше закладка стоит в конце, и генератор ",n.jsx(e.strong,{children:"молча"})," отдаёт пустоту: ни ошибки, ни предупреждения. То же самое с ",n.jsx(e.code,{children:"map"}),", ",n.jsx(e.code,{children:"filter"}),", ",n.jsx(e.code,{children:"zip"}),", ",n.jsx(e.code,{children:"reversed"}),", ",n.jsx(e.code,{children:"enumerate"})," и открытым файлом."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`nums = map(int, ["3", "7"])
print(max(nums))
try:
    print(min(nums))
except ValueError as e:
    print("ValueError:", e)
`})}),`
`,n.jsxs(e.p,{children:["Лечится просто: если данные нужны больше одного раза, сделай список: ",n.jsx(e.code,{children:"nums = list(map(int, ...))"}),"."]}),`
`,n.jsx(s,{tone:"ai",children:n.jsxs(e.p,{children:["Видишь в коде ИИ ",n.jsx(e.code,{children:"map"}),", ",n.jsx(e.code,{children:"filter"}),", ",n.jsx(e.code,{children:"zip"})," или круглые скобки с ",n.jsx(e.code,{children:"for"}),", сохранённые ",n.jsx(e.strong,{children:"в переменную"}),"? Посчитай, сколько раз эта переменная используется ниже. Один раз: хорошо. Два и больше: почти наверняка баг, причём тихий. Особенно часто так ломают код, добавляя отладочный ",n.jsx(e.code,{children:"print(list(data))"})," перед циклом."]})}),`
`,n.jsx(i,{task:"bug-exhausted-stats"}),`
`,n.jsx(e.h2,{children:"Ещё одно отличие: ни длины, ни индексов"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`def gen():
    yield 1
    yield 2

print(len(gen()))
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"TypeError: object of type 'generator' has no len()"}),". Генератор не знает, сколько ему осталось. Взять первый элемент можно через ",n.jsx(e.code,{children:"next(g)"}),", а безопасно, со значением по умолчанию, через ",n.jsx(e.code,{children:"next(g, None)"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`users = [{"name": "Аня", "age": 20}, {"name": "Борис", "age": 35}]

adult = next((u for u in users if u["age"] > 30), None)
old = next((u for u in users if u["age"] > 90), None)
print(adult, old)
`})}),`
`,n.jsxs(e.p,{children:["Это стандартная запись «найди первый подходящий или ",n.jsx(e.code,{children:"None"}),"», встречается постоянно."]}),`
`,n.jsx(e.h2,{children:"yield from"}),`
`,n.jsx(e.p,{children:"Отдать всё из другого итерируемого по одному:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def flatten(rows):
    for row in rows:
        yield from row

print(list(flatten([[1, 2], [3], []])))
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"yield from row"})," это короткая запись для ",n.jsx(e.code,{children:"for x in row: yield x"}),"."]}),`
`,n.jsx(e.h2,{children:"Полезное из itertools"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from itertools import islice, chain, count, groupby

print(list(islice(count(10), 3)))
print(list(chain([1, 2], (3, 4))))

words = ["арбуз", "банан", "ананас"]
for letter, group in groupby(words, key=lambda w: w[0]):
    print(letter, list(group))
`})}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"islice(it, n)"})," берёт первые n элементов, даже из бесконечного генератора."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"chain(a, b)"})," склеивает."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"groupby"})," группирует только ",n.jsx(e.strong,{children:"соседние"})," элементы. «а» получилась дважды, потому что между «арбуз» и «ананас» стоит «банан». Перед ",n.jsx(e.code,{children:"groupby"})," список нужно отсортировать по тому же ключу."]}),`
`]}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"for"})," это ",n.jsx(e.code,{children:"iter()"})," плюс ",n.jsx(e.code,{children:"next()"})," до ",n.jsx(e.code,{children:"StopIteration"}),"."]}),`
`,n.jsxs(e.li,{children:["Функция с ",n.jsx(e.code,{children:"yield"})," при вызове ничего не выполняет, она возвращает генератор."]}),`
`,n.jsx(e.li,{children:"Генератор считает по требованию: экономит память и может быть бесконечным."}),`
`,n.jsxs(e.li,{children:["Генератор, ",n.jsx(e.code,{children:"map"}),", ",n.jsx(e.code,{children:"filter"}),", ",n.jsx(e.code,{children:"zip"})," и файл ",n.jsx(e.strong,{children:"одноразовые"}),". Нужно дважды, делай ",n.jsx(e.code,{children:"list"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"next((x for x in ... if ...), None)"}),": первый подходящий или ",n.jsx(e.code,{children:"None"}),"."]}),`
`,n.jsxs(e.li,{children:["Перед ",n.jsx(e.code,{children:"groupby"})," сортируй."]}),`
`]})]})}function x(r={}){const{wrapper:e}={...t(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(d,{...r})}):d(r)}function c(r,e){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{x as default};
