import{j as n}from"./motion-BrjxoMnS.js";import{u as l}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function d(i){const e={code:"code",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...l(),...i.components},{AiBug:c,Note:r}=e;return c||s("AiBug"),r||s("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:["До сих пор программа делала одно и то же при каждом запуске. Чтобы она реагировала на пользователя, нужен ввод. Функция ",n.jsx(e.code,{children:"input()"})," останавливает программу, ждёт, пока человек напечатает строку и нажмёт Enter, и ",n.jsx(e.strong,{children:"возвращает"})," напечатанное."]}),`
`,n.jsx(e.h2,{children:"input возвращает строку"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run input",children:`name = input("Как тебя зовут? ")
print("Привет,", name)
`})}),`
`,n.jsxs(e.p,{children:["Запусти пример: в консоли появится поле ввода. Текст в скобках ",n.jsx(e.code,{children:'input("...")'})," это ",n.jsx(e.strong,{children:"подсказка"})," (prompt), она выводится перед полем. Результат ",n.jsx(e.code,{children:"input()"})," надо сохранить в переменную, иначе он потеряется."]}),`
`,n.jsx(e.p,{children:"Как это работает по шагам:"}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsxs(e.li,{children:["Python доходит до ",n.jsx(e.code,{children:"input(...)"}),", печатает подсказку и ждёт."]}),`
`,n.jsxs(e.li,{children:["Ты вводишь ",n.jsx(e.code,{children:"Аня"})," и жмёшь Enter."]}),`
`,n.jsxs(e.li,{children:["Вызов ",n.jsx(e.code,{children:"input(...)"})," превращается в значение ",n.jsx(e.code,{children:'"Аня"'}),", и оно присваивается ",n.jsx(e.code,{children:"name"}),"."]}),`
`]}),`
`,n.jsx(e.h2,{children:"Главная ловушка: ввод это всегда текст"}),`
`,n.jsxs(e.p,{children:["Что бы ни ввёл пользователь, ",n.jsx(e.code,{children:"input()"})," вернёт ",n.jsx(e.strong,{children:"строку"}),". Даже если это цифры."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run input",children:`a = input("Первое число: ")
b = input("Второе число: ")
print("Сумма:", a + b)
`})}),`
`,n.jsxs(e.p,{children:["Введи ",n.jsx(e.code,{children:"2"})," и ",n.jsx(e.code,{children:"3"}),", получишь ",n.jsx(e.code,{children:"23"}),". Для строк ",n.jsx(e.code,{children:"+"})," означает склейку: ",n.jsx(e.code,{children:'"2" + "3"'})," это ",n.jsx(e.code,{children:'"23"'}),". Чтобы получить число, строку надо ",n.jsx(e.strong,{children:"преобразовать"})," функцией ",n.jsx(e.code,{children:"int()"})," (целое число) или ",n.jsx(e.code,{children:"float()"})," (дробное):"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run input",children:`a = int(input("Первое число: "))
b = int(input("Второе число: "))
print("Сумма:", a + b)
`})}),`
`,n.jsxs(e.p,{children:["Запись ",n.jsx(e.code,{children:"int(input(...))"})," читается изнутри наружу: сначала ",n.jsx(e.code,{children:"input"})," получает строку, потом ",n.jsx(e.code,{children:"int"})," делает из неё число."]}),`
`,n.jsx(r,{tone:"ai",children:n.jsxs(e.p,{children:["Забытый ",n.jsx(e.code,{children:"int()"})," вокруг ",n.jsx(e.code,{children:"input()"})," это одна из самых частых ошибок в коде от ИИ и новичков. Признак: числа «склеиваются» (",n.jsx(e.code,{children:"23"})," вместо ",n.jsx(e.code,{children:"5"}),"), или падает ",n.jsx(e.code,{children:"TypeError"})," вроде ",n.jsx(e.code,{children:'can only concatenate str (not "int") to str'}),". Видишь ",n.jsx(e.code,{children:"input"})," на ревью: сразу проверь, где строка превращается в число."]})}),`
`,n.jsx(c,{task:"bug-concat"}),`
`,n.jsx(e.h2,{children:"Если ввели не число"}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:'int("abc")'})," не может превратить буквы в число и падает с ",n.jsx(e.code,{children:"ValueError"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`age = int("семнадцать")
`})}),`
`,n.jsx(e.p,{children:"Как обрабатывать такие ошибки, разберём в модуле про ошибки. Пока в задачах ввод всегда корректный."}),`
`,n.jsx(e.h2,{children:"Как здесь проверяются задачи с вводом"}),`
`,n.jsxs(e.p,{children:["В задачах тесты сами подают строки на вход: каждый вызов ",n.jsx(e.code,{children:"input()"})," получает следующую строку теста. Подсказку в ",n.jsx(e.code,{children:'input("...")'})," тесты не видят, она нужна только человеку. Поэтому:"]}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["вызывай ",n.jsx(e.code,{children:"input()"})," ровно столько раз, сколько строк в условии;"]}),`
`,n.jsx(e.li,{children:"выводи ровно то, что просят, без лишних слов."}),`
`]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run input",children:`city = input()
days = int(input())
print(city, "через", days, "дн.")
`})}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"input()"})," ждёт строку от пользователя и возвращает её."]}),`
`,n.jsxs(e.li,{children:["Результат всегда строка. Для чисел нужен ",n.jsx(e.code,{children:"int(...)"})," или ",n.jsx(e.code,{children:"float(...)"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:'int("abc")'})," падает с ",n.jsx(e.code,{children:"ValueError"}),"."]}),`
`,n.jsxs(e.li,{children:["В тестах каждая строка ввода достаётся следующему вызову ",n.jsx(e.code,{children:"input()"}),"."]}),`
`]})]})}function x(i={}){const{wrapper:e}={...l(),...i.components};return e?n.jsx(e,{...i,children:n.jsx(d,{...i})}):d(i)}function s(i,e){throw new Error("Expected component `"+i+"` to be defined: you likely forgot to import, pass, or provide it.")}export{x as default};
