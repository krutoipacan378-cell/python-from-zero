import{j as n}from"./motion-BrjxoMnS.js";import{u as l}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function s(d){const e={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l(),...d.components},{AiBug:r,Note:c}=e;return r||i("AiBug"),c||i("Note"),n.jsxs(n.Fragment,{children:[n.jsx(e.p,{children:"Почти любая программа что-то считает: деньги, время, очки, размеры. В Python для этого есть обычная арифметика и несколько операций, которых нет на калькуляторе, но которые постоянно нужны в коде."}),`
`,n.jsx(e.h2,{children:"Арифметика"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Операция"}),n.jsx(e.th,{children:"Запись"}),n.jsx(e.th,{children:"Пример"}),n.jsx(e.th,{children:"Результат"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"сложение"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"+"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"7 + 2"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"9"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"вычитание"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"-"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"7 - 2"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"5"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"умножение"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"*"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"7 * 2"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"14"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"деление"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"/"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"7 / 2"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"3.5"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"целочисленное деление"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"//"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"7 // 2"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"3"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"остаток"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"%"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"7 % 2"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"1"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"степень"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"**"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"7 ** 2"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"49"})})]})]})]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`print(7 / 2, 7 // 2, 7 % 2)
print(2 ** 10)
print(10 / 5)
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"/"})," всегда возвращает ",n.jsx(e.code,{children:"float"}),", даже если делится нацело: ",n.jsx(e.code,{children:"10 / 5"})," это ",n.jsx(e.code,{children:"2.0"}),"."]}),`
`,n.jsx(e.h2,{children:"// и %: деление с остатком"}),`
`,n.jsxs(e.p,{children:["Это деление «как в младших классах»: 17 конфет на 5 детей, каждому по 3, и 2 остаются. ",n.jsx(e.code,{children:"17 // 5"})," это 3 (сколько каждому), ",n.jsx(e.code,{children:"17 % 5"})," это 2 (сколько осталось)."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`candies = 17
kids = 5
print("каждому:", candies // kids)
print("осталось:", candies % kids)
`})}),`
`,n.jsx(e.p,{children:"Где это нужно постоянно:"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Чётность"}),": ",n.jsx(e.code,{children:"n % 2 == 0"})," значит чётное."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Последняя цифра"}),": ",n.jsx(e.code,{children:"n % 10"}),". Число без последней цифры: ",n.jsx(e.code,{children:"n // 10"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Перевод единиц"}),": 135 минут это ",n.jsx(e.code,{children:"135 // 60"})," часов и ",n.jsx(e.code,{children:"135 % 60"})," минут."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Цикличность"}),": день недели через 100 дней ",n.jsx(e.code,{children:"(today + 100) % 7"}),"."]}),`
`]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`total_minutes = 135
print(total_minutes // 60, "ч", total_minutes % 60, "мин")
n = 4096
print("последняя цифра:", n % 10, "без неё:", n // 10)
`})}),`
`,n.jsx(c,{tone:"warn",children:n.jsxs(e.p,{children:["С отрицательными числами ",n.jsx(e.code,{children:"//"})," округляет ",n.jsx(e.strong,{children:"вниз"}),", к минус бесконечности: ",n.jsx(e.code,{children:"-7 // 2"})," это ",n.jsx(e.code,{children:"-4"}),", а не ",n.jsx(e.code,{children:"-3"}),". И ",n.jsx(e.code,{children:"-7 % 2"})," это ",n.jsx(e.code,{children:"1"}),". Если в задаче бывают отрицательные числа, проверь поведение на них."]})}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`print(-7 // 2, -7 % 2)
`})}),`
`,n.jsx(e.h2,{children:"Порядок действий"}),`
`,n.jsxs(e.p,{children:["Как в математике: сначала ",n.jsx(e.code,{children:"**"}),", потом ",n.jsx(e.code,{children:"*"}),", ",n.jsx(e.code,{children:"/"}),", ",n.jsx(e.code,{children:"//"}),", ",n.jsx(e.code,{children:"%"}),", потом ",n.jsx(e.code,{children:"+"})," и ",n.jsx(e.code,{children:"-"}),". Скобки меняют порядок. Если сомневаешься, ставь скобки: они ничего не стоят и спасают от ошибок."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`print(2 + 3 * 4)
print((2 + 3) * 4)
print(-2 ** 2)
print((-2) ** 2)
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"-2 ** 2"})," даёт ",n.jsx(e.code,{children:"-4"}),": степень выполняется раньше минуса."]}),`
`,n.jsx(r,{task:"bug-average-precedence"}),`
`,n.jsx(e.h2,{children:"Полезные функции"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`print(abs(-15))          # модуль числа
print(round(3.14159, 2)) # округление до 2 знаков
print(max(4, 9, 2), min(4, 9, 2))
print(10 ** 6, 1_000_000)  # _ в числах для читаемости
`})}),`
`,n.jsx(c,{tone:"warn",children:n.jsxs(e.p,{children:[n.jsx(e.code,{children:"round"})," в Python использует «банковское» округление: ",n.jsx(e.code,{children:".5"})," округляется к ближайшему ",n.jsx(e.strong,{children:"чётному"}),". ",n.jsx(e.code,{children:"round(2.5)"})," это ",n.jsx(e.code,{children:"2"}),", ",n.jsx(e.code,{children:"round(3.5)"})," это ",n.jsx(e.code,{children:"4"}),". Для денег это может удивить."]})}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"/"})," даёт float, ",n.jsx(e.code,{children:"//"})," целую часть, ",n.jsx(e.code,{children:"%"})," остаток."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"% 2"})," проверяет чётность, ",n.jsx(e.code,{children:"% 10"})," и ",n.jsx(e.code,{children:"// 10"})," работают с цифрами."]}),`
`,n.jsxs(e.li,{children:["Степень ",n.jsx(e.code,{children:"**"})," выполняется раньше умножения и унарного минуса."]}),`
`,n.jsx(e.li,{children:"Сомневаешься в порядке действий: ставь скобки."}),`
`]})]})}function t(d={}){const{wrapper:e}={...l(),...d.components};return e?n.jsx(e,{...d,children:n.jsx(s,{...d})}):s(d)}function i(d,e){throw new Error("Expected component `"+d+"` to be defined: you likely forgot to import, pass, or provide it.")}export{t as default};
