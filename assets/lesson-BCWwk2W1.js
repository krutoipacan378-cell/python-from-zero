import{j as e}from"./motion-BrjxoMnS.js";import{u as r}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function s(d){const n={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r(),...d.components},{AiBug:t,Note:i}=n;return t||c("AiBug"),i||c("Note"),e.jsxs(e.Fragment,{children:[e.jsx(n.p,{children:"Стандартная библиотека это сотни модулей, которые идут вместе с Python. Половина «самописных» функций в коде от ИИ и новичков уже есть в ней, причём отлаженная. Знать хотя бы основные модули значит писать меньше кода и замечать, где ИИ изобретает велосипед с багом."}),`
`,e.jsx(n.h2,{children:"collections.Counter: подсчёт"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`from collections import Counter

words = "кот пёс кот ёж кот пёс".split()
c = Counter(words)
print(c)
print(c["кот"], c["слон"])
print(c.most_common(2))
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"Counter"})," это словарь-счётчик. Для отсутствующего ключа он возвращает 0, а не ",e.jsx(n.code,{children:"KeyError"}),". ",e.jsx(n.code,{children:"most_common(n)"})," даёт n самых частых. Всё, что мы писали вручную через ",e.jsx(n.code,{children:"get(w, 0) + 1"}),", делается одной строкой."]}),`
`,e.jsx(n.h2,{children:"collections.defaultdict: группировка"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`from collections import defaultdict

people = [("Аня", "Казань"), ("Борис", "Москва"), ("Вика", "Казань")]
by_city = defaultdict(list)
for name, city in people:
    by_city[city].append(name)
print(dict(by_city))
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"defaultdict(list)"})," сам создаёт пустой список при первом обращении к новому ключу. Замена ",e.jsx(n.code,{children:"setdefault(city, []).append(...)"}),"."]}),`
`,e.jsx(i,{tone:"warn",children:e.jsxs(n.p,{children:["У ",e.jsx(n.code,{children:"defaultdict"})," есть побочный эффект: даже ",e.jsx(n.strong,{children:"чтение"})," отсутствующего ключа его создаёт. ",e.jsx(n.code,{children:'if by_city["Сочи"]:'})," добавит ",e.jsx(n.code,{children:'"Сочи": []'})," в словарь. Для проверки используй ",e.jsx(n.code,{children:"in"}),"."]})}),`
`,e.jsx(n.h2,{children:"datetime: даты и время"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`from datetime import date, datetime, timedelta

d = date(2026, 3, 8)
print(d, d.weekday(), d.strftime("%d.%m.%Y"))

deadline = datetime(2026, 5, 20, 18, 0)
start = datetime(2026, 5, 18, 9, 30)
left = deadline - start
print(left, left.total_seconds() / 3600, "часов")
print(start + timedelta(days=1, hours=2))

parsed = datetime.strptime("2026-05-18 09:30", "%Y-%m-%d %H:%M")
print(parsed == start)
`})}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"date"})," дата, ",e.jsx(n.code,{children:"datetime"})," дата и время, ",e.jsx(n.code,{children:"timedelta"})," промежуток."]}),`
`,e.jsxs(n.li,{children:["Разность дат это ",e.jsx(n.code,{children:"timedelta"}),", к дате можно прибавлять ",e.jsx(n.code,{children:"timedelta"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"strftime"})," форматирует дату в строку, ",e.jsx(n.code,{children:"strptime"})," разбирает строку в дату (p = parse)."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"weekday()"}),": понедельник это 0."]}),`
`]}),`
`,e.jsxs(n.p,{children:["Даты в формате ",e.jsx(n.code,{children:"ГГГГ-ММ-ДД"})," можно сравнивать даже как строки, а вот ",e.jsx(n.code,{children:"ДД.ММ.ГГГГ"})," нельзя: ",e.jsx(n.code,{children:'"09.01.2026" < "10.12.2025"'}),". Безопаснее всегда разбирать в ",e.jsx(n.code,{children:"date"}),"."]}),`
`,e.jsx(n.h2,{children:"os.environ: переменные окружения"}),`
`,e.jsxs(n.p,{children:["API-ключи и пароли ",e.jsx(n.strong,{children:"не пишут в код"}),". Их кладут в переменные окружения и читают так:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`import os

os.environ["APP_MODE"] = "dev"   # обычно задаётся снаружи, не в коде
mode = os.environ.get("APP_MODE", "prod")
key = os.environ.get("OPENAI_API_KEY")
print(mode, key is None)
if key is None:
    print("ключ не задан: экспорт OPENAI_API_KEY=... перед запуском")
`})}),`
`,e.jsx(i,{tone:"ai",children:e.jsxs(n.p,{children:["ИИ регулярно вставляет ключи прямо в код (",e.jsx(n.code,{children:'API_KEY = "sk-..."'}),") «для примера». Такой код, залитый на GitHub, означает утёкший ключ: боты сканируют репозитории за минуты. Ключи только через ",e.jsx(n.code,{children:"os.environ"})," или файл ",e.jsx(n.code,{children:".env"}),", который добавлен в ",e.jsx(n.code,{children:".gitignore"}),". Подробнее в модуле «Ревью кода от ИИ»."]})}),`
`,e.jsx(n.h2,{children:"Ещё полезное"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`import math, statistics, itertools, string

print(math.ceil(7 / 2), math.isclose(0.1 + 0.2, 0.3))
print(statistics.mean([2, 4, 9]), statistics.median([2, 4, 9]))
print(list(itertools.combinations("abc", 2)))
print(string.ascii_lowercase[:5], string.digits)
`})}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Модуль"}),e.jsx(n.th,{children:"Для чего"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"math"})}),e.jsxs(n.td,{children:["округления вверх/вниз, корни, ",e.jsx(n.code,{children:"isclose"})," для дробных"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"statistics"})}),e.jsx(n.td,{children:"среднее, медиана, мода"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"itertools"})}),e.jsx(n.td,{children:"комбинации, перестановки, группировки"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"string"})}),e.jsx(n.td,{children:"наборы символов: буквы, цифры"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"re"})}),e.jsx(n.td,{children:"регулярные выражения для поиска по шаблону"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"time"})}),e.jsxs(n.td,{children:["паузы (",e.jsx(n.code,{children:"time.sleep"}),") и замер времени"]})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.code,{children:"uuid"}),", ",e.jsx(n.code,{children:"secrets"})]}),e.jsx(n.td,{children:"уникальные id и криптостойкие токены"})]})]})]}),`
`,e.jsx(t,{task:"bug-date-string-compare"}),`
`,e.jsx(n.h2,{children:"Как найти нужный модуль"}),`
`,e.jsxs(n.p,{children:["Перед тем как писать функцию для «очевидной» задачи (подсчёт, даты, перестановки, среднее), спроси себя: наверняка это уже есть? Поищи «python stdlib ...» или спроси Claude «есть ли в стандартной библиотеке функция для...», а затем ",e.jsx(n.strong,{children:"проверь в документации docs.python.org"}),", что она действительно существует."]}),`
`,e.jsx(n.h2,{children:"Итог"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"Counter"})," для подсчёта, ",e.jsx(n.code,{children:"defaultdict"})," для группировки."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"datetime"}),": ",e.jsx(n.code,{children:"date"}),", ",e.jsx(n.code,{children:"datetime"}),", ",e.jsx(n.code,{children:"timedelta"}),", ",e.jsx(n.code,{children:"strftime"}),"/",e.jsx(n.code,{children:"strptime"}),"."]}),`
`,e.jsxs(n.li,{children:["Секреты читай из ",e.jsx(n.code,{children:"os.environ"}),", никогда не пиши в код."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"math"}),", ",e.jsx(n.code,{children:"statistics"}),", ",e.jsx(n.code,{children:"itertools"}),", ",e.jsx(n.code,{children:"string"})," закрывают много типовых задач."]}),`
`,e.jsx(n.li,{children:"Перед велосипедом проверь стандартную библиотеку."}),`
`]})]})}function x(d={}){const{wrapper:n}={...r(),...d.components};return n?e.jsx(n,{...d,children:e.jsx(s,{...d})}):s(d)}function c(d,n){throw new Error("Expected component `"+d+"` to be defined: you likely forgot to import, pass, or provide it.")}export{x as default};
