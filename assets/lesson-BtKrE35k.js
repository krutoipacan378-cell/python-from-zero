import{j as n}from"./motion-BrjxoMnS.js";import{u as t}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function i(r){const e={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...t(),...r.components},{AiBug:s,Note:c}=e;return s||d("AiBug"),c||d("Note"),n.jsxs(n.Fragment,{children:[n.jsx(e.p,{children:"Кортеж (tuple) это список, который нельзя изменить. Зачем нужен «урезанный» список? Неизменяемость это обещание: «эти данные не поменяются». Координаты точки, дата, RGB-цвет, пара «имя, возраст» это значения, которые описывают одну вещь целиком. Их не дописывают и не сортируют."}),`
`,n.jsx(e.h2,{children:"Создание"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`point = (3, 5)
rgb = (255, 128, 0)
person = ("Аня", 17)
print(point[0], rgb[-1], person)
print(len(rgb))
`})}),`
`,n.jsx(e.p,{children:"Скобки на самом деле необязательны, кортеж создаёт запятая:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`t = 1, 2, 3
single = (5,)
not_tuple = (5)
print(type(t), type(single), type(not_tuple))
`})}),`
`,n.jsxs(e.p,{children:["Кортеж из одного элемента требует запятой: ",n.jsx(e.code,{children:"(5,)"}),". Без неё ",n.jsx(e.code,{children:"(5)"})," это просто число 5 в скобках."]}),`
`,n.jsx(e.h2,{children:"Неизменяемость"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`point = (3, 5)
point[0] = 10
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"TypeError: 'tuple' object does not support item assignment"}),". Чтобы «изменить» кортеж, создают новый: ",n.jsx(e.code,{children:"point = (10, point[1])"}),"."]}),`
`,n.jsxs(e.p,{children:["Индексы, срезы, ",n.jsx(e.code,{children:"len"}),", ",n.jsx(e.code,{children:"in"}),", ",n.jsx(e.code,{children:"for"}),", ",n.jsx(e.code,{children:"count"}),", ",n.jsx(e.code,{children:"index"})," работают как у списков. Методов изменения (",n.jsx(e.code,{children:"append"}),", ",n.jsx(e.code,{children:"sort"}),") нет."]}),`
`,n.jsx(e.h2,{children:"Распаковка"}),`
`,n.jsx(e.p,{children:"Самое полезное в кортежах: их можно разложить по переменным одной строкой."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`person = ("Аня", 17, "Казань")
name, age, city = person
print(name, city)

x, y = 10, 20
x, y = y, x
print(x, y)
`})}),`
`,n.jsxs(e.p,{children:["Вот почему работает обмен ",n.jsx(e.code,{children:"a, b = b, a"}),": справа создаётся кортеж, слева он распаковывается. Количество переменных должно совпадать с количеством элементов:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`name, age = ("Аня", 17, "Казань")
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"ValueError: too many values to unpack (expected 2)"}),". Если нужна только часть, используй ",n.jsx(e.code,{children:"_"})," и ",n.jsx(e.code,{children:"*"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`first, *rest = [1, 2, 3, 4]
print(first, rest)
name, _, city = ("Аня", 17, "Казань")
print(name, city)
`})}),`
`,n.jsx(e.h2,{children:"Распаковка в цикле"}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"enumerate"})," выдаёт пары (номер, значение), и цикл сразу их распаковывает. Так же удобно ходить по списку пар:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`results = [("Аня", 42), ("Борис", 37), ("Вика", 51)]
for name, score in results:
    print(f"{name}: {score}")

best = max(results, key=lambda pair: pair[1])
print("лучший:", best[0])
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"zip"})," склеивает два списка в пары:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`names = ["Аня", "Борис", "Вика"]
scores = [42, 37, 51]
for name, score in zip(names, scores):
    print(name, score)
`})}),`
`,n.jsx(c,{tone:"warn",children:n.jsxs(e.p,{children:[n.jsx(e.code,{children:"zip"})," молча останавливается на ",n.jsx(e.strong,{children:"самом коротком"})," списке. Если списки разной длины, лишние элементы пропадут без ошибки. ИИ любит ",n.jsx(e.code,{children:"zip"}),", а длины проверить забывает."]})}),`
`,n.jsx(s,{task:"bug-zip-short"}),`
`,n.jsx(e.h2,{children:"Сравнение кортежей"}),`
`,n.jsx(e.p,{children:"Кортежи сравниваются поэлементно слева направо, как слова в словаре. Это удобно для сортировки по нескольким полям:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`print((1, 5) < (2, 0))
print((1, 5) < (1, 9))
players = [("Борис", 40), ("Аня", 40), ("Вика", 55)]
print(sorted(players, key=lambda p: (-p[1], p[0])))
`})}),`
`,n.jsx(e.p,{children:"Здесь сортировка по очкам по убыванию (минус), а при равенстве по имени."}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Кортеж это неизменяемая последовательность, создаётся запятой."}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"(5,)"})," кортеж из одного элемента, ",n.jsx(e.code,{children:"(5)"})," просто число."]}),`
`,n.jsxs(e.li,{children:["Распаковка ",n.jsx(e.code,{children:"a, b = pair"}),", количество должно совпадать. ",n.jsx(e.code,{children:"*rest"})," собирает остаток."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"zip"})," склеивает списки в пары и обрезает по самому короткому."]}),`
`,n.jsx(e.li,{children:"Кортежи сравниваются поэлементно."}),`
`]})]})}function p(r={}){const{wrapper:e}={...t(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(i,{...r})}):i(r)}function d(r,e){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{p as default};
