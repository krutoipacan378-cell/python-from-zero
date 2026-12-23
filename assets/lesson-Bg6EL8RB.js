import{j as n}from"./motion-BrjxoMnS.js";import{u as l}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function s(d){const e={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l(),...d.components},{AiBug:c,Note:r}=e;return c||i("AiBug"),r||i("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:["Собирать сообщения через ",n.jsx(e.code,{children:"+"})," и ",n.jsx(e.code,{children:"str()"})," неудобно: легко забыть пробел или преобразование. В Python есть способ лучше: ",n.jsx(e.strong,{children:"f-строки"}),". Буква ",n.jsx(e.code,{children:"f"})," перед кавычками разрешает вставлять значения прямо в текст, в фигурных скобках."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`name = "Аня"
age = 17
print(f"Меня зовут {name}, мне {age} лет")
print("Меня зовут " + name + ", мне " + str(age) + " лет")
`})}),`
`,n.jsxs(e.p,{children:["Обе строки дают одно и то же, но f-строка читается как обычный текст, и ",n.jsx(e.code,{children:"str()"})," не нужен: Python сам превращает значение в строку."]}),`
`,n.jsx(e.h2,{children:"Внутри скобок любое выражение"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`price = 490
count = 3
print(f"{count} шт. по {price} = {price * count} руб.")
print(f"имя заглавными: {'аня'.upper()}")
print(f"чётное? {count % 2 == 0}")
`})}),`
`,n.jsx(r,{tone:"warn",children:n.jsxs(e.p,{children:["Без буквы ",n.jsx(e.code,{children:"f"})," скобки останутся просто текстом: ",n.jsx(e.code,{children:'"{name}"'})," выведет ",n.jsx(e.code,{children:"{name}"}),". Это частая ошибка, и Python о ней не предупредит."]})}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`name = "Аня"
print("Привет, {name}")
print(f"Привет, {name}")
`})}),`
`,n.jsx(e.h2,{children:"Форматирование чисел"}),`
`,n.jsx(e.p,{children:"После двоеточия внутри скобок можно указать формат:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`pi = 3.14159265
print(f"{pi:.2f}")      # 2 знака после точки
print(f"{pi:.0f}")      # без дробной части, с округлением
price = 1234567.891
print(f"{price:,.2f}")  # разделитель тысяч
print(f"{0.256:.1%}")   # проценты
`})}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Формат"}),n.jsx(e.th,{children:"Значение"}),n.jsx(e.th,{children:"Результат"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"{x:.2f}"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"3.14159"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"3.14"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"{x:.0f}"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"2.7"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"3"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"{x:,}"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"1000000"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"1,000,000"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"{x:.1%}"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"0.256"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"25.6%"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"{x:5}"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"42"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"   42"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"{x:<5}"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"42"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"42   "})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"{x:05}"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"42"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"00042"})})]})]})]}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:":.2f"})," в отличие от ",n.jsx(e.code,{children:"round(x, 2)"})," всегда показывает ровно два знака: ",n.jsx(e.code,{children:"round(2.5, 2)"})," выведет ",n.jsx(e.code,{children:"2.5"}),", а ",n.jsx(e.code,{children:'f"{2.5:.2f}"'})," выведет ",n.jsx(e.code,{children:"2.50"}),". Для цен это обычно то, что нужно."]}),`
`,n.jsx(e.h2,{children:"Выравнивание в таблицы"}),`
`,n.jsxs(e.p,{children:["Число после двоеточия задаёт ширину поля. ",n.jsx(e.code,{children:"<"})," выравнивает влево, ",n.jsx(e.code,{children:">"})," вправо, ",n.jsx(e.code,{children:"^"})," по центру."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`print(f"{'товар':<10}|{'цена':>8}")
print(f"{'кофе':<10}|{180:>8}")
print(f"{'круассан':<10}|{120:>8}")
print(f"{'итог':^20}")
`})}),`
`,n.jsx(e.h2,{children:"Отладочный вывод"}),`
`,n.jsxs(e.p,{children:["Удобный приём: ",n.jsx(e.code,{children:"="})," после выражения выводит и выражение, и значение. Пригодится, когда ищешь баг и хочешь быстро посмотреть переменные."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`total = 1470
count = 3
print(f"{total=}, {count=}, {total / count=}")
`})}),`
`,n.jsx(c,{task:"bug-missing-f"}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:'f"...{выражение}..."'})," вставляет значения прямо в текст, ",n.jsx(e.code,{children:"str()"})," не нужен."]}),`
`,n.jsxs(e.li,{children:["Без ",n.jsx(e.code,{children:"f"})," фигурные скобки выводятся как текст."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"{x:.2f}"})," ровно два знака после точки, ",n.jsx(e.code,{children:"{x:,}"})," разделитель тысяч, ",n.jsx(e.code,{children:"{x:.1%}"})," проценты."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"{x:<10}"}),", ",n.jsx(e.code,{children:"{x:>10}"}),", ",n.jsx(e.code,{children:"{x:^10}"})," выравнивание по ширине."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"{x=}"})," быстрый отладочный вывод."]}),`
`]})]})}function j(d={}){const{wrapper:e}={...l(),...d.components};return e?n.jsx(e,{...d,children:n.jsx(s,{...d})}):s(d)}function i(d,e){throw new Error("Expected component `"+d+"` to be defined: you likely forgot to import, pass, or provide it.")}export{j as default};
