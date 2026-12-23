import{j as e}from"./motion-BrjxoMnS.js";import{u as i}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function c(d){const n={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...i(),...d.components},{AiBug:r,Note:s}=n;return r||l("AiBug"),s||l("Note"),e.jsxs(e.Fragment,{children:[e.jsxs(n.p,{children:["В Python функции это обычные значения. Их можно класть в переменные, передавать в другие функции и возвращать. На этом построены сортировка по ключу, фильтрация, обработчики событий в ботах и веб-фреймворках. И отсюда же ",e.jsx(n.code,{children:"lambda"}),", которую ИИ вставляет повсюду."]}),`
`,e.jsx(n.h2,{children:"Функция как значение"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`def shout(text):
    return text.upper() + "!"

f = shout          # без скобок: сама функция, а не вызов
print(f("привет"))
print(shout)       # объект функции
`})}),`
`,e.jsxs(n.p,{children:["Скобки решают всё: ",e.jsx(n.code,{children:"shout"})," это функция, ",e.jsx(n.code,{children:"shout(...)"})," это результат её вызова."]}),`
`,e.jsx(n.h2,{children:"Передача функции в функцию"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`def apply_to_all(func, items):
    return [func(x) for x in items]

def square(x):
    return x * x

print(apply_to_all(square, [1, 2, 3]))
print(apply_to_all(str.upper, ["a", "b"]))
print(apply_to_all(len, ["кот", "слон"]))
`})}),`
`,e.jsx(n.h2,{children:"lambda: функция в одну строку"}),`
`,e.jsxs(n.p,{children:["Для коротких функций, которые нужны один раз, есть ",e.jsx(n.code,{children:"lambda"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`square = lambda x: x * x
print(square(5))
add = lambda a, b: a + b
print(add(2, 3))
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"lambda параметры: выражение"})," это то же самое, что ",e.jsx(n.code,{children:"def"})," с одним ",e.jsx(n.code,{children:"return"}),". Внутри может быть только ",e.jsx(n.strong,{children:"одно выражение"}),", без ",e.jsx(n.code,{children:"if"}),"-блоков, циклов и присваиваний (условное выражение ",e.jsx(n.code,{children:"a if c else b"})," можно)."]}),`
`,e.jsxs(n.p,{children:["Присваивать ",e.jsx(n.code,{children:"lambda"})," переменной, как выше, считается плохим стилем: для этого есть ",e.jsx(n.code,{children:"def"}),". Настоящее место ",e.jsx(n.code,{children:"lambda"})," это аргумент другой функции."]}),`
`,e.jsx(n.h2,{children:"key: сортировка по признаку"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"sorted"}),", ",e.jsx(n.code,{children:"min"}),", ",e.jsx(n.code,{children:"max"})," и ",e.jsx(n.code,{children:"list.sort"})," принимают ",e.jsx(n.code,{children:"key"}),": функцию, которая для каждого элемента возвращает, ",e.jsx(n.strong,{children:"по чему его сравнивать"}),"."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`words = ["Python", "ai", "Bug", "code"]
print(sorted(words))
print(sorted(words, key=str.lower))
print(sorted(words, key=len))
print(max(words, key=len))
`})}),`
`,e.jsxs(n.p,{children:["Со списками словарей и кортежей без ",e.jsx(n.code,{children:"lambda"})," не обойтись:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`users = [
    {"name": "Аня", "age": 17},
    {"name": "Борис", "age": 22},
    {"name": "Вика", "age": 19},
]
print([u["name"] for u in sorted(users, key=lambda u: u["age"])])
oldest = max(users, key=lambda u: u["age"])
print(oldest["name"])
`})}),`
`,e.jsxs(n.p,{children:["Читай ",e.jsx(n.code,{children:'key=lambda u: u["age"]'})," как «сравнивай пользователей по возрасту»."]}),`
`,e.jsx(n.h2,{children:"Сортировка по нескольким полям"}),`
`,e.jsxs(n.p,{children:["Ключ может возвращать кортеж. Кортежи сравниваются поэлементно, так что ",e.jsx(n.code,{children:"(a, b)"})," значит «сначала по a, при равенстве по b»:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`players = [("Борис", 40), ("Аня", 40), ("Вика", 55)]
print(sorted(players, key=lambda p: (-p[1], p[0])))
`})}),`
`,e.jsxs(n.p,{children:["Минус перед числом даёт убывание по этому полю, не трогая порядок по имени. Для строк минус не работает: там используют ",e.jsx(n.code,{children:"reverse=True"})," или две сортировки подряд."]}),`
`,e.jsx(s,{tone:"ai",children:e.jsxs(n.p,{children:["Разбирая ",e.jsx(n.code,{children:"key=lambda ..."})," в коде от ИИ, проговори вслух, ",e.jsx(n.strong,{children:"по чему"})," идёт сравнение. Типичные ошибки: сортировка строк с числами (",e.jsx(n.code,{children:'"10" < "9"'}),"), забытый ",e.jsx(n.code,{children:"reverse=True"}),", ",e.jsx(n.code,{children:"lambda x: x[1]"})," вместо ",e.jsx(n.code,{children:"x[0]"})," и сортировка, которая молча зависит от регистра."]})}),`
`,e.jsx(r,{task:"bug-sort-key-str"}),`
`,e.jsx(n.h2,{children:"map и filter"}),`
`,e.jsxs(n.p,{children:["В чужом коде встретятся ",e.jsx(n.code,{children:"map"})," и ",e.jsx(n.code,{children:"filter"}),". Они применяют функцию ко всем элементам или отбирают элементы:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`nums = ["3", "8", "1"]
print(list(map(int, nums)))
print(list(filter(lambda x: x > 2, [1, 5, 3])))
a, b = map(int, "4 7".split())
print(a + b)
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"map(int, input().split())"})," часто встречается для чтения чисел. Обычно включения читаются понятнее: ",e.jsx(n.code,{children:"[int(x) for x in nums]"}),". Обрати внимание на ",e.jsx(n.code,{children:"list(...)"}),": ",e.jsx(n.code,{children:"map"})," и ",e.jsx(n.code,{children:"filter"})," возвращают «ленивый» объект, а не список."]}),`
`,e.jsx(n.h2,{children:"Ловушка: lambda в цикле"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`funcs = []
for i in range(3):
    funcs.append(lambda: i)
print([f() for f in funcs])
`})}),`
`,e.jsxs(n.p,{children:["Все три функции возвращают 2! ",e.jsx(n.code,{children:"lambda"})," запоминает ",e.jsx(n.strong,{children:"имя"})," ",e.jsx(n.code,{children:"i"}),", а не его значение в момент создания. Когда функции вызвали, цикл уже закончился и ",e.jsx(n.code,{children:"i == 2"}),". Исправление: зафиксировать значение параметром по умолчанию ",e.jsx(n.code,{children:"lambda i=i: i"}),"."]}),`
`,e.jsx(n.h2,{children:"Итог"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Функция это значение: ",e.jsx(n.code,{children:"f = shout"})," без скобок, ",e.jsx(n.code,{children:"f()"})," вызывает."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"lambda x: выражение"})," короткая функция для передачи в другие функции."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"key="})," задаёт, по чему сравнивать в ",e.jsx(n.code,{children:"sorted"}),", ",e.jsx(n.code,{children:"min"}),", ",e.jsx(n.code,{children:"max"}),", ",e.jsx(n.code,{children:"sort"}),"."]}),`
`,e.jsx(n.li,{children:"Ключ-кортеж сортирует по нескольким полям, минус даёт убывание для чисел."}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"map"})," и ",e.jsx(n.code,{children:"filter"})," возвращают ленивые объекты, оборачивай в ",e.jsx(n.code,{children:"list"}),"."]}),`
`]})]})}function x(d={}){const{wrapper:n}={...i(),...d.components};return n?e.jsx(n,{...d,children:e.jsx(c,{...d})}):c(d)}function l(d,n){throw new Error("Expected component `"+d+"` to be defined: you likely forgot to import, pass, or provide it.")}export{x as default};
