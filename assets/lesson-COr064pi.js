import{j as n}from"./motion-BrjxoMnS.js";import{u as l}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function i(s){const e={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...l(),...s.components},{AiBug:r,Note:c}=e;return r||d("AiBug"),c||d("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:["Переменная хранит одно значение. А если значений много: оценки за четверть, участники команды, строки лога? Заводить ",n.jsx(e.code,{children:"score1"}),", ",n.jsx(e.code,{children:"score2"}),", ... ",n.jsx(e.code,{children:"score30"})," нельзя. Нужен ",n.jsx(e.strong,{children:"список"})," (list): упорядоченный набор значений под одним именем. Как вагоны поезда: у каждого вагона номер, их можно добавлять, убирать и перебирать по очереди."]}),`
`,n.jsx(e.h2,{children:"Создание и индексы"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`scores = [5, 4, 3, 5]
names = ["Аня", "Борис", "Вика"]
empty = []
mixed = [1, "два", 3.0, True]
print(scores, len(scores))
print(names[0], names[-1])
print(empty, len(empty))
`})}),`
`,n.jsxs(e.p,{children:["Индексы и срезы работают точно как у строк: с нуля, ",n.jsx(e.code,{children:"-1"})," последний, ",n.jsx(e.code,{children:"lst[1:3]"})," срез, выход за границу индексом это ",n.jsx(e.code,{children:"IndexError"}),"."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`nums = [10, 20, 30, 40, 50]
print(nums[1:3], nums[:2], nums[::-1])
`})}),`
`,n.jsx(e.h2,{children:"Главное отличие от строк: список можно менять"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`team = ["Аня", "Борис", "Вика"]
team[1] = "Глеб"
print(team)
team.append("Даша")
print(team)
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"append"})," добавляет элемент в конец. Это самая частая операция со списками: создать пустой список и наполнять его в цикле."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`squares = []
for i in range(1, 6):
    squares.append(i * i)
print(squares)
`})}),`
`,n.jsx(e.h2,{children:"Обход списка"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`prices = [120, 450, 80]
total = 0
for p in prices:
    total += p
print("итого:", total)

for i, name in enumerate(["Аня", "Борис"], start=1):
    print(i, name)
`})}),`
`,n.jsxs(e.p,{children:["Встроенные функции экономят циклы: ",n.jsx(e.code,{children:"sum"}),", ",n.jsx(e.code,{children:"min"}),", ",n.jsx(e.code,{children:"max"}),", ",n.jsx(e.code,{children:"len"}),", ",n.jsx(e.code,{children:"sorted"}),"."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`prices = [120, 450, 80]
print(sum(prices), min(prices), max(prices))
print(sum(prices) / len(prices))
print(sorted(prices), prices)
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"sorted"})," возвращает ",n.jsx(e.strong,{children:"новый"})," отсортированный список и не трогает исходный."]}),`
`,n.jsx(c,{tone:"warn",children:n.jsxs(e.p,{children:[n.jsx(e.code,{children:"max([])"})," и ",n.jsx(e.code,{children:"min([])"})," падают с ",n.jsx(e.code,{children:"ValueError"}),", а ",n.jsx(e.code,{children:"sum([]) / len([])"})," с ",n.jsx(e.code,{children:"ZeroDivisionError"}),". Пустой список это главный крайний случай. Если данные приходят извне, проверь ",n.jsx(e.code,{children:"if not items:"})," до вычислений."]})}),`
`,n.jsx(e.h2,{children:"Список из строки и обратно"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`line = "3 8 1 9"
numbers = []
for part in line.split():
    numbers.append(int(part))
print(numbers, sum(numbers))
print(" ".join(str(n) for n in numbers))
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"split()"})," даёт список строк, поэтому числа надо превратить через ",n.jsx(e.code,{children:"int"}),". А ",n.jsx(e.code,{children:"join"})," умеет склеивать только строки, поэтому числа обратно превращаем через ",n.jsx(e.code,{children:"str"}),"."]}),`
`,n.jsx(e.h2,{children:"Ссылки: два имени на один список"}),`
`,n.jsxs(e.p,{children:["Это самое важное и самое коварное в списках. Присваивание ",n.jsx(e.strong,{children:"не копирует"})," список, а создаёт второе имя для того же самого объекта."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`a = [1, 2, 3]
b = a
b.append(4)
print(a)
print(a is b)
`})}),`
`,n.jsxs(e.p,{children:["Наклейка ",n.jsx(e.code,{children:"b"})," приклеена на ту же коробку, что и ",n.jsx(e.code,{children:"a"}),". Изменили через ",n.jsx(e.code,{children:"b"}),", видно через ",n.jsx(e.code,{children:"a"}),". Запусти пример «По шагам»: визуализатор покажет, что обе переменные указывают на один объект."]}),`
`,n.jsx(e.p,{children:"Копия делается явно:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`a = [1, 2, 3]
b = a.copy()
c = a[:]
b.append(4)
print(a, b, c)
`})}),`
`,n.jsx(r,{task:"bug-alias"}),`
`,n.jsx(e.h2,{children:"in и проверка пустоты"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`banned = ["spam", "bot"]
print("bot" in banned, "Аня" not in banned)
items = []
if not items:
    print("список пуст")
`})}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["Список ",n.jsx(e.code,{children:"[a, b, c]"})," хранит упорядоченные значения, индексы с нуля."]}),`
`,n.jsxs(e.li,{children:["Списки изменяемы: ",n.jsx(e.code,{children:"lst[i] = x"}),", ",n.jsx(e.code,{children:"append"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"sum"}),", ",n.jsx(e.code,{children:"min"}),", ",n.jsx(e.code,{children:"max"}),", ",n.jsx(e.code,{children:"len"}),", ",n.jsx(e.code,{children:"sorted"}),". Пустой список ломает ",n.jsx(e.code,{children:"min"}),", ",n.jsx(e.code,{children:"max"})," и среднее."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"b = a"})," не копирует, а даёт второе имя. Копия: ",n.jsx(e.code,{children:"a.copy()"})," или ",n.jsx(e.code,{children:"a[:]"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"x in lst"})," проверяет наличие, ",n.jsx(e.code,{children:"if not lst:"})," проверяет пустоту."]}),`
`]})]})}function h(s={}){const{wrapper:e}={...l(),...s.components};return e?n.jsx(e,{...s,children:n.jsx(i,{...s})}):i(s)}function d(s,e){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}export{h as default};
