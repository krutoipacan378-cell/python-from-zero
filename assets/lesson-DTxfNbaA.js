import{j as e}from"./motion-BrjxoMnS.js";import{u as l}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function c(d){const n={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l(),...d.components},{AiBug:s,Note:r}=n;return s||i("AiBug"),r||i("Note"),e.jsxs(e.Fragment,{children:[e.jsxs(n.p,{children:["У списков много методов. В отличие от строк, большинство из них ",e.jsx(n.strong,{children:"меняют список на месте"})," и возвращают ",e.jsx(n.code,{children:"None"}),". Это главный источник путаницы, разберёмся с ним сразу."]}),`
`,e.jsx(n.h2,{children:"Добавление"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`items = ["a", "b"]
items.append("c")          # в конец один элемент
items.insert(0, "start")   # по индексу
items.extend(["x", "y"])   # в конец несколько элементов
print(items)
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"append"})," и ",e.jsx(n.code,{children:"extend"})," легко перепутать:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`a = [1, 2]
a.append([3, 4])
print(a)     # список внутри списка
b = [1, 2]
b.extend([3, 4])
print(b)
`})}),`
`,e.jsx(n.h2,{children:"Удаление"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`items = ["a", "b", "c", "b"]
items.remove("b")        # первое вхождение по значению
print(items)
last = items.pop()       # убрать и вернуть последний
print(last, items)
first = items.pop(0)     # убрать и вернуть по индексу
print(first, items)
`})}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Метод"}),e.jsx(n.th,{children:"Что делает"}),e.jsx(n.th,{children:"Если элемента нет"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"remove(x)"})}),e.jsxs(n.td,{children:["удаляет первое вхождение ",e.jsx(n.code,{children:"x"})]}),e.jsx(n.td,{children:e.jsx(n.code,{children:"ValueError"})})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"pop()"})}),e.jsxs(n.td,{children:["удаляет и ",e.jsx(n.strong,{children:"возвращает"})," последний"]}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"IndexError"})," на пустом"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"pop(i)"})}),e.jsxs(n.td,{children:["удаляет и возвращает элемент ",e.jsx(n.code,{children:"i"})]}),e.jsx(n.td,{children:e.jsx(n.code,{children:"IndexError"})})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"clear()"})}),e.jsx(n.td,{children:"удаляет всё"}),e.jsx(n.td,{children:"—"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"del lst[i]"})}),e.jsx(n.td,{children:"удаляет по индексу"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"IndexError"})})]})]})]}),`
`,e.jsx(n.h2,{children:"Поиск и подсчёт"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`nums = [3, 7, 3, 9]
print(nums.count(3))
print(nums.index(7))
print(9 in nums)
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"index"})," падает с ",e.jsx(n.code,{children:"ValueError"}),", если элемента нет. В отличие от строкового ",e.jsx(n.code,{children:"find"}),", у списков нет версии с ",e.jsx(n.code,{children:"-1"}),". Проверяй ",e.jsx(n.code,{children:"in"})," перед ",e.jsx(n.code,{children:"index"}),"."]}),`
`,e.jsx(n.h2,{children:"Сортировка на месте: ловушка с None"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`nums = [3, 1, 2]
nums.sort()
print(nums)
nums.sort(reverse=True)
print(nums)
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"sort()"})," меняет список и возвращает ",e.jsx(n.code,{children:"None"}),". Поэтому классическая ошибка:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`nums = [3, 1, 2]
nums = nums.sort()
print(nums)
`})}),`
`,e.jsxs(n.p,{children:["Список потерян, в ",e.jsx(n.code,{children:"nums"})," теперь ",e.jsx(n.code,{children:"None"}),". Правило:"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"lst.sort()"})," меняет на месте, ничего не возвращает;"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"sorted(lst)"})," возвращает новый, исходный не трогает."]}),`
`]}),`
`,e.jsxs(n.p,{children:["То же касается ",e.jsx(n.code,{children:"reverse()"})," против ",e.jsx(n.code,{children:"reversed()"})," / ",e.jsx(n.code,{children:"[::-1]"}),", ",e.jsx(n.code,{children:"append"}),", ",e.jsx(n.code,{children:"extend"}),", ",e.jsx(n.code,{children:"insert"}),", ",e.jsx(n.code,{children:"remove"}),", ",e.jsx(n.code,{children:"clear"}),": все возвращают ",e.jsx(n.code,{children:"None"}),"."]}),`
`,e.jsx(r,{tone:"ai",children:e.jsxs(n.p,{children:[e.jsx(n.code,{children:"x = x.append(...)"}),", ",e.jsx(n.code,{children:"x = x.sort()"})," и ",e.jsx(n.code,{children:"return lst.sort()"})," это частые ошибки в коде от ИИ. Симптом: ",e.jsx(n.code,{children:"None"})," там, где ждёшь список, и потом ",e.jsx(n.code,{children:"TypeError: 'NoneType' object is not iterable"})," или ",e.jsx(n.code,{children:"object of type 'NoneType' has no len()"}),". Видишь ",e.jsx(n.code,{children:"NoneType"})," в ошибке: ищи, где присвоили результат метода, который меняет на месте."]})}),`
`,e.jsx(s,{task:"bug-sort-none"}),`
`,e.jsx(n.h2,{children:"Сортировка по ключу"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"key"})," задаёт, по чему сравнивать. Например, слова по длине или без учёта регистра:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`words = ["banana", "Kiwi", "apple"]
print(sorted(words))
print(sorted(words, key=str.lower))
print(sorted(words, key=len))
`})}),`
`,e.jsxs(n.p,{children:["Подробнее про ",e.jsx(n.code,{children:"key"})," и ",e.jsx(n.code,{children:"lambda"})," будет в модуле «Функции»."]}),`
`,e.jsx(n.h2,{children:"Не удаляй из списка, по которому идёшь"}),`
`,e.jsxs(n.p,{children:["Ты уже видел это в уроке про ",e.jsx(n.code,{children:"for"}),". Удаление сдвигает элементы, и цикл пропускает следующий:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`nums = [2, 4, 5, 6]
for n in nums:
    if n % 2 == 0:
        nums.remove(n)
print(nums)
`})}),`
`,e.jsxs(n.p,{children:["Ожидали ",e.jsx(n.code,{children:"[5]"}),", получили ",e.jsx(n.code,{children:"[4, 5]"}),". Правильно собирать новый список:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`nums = [2, 4, 5, 6]
odd = []
for n in nums:
    if n % 2 != 0:
        odd.append(n)
print(odd)
`})}),`
`,e.jsx(n.h2,{children:"Итог"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"append"})," один элемент, ",e.jsx(n.code,{children:"extend"})," несколько, ",e.jsx(n.code,{children:"insert"})," по индексу."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"remove"})," по значению, ",e.jsx(n.code,{children:"pop"})," по индексу и возвращает элемент."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"index"})," и ",e.jsx(n.code,{children:"remove"})," падают, если элемента нет."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"sort()"})," и другие изменяющие методы возвращают ",e.jsx(n.code,{children:"None"}),". Не присваивай их результат."]}),`
`,e.jsx(n.li,{children:"Не изменяй список во время обхода, собирай новый."}),`
`]})]})}function x(d={}){const{wrapper:n}={...l(),...d.components};return n?e.jsx(n,{...d,children:e.jsx(c,{...d})}):c(d)}function i(d,n){throw new Error("Expected component `"+d+"` to be defined: you likely forgot to import, pass, or provide it.")}export{x as default};
