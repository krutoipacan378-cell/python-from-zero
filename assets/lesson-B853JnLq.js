import{j as e}from"./motion-BrjxoMnS.js";import{u as d}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function i(r){const n={code:"code",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...d(),...r.components},{AiBug:c,Note:s}=n;return c||t("AiBug"),s||t("Note"),e.jsxs(e.Fragment,{children:[e.jsxs(n.p,{children:["Ты уже умеешь читать traceback. Теперь научимся ",e.jsx(n.strong,{children:"обрабатывать"})," ошибки: не дать программе упасть, когда пользователь ввёл буквы вместо числа или файла нет на месте. И, что важнее для ревью, научимся отличать правильную обработку от «заметания под ковёр», которое ИИ делает постоянно."]}),`
`,e.jsx(n.h2,{children:"Исключения"}),`
`,e.jsxs(n.p,{children:["Когда что-то идёт не так, Python ",e.jsx(n.strong,{children:"выбрасывает исключение"}),": объект с типом (",e.jsx(n.code,{children:"ValueError"}),", ",e.jsx(n.code,{children:"KeyError"}),"...) и сообщением. Если его никто не поймал, программа падает и печатает traceback. Исключение похоже на пожарную тревогу: оно поднимается по стопке вызовов, пока кто-то не отреагирует, а если никто, здание эвакуируют."]}),`
`,e.jsx(n.h2,{children:"try и except"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run input",children:`text = input("Возраст: ")
try:
    age = int(text)
    print("Через год будет", age + 1)
except ValueError:
    print("Это не число:", text)
`})}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Код в ",e.jsx(n.code,{children:"try"})," выполняется как обычно."]}),`
`,e.jsxs(n.li,{children:["Если внутри возникло исключение ",e.jsx(n.strong,{children:"указанного типа"}),", выполнение прыгает в ",e.jsx(n.code,{children:"except"}),", остаток ",e.jsx(n.code,{children:"try"})," пропускается."]}),`
`,e.jsxs(n.li,{children:["Если исключения нет, ",e.jsx(n.code,{children:"except"})," не выполняется."]}),`
`,e.jsx(n.li,{children:"Исключение другого типа не поймано и роняет программу как обычно."}),`
`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`for text in ["42", "abc", "7"]:
    try:
        print(int(text) * 2)
    except ValueError:
        print("пропускаю", repr(text))
`})}),`
`,e.jsx(n.h2,{children:"Несколько типов"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None
    except TypeError:
        return "не числа"

print(safe_divide(6, 3), safe_divide(1, 0), safe_divide("a", 2))
`})}),`
`,e.jsxs(n.p,{children:["Несколько типов одним блоком: ",e.jsx(n.code,{children:"except (ValueError, TypeError):"}),"."]}),`
`,e.jsx(n.h2,{children:"Объект исключения: as"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`data = {"name": "Аня"}
try:
    print(data["email"])
except KeyError as e:
    print("нет ключа:", e)
    print("тип:", type(e).__name__)
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"as e"})," даёт доступ к самому исключению: можно вывести сообщение или записать в лог."]}),`
`,e.jsx(n.h2,{children:"else и finally"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`def parse(text):
    try:
        n = int(text)
    except ValueError:
        print("ошибка")
    else:
        print("успех:", n)
    finally:
        print("готово")

parse("5")
parse("x")
`})}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"else"})," выполняется, ",e.jsx(n.strong,{children:"только если исключения не было"}),". Туда кладут код, который не должен защищаться этим ",e.jsx(n.code,{children:"try"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"finally"})," выполняется ",e.jsx(n.strong,{children:"всегда"}),": была ошибка или нет, даже при ",e.jsx(n.code,{children:"return"}),". Там освобождают ресурсы: закрывают файлы и соединения."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Как не надо: голый except"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`def get_price(prices, item):
    try:
        return prices[item] * 1.2
    except:
        return 0

print(get_price({"кофе": 100}, "чай"))
print(get_price({"кофе": "100"}, "кофе"))
`})}),`
`,e.jsxs(n.p,{children:["Второй вызов должен был упасть: цена строкой это баг в данных. Но голый ",e.jsx(n.code,{children:"except:"})," поймал ",e.jsx(n.strong,{children:"всё"}),", включая ",e.jsx(n.code,{children:"TypeError"}),", и тихо вернул 0. Баг спрятан, и ты будешь неделю искать, откуда в отчёте нули."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"except Exception:"})," чуть лучше (не ловит Ctrl+C), но проблема та же: ловится то, чего ты не ожидал."]}),`
`,e.jsxs(s,{tone:"ai",children:[e.jsxs(n.p,{children:["Самый частый «фикс» от ИИ: обернуть падающий код в ",e.jsx(n.code,{children:"try/except Exception: pass"}),". Ошибка пропала, а баг остался и стал невидимым. Правила ревью:"]}),e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:["В ",e.jsx(n.code,{children:"except"})," указан ",e.jsx(n.strong,{children:"конкретный"})," тип, который тут ожидается."]}),`
`,e.jsxs(n.li,{children:["В ",e.jsx(n.code,{children:"try"})," только та строка, которая может бросить это исключение, а не вся функция."]}),`
`,e.jsxs(n.li,{children:["В ",e.jsx(n.code,{children:"except"})," есть осмысленная реакция: сообщение, значение по умолчанию, повторная попытка. Не ",e.jsx(n.code,{children:"pass"}),"."]}),`
`]})]}),`
`,e.jsx(c,{task:"bug-broad-except"}),`
`,e.jsx(n.h2,{children:"Маленький try"}),`
`,e.jsxs(n.p,{children:["Чем больше кода внутри ",e.jsx(n.code,{children:"try"}),", тем больше шанс поймать не ту ошибку:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`raw = {"price": "abc", "qty": 2}

# плохо: непонятно, что упало
try:
    total = int(raw["price"]) * raw["qty"]
    print(total)
except (ValueError, KeyError):
    print("ошибка в данных")

# лучше: ловим ровно то, что ожидаем
try:
    price = int(raw["price"])
except ValueError:
    print("цена не число:", raw["price"])
`})}),`
`,e.jsx(n.h2,{children:"Когда ловить, а когда нет"}),`
`,e.jsxs(n.p,{children:["Ловить стоит, если ты ",e.jsx(n.strong,{children:"знаешь, что делать"})," при ошибке: переспросить пользователя, взять значение по умолчанию, пропустить битую строку и посчитать её. Если не знаешь, пусть падает. Упавшая программа с понятным traceback лучше, чем программа, которая молча выдаёт неправильный результат."]}),`
`,e.jsx(n.h2,{children:"Итог"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"try/except Тип:"})," ловит исключения указанного типа."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"as e"})," даёт объект исключения, ",e.jsx(n.code,{children:"else"})," выполняется без ошибки, ",e.jsx(n.code,{children:"finally"})," всегда."]}),`
`,e.jsxs(n.li,{children:["Ловить конкретные типы и только в маленьком ",e.jsx(n.code,{children:"try"}),"."]}),`
`,e.jsxs(n.li,{children:["Голый ",e.jsx(n.code,{children:"except:"})," и ",e.jsx(n.code,{children:"except Exception: pass"})," прячут баги."]}),`
`,e.jsx(n.li,{children:"Не знаешь, что делать с ошибкой, не лови её."}),`
`]})]})}function a(r={}){const{wrapper:n}={...d(),...r.components};return n?e.jsx(n,{...r,children:e.jsx(i,{...r})}):i(r)}function t(r,n){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
