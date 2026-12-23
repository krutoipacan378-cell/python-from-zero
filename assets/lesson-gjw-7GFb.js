import{j as n}from"./motion-BrjxoMnS.js";import{u as h}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function c(s){const e={code:"code",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...h(),...s.components},{AiBug:r,Note:d}=e;return r||i("AiBug"),d||i("Note"),n.jsxs(n.Fragment,{children:[n.jsx(e.p,{children:"Отмена по Ctrl+Z, очередь задач, «самое срочное первым». Это три разных ответа на вопрос «что достать следующим». Если выбрать не тот, программа не упадёт, она просто обработает всё в неправильном порядке."}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Структура"}),n.jsx(e.th,{children:"Кто выходит первым"}),n.jsx(e.th,{children:"Где встречается"}),n.jsx(e.th,{children:"В Python"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.strong,{children:"Стек"})}),n.jsx(e.td,{children:"последний пришедший"}),n.jsx(e.td,{children:"отмена, скобки, вызовы функций"}),n.jsx(e.td,{children:"обычный список"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.strong,{children:"Очередь"})}),n.jsx(e.td,{children:"первый пришедший"}),n.jsx(e.td,{children:"задачи, сообщения, обход в ширину"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"collections.deque"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.strong,{children:"Куча"})}),n.jsx(e.td,{children:"самый маленький"}),n.jsx(e.td,{children:"срочность, ближайшее событие"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"heapq"})})]})]})]}),`
`,n.jsx(e.h2,{children:"Стек: стопка тарелок"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`history = []
history.append("открыл")
history.append("написал")
history.append("удалил")

print("отменяю:", history.pop())
print("отменяю:", history.pop())
print("наверху:", history[-1])
`})}),`
`,n.jsxs(e.p,{children:["Кладём ",n.jsx(e.code,{children:"append"}),", снимаем ",n.jsx(e.code,{children:"pop()"})," без аргумента. Обе операции ",n.jsx(e.code,{children:"O(1)"}),". Перед ",n.jsx(e.code,{children:"pop()"})," проверяй, что стек не пуст: ",n.jsx(e.code,{children:"if history:"}),", иначе ",n.jsx(e.code,{children:"IndexError: pop from empty list"}),"."]}),`
`,n.jsx(e.p,{children:"Стек ты уже видел в traceback: последняя вызванная функция завершается первой."}),`
`,n.jsx(e.h3,{children:"Классика: парные скобки"}),`
`,n.jsxs(e.p,{children:["Каждая закрывающая скобка должна подходить ",n.jsx(e.strong,{children:"последней"})," открытой. «Последней» значит стек:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def balanced(text):
    pairs = {")": "(", "]": "["}
    stack = []
    for ch in text:
        if ch in "([":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack

for s in ("(a[0])", "(]", "((", ")"):
    print(s, balanced(s))
`})}),`
`,n.jsxs(e.p,{children:["Здесь три разных способа сломаться, и ИИ регулярно забывает какой-нибудь: скобка не той формы, закрывающая без открывающей (",n.jsx(e.code,{children:"not stack"}),"), лишняя открывающая (",n.jsx(e.code,{children:"return not stack"})," в конце). Посмотри пример «По шагам»."]}),`
`,n.jsx(e.h2,{children:"Очередь: deque"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from collections import deque

queue = deque(["Аня", "Борис"])
queue.append("Вера")

while queue:
    person = queue.popleft()
    print("обслужили:", person)
`})}),`
`,n.jsxs(e.p,{children:["Список для очереди не подходит: ",n.jsx(e.code,{children:"pop(0)"})," сдвигает все элементы, это ",n.jsx(e.code,{children:"O(n)"})," на каждого. ",n.jsx(e.code,{children:"deque"})," (читается «дек») быстрый с обоих концов: ",n.jsx(e.code,{children:"append"}),", ",n.jsx(e.code,{children:"pop"}),", ",n.jsx(e.code,{children:"appendleft"}),", ",n.jsx(e.code,{children:"popleft"}),"."]}),`
`,n.jsx(e.p,{children:"У дека есть удобный предел длины. Старое выпадает само:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from collections import deque

last = deque(maxlen=3)
for n in range(1, 7):
    last.append(n)
print(list(last))
`})}),`
`,n.jsx(e.p,{children:"Так хранят «последние 100 строк лога» или «последние 10 сообщений чата» для контекста модели."}),`
`,n.jsx(d,{tone:"ai",children:n.jsxs(e.p,{children:["Одна буква решает всё: ",n.jsx(e.code,{children:"pop()"})," забирает последнего, ",n.jsx(e.code,{children:"popleft()"})," первого. Если в коде переменная названа ",n.jsx(e.code,{children:"queue"}),", а ниже стоит ",n.jsx(e.code,{children:"queue.pop()"}),", это почти наверняка баг: первый клиент будет ждать вечно, пока приходят новые."]})}),`
`,n.jsx(r,{task:"bug-queue-pop"}),`
`,n.jsx(e.h2,{children:"Куча: самый срочный"}),`
`,n.jsxs(e.p,{children:["Задачи приходят вперемешку, а доставать надо с наименьшим номером приоритета. Сортировать список после каждой новой задачи дорого. Куча держит минимум наготове, а добавить и достать стоит ",n.jsx(e.code,{children:"O(log n)"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`import heapq

tasks = []
heapq.heappush(tasks, (3, "помыть посуду"))
heapq.heappush(tasks, (1, "потушить пожар"))
heapq.heappush(tasks, (2, "ответить маме"))

while tasks:
    priority, name = heapq.heappop(tasks)
    print(priority, name)
`})}),`
`,n.jsxs(e.p,{children:["Куча это обычный список, с которым работают функции ",n.jsx(e.code,{children:"heapq"}),". У неё есть особенности:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`import heapq

nums = [5, 2, 8, 1, 9, 3]
heapq.heapify(nums)
print("внутри:", nums)
print("минимум:", nums[0])
print("по порядку:", [heapq.heappop(nums) for _ in range(6)])
print(heapq.nlargest(2, [5, 2, 8, 1]), heapq.nsmallest(2, [5, 2, 8, 1]))
`})}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["Внутри список ",n.jsx(e.strong,{children:"не отсортирован"}),". Гарантия одна: ",n.jsx(e.code,{children:"nums[0]"})," это минимум."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"heapq"})," всегда отдаёт наименьшее. Нужен максимум, клади число с минусом: ",n.jsx(e.code,{children:"(-score, name)"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"nlargest(k, data)"})," удобен для «топ-5», когда сортировать всё незачем."]}),`
`]}),`
`,n.jsx(e.h3,{children:"Ловушка: одинаковый приоритет"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`import heapq

tasks = []
heapq.heappush(tasks, (1, {"name": "письмо"}))
heapq.heappush(tasks, (1, {"name": "звонок"}))
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"TypeError: '<' not supported between instances of 'dict' and 'dict'"}),". Кортежи сравниваются по очереди: первые элементы равны, значит сравниваем вторые, а словари сравнивать нельзя. Пока приоритеты разные, баг не виден."]}),`
`,n.jsx(e.p,{children:"Решение: номер по порядку между ними. Он всегда разный, до словаря дело не дойдёт. Заодно равные задачи выйдут в порядке прихода:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`import heapq
from itertools import count

order = count()
tasks = []
for name in ("письмо", "звонок"):
    heapq.heappush(tasks, (1, next(order), {"name": name}))

print(heapq.heappop(tasks)[2]["name"])
`})}),`
`,n.jsx(e.h2,{children:"Как выбрать"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Нужно вернуться к последнему: стек."}),`
`,n.jsxs(e.li,{children:["Обслуживать честно, по порядку: ",n.jsx(e.code,{children:"deque"}),"."]}),`
`,n.jsx(e.li,{children:"Всегда самое маленькое, срочное, раннее: куча."}),`
`,n.jsxs(e.li,{children:["Данные пришли один раз и больше не добавляются: просто ",n.jsx(e.code,{children:"sorted"}),", куча не нужна."]}),`
`]}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["Стек: ",n.jsx(e.code,{children:"append"})," и ",n.jsx(e.code,{children:"pop()"}),". Очередь: ",n.jsx(e.code,{children:"append"})," и ",n.jsx(e.code,{children:"popleft()"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"list.pop(0)"})," в цикле это спрятанный ",n.jsx(e.code,{children:"O(n²)"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"deque(maxlen=n)"})," хранит последние n элементов."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"heapq"}),": минимум в ",n.jsx(e.code,{children:"heap[0]"}),", сам список не отсортирован."]}),`
`,n.jsxs(e.li,{children:["В кучу клади ",n.jsx(e.code,{children:"(приоритет, номер, данные)"}),"."]}),`
`,n.jsx(e.li,{children:"Всегда спрашивай: что будет, если структура пуста?"}),`
`]})]})}function p(s={}){const{wrapper:e}={...h(),...s.components};return e?n.jsx(e,{...s,children:n.jsx(c,{...s})}):c(s)}function i(s,e){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}export{p as default};
