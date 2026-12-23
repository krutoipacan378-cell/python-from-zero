import{j as n}from"./motion-BrjxoMnS.js";import{u as t}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function s(r){const e={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...t(),...r.components},{AiBug:d,Note:i}=e;return d||c("AiBug"),i||c("Note"),n.jsxs(n.Fragment,{children:[n.jsx(e.p,{children:"До сих пор данные жили только пока работает программа. Файлы позволяют их сохранить и прочитать потом: логи, настройки, выгрузки, результаты. На хакатоне почти любой проект что-то читает с диска: датасет, промпты, конфиг."}),`
`,n.jsx(e.p,{children:"Здесь, в браузере, у Python своя маленькая виртуальная файловая система. Каждый запуск начинается в пустой папке, а в задачах нужные файлы уже лежат рядом с программой. Код работает так же, как на компьютере."}),`
`,n.jsx(e.h2,{children:"Запись и чтение"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("первая строка\\n")
    f.write("вторая строка\\n")

with open("notes.txt", encoding="utf-8") as f:
    text = f.read()
print(repr(text))
`})}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"open(путь, режим, encoding=...)"})," открывает файл."]}),`
`,n.jsxs(e.li,{children:["Режим ",n.jsx(e.code,{children:'"w"'})," (write) создаёт файл или ",n.jsx(e.strong,{children:"стирает"})," существующий. ",n.jsx(e.code,{children:'"r"'})," (read) это режим по умолчанию. ",n.jsx(e.code,{children:'"a"'})," (append) дописывает в конец."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"write"})," не добавляет перевод строки сам, ",n.jsx(e.code,{children:"\\n"})," пишешь ты."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:'encoding="utf-8"'})," пиши всегда. Без него на Windows русский текст может прочитаться кракозябрами или упасть с ",n.jsx(e.code,{children:"UnicodeDecodeError"}),"."]}),`
`]}),`
`,n.jsx(e.h2,{children:"with: файл закроется сам"}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"with open(...) as f:"})," гарантирует, что файл закроется после блока, даже если внутри случилась ошибка. Как дверь с доводчиком. Без ",n.jsx(e.code,{children:"with"})," нужно помнить про ",n.jsx(e.code,{children:"f.close()"}),", а при исключении до него дело не дойдёт: данные могут не записаться на диск."]}),`
`,n.jsx(e.h2,{children:"Чтение по строкам"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`with open("todo.txt", "w", encoding="utf-8") as f:
    f.write("купить молоко\\n\\nпозвонить маме\\n")

with open("todo.txt", encoding="utf-8") as f:
    for line in f:
        print(repr(line))

with open("todo.txt", encoding="utf-8") as f:
    tasks = [line.strip() for line in f if line.strip()]
print(tasks)
`})}),`
`,n.jsxs(e.p,{children:["При обходе файла каждая строка приходит ",n.jsxs(e.strong,{children:["с ",n.jsx(e.code,{children:"\\n"})," на конце"]}),". Почти всегда нужен ",n.jsx(e.code,{children:"strip()"}),". Пустые строки удобно отфильтровать в том же включении."]}),`
`,n.jsxs(e.p,{children:["Другие способы: ",n.jsx(e.code,{children:"f.read()"})," весь текст одной строкой, ",n.jsx(e.code,{children:"f.read().splitlines()"})," список строк без ",n.jsx(e.code,{children:"\\n"}),"."]}),`
`,n.jsx(e.h2,{children:"Дописывание"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`for event in ["старт", "запрос", "стоп"]:
    with open("log.txt", "a", encoding="utf-8") as f:
        f.write(event + "\\n")

with open("log.txt", encoding="utf-8") as f:
    print(f.read())
`})}),`
`,n.jsx(i,{tone:"warn",children:n.jsxs(e.p,{children:["Перепутать ",n.jsx(e.code,{children:'"w"'})," и ",n.jsx(e.code,{children:'"a"'})," значит потерять данные: ",n.jsx(e.code,{children:'"w"'})," молча очищает файл при открытии, ещё до первой записи. Это один из самых болезненных багов, потому что его не отменишь."]})}),`
`,n.jsx(e.h2,{children:"pathlib: пути как объекты"}),`
`,n.jsxs(e.p,{children:["Современный способ работы с путями это модуль ",n.jsx(e.code,{children:"pathlib"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from pathlib import Path

folder = Path("data")
folder.mkdir(exist_ok=True)
report = folder / "report.txt"
report.write_text("итог: 42\\n", encoding="utf-8")

print(report.exists(), report.name, report.suffix)
print(report.read_text(encoding="utf-8"))
print([p.name for p in folder.iterdir()])
`})}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:'Path("data") / "report.txt"'})," склеивает путь правильно на любой ОС (на Windows разделитель ",n.jsx(e.code,{children:"\\"}),", на Linux и Mac ",n.jsx(e.code,{children:"/"}),")."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"read_text"})," и ",n.jsx(e.code,{children:"write_text"})," открывают и закрывают файл за тебя."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"exists()"}),", ",n.jsx(e.code,{children:"name"}),", ",n.jsx(e.code,{children:"suffix"}),", ",n.jsx(e.code,{children:"iterdir()"}),", ",n.jsx(e.code,{children:'glob("*.txt")'})," для проверки и поиска файлов."]}),`
`]}),`
`,n.jsx(e.h2,{children:"Ошибки при работе с файлами"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`with open("нет_такого.txt", encoding="utf-8") as f:
    print(f.read())
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"FileNotFoundError"})," значит, что файла нет ",n.jsx(e.strong,{children:"по этому пути относительно текущей папки"}),". Самая частая причина на компьютере: программу запустили из другой папки, и относительный путь смотрит не туда. Проверить можно через ",n.jsx(e.code,{children:"print(Path.cwd())"})," и ",n.jsx(e.code,{children:'print(Path("файл").resolve())'}),"."]}),`
`,n.jsxs(i,{tone:"ai",children:[n.jsx(e.p,{children:"Что проверять в коде от ИИ, который работает с файлами:"}),n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["есть ли ",n.jsx(e.code,{children:'encoding="utf-8"'}),";"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"with"})," вместо ",n.jsx(e.code,{children:"open"})," без закрытия;"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:'"w"'})," там, где нужно ",n.jsx(e.code,{children:'"a"'}),";"]}),`
`,n.jsxs(e.li,{children:["пути: абсолютные пути с чужого компьютера (",n.jsx(e.code,{children:"/Users/john/data.csv"}),", ",n.jsx(e.code,{children:"C:\\Users\\..."}),") не будут работать у тебя;"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"strip()"})," при чтении строк."]}),`
`]})]}),`
`,n.jsx(d,{task:"bug-newline-compare"}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:'with open(путь, режим, encoding="utf-8") as f:'})," открывает и закрывает файл."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:'"r"'})," читать, ",n.jsx(e.code,{children:'"w"'})," перезаписать, ",n.jsx(e.code,{children:'"a"'})," дописать."]}),`
`,n.jsxs(e.li,{children:["Строки файла приходят с ",n.jsx(e.code,{children:"\\n"}),", используй ",n.jsx(e.code,{children:"strip()"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"pathlib.Path"})," для путей: ",n.jsx(e.code,{children:"/"}),", ",n.jsx(e.code,{children:"read_text"}),", ",n.jsx(e.code,{children:"write_text"}),", ",n.jsx(e.code,{children:"exists"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"FileNotFoundError"})," обычно значит неверный относительный путь."]}),`
`]})]})}function x(r={}){const{wrapper:e}={...t(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(s,{...r})}):s(r)}function c(r,e){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{x as default};
