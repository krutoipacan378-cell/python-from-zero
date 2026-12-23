import{j as e}from"./motion-BrjxoMnS.js";import{u as i}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function d(s){const n={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...i(),...s.components},{AiBug:r}=n;return r||c("AiBug"),e.jsxs(e.Fragment,{children:[e.jsxs(n.p,{children:["Множество (set) это набор ",e.jsx(n.strong,{children:"уникальных"})," значений без порядка. Как мешок с жетонами: важно только, какие жетоны внутри, а не в каком порядке их положили, и двух одинаковых там не бывает. Множества отвечают на вопросы «есть ли?», «какие уникальные?», «что общего?»."]}),`
`,e.jsx(n.h2,{children:"Создание и уникальность"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`tags = {"python", "ai", "python", "web"}
print(tags, len(tags))
words = ["кот", "пёс", "кот", "кот"]
unique = set(words)
print(unique, len(unique))
empty = set()
print(type(empty), type({}))
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"{}"})," это пустой ",e.jsx(n.strong,{children:"словарь"}),", а пустое множество создаётся только ",e.jsx(n.code,{children:"set()"}),"."]}),`
`,e.jsxs(n.p,{children:["Порядок элементов во множестве не гарантирован. Если нужен порядок, сортируй: ",e.jsx(n.code,{children:"sorted(s)"})," вернёт список."]}),`
`,e.jsx(n.h2,{children:"Добавление и удаление"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`seen = set()
seen.add("a")
seen.add("a")
seen.add("b")
print(seen)
seen.discard("z")   # нет элемента, нет ошибки
seen.remove("a")    # нет элемента, будет KeyError
print(seen)
`})}),`
`,e.jsx(n.h2,{children:"Быстрая проверка in"}),`
`,e.jsxs(n.p,{children:["Главное практическое преимущество: ",e.jsx(n.code,{children:"x in set"})," работает почти мгновенно даже для миллиона элементов, а ",e.jsx(n.code,{children:"x in list"})," перебирает все элементы по очереди. Подробно про скорость поговорим в модуле про алгоритмы, а пока правило: ",e.jsx(n.strong,{children:"если много раз проверяешь «есть ли», храни во множестве"}),"."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`banned = {"spam", "bot", "fake"}
for user in ["anna", "bot", "boris"]:
    if user in banned:
        print("заблокирован:", user)
`})}),`
`,e.jsx(n.h2,{children:"Операции над множествами"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`backend = {"Аня", "Борис", "Вика"}
frontend = {"Вика", "Глеб"}
print(backend | frontend)   # объединение: все
print(backend & frontend)   # пересечение: в обоих
print(backend - frontend)   # разность: только в backend
print(backend ^ frontend)   # только в одном из двух
print({"Аня"} <= backend)   # подмножество
`})}),`
`,e.jsxs(n.p,{children:["Это пригождается постоянно: какие поля пропали в новом JSON (",e.jsx(n.code,{children:"old - new"}),"), какие пользователи есть в обеих выгрузках (",e.jsx(n.code,{children:"a & b"}),")."]}),`
`,e.jsx(n.h2,{children:"Уникальные с сохранением порядка"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"set"})," теряет порядок. Если нужно убрать повторы, но сохранить порядок первого появления, используют множество как «видели» плюс список:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`words = ["b", "a", "b", "c", "a"]
seen = set()
result = []
for w in words:
    if w not in seen:
        seen.add(w)
        result.append(w)
print(result)
print(list(dict.fromkeys(words)))
`})}),`
`,e.jsx(n.p,{children:"Второй способ короче: ключи словаря уникальны и сохраняют порядок."}),`
`,e.jsx(r,{task:"bug-set-order"}),`
`,e.jsx(n.h2,{children:"Что можно класть во множество"}),`
`,e.jsxs(n.p,{children:["Элементы множества и ключи словаря должны быть ",e.jsx(n.strong,{children:"неизменяемыми"})," (hashable): числа, строки, кортежи. Список положить нельзя:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run error",children:`s = {[1, 2]}
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"TypeError: unhashable type: 'list'"}),". Нужно сохранить пару? Используй кортеж ",e.jsx(n.code,{children:"(1, 2)"}),"."]}),`
`,e.jsx(n.h2,{children:"Итог"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"set"})," хранит уникальные значения без порядка. Пустое множество ",e.jsx(n.code,{children:"set()"}),", не ",e.jsx(n.code,{children:"{}"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"add"}),", ",e.jsx(n.code,{children:"discard"})," (без ошибки), ",e.jsx(n.code,{children:"remove"})," (с ошибкой)."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"in"})," для множества очень быстрый."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"|"})," объединение, ",e.jsx(n.code,{children:"&"})," пересечение, ",e.jsx(n.code,{children:"-"})," разность."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"set(list)"})," теряет порядок. Для порядка: ",e.jsx(n.code,{children:"dict.fromkeys"})," или seen + list."]}),`
`,e.jsx(n.li,{children:"Элементы должны быть неизменяемыми: списки нельзя, кортежи можно."}),`
`]})]})}function a(s={}){const{wrapper:n}={...i(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(d,{...s})}):d(s)}function c(s,n){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
