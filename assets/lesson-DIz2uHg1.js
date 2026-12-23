import{j as e}from"./motion-BrjxoMnS.js";import{u as c}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function i(r){const n={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...c(),...r.components},{AiBug:t,Note:d}=n;return t||s("AiBug"),d||s("Note"),e.jsxs(e.Fragment,{children:[e.jsxs(n.p,{children:["Защитное программирование это привычка не доверять входным данным. Пользователь введёт пустую строку, API пришлёт ",e.jsx(n.code,{children:"null"}),", в CSV окажется лишний столбец. Код от ИИ обычно написан для «счастливого пути», где всё идёт как в примере. На хакатоне демо падает именно на неожиданном вводе, поэтому эта привычка окупается сразу."]}),`
`,e.jsx(n.h2,{children:"Проверка на границе"}),`
`,e.jsxs(n.p,{children:["Проверять данные стоит ",e.jsx(n.strong,{children:"один раз, там, где они входят в программу"}),": ввод пользователя, ответ API, чтение файла. Дальше внутренний код работает с уже проверенными данными. Как охрана на входе в здание: пропуск проверяют на проходной, а не у каждой двери."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`def read_order(raw: dict) -> dict:
    """Проверяет заказ из внешнего источника и приводит типы."""
    if not isinstance(raw.get("items"), list) or not raw["items"]:
        raise ValueError("в заказе нет позиций")
    qty = int(raw.get("qty", 1))
    if qty <= 0:
        raise ValueError(f"количество должно быть положительным: {qty}")
    return {"items": raw["items"], "qty": qty}

print(read_order({"items": ["кофе"], "qty": "2"}))
for bad in [{"items": []}, {"items": ["чай"], "qty": -1}]:
    try:
        read_order(bad)
    except ValueError as e:
        print("отклонено:", e)
`})}),`
`,e.jsx(n.h2,{children:"Ранний выход (guard clauses)"}),`
`,e.jsxs(n.p,{children:["Вместо глубокой вложенности ",e.jsx(n.code,{children:"if"})," сначала отсеивай плохие случаи и выходи:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`def discount_bad(user, total):
    if user is not None:
        if user.get("active"):
            if total > 0:
                return total * 0.9
    return total

def discount(user, total):
    if user is None:
        return total
    if not user.get("active"):
        return total
    if total <= 0:
        return total
    return total * 0.9

print(discount({"active": True}, 100), discount(None, 100))
`})}),`
`,e.jsx(n.p,{children:"Вторую версию читать проще: каждое условие отдельно, основная логика в конце без отступов."}),`
`,e.jsx(n.h2,{children:"Чек-лист крайних случаев"}),`
`,e.jsx(n.p,{children:"Перед тем как сказать «работает», проверь функцию на:"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Случай"}),e.jsx(n.th,{children:"Пример"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Пусто"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:'""'}),", ",e.jsx(n.code,{children:"[]"}),", ",e.jsx(n.code,{children:"{}"}),", ничего не введено"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Один элемент"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"[5]"}),", одна строка"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Ноль и отрицательные"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"0"}),", ",e.jsx(n.code,{children:"-1"})," при делении, индексах, ценах"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Граница"}),e.jsx(n.td,{children:"ровно 18 лет, ровно 1000 руб."})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Неверный тип"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:'"12"'})," вместо ",e.jsx(n.code,{children:"12"}),", ",e.jsx(n.code,{children:"None"})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Лишние пробелы и регистр"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:'" Аня "'}),", ",e.jsx(n.code,{children:'"ANYA"'})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Дубликаты"}),e.jsx(n.td,{children:"одинаковые имена, равные значения"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Большие данные"}),e.jsx(n.td,{children:"100 000 элементов, глубокая вложенность"})]})]})]}),`
`,e.jsx(n.p,{children:"Это тот же список, по которому стоит проверять код от ИИ. Большинство багов из Bug Hunt попадает в одну из этих строк."}),`
`,e.jsx(n.h2,{children:"EAFP и LBYL"}),`
`,e.jsx(n.p,{children:"Два стиля защиты:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`data = {"port": "8080"}

# LBYL: look before you leap, сначала проверь
if "port" in data and data["port"].isdigit():
    port = int(data["port"])
else:
    port = 80

# EAFP: easier to ask forgiveness than permission, попробуй и обработай
try:
    port = int(data["port"])
except (KeyError, ValueError):
    port = 80

print(port)
`})}),`
`,e.jsxs(n.p,{children:["В Python чаще используют EAFP: проверка через ",e.jsx(n.code,{children:"isdigit"})," не учитывает минус и пробелы, а ",e.jsx(n.code,{children:"int()"})," сам знает все правила. Но EAFP работает, только если ",e.jsx(n.code,{children:"try"})," маленький и ловит конкретные типы (урок про ",e.jsx(n.code,{children:"try/except"}),")."]}),`
`,e.jsx(n.h2,{children:"Значения по умолчанию: осторожно"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:".get(key, default)"})," и ",e.jsx(n.code,{children:"or default"})," удобны, но могут спрятать проблему:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`config = {"timeout": 0, "retries": None}
print(config.get("timeout") or 30)
print(config.get("retries") or 3)
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"timeout"})," равен 0 намеренно (без ограничения), но ",e.jsx(n.code,{children:"or"})," заменил его на 30, потому что 0 ложно. Если 0, пустая строка или ",e.jsx(n.code,{children:"False"})," допустимы, проверяй именно ",e.jsx(n.code,{children:"is None"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`config = {"timeout": 0}
timeout = config.get("timeout")
if timeout is None:
    timeout = 30
print(timeout)
`})}),`
`,e.jsx(d,{tone:"ai",children:e.jsxs(n.p,{children:["Признаки кода от ИИ «только для счастливого пути»: ",e.jsx(n.code,{children:'data["key"]'})," для внешних данных без проверки, ",e.jsx(n.code,{children:"int(input())"})," без обработки ошибки, ",e.jsx(n.code,{children:"items[0]"})," без проверки пустоты, ",e.jsx(n.code,{children:"x or default"})," для чисел. Обратный перекос тоже встречается: ",e.jsx(n.code,{children:"try/except"})," и ",e.jsx(n.code,{children:"if x is None"})," вокруг каждой строки, даже внутренней. Защищай ",e.jsx(n.strong,{children:"границы"}),", а не каждую строку."]})}),`
`,e.jsx(t,{task:"bug-or-zero"}),`
`,e.jsx(n.h2,{children:"Падать рано и громко"}),`
`,e.jsxs(n.p,{children:["Если данные неправильные и разумного значения по умолчанию нет, лучше упасть ",e.jsx(n.strong,{children:"сразу"}),", с понятным сообщением, чем протащить мусор дальше. Ошибка, найденная на входе, исправляется за минуту. Ошибка, обнаруженная через пять функций в виде странного числа в отчёте, ищется час."]}),`
`,e.jsx(n.h2,{children:"Итог"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Проверяй данные на входе в программу, дальше работай с проверенными."}),`
`,e.jsxs(n.li,{children:["Ранний выход вместо вложенных ",e.jsx(n.code,{children:"if"}),"."]}),`
`,e.jsx(n.li,{children:"Чек-лист: пусто, один, ноль, граница, тип, пробелы, дубликаты, объём."}),`
`,e.jsxs(n.li,{children:["EAFP (",e.jsx(n.code,{children:"try"}),") часто проще LBYL (",e.jsx(n.code,{children:"if"}),"), но ",e.jsx(n.code,{children:"try"})," должен быть маленьким."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"x or default"})," ломается на 0, ",e.jsx(n.code,{children:'""'})," и ",e.jsx(n.code,{children:"False"}),". Используй ",e.jsx(n.code,{children:"is None"}),"."]}),`
`,e.jsx(n.li,{children:"Нет разумного значения по умолчанию: падай рано и с понятным сообщением."}),`
`]})]})}function x(r={}){const{wrapper:n}={...c(),...r.components};return n?e.jsx(n,{...r,children:e.jsx(i,{...r})}):i(r)}function s(r,n){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{x as default};
