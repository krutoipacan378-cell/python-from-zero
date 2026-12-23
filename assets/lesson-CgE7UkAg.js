import{j as n}from"./motion-BrjxoMnS.js";import{u as t}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function i(r){const e={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...t(),...r.components},{AiBug:s,Note:c}=e;return s||d("AiBug"),c||d("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:["Список отвечает на вопрос «что лежит на месте номер 3?». Но часто вопрос другой: «какой телефон у Ани?», «сколько стоит кофе?». Для этого нужен ",n.jsx(e.strong,{children:"словарь"})," (dict): набор пар «ключ → значение». Как настоящий словарь: по слову (ключу) находишь определение (значение), не листая всё подряд."]}),`
`,n.jsx(e.h2,{children:"Создание и доступ"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`prices = {"кофе": 180, "чай": 90, "круассан": 120}
print(prices["кофе"])
print(len(prices))
print(prices)
`})}),`
`,n.jsxs(e.p,{children:["Ключи обычно строки или числа, значения любые. Ключи ",n.jsx(e.strong,{children:"уникальны"}),": повторное присваивание по тому же ключу заменяет значение."]}),`
`,n.jsx(e.h2,{children:"Добавление, изменение, удаление"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`stock = {"яблоки": 10}
stock["груши"] = 5        # новый ключ
stock["яблоки"] += 3      # изменить
del stock["груши"]        # удалить
print(stock)
removed = stock.pop("яблоки")
print(removed, stock)
`})}),`
`,n.jsx(e.h2,{children:"KeyError и безопасный доступ"}),`
`,n.jsx(e.p,{children:"Обращение к отсутствующему ключу падает:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`prices = {"кофе": 180}
print(prices["какао"])
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"KeyError: 'какао'"}),". Три способа защититься:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`prices = {"кофе": 180}
print("какао" in prices)            # проверить заранее
print(prices.get("какао"))          # None, если нет
print(prices.get("какао", 0))       # значение по умолчанию
`})}),`
`,n.jsx(c,{tone:"ai",children:n.jsxs(e.p,{children:[n.jsx(e.code,{children:"d[key]"})," и ",n.jsx(e.code,{children:"d.get(key)"})," не взаимозаменяемы. ",n.jsx(e.code,{children:"d[key]"})," громко падает, если данных нет, ",n.jsx(e.code,{children:"d.get(key)"})," тихо возвращает ",n.jsx(e.code,{children:"None"}),", и ошибка всплывёт позже и в другом месте. ИИ часто «чинит» ",n.jsx(e.code,{children:"KeyError"})," заменой на ",n.jsx(e.code,{children:".get()"}),", не думая, правильно ли продолжать работу без значения. Иногда падение лучше."]})}),`
`,n.jsx(e.h2,{children:"Обход словаря"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`prices = {"кофе": 180, "чай": 90, "круассан": 120}
for name in prices:              # по ключам
    print(name)
for name, price in prices.items():   # пары
    print(f"{name}: {price}")
print(list(prices.keys()), list(prices.values()))
print(sum(prices.values()))
`})}),`
`,n.jsxs(e.p,{children:["Словари сохраняют ",n.jsx(e.strong,{children:"порядок добавления"}),". ",n.jsx(e.code,{children:"in"})," проверяет ключи, а не значения."]}),`
`,n.jsx(e.h2,{children:"Подсчёт: главный шаблон"}),`
`,n.jsx(e.p,{children:"Посчитать, сколько раз встречается каждое слово, это задача, которая возникает постоянно: частоты символов, голоса, ошибки в логах."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`words = "кот пёс кот ёж кот пёс".split()
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
print(counts)
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"counts.get(w, 0)"})," возвращает текущее количество или 0, если слова ещё не было. Без ",n.jsx(e.code,{children:".get"})," код упал бы с ",n.jsx(e.code,{children:"KeyError"})," на первом же слове."]}),`
`,n.jsx(e.p,{children:"Самый частый вопрос к таким данным: кто встречается чаще всех?"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`counts = {"кот": 3, "пёс": 2, "ёж": 1}
top = max(counts, key=counts.get)
print(top, counts[top])
for word, n in sorted(counts.items(), key=lambda kv: kv[1], reverse=True):
    print(word, n)
`})}),`
`,n.jsx(s,{task:"bug-count-reset"}),`
`,n.jsx(e.h2,{children:"Группировка"}),`
`,n.jsx(e.p,{children:"Второй частый шаблон: собрать значения в списки по ключу."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`people = [("Аня", "backend"), ("Борис", "frontend"), ("Вика", "backend")]
teams = {}
for name, role in people:
    if role not in teams:
        teams[role] = []
    teams[role].append(name)
print(teams)
`})}),`
`,n.jsx(e.h2,{children:"Не меняй размер словаря при обходе"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`d = {"a": 1, "b": 0, "c": 0}
for key in d:
    if d[key] == 0:
        del d[key]
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"RuntimeError: dictionary changed size during iteration"}),". Здесь Python хотя бы честно падает, в отличие от списков. Решение то же: обходить копию ключей ",n.jsx(e.code,{children:"list(d)"})," или собрать новый словарь."]}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:'{"ключ": значение}'}),", доступ ",n.jsx(e.code,{children:"d[key]"}),", ключи уникальны."]}),`
`,n.jsxs(e.li,{children:["Нет ключа: ",n.jsx(e.code,{children:"d[key]"})," падает с ",n.jsx(e.code,{children:"KeyError"}),", ",n.jsx(e.code,{children:"d.get(key, default)"})," возвращает default."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"for k, v in d.items()"})," обход пар. ",n.jsx(e.code,{children:"in"})," проверяет ключи."]}),`
`,n.jsxs(e.li,{children:["Подсчёт: ",n.jsx(e.code,{children:"counts[x] = counts.get(x, 0) + 1"}),"."]}),`
`,n.jsx(e.li,{children:"Нельзя добавлять и удалять ключи во время обхода."}),`
`]})]})}function h(r={}){const{wrapper:e}={...t(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(i,{...r})}):i(r)}function d(r,e){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{h as default};
