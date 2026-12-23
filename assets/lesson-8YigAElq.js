import{j as n}from"./motion-BrjxoMnS.js";import{u as c}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function l(i){const e={code:"code",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...c(),...i.components},{AiBug:r,Note:s}=e;return r||d("AiBug"),s||d("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:["Цикл ",n.jsx(e.code,{children:"for"})," хорош, когда заранее известно, что перебирать. Но бывает иначе: «спрашивай пароль, ",n.jsx(e.strong,{children:"пока"})," не введут правильный», «удваивай сумму, ",n.jsx(e.strong,{children:"пока"})," она меньше миллиона». Количество повторов заранее неизвестно. Для этого есть ",n.jsx(e.code,{children:"while"}),"."]}),`
`,n.jsx(e.h2,{children:"Как работает while"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`n = 1
while n < 100:
    print(n)
    n = n * 2
print("после цикла n =", n)
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"while"})," это ",n.jsx(e.code,{children:"if"}),", который повторяется:"]}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsx(e.li,{children:"Проверить условие."}),`
`,n.jsxs(e.li,{children:["Если ",n.jsx(e.code,{children:"True"}),", выполнить тело и ",n.jsx(e.strong,{children:"вернуться к шагу 1"}),"."]}),`
`,n.jsxs(e.li,{children:["Если ",n.jsx(e.code,{children:"False"}),", перейти к коду после цикла."]}),`
`]}),`
`,n.jsx(e.p,{children:"Условие проверяется только в начале каждого круга. Если оно ложно с самого начала, тело не выполнится ни разу."}),`
`,n.jsx(e.h2,{children:"Три обязательные части"}),`
`,n.jsxs(e.p,{children:["У правильного ",n.jsx(e.code,{children:"while"})," есть три части. Пропусти любую, и будет баг:"]}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Инициализация"})," до цикла: переменная, от которой зависит условие (",n.jsx(e.code,{children:"n = 1"}),")."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Условие"}),": когда продолжать (",n.jsx(e.code,{children:"n < 100"}),")."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Изменение"})," внутри тела: шаг к завершению (",n.jsx(e.code,{children:"n = n * 2"}),")."]}),`
`]}),`
`,n.jsxs(e.p,{children:["Если забыть третью часть, условие никогда не станет ложным, и цикл будет ",n.jsx(e.strong,{children:"бесконечным"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python",children:`n = 1
while n < 100:
    print(n)
    # забыли n = n * 2
`})}),`
`,n.jsx(e.p,{children:"Этот пример не запускаем: он не остановится сам. В редакторе курса бесконечный цикл остановится кнопкой «Стоп» или по таймауту через 10 секунд. В обычном терминале его прерывают сочетанием Ctrl+C."}),`
`,n.jsx(s,{tone:"ai",children:n.jsxs(e.p,{children:["На ревью любого ",n.jsx(e.code,{children:"while"})," задай вопрос: ",n.jsx(e.strong,{children:"что гарантирует, что условие когда-нибудь станет ложным?"})," Если ответ «ну, обычно...», это баг. ИИ особенно часто ошибается, когда изменение переменной стоит внутри ",n.jsx(e.code,{children:"if"})," и выполняется не на каждом круге."]})}),`
`,n.jsx(r,{task:"bug-infinite"}),`
`,n.jsx(e.h2,{children:"Цифры числа"}),`
`,n.jsxs(e.p,{children:["Классическая задача для ",n.jsx(e.code,{children:"while"}),": разобрать число на цифры. Мы не знаем заранее, сколько их, но знаем, когда остановиться: когда число станет нулём."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`n = 4096
total = 0
while n > 0:
    digit = n % 10
    total += digit
    n = n // 10
print("сумма цифр:", total)
`})}),`
`,n.jsx(e.h2,{children:"Ввод до стоп-слова"}),`
`,n.jsxs(e.p,{children:["Читаем строки, пока не придёт ",n.jsx(e.code,{children:"стоп"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python",children:`total = 0
line = input()
while line != "стоп":
    total += int(line)
    line = input()
print(total)
`})}),`
`,n.jsxs(e.p,{children:["Первый ",n.jsx(e.code,{children:"input()"})," стоит ",n.jsx(e.strong,{children:"до"})," цикла, второй в конце тела. Это частый шаблон: прочитать, проверить, обработать, прочитать следующее."]}),`
`,n.jsx(e.h2,{children:"for или while?"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Ситуация"}),n.jsx(e.th,{children:"Цикл"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Пройти по строке, списку, диапазону"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"for"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Повторить ровно N раз"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"for _ in range(N)"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Повторять, пока выполняется условие"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"while"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Количество шагов заранее неизвестно"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"while"})})]})]})]}),`
`,n.jsxs(e.p,{children:["Если задача решается через ",n.jsx(e.code,{children:"for"}),", лучше ",n.jsx(e.code,{children:"for"}),": в нём нельзя забыть изменить счётчик, и бесконечный цикл почти невозможен."]}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"while условие:"})," повторяет тело, пока условие истинно."]}),`
`,n.jsx(e.li,{children:"Нужны три части: инициализация, условие, изменение."}),`
`,n.jsx(e.li,{children:"Без изменения цикл бесконечный. В курсе его останавливает «Стоп»."}),`
`,n.jsx(e.li,{children:"Шаблон чтения до стоп-слова: input до цикла и в конце тела."}),`
`,n.jsxs(e.li,{children:["Если подходит ",n.jsx(e.code,{children:"for"}),", используй ",n.jsx(e.code,{children:"for"}),"."]}),`
`]})]})}function x(i={}){const{wrapper:e}={...c(),...i.components};return e?n.jsx(e,{...i,children:n.jsx(l,{...i})}):l(i)}function d(i,e){throw new Error("Expected component `"+i+"` to be defined: you likely forgot to import, pass, or provide it.")}export{x as default};
