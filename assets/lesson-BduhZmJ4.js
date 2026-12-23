import{j as n}from"./motion-BrjxoMnS.js";import{u as t}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function i(e){const r={code:"code",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t(),...e.components},{AiBug:d,Note:s}=r;return d||c("AiBug"),s||c("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:["Программа без циклов похожа на рецепт, где «помешать 100 раз» расписано сотней одинаковых строк. Цикл позволяет написать действие один раз и сказать Python, сколько раз и для каких значений его повторить. Цикл ",n.jsx(r.code,{children:"for"})," нужен, когда есть ",n.jsx(r.strong,{children:"набор значений"}),", которые надо обойти по очереди: буквы строки, числа от 1 до 100, строки файла, элементы списка."]}),`
`,n.jsx(r.h2,{children:"Как работает for"}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:"language-python","data-meta":"run",children:`for letter in "код":\r
    print("буква:", letter)\r
print("готово")
`})}),`
`,n.jsxs(r.p,{children:["Представь кассира и ленту с товарами. Кассир берёт первый товар, сканирует его, берёт следующий и повторяет, пока лента не опустеет. В цикле ",n.jsx(r.code,{children:"for"})," всё так же:"]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:["Python берёт из набора следующее значение и кладёт его в ",n.jsx(r.strong,{children:"переменную цикла"})," (здесь ",n.jsx(r.code,{children:"letter"}),")."]}),`
`,n.jsxs(r.li,{children:["Выполняет ",n.jsx(r.strong,{children:"тело цикла"}),": все строки с отступом под ",n.jsx(r.code,{children:"for"}),"."]}),`
`,n.jsx(r.li,{children:"Возвращается к шагу 1. Когда значения кончились, выполнение идёт к первой строке без отступа."}),`
`]}),`
`,n.jsxs(r.p,{children:["Синтаксис: слово ",n.jsx(r.code,{children:"for"}),", имя переменной, слово ",n.jsx(r.code,{children:"in"}),", то, что обходим, и двоеточие в конце. Тело сдвигается на 4 пробела. Отступ здесь часть синтаксиса: именно он показывает Python, где кончается цикл."]}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:"language-python","data-meta":"run",children:`for letter in "ой":\r
    print("внутри цикла:", letter)\r
    print("тоже внутри")\r
print("снаружи, выполнится один раз")
`})}),`
`,n.jsx(s,{children:n.jsxs(r.p,{children:["Имя переменной цикла выбираешь ты. ",n.jsx(r.code,{children:"for letter in word"})," читается лучше, чем ",n.jsx(r.code,{children:"for x in word"}),": через неделю ты сразу поймёшь, что там лежит."]})}),`
`,n.jsx(r.h2,{children:"range: числа по порядку"}),`
`,n.jsxs(r.p,{children:["Чаще всего нужно повторить что-то N раз или пройти по числам. Для этого есть ",n.jsx(r.code,{children:"range"}),". Это не список, а «генератор номеров», который выдаёт числа по одному."]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:"Запись"}),n.jsx(r.th,{children:"Что выдаёт"}),n.jsx(r.th,{children:"Как читать"})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:"range(5)"})}),n.jsx(r.td,{children:"0, 1, 2, 3, 4"}),n.jsx(r.td,{children:"пять чисел начиная с нуля"})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:"range(2, 6)"})}),n.jsx(r.td,{children:"2, 3, 4, 5"}),n.jsxs(r.td,{children:["от 2 до 6, ",n.jsx(r.strong,{children:"не включая"})," 6"]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:"range(1, 10, 3)"})}),n.jsx(r.td,{children:"1, 4, 7"}),n.jsx(r.td,{children:"от 1 с шагом 3"})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:"range(5, 0, -1)"})}),n.jsx(r.td,{children:"5, 4, 3, 2, 1"}),n.jsx(r.td,{children:"обратный отсчёт, 0 не входит"})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:"range(3, 3)"})}),n.jsx(r.td,{children:"ничего"}),n.jsx(r.td,{children:"пустой диапазон, тело не выполнится ни разу"})]})]})]}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:"language-python","data-meta":"run",children:`for i in range(1, 6):\r
    print(i, "в квадрате =", i * i)
`})}),`
`,n.jsxs(r.p,{children:["Главное правило: ",n.jsx(r.strong,{children:"stop не включается"}),". Похоже на отрезок на линейке, где правый край не входит: ",n.jsx(r.code,{children:"range(1, 6)"})," это 1, 2, 3, 4, 5. Количество чисел равно ",n.jsx(r.code,{children:"stop - start"}),", то есть 5. Отсюда целый класс ошибок «на единицу» (off-by-one): цикл делает на одну итерацию больше или меньше, чем нужно. Если нужны числа от 1 до ",n.jsx(r.code,{children:"n"})," включительно, пиши ",n.jsx(r.code,{children:"range(1, n + 1)"}),"."]}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:"language-python","data-meta":"run",children:`n = 5\r
print("range(1, n):    ", end=" ")\r
for i in range(1, n):\r
    print(i, end=" ")\r
print()\r
print("range(1, n + 1):", end=" ")\r
for i in range(1, n + 1):\r
    print(i, end=" ")\r
print()
`})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:'print(..., end=" ")'})," заменяет перенос строки в конце на пробел, поэтому числа выводятся в одну строку. Пустой ",n.jsx(r.code,{children:"print()"})," просто переводит строку."]}),`
`,n.jsx(s,{tone:"ai",children:n.jsxs(r.p,{children:["Off-by-one одна из самых частых ошибок в коде от ИИ. Увидел ",n.jsx(r.code,{children:"range"})," в сгенерированном коде? Проверь первое и последнее значение на маленьком примере: при ",n.jsx(r.code,{children:"n = 3"})," должно быть 1, 2, 3 или 0, 1, 2? Подставь числа в голове или запусти."]})}),`
`,n.jsxs(r.p,{children:["Если номер повторения не нужен, переменную по соглашению называют ",n.jsx(r.code,{children:"_"}),". Для Python это обычное имя, но читатель сразу понимает: значение не используется."]}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:"language-python","data-meta":"run",children:`for _ in range(3):\r
    print("гип-гип ура!")
`})}),`
`,n.jsx(r.h2,{children:"Найди баг в коде от ИИ: читаем traceback"}),`
`,n.jsxs(r.p,{children:["Когда код падает, Python печатает ",n.jsx(r.strong,{children:"traceback"}),", отчёт об ошибке. Его читают ",n.jsx(r.strong,{children:"снизу вверх"}),":"]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:"Последняя строка"})," говорит, что случилось: тип ошибки (",n.jsx(r.code,{children:"TypeError"}),", ",n.jsx(r.code,{children:"NameError"}),"…) и сообщение."]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:"Строки выше"})," показывают, где это случилось: файл, номер строки и саму строку кода."]}),`
`,n.jsxs(r.li,{children:["Место падения и место, где надо исправлять, часто ",n.jsx(r.strong,{children:"разные строки"}),". Неправильное значение могло прийти раньше."]}),`
`]}),`
`,n.jsx(r.p,{children:"На хакатоне это главный навык: ИИ выдал код, код упал, ты за минуту находишь причину по traceback. Попробуй:"}),`
`,n.jsx(d,{task:"bug-traceback"}),`
`,n.jsx(r.h2,{children:"Аккумулятор: копим результат"}),`
`,n.jsxs(r.p,{children:["Большинство задач на циклы решается одним приёмом. ",n.jsx(r.strong,{children:"До цикла"})," заводишь переменную с начальным значением, ",n.jsx(r.strong,{children:"в цикле"})," обновляешь её, ",n.jsx(r.strong,{children:"после цикла"})," используешь. Как копилка: сначала пустая, на каждом шаге в неё что-то кладут, в конце смотришь, сколько набралось."]}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:"language-python","data-meta":"run",children:`# Сумма чисел от 1 до 10\r
total = 0                  # пустая копилка\r
for i in range(1, 11):\r
    total += i             # то же самое, что total = total + i\r
print("сумма:", total)\r
\r
# Сколько букв "а" в строке\r
count = 0\r
for ch in "банан и ананас":\r
    if ch == "а":\r
        count += 1\r
print("букв а:", count)
`})}),`
`,n.jsxs(r.p,{children:["С поиском максимума есть ловушка. Кажется естественным начать с ",n.jsx(r.code,{children:"best = 0"}),", но тогда для чисел, которые все отрицательные, ответ будет 0, а такого числа во входных данных нет. Правильно начинать с ",n.jsx(r.strong,{children:"первого элемента"}),"."]}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:"language-python","data-meta":"run",children:`temps = [-7, -3, -12]      # список чисел; подробно о списках в модуле 3\r
\r
best = 0                   # ловушка\r
for t in temps:\r
    if t > best:\r
        best = t\r
print("с нулём:", best)    # 0 — неверно\r
\r
best = temps[0]            # правильно: стартуем с первого элемента\r
for t in temps:\r
    if t > best:\r
        best = t\r
print("с первым:", best)   # -3
`})}),`
`,n.jsx(s,{tone:"ai",children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:"best = 0"}),", ",n.jsx(r.code,{children:"min_val = 999999"}),", ",n.jsx(r.code,{children:'result = ""'})," перед циклом в коде от ИИ надо проверять отдельно. Спроси себя: что вернётся для пустых данных, для одних отрицательных чисел, для одного элемента?"]})}),`
`,n.jsxs(r.p,{children:["Теперь найди сразу два бага в коде, который ИИ написал по похожей задаче. Один из них ты уже знаешь из раздела про ",n.jsx(r.code,{children:"range"}),"."]}),`
`,n.jsx(d,{task:"bug-average"}),`
`,n.jsx(r.h2,{children:"enumerate: номер и значение сразу"}),`
`,n.jsxs(r.p,{children:["Часто нужен и элемент, и его номер. Новички пишут отдельный счётчик, но для этого есть ",n.jsx(r.code,{children:"enumerate"}),". На каждом шаге он отдаёт пару: номер и значение."]}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:"language-python","data-meta":"run",children:`tasks = ["купить молоко", "сделать урок", "лечь спать"]\r
for number, task in enumerate(tasks, start=1):\r
    print(f"{number}. {task}")
`})}),`
`,n.jsxs(r.p,{children:["Без ",n.jsx(r.code,{children:"start=1"})," нумерация начнётся с нуля, как у индексов. Для людей обычно нужен ",n.jsx(r.code,{children:"start=1"}),"."]}),`
`,n.jsx(r.h2,{children:"Вложенные циклы"}),`
`,n.jsxs(r.p,{children:["В тело цикла можно положить другой цикл. Внутренний цикл ",n.jsx(r.strong,{children:"целиком"})," проходит на каждом шаге внешнего, как часовая и минутная стрелки: пока часовая сдвигается на одно деление, минутная делает полный круг."]}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:"language-python","data-meta":"run",children:`for row in range(1, 4):\r
    line = ""\r
    for col in range(1, 4):\r
        line += str(row * col) + "\\t"\r
    print(line)
`})}),`
`,n.jsx(r.p,{children:"Тело внутреннего цикла выполнилось 3 × 3 = 9 раз. При вложенных циклах число повторений перемножается. Два цикла по 1000 дают миллион шагов, три дают миллиард. Об этом будет разговор в модуле про алгоритмы (Big-O)."}),`
`,n.jsx(r.h2,{children:"Переменная цикла живёт и после цикла"}),`
`,n.jsxs(r.p,{children:["После окончания цикла переменная хранит ",n.jsx(r.strong,{children:"последнее"})," значение. Иногда это пригодится, но чаще становится источником ошибок, если случайно использовать её ниже."]}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:"language-python","data-meta":"run",children:`for i in range(3):\r
    pass        # pass — «ничего не делать», заглушка для пустого тела\r
print(i)        # 2, а не 3
`})}),`
`,n.jsx(r.h2,{children:"Не меняй то, что обходишь"}),`
`,n.jsxs(r.p,{children:["Если удалять элементы из списка прямо во время его обхода, цикл начнёт пропускать элементы. ",n.jsx(r.code,{children:"for"})," идёт по позициям: 0, 1, 2… Когда ты удаляешь элемент, все следующие сдвигаются влево, и тот, что встал на место удалённого, проскакивает."]}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:"language-python","data-meta":"run",children:`words = ["#спам", "#реклама", "привет", "#ещё"]\r
for w in words:\r
    if w.startswith("#"):\r
        words.remove(w)\r
print(words)    # остался "#реклама" — его пропустили
`})}),`
`,n.jsxs(r.p,{children:["Правильно собирать результат в ",n.jsx(r.strong,{children:"новый"})," список. Метод ",n.jsx(r.code,{children:"append"})," добавляет элемент в конец списка:"]}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:"language-python","data-meta":"run",children:`words = ["#спам", "#реклама", "привет", "#ещё"]\r
kept = []\r
for w in words:\r
    if not w.startswith("#"):\r
        kept.append(w)\r
print(kept)
`})}),`
`,n.jsx(r.h2,{children:"Чек-лист: цикл for в чужом коде"}),`
`,n.jsx(r.p,{children:"Когда читаешь цикл, который написал ИИ или коллега, пройди по пунктам:"}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:"Границы."})," Какое первое и последнее значение у переменной цикла? Входит ли ",n.jsx(r.code,{children:"stop"}),"?"]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:"Начальное значение аккумулятора."})," Подходит ли оно для пустых данных, для отрицательных чисел, для одного элемента?"]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:"Отступы."})," Что внутри цикла, а что после? Строка ",n.jsx(r.code,{children:"print"})," с лишним отступом выведется N раз вместо одного."]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:"Изменение коллекции во время обхода."})," Есть ли ",n.jsx(r.code,{children:"remove"}),", ",n.jsx(r.code,{children:"append"})," или ",n.jsx(r.code,{children:"insert"})," для того же списка, по которому идёт цикл?"]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:"Последний шаг."})," Обрабатывается ли последняя группа или последний элемент? Код, который «сбрасывает» накопленное при смене значения, часто забывает про хвост."]}),`
`]}),`
`,n.jsx(r.h2,{children:"Итог"}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:"for x in набор:"})," выполняет тело для каждого значения по очереди."]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:"range(start, stop, step)"}),": ",n.jsx(r.code,{children:"stop"})," ",n.jsx(r.strong,{children:"не входит"}),". От 1 до n включительно пишется ",n.jsx(r.code,{children:"range(1, n + 1)"}),"."]}),`
`,n.jsx(r.li,{children:"Аккумулятор: начальное значение до цикла, обновление в цикле, результат после."}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:"enumerate(набор, start=1)"})," даёт номер и значение."]}),`
`,n.jsx(r.li,{children:"Вложенные циклы перемножают количество шагов."}),`
`,n.jsx(r.li,{children:"Не изменяй список, по которому идёшь. Собирай новый."}),`
`]}),`
`,n.jsxs(r.p,{children:["Дальше задачи. Задачи на ввод читают данные через ",n.jsx(r.code,{children:"input()"}),". Текст подсказки в ",n.jsx(r.code,{children:'input("...")'})," писать можно: тесты его не проверяют."]})]})}function x(e={}){const{wrapper:r}={...t(),...e.components};return r?n.jsx(r,{...e,children:n.jsx(i,{...e})}):i(e)}function c(e,r){throw new Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{x as default};
