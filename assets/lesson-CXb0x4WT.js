import{j as n}from"./motion-BrjxoMnS.js";import{u as d}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function c(r){const e={code:"code",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...d(),...r.components},{AiBug:i,Note:s}=e;return i||l("AiBug"),s||l("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:["Это самый важный урок для хакатона. Когда код от Claude не работает, у тебя два пути: снова попросить «исправь» и надеяться, или ",n.jsx(e.strong,{children:"найти причину самому"})," за пару минут и дать точное указание. Второй путь быстрее и почти всегда надёжнее. Отладка это не талант, а метод."]}),`
`,n.jsx(e.h2,{children:"Метод в пяти шагах"}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Воспроизвести."})," Найти вход, на котором ошибка случается каждый раз."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Прочитать."})," Traceback снизу вверх: тип, сообщение, строка, цепочка вызовов."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Сузить."})," Найти первое место, где данные стали неправильными."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Объяснить."})," Сформулировать причину одним предложением."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Исправить и проверить."})," Исправление проверяется на том же входе и на соседних случаях."]}),`
`]}),`
`,n.jsx(e.p,{children:"Самая частая ошибка новичка: пропустить шаги 3 и 4 и сразу менять код наугад."}),`
`,n.jsx(e.h2,{children:"Шаг 2: где упало и где причина"}),`
`,n.jsx(e.p,{children:"Строка, на которой упало, и строка, где ошибка, часто разные."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`def parse_prices(lines):
    prices = []
    for line in lines:
        name, price = line.split(":")
        prices.append(price)
    return prices

def total(prices):
    return sum(prices)

data = ["кофе:180", "чай:90"]
print(total(parse_prices(data)))
`})}),`
`,n.jsxs(e.p,{children:["Упало в ",n.jsx(e.code,{children:"sum"})," внутри ",n.jsx(e.code,{children:"total"}),": ",n.jsx(e.code,{children:"unsupported operand type(s) for +: 'int' and 'str'"}),". Но ",n.jsx(e.code,{children:"total"})," ни в чём не виновата: ей передали строки. Причина в ",n.jsx(e.code,{children:"parse_prices"}),", где забыли ",n.jsx(e.code,{children:"int(price)"}),". Вопрос, который надо задать: ",n.jsx(e.strong,{children:"откуда пришли неправильные данные?"})," Иди по цепочке назад."]}),`
`,n.jsx(e.h2,{children:"Шаг 3: отладочный print"}),`
`,n.jsxs(e.p,{children:["Самый простой и самый используемый инструмент. Выведи значения и ",n.jsx(e.strong,{children:"их типы"})," в подозрительных местах:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def parse_prices(lines):
    prices = []
    for line in lines:
        name, price = line.split(":")
        print("DEBUG", repr(name), repr(price), type(price).__name__)
        prices.append(price)
    return prices

parse_prices(["кофе:180", "чай: 90"])
`})}),`
`,n.jsxs(e.p,{children:["Используй ",n.jsx(e.code,{children:"repr()"}),": он показывает кавычки у строк и скрытые пробелы. ",n.jsx(e.code,{children:"' 90'"})," с пробелом сразу видно, ",n.jsx(e.code,{children:"print(price)"})," его не покажет."]}),`
`,n.jsxs(e.p,{children:["Быстрая запись через f-строку: ",n.jsx(e.code,{children:'print(f"{price=}")'})," выведет ",n.jsx(e.code,{children:"price=' 90'"}),"."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`price = " 90"
items = []
print(f"{price=}", f"{items=}", f"{len(items)=}")
`})}),`
`,n.jsx(e.h2,{children:"Шаг 3: бинарный поиск"}),`
`,n.jsxs(e.p,{children:["Если программа длинная, а неправильный результат в конце, поставь ",n.jsx(e.code,{children:"print"})," ",n.jsx(e.strong,{children:"в середине"}),". Данные там ещё правильные? Значит баг во второй половине. Уже нет? В первой. Повтори. Так за 4–5 шагов находится строка в программе из сотни строк."]}),`
`,n.jsx(e.h2,{children:"Шаг 3: минимальный пример"}),`
`,n.jsx(e.p,{children:"Убирай из кода всё, что не нужно для воспроизведения, пока ошибка не останется в 3–5 строках. Часто в процессе причина становится очевидной. А если нет, минимальный пример это лучшее, что можно отправить Claude: модель исправляет точный короткий пример намного лучше, чем «не работает» и 300 строк."}),`
`,n.jsx(e.h2,{children:"Шаг 4: проверь свои допущения"}),`
`,n.jsxs(e.p,{children:["Большинство багов это место, где код ",n.jsx(e.strong,{children:"предполагает"})," что-то неверное о данных:"]}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["«это число» → а пришла строка из ",n.jsx(e.code,{children:"input()"})," или JSON;"]}),`
`,n.jsx(e.li,{children:"«список не пуст» → а он пуст;"}),`
`,n.jsx(e.li,{children:"«ключ есть» → а API его не прислал;"}),`
`,n.jsxs(e.li,{children:["«функция вернула значение» → а вернула ",n.jsx(e.code,{children:"None"}),";"]}),`
`,n.jsx(e.li,{children:"«это копия» → а это тот же список."}),`
`]}),`
`,n.jsxs(e.p,{children:["Когда не понимаешь, что происходит, выпиши допущения кода и проверь каждое через ",n.jsx(e.code,{children:"print(repr(...))"}),"."]}),`
`,n.jsxs(s,{tone:"ai",children:[n.jsx(e.p,{children:"Как просить Claude исправить баг эффективно:"}),n.jsxs(e.ol,{children:[`
`,n.jsx(e.li,{children:"Полный traceback, а не пересказ."}),`
`,n.jsx(e.li,{children:"Вход, на котором воспроизводится, и ожидаемый результат."}),`
`,n.jsxs(e.li,{children:["Твою гипотезу: «кажется, ",n.jsx(e.code,{children:"price"})," здесь строка, а не число»."]}),`
`,n.jsx(e.li,{children:"Ограничение: «исправь только эту функцию, не трогай остальное»."}),`
`]}),n.jsxs(e.p,{children:["После исправления проверь, что Claude не «вылечил» ошибку через ",n.jsx(e.code,{children:"try/except: pass"})," или ",n.jsx(e.code,{children:"if x is None: return 0"})," вместо настоящей причины."]})]}),`
`,n.jsx(i,{task:"bug-debug-chain"}),`
`,n.jsx(e.h2,{children:"logging вместо print"}),`
`,n.jsxs(e.p,{children:["В больших программах вместо ",n.jsx(e.code,{children:"print"})," используют модуль ",n.jsx(e.code,{children:"logging"}),": у сообщений есть уровни, и отладочные можно выключить одной строкой."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`import logging
logging.basicConfig(level=logging.DEBUG, format="%(levelname)s: %(message)s", force=True)

logging.debug("значение x=%s", 42)
logging.info("сервер запущен")
logging.warning("диск почти заполнен")
logging.error("не удалось подключиться")
`})}),`
`,n.jsxs(e.p,{children:["Уровни по возрастанию: ",n.jsx(e.code,{children:"DEBUG"}),", ",n.jsx(e.code,{children:"INFO"}),", ",n.jsx(e.code,{children:"WARNING"}),", ",n.jsx(e.code,{children:"ERROR"}),", ",n.jsx(e.code,{children:"CRITICAL"}),". Поставишь ",n.jsx(e.code,{children:"level=logging.WARNING"}),", и отладочные сообщения исчезнут без удаления из кода."]}),`
`,n.jsx(e.h2,{children:"Визуализатор"}),`
`,n.jsxs(e.p,{children:["Кнопка «По шагам» в примерах и редакторе это отладчик: он показывает значения всех переменных на каждой строке. В настоящих редакторах (VS Code, PyCharm) то же самое делается точками остановки, а в коде можно написать ",n.jsx(e.code,{children:"breakpoint()"}),": программа остановится, и в терминале можно смотреть переменные."]}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Метод: воспроизвести, прочитать, сузить, объяснить, исправить и проверить."}),`
`,n.jsx(e.li,{children:"Где упало и где причина это разные места. Спрашивай, откуда пришли плохие данные."}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"print(repr(x), type(x))"})," и ",n.jsx(e.code,{children:'print(f"{x=}")'})," ловят большинство багов."]}),`
`,n.jsx(e.li,{children:"Бинарный поиск и минимальный пример находят место быстро."}),`
`,n.jsx(e.li,{children:"Проверяй допущения о данных."}),`
`,n.jsx(e.li,{children:"Для Claude: traceback, вход, ожидание, гипотеза, ограничение."}),`
`]})]})}function t(r={}){const{wrapper:e}={...d(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(c,{...r})}):c(r)}function l(r,e){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{t as default};
