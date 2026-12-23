import{j as e}from"./motion-BrjxoMnS.js";import{u as l}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function d(c){const n={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l(),...c.components},{AiBug:r,Note:s}=n;return r||i("AiBug"),s||i("Note"),e.jsxs(e.Fragment,{children:[e.jsxs(n.p,{children:["Программе нужно где-то держать данные: имя пользователя, сумму заказа, счётчик попыток. Для этого есть ",e.jsx(n.strong,{children:"переменные"}),". Переменная это имя, которое указывает на значение. Представь наклейку с надписью, которую ты лепишь на коробку: по надписи ты находишь коробку, а внутри лежит значение."]}),`
`,e.jsx(n.h2,{children:"Присваивание"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`age = 17
name = "Аня"
print(name, age)
`})}),`
`,e.jsxs(n.p,{children:["Знак ",e.jsx(n.code,{children:"="})," в Python ",e.jsx(n.strong,{children:"не означает равенство"}),". Он означает «положи значение справа под имя слева». Читай ",e.jsx(n.code,{children:"age = 17"})," как «age теперь 17». Сначала вычисляется правая часть, потом результат получает имя."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`price = 250
count = 3
total = price * count
print("итого:", total)
`})}),`
`,e.jsx(n.h2,{children:"Переменную можно перезаписать"}),`
`,e.jsx(n.p,{children:"Новое присваивание переклеивает наклейку на новое значение. Старое значение для этого имени забывается."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`score = 10
print(score)
score = 25
print(score)
score = score + 5
print(score)
`})}),`
`,e.jsxs(n.p,{children:["Строка ",e.jsx(n.code,{children:"score = score + 5"})," сбивает с толку, если читать ",e.jsx(n.code,{children:"="})," как равенство. Но порядок простой: Python берёт текущее ",e.jsx(n.code,{children:"score"})," (25), прибавляет 5 и кладёт 30 обратно под имя ",e.jsx(n.code,{children:"score"}),"."]}),`
`,e.jsx(n.p,{children:"Это настолько частая операция, что для неё есть сокращение:"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Запись"}),e.jsx(n.th,{children:"То же самое"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"x += 5"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"x = x + 5"})})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"x -= 2"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"x = x - 2"})})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"x *= 3"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"x = x * 3"})})]})]})]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`lives = 3
lives -= 1
print("жизней осталось:", lives)
`})}),`
`,e.jsx(n.h2,{children:"Правила имён"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Буквы, цифры и ",e.jsx(n.code,{children:"_"}),". Начинаться с цифры нельзя: ",e.jsx(n.code,{children:"2name"})," ошибка, ",e.jsx(n.code,{children:"name2"})," можно."]}),`
`,e.jsxs(n.li,{children:["Регистр важен: ",e.jsx(n.code,{children:"Score"})," и ",e.jsx(n.code,{children:"score"})," это ",e.jsx(n.strong,{children:"разные"})," переменные."]}),`
`,e.jsxs(n.li,{children:["Нельзя использовать слова языка: ",e.jsx(n.code,{children:"for"}),", ",e.jsx(n.code,{children:"if"}),", ",e.jsx(n.code,{children:"class"})," и т.п."]}),`
`,e.jsxs(n.li,{children:["По соглашению имена пишут маленькими буквами через подчёркивание: ",e.jsx(n.code,{children:"user_name"}),", ",e.jsx(n.code,{children:"total_price"}),". Это стиль snake_case."]}),`
`]}),`
`,e.jsxs(n.p,{children:["Хорошее имя объясняет, что лежит внутри. ",e.jsx(n.code,{children:"total_price"})," понятно, ",e.jsx(n.code,{children:"tp"})," и ",e.jsx(n.code,{children:"x2"})," нет."]}),`
`,e.jsx(s,{tone:"warn",children:e.jsxs(n.p,{children:["Технически можно назвать переменную ",e.jsx(n.code,{children:"print"})," или ",e.jsx(n.code,{children:"list"}),", Python это разрешит. Но тогда встроенная функция с этим именем перестанет работать до конца программы. ИИ иногда так делает, и ошибка проявляется далеко от причины."]})}),`
`,e.jsx(n.h2,{children:"Переменная должна существовать до использования"}),`
`,e.jsxs(n.p,{children:["Python читает сверху вниз. Если обратиться к имени, которому ещё ничего не присвоено, будет ",e.jsx(n.code,{children:"NameError"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run error",children:`print(total)
total = 100
`})}),`
`,e.jsxs(n.p,{children:["То же случится при опечатке: ",e.jsx(n.code,{children:"totl"})," вместо ",e.jsx(n.code,{children:"total"})," для Python совсем другое имя."]}),`
`,e.jsx(r,{task:"bug-typo-name"}),`
`,e.jsx(n.h2,{children:"Обмен значений"}),`
`,e.jsx(n.p,{children:"Классическая задача: поменять местами значения двух переменных. Наивный способ ломается:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`a = 1
b = 2
a = b
b = a
print(a, b)
`})}),`
`,e.jsxs(n.p,{children:["После ",e.jsx(n.code,{children:"a = b"})," значение 1 потеряно. В Python есть короткая запись, которая присваивает обе переменные одновременно:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`a = 1
b = 2
a, b = b, a
print(a, b)
`})}),`
`,e.jsxs(n.p,{children:["Сначала вычисляется правая часть целиком (",e.jsx(n.code,{children:"2, 1"}),"), и только потом значения раскладываются по именам."]}),`
`,e.jsx(n.h2,{children:"Итог"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"="})," это присваивание: «имя слева теперь указывает на значение справа»."]}),`
`,e.jsx(n.li,{children:"Сначала вычисляется правая часть, потом происходит присваивание."}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"x += 1"})," сокращение для ",e.jsx(n.code,{children:"x = x + 1"}),"."]}),`
`,e.jsxs(n.li,{children:["Имя должно получить значение до использования, иначе ",e.jsx(n.code,{children:"NameError"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"a, b = b, a"})," меняет значения местами."]}),`
`]})]})}function x(c={}){const{wrapper:n}={...l(),...c.components};return n?e.jsx(n,{...c,children:e.jsx(d,{...c})}):d(c)}function i(c,n){throw new Error("Expected component `"+c+"` to be defined: you likely forgot to import, pass, or provide it.")}export{x as default};
