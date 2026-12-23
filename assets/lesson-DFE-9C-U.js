import{j as n}from"./motion-BrjxoMnS.js";import{u as l}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function d(r){const e={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l(),...r.components},{AiBug:s,Note:i}=e;return s||c("AiBug"),i||c("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:["Ты уже много раз писал один и тот же шаблон: пустой список, цикл, ",n.jsx(e.code,{children:"append"}),". Python позволяет записать его в одну строку. Это называется ",n.jsx(e.strong,{children:"списковое включение"})," (list comprehension). Код от ИИ полон таких строк, поэтому читать их надо уверенно."]}),`
`,n.jsx(e.h2,{children:"Из цикла в одну строку"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`squares = []
for x in range(1, 6):
    squares.append(x * x)
print(squares)

squares = [x * x for x in range(1, 6)]
print(squares)
`})}),`
`,n.jsxs(e.p,{children:["Читать включение удобно так: ",n.jsxs(e.strong,{children:["«список из ",n.jsx(e.code,{children:"x * x"})," для каждого ",n.jsx(e.code,{children:"x"})," из ",n.jsx(e.code,{children:"range(1, 6)"}),"»"]}),". Слева что положить, справа откуда брать."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`words = ["кот", "слон", "ёж"]
print([w.upper() for w in words])
print([len(w) for w in words])
numbers = [int(x) for x in "3 8 1".split()]
print(numbers)
`})}),`
`,n.jsx(e.p,{children:"Последняя строка самый частый случай в реальном коде: превратить строки в числа."}),`
`,n.jsx(e.h2,{children:"Фильтр через if"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`nums = [5, -2, 8, -7, 0, 3]
positive = [n for n in nums if n > 0]
print(positive)
long_words = [w for w in ["a", "кот", "ёж", "слон"] if len(w) >= 3]
print(long_words)
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"if"})," в конце работает как фильтр: элемент попадает в результат, только если условие истинно."]}),`
`,n.jsxs(e.p,{children:["Если нужно не отфильтровать, а ",n.jsx(e.strong,{children:"заменить"})," значение, используется условное выражение в начале:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`nums = [5, -2, 8, -7]
print([n if n > 0 else 0 for n in nums])
print(["чёт" if n % 2 == 0 else "нечёт" for n in nums])
`})}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Запись"}),n.jsx(e.th,{children:"Что делает"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"[x for x in data if cond]"})}),n.jsx(e.td,{children:"фильтр: только подходящие"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"[a if cond else b for x in data]"})}),n.jsx(e.td,{children:"замена: каждый элемент, но по-разному"})]})]})]}),`
`,n.jsx(e.h2,{children:"Словари и множества"}),`
`,n.jsx(e.p,{children:"Та же запись работает с фигурными скобками:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`words = ["кот", "слон", "ёж"]
lengths = {w: len(w) for w in words}
print(lengths)
prices = {"кофе": 180, "чай": 90}
expensive = {k: v for k, v in prices.items() if v > 100}
print(expensive)
first_letters = {w[0] for w in words}
print(sorted(first_letters))
`})}),`
`,n.jsx(e.h2,{children:"Генераторное выражение в функциях"}),`
`,n.jsxs(e.p,{children:["Если включение передают сразу в ",n.jsx(e.code,{children:"sum"}),", ",n.jsx(e.code,{children:"max"}),", ",n.jsx(e.code,{children:"any"}),", ",n.jsx(e.code,{children:"all"})," или ",n.jsx(e.code,{children:"join"}),", квадратные скобки можно опустить:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`nums = [3, 8, 1, 9]
print(sum(x * x for x in nums))
print(any(x > 8 for x in nums))
print(all(x > 0 for x in nums))
print(", ".join(str(x) for x in nums))
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"any"})," истинно, если ",n.jsx(e.strong,{children:"хотя бы один"})," элемент подходит, ",n.jsx(e.code,{children:"all"}),", если ",n.jsx(e.strong,{children:"все"}),". Обрати внимание: ",n.jsx(e.code,{children:"all([])"})," для пустого списка даёт ",n.jsx(e.code,{children:"True"}),". Это логично («все из нуля подходят»), но часто становится багом в проверках."]}),`
`,n.jsx(e.h2,{children:"Когда не нужно"}),`
`,n.jsxs(e.p,{children:["Включение должно читаться за пару секунд. Если внутри два ",n.jsx(e.code,{children:"for"}),", вложенные условия и вызовы функций, это уже головоломка. Обычный цикл лучше:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python",children:`# сложно читать
result = [x * y for x in range(5) if x % 2 for y in range(x) if y > 1]
`})}),`
`,n.jsx(i,{tone:"ai",children:n.jsxs(e.p,{children:["ИИ любит сжимать всё в однострочники. На ревью разворачивай сложное включение в обычный цикл в голове или на бумаге: так видно, где фильтр, а где замена, и какой ",n.jsx(e.code,{children:"for"})," внешний. И проверь, не пытается ли включение что-то ",n.jsx(e.strong,{children:"делать"})," (печатать, менять внешние данные): ",n.jsx(e.code,{children:"[print(x) for x in items]"})," работает, но это злоупотребление, нужен обычный ",n.jsx(e.code,{children:"for"}),"."]})}),`
`,n.jsx(s,{task:"bug-filter-vs-map"}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"[выражение for x in данные]"})," создаёт список за одну строку."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"if"})," в конце фильтрует, ",n.jsx(e.code,{children:"a if cond else b"})," в начале заменяет."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"{k: v for ...}"})," для словарей, ",n.jsx(e.code,{children:"{x for ...}"})," для множеств."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"sum(...)"}),", ",n.jsx(e.code,{children:"any(...)"}),", ",n.jsx(e.code,{children:"all(...)"}),", ",n.jsx(e.code,{children:"join(...)"})," принимают выражение без скобок."]}),`
`,n.jsx(e.li,{children:"Сложное включение хуже простого цикла."}),`
`]})]})}function h(r={}){const{wrapper:e}={...l(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(d,{...r})}):d(r)}function c(r,e){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{h as default};
