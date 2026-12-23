import{j as n}from"./motion-BrjxoMnS.js";import{u as l}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function i(r){const e={code:"code",em:"em",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l(),...r.components},{AiBug:s,Note:d}=e;return s||c("AiBug"),d||c("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:["Этот урок самый важный в модуле. На хакатоне ты будешь запускать код, который написал ИИ, и он будет падать. Разница между тем, кто паникует, и тем, кто чинит за минуту, в одном навыке: ",n.jsx(e.strong,{children:"умении читать ошибку"}),". Python почти всегда говорит, что сломалось и где. Надо только научиться слушать."]}),`
`,n.jsx(e.h2,{children:"Анатомия traceback"}),`
`,n.jsxs(e.p,{children:["Когда программа падает, Python печатает ",n.jsx(e.strong,{children:"traceback"}),", «след» того, как он дошёл до ошибки:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`price = 1200
people = 0
share = price / people
print("каждому:", share)
`})}),`
`,n.jsx(e.p,{children:"Разбираем вывод снизу вверх, именно в таком порядке:"}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Последняя строка"}),": ",n.jsx(e.code,{children:"ZeroDivisionError: division by zero"}),". Слева тип ошибки, справа пояснение. Это главное: ",n.jsx(e.em,{children:"что"})," случилось."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Строка с кодом"})," над ней: ",n.jsx(e.code,{children:"share = price / people"}),". Это место, где Python остановился."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:n.jsx(e.code,{children:'File "<main.py>", line 3'})}),": номер строки. В редакторе курса она подсвечивается красным."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"Traceback (most recent call last)"})," это просто заголовок. Его можно не читать."]}),`
`]}),`
`,n.jsx(d,{children:n.jsxs(e.p,{children:["Правило: ",n.jsx(e.strong,{children:"читай traceback снизу вверх"}),". Последняя строка говорит, что случилось, строка выше говорит, где."]})}),`
`,n.jsx(e.h2,{children:"Где упало и откуда пришло"}),`
`,n.jsxs(e.p,{children:["Место падения и место ошибки часто разные. В примере выше упало на строке 3, но настоящая проблема в том, что ",n.jsx(e.code,{children:"people"})," равно 0. Если ноль пришёл из ввода, исправлять надо проверкой ввода, а не делением."]}),`
`,n.jsx(e.p,{children:"Задавай себе два вопроса:"}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsxs(e.li,{children:["Какое значение оказалось неправильным? (здесь ",n.jsx(e.code,{children:"people == 0"}),")"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Откуда"})," оно пришло? (строка 2, ввод, результат другой функции)"]}),`
`]}),`
`,n.jsx(s,{task:"bug-where-from"}),`
`,n.jsx(e.h2,{children:"Самые частые ошибки"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Ошибка"}),n.jsx(e.th,{children:"Что значит"}),n.jsx(e.th,{children:"Типичная причина"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"SyntaxError"})}),n.jsx(e.td,{children:"Python не понял запись"}),n.jsx(e.td,{children:"забыта кавычка, скобка или двоеточие"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"IndentationError"})}),n.jsx(e.td,{children:"неверные отступы"}),n.jsx(e.td,{children:"смешаны пробелы, лишний или пропущенный отступ"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"NameError"})}),n.jsx(e.td,{children:"имени не существует"}),n.jsx(e.td,{children:"опечатка, переменная ещё не создана"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"TypeError"})}),n.jsx(e.td,{children:"операция не подходит для типа"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:'"5" + 5'}),", вызов не того типа"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"ValueError"})}),n.jsx(e.td,{children:"тип верный, значение нет"}),n.jsx(e.td,{children:n.jsx(e.code,{children:'int("abc")'})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"ZeroDivisionError"})}),n.jsx(e.td,{children:"деление на ноль"}),n.jsx(e.td,{children:"пустые данные, ноль из ввода"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"IndexError"})}),n.jsx(e.td,{children:"нет элемента с таким номером"}),n.jsx(e.td,{children:"выход за границу списка или строки"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"KeyError"})}),n.jsx(e.td,{children:"нет такого ключа в словаре"}),n.jsx(e.td,{children:"опечатка в ключе, данных нет"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"AttributeError"})}),n.jsx(e.td,{children:"у объекта нет такого метода"}),n.jsxs(e.td,{children:["выдуманный метод, ",n.jsx(e.code,{children:"None"})," вместо объекта"]})]})]})]}),`
`,n.jsx(e.p,{children:"Последние три встретятся в следующих модулях, но таблицу стоит запомнить сразу. Посмотри, как выглядят некоторые из них:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`word = "кот"
print(word[5])
`})}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`text = "привет"
print(text.capitalise())
`})}),`
`,n.jsxs(e.p,{children:["Последний пример это ",n.jsx(e.strong,{children:"галлюцинация ИИ"}),": метода ",n.jsx(e.code,{children:"capitalise"})," у строк нет, есть ",n.jsx(e.code,{children:"capitalize"}),". Python подсказывает: ",n.jsx(e.code,{children:"Did you mean: 'capitalize'?"})]}),`
`,n.jsx(e.h2,{children:"SyntaxError особенный"}),`
`,n.jsxs(e.p,{children:["Синтаксическую ошибку Python находит ",n.jsx(e.strong,{children:"до запуска"}),": он не выполнит ни одной строки, даже правильные строки выше ошибки."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`print("первая")
if 5 > 3
    print("больше")
`})}),`
`,n.jsxs(e.p,{children:["Нет двоеточия после условия. Обрати внимание: «первая» тоже не вывелась. И ещё деталь: при ",n.jsx(e.code,{children:"SyntaxError"})," номер строки иногда указывает на строку ",n.jsx(e.strong,{children:"после"})," настоящей ошибки. Если в указанной строке всё в порядке, смотри строку выше: часто там незакрытая скобка."]}),`
`,n.jsx(e.h2,{children:"Алгоритм починки"}),`
`,n.jsx(e.p,{children:"На хакатоне делай так, а не «перегенерируй, вдруг сработает»:"}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Прочитай последнюю строку"})," ошибки. Назови вслух тип и причину."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Найди строку"})," по номеру. Посмотри на значения в ней."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Спроси, откуда пришло"})," плохое значение. Пройди назад по коду."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Воспроизведи"}),": убедись, что знаешь, на каком вводе падает."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Минимальная правка"}),": меняй одно место, а не переписывай половину кода."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Проверь"})," на том же вводе и на паре соседних случаев."]}),`
`]}),`
`,n.jsxs(e.p,{children:["Если ошибку непонятно как читать, временно добавь ",n.jsx(e.code,{children:"print"})," перед строкой падения и посмотри значения. Это самый простой отладчик, и он всегда под рукой. Ещё лучше кнопка «По шагам» в редакторе: видно все переменные на каждом шаге."]}),`
`,n.jsx(d,{tone:"ai",children:n.jsxs(e.p,{children:["Когда просишь ИИ исправить ошибку, давай ему ",n.jsx(e.strong,{children:"полный traceback"}),", код и что ты ожидал получить. Фраза «не работает» заставляет модель угадывать. И всегда проверяй исправление сам: ИИ иногда «чинит» симптом (например, оборачивает всё в ",n.jsx(e.code,{children:"try/except"}),"), а не причину."]})}),`
`,n.jsx(s,{task:"bug-symptom-fix"}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Traceback читается снизу вверх: тип и причина, потом строка."}),`
`,n.jsx(e.li,{children:"Место падения не всегда место ошибки. Ищи, откуда пришло плохое значение."}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"SyntaxError"})," ловится до запуска, номер строки может быть «после» ошибки."]}),`
`,n.jsx(e.li,{children:"Чини одно место за раз и проверяй на нескольких вводах."}),`
`]})]})}function j(r={}){const{wrapper:e}={...l(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(i,{...r})}):i(r)}function c(r,e){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{j as default};
