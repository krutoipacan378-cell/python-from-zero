import{j as n}from"./motion-BrjxoMnS.js";import{u as o}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function i(e){const r={code:"code",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...o(),...e.components},{AiBug:s,Note:d}=r;return s||c("AiBug"),d||c("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:["Когда программа вырастает, её делят на файлы. Каждый ",n.jsx(r.code,{children:".py"})," файл это ",n.jsx(r.strong,{children:"модуль"}),", и его функции можно использовать в другом файле через ",n.jsx(r.code,{children:"import"}),". Так же устроены библиотеки: ",n.jsx(r.code,{children:"json"}),", ",n.jsx(r.code,{children:"csv"}),", ",n.jsx(r.code,{children:"random"})," это модули, которые кто-то написал за тебя. Проект на хакатоне от Claude почти всегда состоит из нескольких файлов, и нужно понимать, как они связаны."]}),`
`,n.jsx(r.h2,{children:"import"}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:"language-python","data-meta":"run",children:`import math\r
print(math.sqrt(16), math.pi)\r
\r
from math import sqrt, floor\r
print(sqrt(25), floor(3.7))\r
\r
import random as rnd\r
rnd.seed(1)\r
print(rnd.randint(1, 6))
`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:"Запись"}),n.jsx(r.th,{children:"Как обращаться"})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:"import math"})}),n.jsx(r.td,{children:n.jsx(r.code,{children:"math.sqrt(...)"})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:"from math import sqrt"})}),n.jsx(r.td,{children:n.jsx(r.code,{children:"sqrt(...)"})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:"import random as rnd"})}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:"rnd.randint(...)"}),", короткий псевдоним"]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:"from math import *"})}),n.jsxs(r.td,{children:["всё подряд, ",n.jsx(r.strong,{children:"не делай так"}),": непонятно, откуда имя"]})]})]})]}),`
`,n.jsx(r.p,{children:"Первый вариант самый понятный при чтении: сразу видно, из какого модуля функция."}),`
`,n.jsx(r.h2,{children:"Свой модуль"}),`
`,n.jsxs(r.p,{children:["Создадим файл ",n.jsx(r.code,{children:"geometry.py"})," и импортируем его из основной программы. Здесь пример сам записывает файл, в обычном проекте ты просто создашь его в редакторе."]}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:"language-python","data-meta":"run",children:`from pathlib import Path\r
\r
Path("geometry.py").write_text('''\r
PI = 3.14159\r
\r
def circle_area(r):\r
    return PI * r * r\r
\r
def rect_area(w, h):\r
    return w * h\r
''', encoding="utf-8")\r
\r
import geometry\r
print(geometry.circle_area(2))\r
print(geometry.rect_area(3, 4))
`})}),`
`,n.jsxs(r.p,{children:["Python ищет модуль по имени файла: ",n.jsx(r.code,{children:"import geometry"})," загружает ",n.jsx(r.code,{children:"geometry.py"})," из папки программы. Импорт выполняет ",n.jsx(r.strong,{children:"весь код модуля"})," один раз, при первом ",n.jsx(r.code,{children:"import"}),"."]}),`
`,n.jsxs(r.h2,{children:["if ",n.jsx(r.strong,{children:"name"}),' == "',n.jsx(r.strong,{children:"main"}),'"']}),`
`,n.jsx(r.p,{children:"Раз импорт выполняет код модуля, всё, что написано на верхнем уровне, выполнится при импорте. Это проблема, если в модуле есть «демонстрационный» код:"}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:"language-python","data-meta":"run",children:`from pathlib import Path\r
\r
Path("tools.py").write_text('''\r
def slugify(text):\r
    return text.strip().lower().replace(" ", "-")\r
\r
if __name__ == "__main__":\r
    print("демо:", slugify("  Hello World "))\r
''', encoding="utf-8")\r
\r
import tools\r
print(tools.slugify("Мой Пост"))
`})}),`
`,n.jsxs(r.p,{children:["Демо не напечаталось. Переменная ",n.jsx(r.code,{children:"__name__"})," равна ",n.jsx(r.code,{children:'"__main__"'}),", только когда файл запущен ",n.jsx(r.strong,{children:"напрямую"})," (",n.jsx(r.code,{children:"python tools.py"}),"). При импорте она равна имени модуля (",n.jsx(r.code,{children:'"tools"'}),"). Так один файл может быть и библиотекой, и программой."]}),`
`,n.jsx(r.h2,{children:"Где Python ищет модули"}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:["Встроенные и стандартная библиотека (",n.jsx(r.code,{children:"math"}),", ",n.jsx(r.code,{children:"json"}),", ",n.jsx(r.code,{children:"csv"}),", ",n.jsx(r.code,{children:"pathlib"}),"...)."]}),`
`,n.jsx(r.li,{children:"Папка запускаемой программы."}),`
`,n.jsxs(r.li,{children:["Установленные пакеты (",n.jsx(r.code,{children:"pip install requests"}),", об этом в модуле «Инструменты»)."]}),`
`]}),`
`,n.jsxs(r.p,{children:["Если модуль не найден, будет ",n.jsx(r.code,{children:"ModuleNotFoundError"}),":"]}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:"language-python","data-meta":"run error",children:`import super_easy_parser
`})}),`
`,n.jsx(r.p,{children:"Две частые причины:"}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:["пакет не установлен (нужен ",n.jsx(r.code,{children:"pip install"})," в правильное виртуальное окружение);"]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:"такого пакета не существует"}),", его выдумал ИИ."]}),`
`]}),`
`,n.jsx(d,{tone:"ai",children:n.jsxs(r.p,{children:["ИИ иногда импортирует несуществующие библиотеки или функции, которых в библиотеке нет: ",n.jsx(r.code,{children:"from json import parse_file"}),", ",n.jsx(r.code,{children:"import pandas_easy"}),". Прежде чем ставить незнакомый пакет, проверь, что он существует и это тот самый пакет (есть фальшивые пакеты с похожими именами, это атака на тех, кто слепо копирует). ",n.jsx(r.code,{children:"ImportError: cannot import name 'X' from 'y'"})," значит, что модуль есть, а такого имени в нём нет."]})}),`
`,n.jsx(s,{task:"bug-hallucinated-import"}),`
`,n.jsx(r.h2,{children:"Ловушка: имя файла как у модуля"}),`
`,n.jsxs(r.p,{children:["Если назвать свой файл ",n.jsx(r.code,{children:"random.py"})," или ",n.jsx(r.code,{children:"json.py"}),", Python найдёт ",n.jsx(r.strong,{children:"его"})," вместо стандартного модуля:"]}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:"language-python",children:`# в папке проекта лежит твой файл json.py\r
import json\r
print(json.dumps({"a": 1}))
`})}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:"language-text",children:`AttributeError: module 'json' has no attribute 'dumps'
`})}),`
`,n.jsxs(r.p,{children:["Папка программы проверяется раньше стандартной библиотеки. Твой ",n.jsx(r.code,{children:"json.py"})," затенил стандартный. Никогда не называй файлы как модули стандартной библиотеки: ",n.jsx(r.code,{children:"random.py"}),", ",n.jsx(r.code,{children:"json.py"}),", ",n.jsx(r.code,{children:"csv.py"}),", ",n.jsx(r.code,{children:"test.py"}),", ",n.jsx(r.code,{children:"email.py"}),"."]}),`
`,n.jsx(r.h2,{children:"Структура небольшого проекта"}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:"language-text",children:`bot/\r
├── main.py        # точка входа: if __name__ == "__main__": ...\r
├── config.py      # настройки\r
├── storage.py     # работа с файлами и БД\r
└── handlers.py    # логика бота
`})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:"main.py"})," импортирует остальное: ",n.jsx(r.code,{children:"from storage import load_users"}),". Каждый модуль отвечает за одно. Если ",n.jsx(r.code,{children:"storage.py"})," импортирует ",n.jsx(r.code,{children:"handlers.py"}),", а ",n.jsx(r.code,{children:"handlers.py"})," импортирует ",n.jsx(r.code,{children:"storage.py"}),", получится ",n.jsx(r.strong,{children:"циклический импорт"})," и странные ошибки вида ",n.jsx(r.code,{children:"cannot import name ... (most likely due to a circular import)"}),"."]}),`
`,n.jsx(r.h2,{children:"Итог"}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:"import модуль"}),", ",n.jsx(r.code,{children:"from модуль import имя"}),", ",n.jsx(r.code,{children:"import модуль as псевдоним"}),"."]}),`
`,n.jsxs(r.li,{children:["Свой файл ",n.jsx(r.code,{children:"x.py"})," импортируется как ",n.jsx(r.code,{children:"import x"}),", его код выполняется один раз."]}),`
`,n.jsxs(r.li,{children:["Демо и запуск прячь под ",n.jsx(r.code,{children:'if __name__ == "__main__":'}),"."]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:"ModuleNotFoundError"}),": не установлен или не существует. Проверяй пакеты, которые предлагает ИИ."]}),`
`,n.jsx(r.li,{children:"Не называй файлы как стандартные модули."}),`
`]})]})}function x(e={}){const{wrapper:r}={...o(),...e.components};return r?n.jsx(r,{...e,children:n.jsx(i,{...e})}):i(e)}function c(e,r){throw new Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{x as default};
