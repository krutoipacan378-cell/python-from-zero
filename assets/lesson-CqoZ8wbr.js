import{j as n}from"./motion-BrjxoMnS.js";import{u as t}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function a(r){const e={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...t(),...r.components},{AiBug:s,Note:i}=e;return s||d("AiBug"),i||d("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:["Реальные данные редко бывают плоским списком чисел. Ответ API, конфиг, таблица из базы данных это ",n.jsx(e.strong,{children:"вложенные структуры"}),": список словарей, словарь со списками внутри, словарь словарей. На хакатоне ты будешь постоянно разбирать JSON, а JSON в Python это ровно такие структуры."]}),`
`,n.jsx(e.h2,{children:"Список словарей: таблица"}),`
`,n.jsx(e.p,{children:"Каждый словарь это строка таблицы, ключи это столбцы."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`users = [
    {"name": "Аня", "age": 17, "city": "Казань"},
    {"name": "Борис", "age": 22, "city": "Москва"},
    {"name": "Вика", "age": 19, "city": "Казань"},
]
print(users[1]["name"])
for u in users:
    print(f"{u['name']} ({u['age']})")
adults = [u["name"] for u in users if u["age"] >= 18]
print(adults)
`})}),`
`,n.jsxs(e.p,{children:["Читай ",n.jsx(e.code,{children:'users[1]["name"]'})," слева направо: взять элемент 1 списка, у него взять ключ ",n.jsx(e.code,{children:"name"}),". Каждая скобка это шаг вглубь."]}),`
`,n.jsx(e.h2,{children:"Сортировка и агрегация"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`users = [
    {"name": "Аня", "age": 17, "city": "Казань"},
    {"name": "Борис", "age": 22, "city": "Москва"},
    {"name": "Вика", "age": 19, "city": "Казань"},
]
by_age = sorted(users, key=lambda u: u["age"])
print([u["name"] for u in by_age])
oldest = max(users, key=lambda u: u["age"])
print(oldest["name"])
by_city = {}
for u in users:
    by_city.setdefault(u["city"], []).append(u["name"])
print(by_city)
`})}),`
`,n.jsx(e.h2,{children:"Словарь со вложенными данными"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`response = {
    "status": "ok",
    "data": {
        "user": {"id": 42, "name": "Аня"},
        "repos": [
            {"name": "bot", "stars": 15},
            {"name": "site", "stars": 3},
        ],
    },
}
print(response["data"]["user"]["name"])
print(response["data"]["repos"][0]["stars"])
total = sum(r["stars"] for r in response["data"]["repos"])
print("звёзд всего:", total)
`})}),`
`,n.jsxs(e.p,{children:["Длинная цепочка ключей хрупкая: если хоть одного уровня нет, будет ",n.jsx(e.code,{children:"KeyError"})," или ",n.jsx(e.code,{children:"TypeError"}),". Помогает промежуточная переменная и ",n.jsx(e.code,{children:".get"})," с разумным значением по умолчанию:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`response = {"status": "error", "data": None}
data = response.get("data") or {}
repos = data.get("repos", [])
print(len(repos))
`})}),`
`,n.jsx(i,{tone:"ai",children:n.jsxs(e.p,{children:["ИИ часто «знает», как устроен ответ API, и пишет ",n.jsx(e.code,{children:'resp["data"]["items"][0]["id"]'}),", ни разу не посмотрев на реальные данные. Ключи могут называться иначе, список может быть пустым, ",n.jsx(e.code,{children:"data"})," может быть ",n.jsx(e.code,{children:"None"})," при ошибке. Прежде чем доверять такому коду, ",n.jsx(e.strong,{children:"выведи реальную структуру"})," (",n.jsx(e.code,{children:"print(resp)"}),") и сравни."]})}),`
`,n.jsx(s,{task:"bug-nested-key"}),`
`,n.jsx(e.h2,{children:"Матрица: список списков"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`grid = [
    [1, 2, 3],
    [4, 5, 6],
]
print(grid[1][2])
for row in grid:
    print(" ".join(str(x) for x in row))
print([row[0] for row in grid])
`})}),`
`,n.jsx(e.h2,{children:"Ловушка: умножение вложенного списка"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`grid = [[0] * 3] * 2
grid[0][0] = 9
print(grid)
`})}),`
`,n.jsxs(e.p,{children:["Оба ряда изменились! ",n.jsx(e.code,{children:"[[0] * 3] * 2"})," создаёт ",n.jsx(e.strong,{children:"один"})," внутренний список и две ссылки на него. Правильно создавать каждый ряд отдельно:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`grid = [[0] * 3 for _ in range(2)]
grid[0][0] = 9
print(grid)
`})}),`
`,n.jsx(e.p,{children:"Посмотри первый пример «По шагам»: визуализатор покажет, что обе строки указывают на один и тот же объект."}),`
`,n.jsx(e.h2,{children:"Поверхностная копия"}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"copy()"})," копирует только верхний уровень. Вложенные списки и словари остаются общими:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`import copy
original = {"tags": ["a", "b"]}
shallow = original.copy()
shallow["tags"].append("c")
print(original)
deep = copy.deepcopy(original)
deep["tags"].append("d")
print(original, deep)
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"copy.deepcopy"})," копирует всё целиком. ",n.jsx(e.code,{children:"import"})," подключает модуль из стандартной библиотеки, подробнее в модуле «Файлы и модули»."]}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Список словарей это таблица, словарь словарей это дерево. Так выглядит JSON."}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:'a[1]["name"]'})," читай слева направо, каждая скобка шаг вглубь."]}),`
`,n.jsxs(e.li,{children:["Длинные цепочки ключей хрупкие: проверяй реальные данные, используй ",n.jsx(e.code,{children:".get"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"[[0] * 3] * 2"})," создаёт общие строки. Используй включение."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"copy()"})," поверхностный, ",n.jsx(e.code,{children:"copy.deepcopy()"})," полный."]}),`
`]})]})}function p(r={}){const{wrapper:e}={...t(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(a,{...r})}):a(r)}function d(r,e){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{p as default};
