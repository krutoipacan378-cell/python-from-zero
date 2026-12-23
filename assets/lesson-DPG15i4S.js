import{j as n}from"./motion-BrjxoMnS.js";import{u as t}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function i(r){const e={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t(),...r.components},{AiBug:d,Note:s}=e;return d||c("AiBug"),s||c("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:["Функция это кусок кода с именем, который можно вызывать много раз. Ты уже пользовался чужими функциями: ",n.jsx(e.code,{children:"print"}),", ",n.jsx(e.code,{children:"len"}),", ",n.jsx(e.code,{children:"input"}),", ",n.jsx(e.code,{children:"sorted"}),". Теперь будешь писать свои. Функция похожа на рецепт: один раз записал «как сварить кофе», дальше просто говоришь «свари кофе» и передаёшь, сколько сахара."]}),`
`,n.jsxs(e.p,{children:["Код от ИИ почти всегда состоит из функций. Чтобы его читать, надо уверенно понимать, что функция получает, что делает и ",n.jsx(e.strong,{children:"что возвращает"}),"."]}),`
`,n.jsx(e.h2,{children:"def и вызов"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def greet(name):
    print(f"Привет, {name}!")

greet("Аня")
greet("Борис")
`})}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"def"})," начинает определение, дальше имя и ",n.jsx(e.strong,{children:"параметры"})," в скобках, двоеточие."]}),`
`,n.jsxs(e.li,{children:["Тело с отступом выполняется только при ",n.jsx(e.strong,{children:"вызове"})," ",n.jsx(e.code,{children:"greet(...)"}),"."]}),`
`,n.jsxs(e.li,{children:["Значения, переданные при вызове (",n.jsx(e.code,{children:'"Аня"'}),"), называются ",n.jsx(e.strong,{children:"аргументами"}),". Они попадают в параметры."]}),`
`]}),`
`,n.jsxs(e.p,{children:["Определение само ничего не выполняет. Python просто запоминает: «есть функция ",n.jsx(e.code,{children:"greet"}),"»."]}),`
`,n.jsx(e.h2,{children:"return: вернуть результат"}),`
`,n.jsxs(e.p,{children:["Функция, которая только печатает, мало полезна: её результат нельзя использовать дальше. ",n.jsx(e.code,{children:"return"})," ",n.jsx(e.strong,{children:"возвращает значение"})," туда, откуда функцию вызвали:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def area(width, height):
    return width * height

a = area(3, 4)
print(a)
print(area(2, 5) + area(1, 1))
`})}),`
`,n.jsxs(e.p,{children:["Вызов ",n.jsx(e.code,{children:"area(3, 4)"})," превращается в значение 12, как будто там было написано число."]}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"return"})," сразу завершает функцию. Код после него не выполнится:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def sign(n):
    if n > 0:
        return "плюс"
    if n < 0:
        return "минус"
    return "ноль"
    print("сюда не дойдём")

print(sign(5), sign(-2), sign(0))
`})}),`
`,n.jsx(e.h2,{children:"print и return это разные вещи"}),`
`,n.jsx(e.p,{children:"Это главная путаница у новичков и частый баг в коде от ИИ."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def add_print(a, b):
    print(a + b)

def add_return(a, b):
    return a + b

x = add_print(2, 3)
y = add_return(2, 3)
print("x =", x)
print("y =", y)
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"add_print"})," вывела 5 на экран, но ",n.jsxs(e.strong,{children:["вернула ",n.jsx(e.code,{children:"None"})]}),". Функция без ",n.jsx(e.code,{children:"return"})," (или с пустым ",n.jsx(e.code,{children:"return"}),") всегда возвращает ",n.jsx(e.code,{children:"None"}),". Поэтому ",n.jsx(e.code,{children:"x"})," ничего полезного не содержит."]}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{}),n.jsx(e.th,{children:n.jsx(e.code,{children:"print"})}),n.jsx(e.th,{children:n.jsx(e.code,{children:"return"})})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Что делает"}),n.jsx(e.td,{children:"показывает человеку"}),n.jsx(e.td,{children:"отдаёт значение коду"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Можно использовать дальше"}),n.jsx(e.td,{children:"нет"}),n.jsx(e.td,{children:"да"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Завершает функцию"}),n.jsx(e.td,{children:"нет"}),n.jsx(e.td,{children:"да"})]})]})]}),`
`,n.jsx(s,{tone:"ai",children:n.jsxs(e.p,{children:["Если функция в коде от ИИ «ничего не возвращает», а вызывающий код использует её результат, ты получишь ",n.jsx(e.code,{children:"None"})," и ошибку где-то дальше: ",n.jsx(e.code,{children:"TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'"}),". Видишь ",n.jsx(e.code,{children:"NoneType"})," в ошибке: проверь, все ли ветки функции заканчиваются ",n.jsx(e.code,{children:"return"}),"."]})}),`
`,n.jsx(d,{task:"bug-missing-return"}),`
`,n.jsx(e.h2,{children:"Все ветки должны вернуть значение"}),`
`,n.jsxs(e.p,{children:["Коварный вариант: ",n.jsx(e.code,{children:"return"})," есть, но не во всех ветках."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def grade(score):
    if score >= 90:
        return "отлично"
    elif score >= 60:
        return "зачёт"

print(grade(95))
print(grade(40))
`})}),`
`,n.jsxs(e.p,{children:["Для 40 ни одна ветка не сработала, функция дошла до конца и вернула ",n.jsx(e.code,{children:"None"}),". Ошибки нет, просто неверный результат."]}),`
`,n.jsx(e.h2,{children:"Несколько значений"}),`
`,n.jsx(e.p,{children:"Через запятую можно вернуть кортеж и сразу распаковать его:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def min_max(numbers):
    return min(numbers), max(numbers)

lo, hi = min_max([4, 9, 1])
print(lo, hi)
`})}),`
`,n.jsx(e.h2,{children:"Зачем функции"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Не повторяться"}),": логика в одном месте, исправил баг один раз."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Давать имена"}),": ",n.jsx(e.code,{children:"is_valid_email(s)"})," понятнее, чем пять строк проверок."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Тестировать"}),": функцию с входом и выходом легко проверить, об этом модуль «Тесты»."]}),`
`]}),`
`,n.jsxs(e.p,{children:["Хорошая функция делает одну вещь, принимает данные через параметры и ",n.jsx(e.strong,{children:"возвращает"})," результат, а не печатает его. Печатать лучше снаружи."]}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"def имя(параметры):"})," определяет, ",n.jsx(e.code,{children:"имя(аргументы)"})," вызывает."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"return"})," возвращает значение и сразу завершает функцию."]}),`
`,n.jsxs(e.li,{children:["Без ",n.jsx(e.code,{children:"return"})," функция возвращает ",n.jsx(e.code,{children:"None"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"print"})," показывает, ",n.jsx(e.code,{children:"return"})," отдаёт. Это разные вещи."]}),`
`,n.jsxs(e.li,{children:["Проверяй, что каждая ветка заканчивается ",n.jsx(e.code,{children:"return"}),"."]}),`
`]})]})}function o(r={}){const{wrapper:e}={...t(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(i,{...r})}):i(r)}function c(r,e){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{o as default};
