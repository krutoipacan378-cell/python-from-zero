import{j as n}from"./motion-BrjxoMnS.js";import{u as o}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function c(s){const e={code:"code",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...o(),...s.components},{AiBug:r,Note:i}=e;return r||d("AiBug"),i||d("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:["Два формата встречаются везде. ",n.jsx(e.strong,{children:"JSON"})," это язык обмена данными в вебе: ответы API, конфиги, сохранённые состояния. ",n.jsx(e.strong,{children:"CSV"})," это таблицы: выгрузки из Excel и Google Sheets, датасеты для хакатона. Python умеет работать с обоими из коробки."]}),`
`,n.jsx(e.h2,{children:"JSON"}),`
`,n.jsx(e.p,{children:"JSON выглядит почти как словари и списки Python:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-json",children:`{"name": "Аня", "age": 17, "skills": ["python", "git"], "active": true, "team": null}
`})}),`
`,n.jsxs(e.p,{children:["Отличия от Python: ",n.jsx(e.code,{children:"true"}),"/",n.jsx(e.code,{children:"false"}),"/",n.jsx(e.code,{children:"null"})," вместо ",n.jsx(e.code,{children:"True"}),"/",n.jsx(e.code,{children:"False"}),"/",n.jsx(e.code,{children:"None"}),", строки только в ",n.jsx(e.strong,{children:"двойных"})," кавычках, ключи объектов только строки."]}),`
`,n.jsx(e.h3,{children:"Строка ↔ данные"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`import json

text = '{"name": "Аня", "age": 17, "skills": ["python"], "active": true, "team": null}'
data = json.loads(text)
print(type(data), data["skills"][0], data["active"], data["team"])

back = json.dumps(data, ensure_ascii=False)
print(back)
print(json.dumps({"a": 1, "b": [1, 2]}, indent=2))
`})}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"json.loads(строка)"})," разбирает JSON в словари и списки (",n.jsx(e.code,{children:"s"})," в конце значит string)."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"json.dumps(данные)"})," превращает данные в строку JSON."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"ensure_ascii=False"})," оставляет русские буквы как есть, без ",n.jsx(e.code,{children:"А"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"indent=2"})," делает вывод читаемым."]}),`
`]}),`
`,n.jsx(e.h3,{children:"Файл ↔ данные"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`import json

state = {"level": 3, "inventory": ["меч", "зелье"]}
with open("save.json", "w", encoding="utf-8") as f:
    json.dump(state, f, ensure_ascii=False, indent=2)

with open("save.json", encoding="utf-8") as f:
    loaded = json.load(f)
print(loaded == state, loaded["inventory"])
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"dump"}),"/",n.jsx(e.code,{children:"load"})," без ",n.jsx(e.code,{children:"s"})," работают с файлом. Запомнить просто: ",n.jsx(e.strong,{children:"s = string"}),"."]}),`
`,n.jsx(e.h3,{children:"Что не превращается в JSON"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`import json
print(json.dumps({"tags": {"a", "b"}}))
`})}),`
`,n.jsxs(e.p,{children:["Множества, кортежи (станут списками), даты, объекты своих классов не сериализуются как есть. И ключи-числа превратятся в строки: после ",n.jsx(e.code,{children:"dumps"})," и ",n.jsx(e.code,{children:"loads"})," ключ ",n.jsx(e.code,{children:"1"})," станет ",n.jsx(e.code,{children:'"1"'}),"."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`import json
scores = {1: "Аня", 2: "Борис"}
restored = json.loads(json.dumps(scores))
print(restored)
print(restored.get(1), restored.get("1"))
`})}),`
`,n.jsx(i,{tone:"ai",children:n.jsxs(e.p,{children:["Классический баг в коде от ИИ: сохранили словарь с числовыми ключами в JSON, прочитали обратно и ищут по числу. Ключи стали строками, ",n.jsx(e.code,{children:"get(1)"})," возвращает ",n.jsx(e.code,{children:"None"}),". Второй частый баг: ",n.jsx(e.code,{children:"json.loads"})," на ответе, который не JSON (HTML-страница ошибки, пустая строка). Это ",n.jsx(e.code,{children:"JSONDecodeError"}),", его надо ловить на границе."]})}),`
`,n.jsx(e.h2,{children:"CSV"}),`
`,n.jsx(e.p,{children:"CSV это текст, где строки это записи, а значения разделены запятыми:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-text",children:`name,age,city
Аня,17,Казань
Борис,22,Москва
`})}),`
`,n.jsxs(e.p,{children:["Делить строки через ",n.jsx(e.code,{children:'split(",")'})," нельзя: значение может само содержать запятую в кавычках (",n.jsx(e.code,{children:'"Иванов, Иван"'}),"). Для этого есть модуль ",n.jsx(e.code,{children:"csv"}),"."]}),`
`,n.jsx(e.h3,{children:"DictReader: строка как словарь"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`import csv

with open("users.csv", "w", encoding="utf-8") as f:
    f.write('name,age,city\\nАня,17,Казань\\n"Иванов, Иван",30,Москва\\n')

with open("users.csv", encoding="utf-8", newline="") as f:
    rows = list(csv.DictReader(f))

for row in rows:
    print(row["name"], "|", row["age"], type(row["age"]).__name__)
`})}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"csv.DictReader"})," берёт первую строку как заголовки, каждая следующая становится словарём."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Все значения это строки."})," Числа надо превращать самому: ",n.jsx(e.code,{children:'int(row["age"])'}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:'newline=""'})," при открытии CSV рекомендуется документацией, чтобы переводы строк внутри значений обрабатывались правильно."]}),`
`]}),`
`,n.jsx(e.h3,{children:"DictWriter: запись"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`import csv

people = [{"name": "Аня", "score": 95}, {"name": "Борис", "score": 80}]
with open("out.csv", "w", encoding="utf-8", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["name", "score"])
    writer.writeheader()
    writer.writerows(people)

with open("out.csv", encoding="utf-8") as f:
    print(f.read())
`})}),`
`,n.jsx(e.h2,{children:"Типичная задача: CSV → анализ → JSON"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`import csv, json

with open("sales.csv", "w", encoding="utf-8") as f:
    f.write("city,amount\\nКазань,100\\nМосква,250\\nКазань,50\\n")

totals = {}
with open("sales.csv", encoding="utf-8", newline="") as f:
    for row in csv.DictReader(f):
        totals[row["city"]] = totals.get(row["city"], 0) + int(row["amount"])

print(json.dumps(totals, ensure_ascii=False))
`})}),`
`,n.jsx(r,{task:"bug-csv-strings"}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"json.loads"}),"/",n.jsx(e.code,{children:"dumps"})," для строк, ",n.jsx(e.code,{children:"json.load"}),"/",n.jsx(e.code,{children:"dump"})," для файлов."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"ensure_ascii=False"})," и ",n.jsx(e.code,{children:"indent=2"})," для читаемого JSON."]}),`
`,n.jsx(e.li,{children:"Ключи JSON всегда строки, множества не сериализуются."}),`
`,n.jsxs(e.li,{children:["CSV читай через ",n.jsx(e.code,{children:"csv.DictReader"}),", не через ",n.jsx(e.code,{children:'split(",")'}),"."]}),`
`,n.jsx(e.li,{children:"Значения из CSV всегда строки, числа приводи сам."}),`
`]})]})}function h(s={}){const{wrapper:e}={...o(),...s.components};return e?n.jsx(e,{...s,children:n.jsx(c,{...s})}):c(s)}function d(s,e){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}export{h as default};
