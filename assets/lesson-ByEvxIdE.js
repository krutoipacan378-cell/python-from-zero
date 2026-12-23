import{j as n}from"./motion-BrjxoMnS.js";import{u as d}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function c(r){const e={code:"code",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...d(),...r.components},{AiBug:i,Note:s}=e;return i||l("AiBug"),s||l("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:["Рекурсия это когда функция вызывает саму себя. Звучит как фокус, но идея простая: большую задачу сводим к ",n.jsx(e.strong,{children:"такой же, но поменьше"}),", пока она не станет совсем простой. Как матрёшка: открываешь, внутри такая же, только меньше, и так до самой маленькой, которая уже не открывается."]}),`
`,n.jsx(e.p,{children:"В обычном коде рекурсия встречается реже циклов, но без неё не обойтись при обходе вложенных данных: папок, JSON, деревьев комментариев."}),`
`,n.jsx(e.h2,{children:"Два обязательных элемента"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def countdown(n):
    if n == 0:              # базовый случай: остановка
        print("Старт!")
        return
    print(n)
    countdown(n - 1)        # рекурсивный шаг: задача поменьше

countdown(3)
`})}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Базовый случай"}),": когда остановиться и ответить без рекурсии."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Рекурсивный шаг"}),": вызов себя с задачей, которая ",n.jsx(e.strong,{children:"ближе"})," к базовому случаю."]}),`
`]}),`
`,n.jsx(e.p,{children:"Если хотя бы одного нет, рекурсия бесконечна."}),`
`,n.jsx(e.h2,{children:"Возврат значения"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))
`})}),`
`,n.jsxs(e.p,{children:["Как это считается: ",n.jsx(e.code,{children:"factorial(5)"})," ждёт ",n.jsx(e.code,{children:"factorial(4)"}),", тот ждёт ",n.jsx(e.code,{children:"factorial(3)"}),"... до ",n.jsx(e.code,{children:"factorial(1) = 1"}),". Потом ответы поднимаются обратно: 2, 6, 24, 120. Запусти пример «По шагам», и визуализатор покажет стопку вызовов, каждый со своим ",n.jsx(e.code,{children:"n"}),"."]}),`
`,n.jsxs(e.p,{children:["Каждый вызов это отдельная «рамка» со своими локальными переменными. Пять вызовов ",n.jsx(e.code,{children:"factorial"})," это пять разных ",n.jsx(e.code,{children:"n"}),"."]}),`
`,n.jsx(e.h2,{children:"Когда рекурсия незаменима: вложенные данные"}),`
`,n.jsx(e.p,{children:"Сумма чисел во вложенных списках неизвестной глубины. Циклом это неудобно, рекурсией естественно:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def deep_sum(data):
    total = 0
    for item in data:
        if isinstance(item, list):
            total += deep_sum(item)
        else:
            total += item
    return total

print(deep_sum([1, [2, 3], [4, [5, [6]]]]))
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"isinstance(x, list)"})," проверяет, является ли ",n.jsx(e.code,{children:"x"})," списком. Базовый случай здесь неявный: список без вложенных списков просто обходится циклом."]}),`
`,n.jsx(e.p,{children:"Так же обходят дерево папок, комментарии с ответами, вложенный JSON."}),`
`,n.jsx(e.h2,{children:"RecursionError"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`def forever(n):
    return forever(n + 1)

forever(0)
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"RecursionError: maximum recursion depth exceeded"}),". Python ограничивает глубину вызовов (обычно около 1000, в этом курсе 400), чтобы бесконечная рекурсия не обрушила программу. Видишь эту ошибку, ищи:"]}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"нет базового случая;"}),`
`,n.jsxs(e.li,{children:["базовый случай недостижим (шаг уходит не туда: ",n.jsx(e.code,{children:"n + 1"})," вместо ",n.jsx(e.code,{children:"n - 1"}),", или проверка ",n.jsx(e.code,{children:"n == 0"})," для отрицательного ",n.jsx(e.code,{children:"n"}),");"]}),`
`,n.jsx(e.li,{children:"данные слишком глубокие, тогда нужен цикл."}),`
`]}),`
`,n.jsx(s,{tone:"ai",children:n.jsx(e.p,{children:"ИИ любит красивые рекурсивные решения там, где хватило бы цикла. Проверяй три вещи: есть ли базовый случай, всегда ли шаг к нему приближает (подставь отрицательное число, пустой список, 0), и не будет ли глубина больше тысячи на реальных данных. Рекурсивный обход 10 000 элементов списка упадёт."})}),`
`,n.jsx(i,{task:"bug-recursion-base"}),`
`,n.jsx(e.h2,{children:"Рекурсия против цикла"}),`
`,n.jsxs(e.p,{children:["Всё, что делает рекурсия, можно сделать циклом, и наоборот. Для «пройти N раз» и «посчитать по списку» цикл проще и не ограничен глубиной. Рекурсию бери, когда ",n.jsx(e.strong,{children:"данные сами рекурсивны"}),": вложенные списки, деревья, папки."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def factorial_loop(n):
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result

print(factorial_loop(5))
`})}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Рекурсия: функция вызывает себя для задачи поменьше."}),`
`,n.jsx(e.li,{children:"Обязательно: базовый случай и шаг, который к нему приближает."}),`
`,n.jsx(e.li,{children:"Каждый вызов имеет свои локальные переменные."}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"RecursionError"})," значит бесконечную или слишком глубокую рекурсию."]}),`
`,n.jsx(e.li,{children:"Для вложенных данных рекурсия естественна, для простых повторов лучше цикл."}),`
`]})]})}function h(r={}){const{wrapper:e}={...d(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(c,{...r})}):c(r)}function l(r,e){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{h as default};
