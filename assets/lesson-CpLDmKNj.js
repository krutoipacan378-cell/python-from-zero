import{j as n}from"./motion-BrjxoMnS.js";import{u as t}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function i(r){const e={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t(),...r.components},{AiBug:d,Note:s}=e;return d||c("AiBug"),s||c("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:["Друзья друзей, ссылки между страницами, зависимости пакетов, карта лабиринта. Всё это одна структура: ",n.jsx(e.strong,{children:"вершины"})," и ",n.jsx(e.strong,{children:"связи"})," между ними, то есть граф. Звучит страшно, а на практике это словарь и один цикл, который ты выучишь за этот урок."]}),`
`,n.jsx(e.h2,{children:"Граф это словарь"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`friends = {
    "Аня": ["Борис", "Вера"],
    "Борис": ["Аня", "Глеб"],
    "Вера": ["Аня", "Глеб"],
    "Глеб": ["Борис", "Вера", "Даша"],
    "Даша": ["Глеб"],
}

print("друзья Ани:", friends["Аня"])
print("у кого больше всех:", max(friends, key=lambda name: len(friends[name])))
`})}),`
`,n.jsx(e.p,{children:"Ключ это вершина, значение это список соседей. Дружба взаимна, поэтому каждая связь записана дважды. Если связь односторонняя (подписка, ссылка, зависимость), записывают один раз."}),`
`,n.jsx(e.h2,{children:"Обход в ширину: BFS"}),`
`,n.jsx(e.p,{children:"Вопрос: до кого можно дойти от Ани и за сколько рукопожатий? Идём волнами: сначала соседи, потом соседи соседей. Порядок «кто раньше найден, тот раньше обработан» даёт очередь."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from collections import deque

friends = {
    "Аня": ["Борис", "Вера"],
    "Борис": ["Аня", "Глеб"],
    "Вера": ["Аня", "Глеб"],
    "Глеб": ["Борис", "Вера", "Даша"],
    "Даша": ["Глеб"],
}

def distances(graph, start):
    dist = {start: 0}
    queue = deque([start])
    while queue:
        node = queue.popleft()
        for neighbor in graph[node]:
            if neighbor not in dist:
                dist[neighbor] = dist[node] + 1
                queue.append(neighbor)
    return dist

print(distances(friends, "Аня"))
`})}),`
`,n.jsxs(e.p,{children:["Это главный шаблон урока. Пройди его «По шагам» и посмотри, как меняются ",n.jsx(e.code,{children:"queue"})," и ",n.jsx(e.code,{children:"dist"}),". Словарь ",n.jsx(e.code,{children:"dist"})," делает сразу две работы: хранит ответ и помнит, кого уже видели."]}),`
`,n.jsx(e.p,{children:"Что важно:"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Память об увиденных."})," Без неё Аня позовёт Бориса, Борис Аню, и цикл не закончится никогда."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Помечать при добавлении в очередь"}),", а не при извлечении. Иначе Глеб попадёт в очередь дважды: от Бориса и от Веры."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:n.jsx(e.code,{children:"popleft"})}),". Именно он гарантирует, что первый найденный путь самый короткий."]}),`
`]}),`
`,n.jsx(d,{task:"bug-visited-late"}),`
`,n.jsx(e.h2,{children:"Обход в глубину: DFS"}),`
`,n.jsx(e.p,{children:"Если взять стек вместо очереди, обход пойдёт вглубь: до упора по одной ветке, потом назад."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`tree = {"root": ["src", "docs"], "src": ["app", "lib"], "docs": [], "app": [], "lib": []}

def walk(graph, start):
    stack = [start]
    seen = {start}
    order = []
    while stack:
        node = stack.pop()
        order.append(node)
        for child in graph[node]:
            if child not in seen:
                seen.add(child)
                stack.append(child)
    return order

print(walk(tree, "root"))
`})}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{}),n.jsx(e.th,{children:"BFS"}),n.jsx(e.th,{children:"DFS"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Структура"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"deque"})," и ",n.jsx(e.code,{children:"popleft"})]}),n.jsxs(e.td,{children:["стек и ",n.jsx(e.code,{children:"pop"}),", или рекурсия"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Находит кратчайший путь"}),n.jsx(e.td,{children:"да, если все шаги равны"}),n.jsx(e.td,{children:"нет"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Когда брать"}),n.jsx(e.td,{children:"«за сколько шагов», «ближайший»"}),n.jsx(e.td,{children:"«можно ли дойти», обойти всё"})]})]})]}),`
`,n.jsx(e.h2,{children:"Рекурсия или цикл"}),`
`,n.jsx(e.p,{children:"Обход дерева часто пишут рекурсией, это короче. Но каждый вложенный вызов занимает место в стеке вызовов, и глубина ограничена: обычно 1000, в этом курсе 400."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`def depth(node):
    return 1 + depth(node[0]) if node else 0

deep = []
for _ in range(600):
    deep = [deep]

print(depth(deep))
`})}),`
`,n.jsx(e.p,{children:"Свой стек это обычный список, ему такая глубина не страшна. Правило простое: рекурсия для того, что заведомо неглубоко (папки, комментарии, JSON), цикл со стеком для того, что приходит снаружи и может быть любым."}),`
`,n.jsx(e.h2,{children:"Сетка это тоже граф"}),`
`,n.jsx(e.p,{children:"В карте или лабиринте вершины это клетки, а соседи вычисляются: вверх, вниз, влево, вправо."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`grid = [
    "..#",
    ".#.",
    "...",
]

def neighbors(r, c):
    for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        nr, nc = r + dr, c + dc
        if 0 <= nr < len(grid) and 0 <= nc < len(grid[0]) and grid[nr][nc] != "#":
            yield nr, nc

print("из угла:", list(neighbors(0, 0)))
print("снизу:", list(neighbors(2, 1)))
`})}),`
`,n.jsxs(e.p,{children:["Дальше тот же самый BFS, только вместо ",n.jsx(e.code,{children:"graph[node]"})," стоит ",n.jsx(e.code,{children:"neighbors(r, c)"}),", а в памяти об увиденных лежат кортежи ",n.jsx(e.code,{children:"(r, c)"}),"."]}),`
`,n.jsx(s,{tone:"ai",children:n.jsxs(e.p,{children:["Проверку ",n.jsx(e.code,{children:"0 <= nr"})," забывают постоянно. Ошибки не будет: ",n.jsx(e.code,{children:"grid[-1]"})," это законный последний ряд, и путь молча «телепортируется» на другой край карты. Отсутствие верхней границы хотя бы даёт ",n.jsx(e.code,{children:"IndexError"}),". Видишь сетку в коде, ищи обе границы для обеих координат."]})}),`
`,n.jsx(e.h2,{children:"Порядок зависимостей"}),`
`,n.jsxs(e.p,{children:["Чтобы собрать сайт, нужны сервер и стили, серверу нужна база. В каком порядке запускать? Каждый должен идти ",n.jsx(e.strong,{children:"после"})," всего, от чего зависит. В стандартной библиотеке это уже есть:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from graphlib import CycleError, TopologicalSorter

needs = {"сайт": ["сервер", "стили"], "сервер": ["база"]}
print(list(TopologicalSorter(needs).static_order()))

try:
    list(TopologicalSorter({"a": ["b"], "b": ["a"]}).static_order())
except CycleError as e:
    print("круг:", e.args[1])
`})}),`
`,n.jsxs(e.p,{children:["Идея внутри: берём всё, что ни от чего не ждёт, вычёркиваем, смотрим, кто освободился. Если остались ждущие, а брать некого, в зависимостях ",n.jsx(e.strong,{children:"круг"}),", и порядка не существует. Ты знаком с этим кругом по ошибке ",n.jsx(e.code,{children:"circular import"}),"."]}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Граф это словарь «вершина: соседи»."}),`
`,n.jsxs(e.li,{children:["BFS: ",n.jsx(e.code,{children:"deque"}),", ",n.jsx(e.code,{children:"popleft"}),", словарь расстояний. Даёт кратчайший путь."]}),`
`,n.jsx(e.li,{children:"DFS: стек или рекурсия. Просто обойти всё."}),`
`,n.jsx(e.li,{children:"Помечай увиденное сразу при добавлении."}),`
`,n.jsx(e.li,{children:"В сетке проверяй обе границы, минус один это законный индекс."}),`
`,n.jsx(e.li,{children:"Глубина неизвестна, значит свой стек вместо рекурсии."}),`
`,n.jsxs(e.li,{children:["Для порядка зависимостей есть ",n.jsx(e.code,{children:"graphlib"}),"."]}),`
`]})]})}function a(r={}){const{wrapper:e}={...t(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(i,{...r})}):i(r)}function c(r,e){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
