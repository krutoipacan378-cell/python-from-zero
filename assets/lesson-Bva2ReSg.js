import{j as n}from"./motion-BrjxoMnS.js";import{u as t}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function c(r){const e={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...t(),...r.components},{AiBug:s,Note:i}=e;return s||d("AiBug"),i||d("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:["Программа это список команд, который компьютер выполняет ",n.jsx(e.strong,{children:"строго по порядку, сверху вниз"}),", по одной строке. Он не догадывается, что ты имел в виду, и не пропускает «очевидные» шаги. Как навигатор: он ведёт ровно по тем поворотам, которые записаны, даже если ты ошибся адресом."]}),`
`,n.jsxs(e.p,{children:["Python это язык, на котором мы записываем эти команды. Файл с кодом обычно называется ",n.jsx(e.code,{children:"main.py"}),", а программа, которая его читает и выполняет, называется ",n.jsx(e.strong,{children:"интерпретатор"}),". В этом курсе интерпретатор работает прямо в браузере: нажимай «Запустить» под любым примером."]}),`
`,n.jsx(e.h2,{children:"Первая команда: print"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`print("Привет, мир!")
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"print"})," выводит на экран то, что стоит в скобках. Текст в кавычках называется ",n.jsx(e.strong,{children:"строкой"})," (string). Кавычки нужны, чтобы Python понял, где кончается текст и начинается код. Одинарные и двойные кавычки работают одинаково: ",n.jsx(e.code,{children:"'Привет'"})," и ",n.jsx(e.code,{children:'"Привет"'})," это одно и то же."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`print("Первая строка")
print('Вторая строка')
print("Третья, и тут можно 'одинарные' внутри двойных")
`})}),`
`,n.jsxs(e.p,{children:["Каждый ",n.jsx(e.code,{children:"print"})," начинает новую строку вывода. Пустой ",n.jsx(e.code,{children:"print()"})," выводит пустую строку."]}),`
`,n.jsx(e.h2,{children:"Несколько значений сразу"}),`
`,n.jsxs(e.p,{children:["В ",n.jsx(e.code,{children:"print"})," можно передать несколько значений через запятую. Python выведет их ",n.jsx(e.strong,{children:"через пробел"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`print("Мне", 17, "лет")
print("2 + 3 =", 2 + 3)
`})}),`
`,n.jsxs(e.p,{children:["Обрати внимание: ",n.jsx(e.code,{children:"2 + 3"})," без кавычек это ",n.jsx(e.strong,{children:"выражение"}),", Python вычисляет его и выводит ",n.jsx(e.code,{children:"5"}),". А ",n.jsx(e.code,{children:'"2 + 3 ="'})," в кавычках просто текст, его Python не трогает."]}),`
`,n.jsx(e.h2,{children:"sep и end: как склеивать вывод"}),`
`,n.jsxs(e.p,{children:["У ",n.jsx(e.code,{children:"print"})," есть два полезных параметра:"]}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"sep"})," (separator) задаёт, чем разделять значения. По умолчанию пробел."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"end"})," задаёт, что вывести в конце. По умолчанию перевод строки ",n.jsx(e.code,{children:'"\\n"'}),"."]}),`
`]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`print("2026", "12", "10", sep="-")
print("загрузка", end="...")
print("готово")
print("a", "b", "c", sep="")
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:'"\\n"'})," внутри строки означает перевод строки. Это один символ, хоть и записан двумя знаками."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`print("строка 1\\nстрока 2")
`})}),`
`,n.jsx(e.h2,{children:"Комментарии"}),`
`,n.jsxs(e.p,{children:["Всё, что после ",n.jsx(e.code,{children:"#"})," до конца строки, Python игнорирует. Комментарии пишут для людей: зачем этот код, а не что он делает."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`# это комментарий, он не выполняется
print("видно")  # комментарий после кода
# print("не видно")
`})}),`
`,n.jsx(i,{tone:"ai",children:n.jsxs(e.p,{children:["ИИ любит писать комментарии, которые пересказывают код: ",n.jsx(e.code,{children:"x = x + 1  # увеличиваем x на 1"}),". Это шум. Хуже, когда комментарий ",n.jsx(e.strong,{children:"врёт"}),": код поменяли, а комментарий остался старым. На ревью верь коду, а не комментарию."]})}),`
`,n.jsx(e.h2,{children:"Порядок выполнения"}),`
`,n.jsx(e.p,{children:"Python идёт сверху вниз. Если в середине программы ошибка, всё, что выше, уже выполнилось, а всё, что ниже, не выполнится."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`print("раз")
print("два")
prnt("три")
print("четыре")
`})}),`
`,n.jsxs(e.p,{children:["Python вывел «раз» и «два», а на третьей строке остановился с ошибкой ",n.jsx(e.code,{children:"NameError: name 'prnt' is not defined"}),": он не знает команды ",n.jsx(e.code,{children:"prnt"}),". Это нормально, ошибки это главный способ, которым Python с тобой разговаривает. Читать их мы научимся в последнем уроке модуля, а пока запомни: ",n.jsx(e.strong,{children:"последняя строка ошибки говорит, что случилось, и в ней есть номер строки"}),"."]}),`
`,n.jsx(e.h2,{children:"Найди баг в коде от ИИ"}),`
`,n.jsx(e.p,{children:"С первого урока тренируем главный навык: читать чужой код и находить, почему он не работает."}),`
`,n.jsx(s,{task:"bug-quote"}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Программа выполняется сверху вниз, по строке."}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"print(...)"})," выводит значения, несколько значений разделяются пробелом."]}),`
`,n.jsx(e.li,{children:"Текст пишется в кавычках, выражения без кавычек вычисляются."}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"sep"})," меняет разделитель, ",n.jsx(e.code,{children:"end"})," меняет окончание строки."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"#"})," начинает комментарий."]}),`
`]})]})}function x(r={}){const{wrapper:e}={...t(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(c,{...r})}):c(r)}function d(r,e){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{x as default};
