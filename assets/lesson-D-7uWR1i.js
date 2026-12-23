import{j as e}from"./motion-BrjxoMnS.js";import{u as l}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function s(d){const n={code:"code",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l(),...d.components},{AiBug:r,Note:c}=n;return r||i("AiBug"),c||i("Note"),e.jsxs(e.Fragment,{children:[e.jsx(n.p,{children:"Программа, которая всегда делает одно и то же, мало полезна. Условия позволяют выбирать: если пароль верный, пустить; иначе показать ошибку. Это развилка на дороге: в зависимости от ответа на вопрос идём направо или налево."}),`
`,e.jsx(n.h2,{children:"Сравнения дают bool"}),`
`,e.jsxs(n.p,{children:["Каждое сравнение это вопрос, на который Python отвечает ",e.jsx(n.code,{children:"True"})," или ",e.jsx(n.code,{children:"False"}),"."]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Запись"}),e.jsx(n.th,{children:"Вопрос"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"a == b"})}),e.jsx(n.td,{children:"равны?"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"a != b"})}),e.jsx(n.td,{children:"не равны?"})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.code,{children:"a < b"}),", ",e.jsx(n.code,{children:"a <= b"})]}),e.jsx(n.td,{children:"меньше, меньше или равно?"})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.code,{children:"a > b"}),", ",e.jsx(n.code,{children:"a >= b"})]}),e.jsx(n.td,{children:"больше, больше или равно?"})]})]})]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`age = 17
print(age >= 18)
print(age == 17, age != 17)
print("apple" < "banana")
print(10 < 9 < 20, 1 < 5 < 10)
`})}),`
`,e.jsxs(n.p,{children:["Сравнения можно писать цепочкой, как в математике: ",e.jsx(n.code,{children:"0 <= x < 10"}),"."]}),`
`,e.jsx(c,{tone:"warn",children:e.jsxs(n.p,{children:[e.jsx(n.code,{children:"="})," это присваивание, ",e.jsx(n.code,{children:"=="})," сравнение. ",e.jsx(n.code,{children:"if x = 5:"})," это ",e.jsx(n.code,{children:"SyntaxError"}),". А вот строки сравниваются посимвольно по алфавиту, и ",e.jsx(n.code,{children:'"10" < "9"'})," даёт ",e.jsx(n.code,{children:"True"}),": сначала сравниваются ",e.jsx(n.code,{children:'"1"'})," и ",e.jsx(n.code,{children:'"9"'}),". Не сравнивай числа, пока они строки."]})}),`
`,e.jsx(n.h2,{children:"if, elif, else"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`temperature = 23
if temperature > 30:
    print("жарко")
elif temperature > 15:
    print("тепло")
else:
    print("холодно")
print("проверка окончена")
`})}),`
`,e.jsx(n.p,{children:"Как это читается:"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:["Проверяется первое условие. Если ",e.jsx(n.code,{children:"True"}),", выполняется его блок, и ",e.jsx(n.strong,{children:"все остальные ветки пропускаются"}),"."]}),`
`,e.jsxs(n.li,{children:["Если ",e.jsx(n.code,{children:"False"}),", проверяется следующий ",e.jsx(n.code,{children:"elif"}),", и так далее."]}),`
`,e.jsxs(n.li,{children:["Если ни одно не подошло, выполняется ",e.jsx(n.code,{children:"else"})," (он необязателен)."]}),`
`]}),`
`,e.jsx(n.p,{children:"Блок это строки с отступом под условием. Двоеточие в конце строки обязательно."}),`
`,e.jsx(n.h2,{children:"Порядок веток важен"}),`
`,e.jsxs(n.p,{children:["Срабатывает ",e.jsx(n.strong,{children:"первая"})," подходящая ветка. Поэтому от узкого условия к широкому:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`score = 95
if score >= 50:
    print("удовлетворительно")
elif score >= 90:
    print("отлично")
`})}),`
`,e.jsxs(n.p,{children:["95 больше 50, и первая ветка забирает всё. До ",e.jsx(n.code,{children:"отлично"})," дело не дойдёт никогда. ИИ часто пишет условия в «естественном» порядке, не думая о том, что они перекрываются."]}),`
`,e.jsx(r,{task:"bug-branch-order"}),`
`,e.jsx(n.h2,{children:"and, or, not"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Оператор"}),e.jsx(n.th,{children:"True, когда"}),e.jsx(n.th,{children:"Пример"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"and"})}),e.jsx(n.td,{children:"оба условия истинны"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"age >= 18 and has_ticket"})})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"or"})}),e.jsx(n.td,{children:"хотя бы одно истинно"}),e.jsx(n.td,{children:e.jsx(n.code,{children:'day == "сб" or day == "вс"'})})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"not"})}),e.jsx(n.td,{children:"условие ложно"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"not is_banned"})})]})]})]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`age = 20
has_ticket = False
print(age >= 18 and has_ticket)
print(age >= 18 or has_ticket)
print(not has_ticket)
`})}),`
`,e.jsxs(n.p,{children:["Классическая ошибка с ",e.jsx(n.code,{children:"or"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`day = "пн"
if day == "сб" or "вс":
    print("выходной")
`})}),`
`,e.jsxs(n.p,{children:["Код выводит «выходной» для понедельника! Python читает это как ",e.jsx(n.code,{children:'(day == "сб") or ("вс")'}),", а непустая строка ",e.jsx(n.code,{children:'"вс"'})," всегда истинна. Правильно ",e.jsx(n.code,{children:'day == "сб" or day == "вс"'})," или ",e.jsx(n.code,{children:'day in ("сб", "вс")'}),"."]}),`
`,e.jsx(n.h2,{children:"Вложенные условия и истинность"}),`
`,e.jsxs(n.p,{children:["Условия можно вкладывать друг в друга, но больше двух уровней читать тяжело. Часто вложенность заменяется на ",e.jsx(n.code,{children:"and"})," или ",e.jsx(n.code,{children:"elif"}),"."]}),`
`,e.jsxs(n.p,{children:["В ",e.jsx(n.code,{children:"if"})," можно писать не только сравнения. Пустые значения (",e.jsx(n.code,{children:"0"}),", ",e.jsx(n.code,{children:'""'}),", ",e.jsx(n.code,{children:"None"}),") ложны, остальные истинны:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`name = ""
if name:
    print("Привет,", name)
else:
    print("имя не указано")
`})}),`
`,e.jsx(n.h2,{children:"Итог"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"=="})," сравнение, ",e.jsx(n.code,{children:"="})," присваивание."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"if / elif / else"}),": выполняется первая подходящая ветка."]}),`
`,e.jsx(n.li,{children:"Порядок веток важен, от узкого к широкому."}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"and"}),", ",e.jsx(n.code,{children:"or"}),", ",e.jsx(n.code,{children:"not"}),". ",e.jsx(n.code,{children:"x == a or b"})," это почти всегда баг."]}),`
`,e.jsx(n.li,{children:"Пустая строка и ноль в условии ложны."}),`
`]})]})}function o(d={}){const{wrapper:n}={...l(),...d.components};return n?e.jsx(n,{...d,children:e.jsx(s,{...d})}):s(d)}function i(d,n){throw new Error("Expected component `"+d+"` to be defined: you likely forgot to import, pass, or provide it.")}export{o as default};
