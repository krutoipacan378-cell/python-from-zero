import{j as n}from"./motion-BrjxoMnS.js";import{u as l}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function d(i){const e={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...l(),...i.components},{AiBug:r,Note:s}=e;return r||c("AiBug"),s||c("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:["У строк есть десятки встроенных действий, они называются ",n.jsx(e.strong,{children:"методы"}),". Метод вызывается через точку: ",n.jsx(e.code,{children:"строка.метод()"}),". Это как кнопки на приборе: у строки своя панель кнопок, у числа своя."]}),`
`,n.jsxs(e.p,{children:["Главное, что надо помнить: строки неизменяемы, поэтому ",n.jsx(e.strong,{children:"метод не меняет строку, а возвращает новую"}),"."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`name = "аня"
name.upper()
print(name)          # не изменилась
name = name.upper()
print(name)          # теперь изменилась
`})}),`
`,n.jsx(s,{tone:"ai",children:n.jsxs(e.p,{children:[n.jsx(e.code,{children:"s.strip()"})," без присваивания это частый баг: результат вычислен и выброшен. Ошибки нет, просто ничего не произошло. На ревью ищи вызовы методов строк, результат которых никуда не сохраняется."]})}),`
`,n.jsx(e.h2,{children:"Регистр"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`s = "Привет, Мир"
print(s.upper())
print(s.lower())
print("иван петров".title())
print("python".capitalize())
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"lower()"})," незаменим при сравнении ввода: пользователь может написать ",n.jsx(e.code,{children:"Да"}),", ",n.jsx(e.code,{children:"ДА"})," или ",n.jsx(e.code,{children:"да"}),"."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`answer = "ДА"
print(answer == "да")
print(answer.lower() == "да")
`})}),`
`,n.jsx(e.h2,{children:"Пробелы по краям: strip"}),`
`,n.jsxs(e.p,{children:["Ввод от людей часто приходит с лишними пробелами. ",n.jsx(e.code,{children:"strip()"})," убирает пробелы и переводы строк по краям, но не внутри."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`raw = "   admin@mail.ru  "
print("[" + raw + "]")
print("[" + raw.strip() + "]")
print("[" + "  a  b  ".strip() + "]")
`})}),`
`,n.jsx(e.h2,{children:"Поиск и замена"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`s = "баг в логине, баг в оплате"
print(s.count("баг"))
print(s.find("логин"))
print(s.find("корзина"))
print(s.replace("баг", "фича"))
print(s.replace("баг", "фича", 1))
print(s.startswith("баг"), s.endswith(".py"))
`})}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"count"})," считает вхождения."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"find"})," возвращает индекс первого вхождения или ",n.jsx(e.strong,{children:n.jsx(e.code,{children:"-1"})}),", если не нашёл."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"replace(старое, новое)"})," заменяет все вхождения, третий аргумент ограничивает число замен."]}),`
`]}),`
`,n.jsx(s,{tone:"warn",children:n.jsxs(e.p,{children:[n.jsx(e.code,{children:"find"})," возвращает ",n.jsx(e.code,{children:"-1"}),", а ",n.jsx(e.code,{children:"-1"})," это валидный индекс последнего символа! Код ",n.jsx(e.code,{children:'s[s.find("x")]'})," при отсутствии ",n.jsx(e.code,{children:"x"})," молча возьмёт последний символ вместо ошибки. Всегда проверяй результат ",n.jsx(e.code,{children:"find"})," на ",n.jsx(e.code,{children:"-1"}),"."]})}),`
`,n.jsx(e.h2,{children:"split и join"}),`
`,n.jsxs(e.p,{children:["Два самых полезных метода. ",n.jsx(e.code,{children:"split"})," разрезает строку на список кусков, ",n.jsx(e.code,{children:"join"})," склеивает список обратно."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`line = "Аня Борис  Вика"
print(line.split())        # по любым пробелам
print("a,b,,c".split(","))  # по запятой, пустые куски сохраняются
words = ["кот", "пёс", "ёж"]
print(", ".join(words))
print("-".join("abc"))
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"split()"})," без аргументов режет по любому количеству пробелов и выбрасывает пустые куски. ",n.jsx(e.code,{children:'split(" ")'})," с явным пробелом так не делает. Списки подробно будут в модуле «Коллекции», а пока достаточно знать, что ",n.jsx(e.code,{children:"len(список)"})," даёт количество элементов и что по списку можно пройти ",n.jsx(e.code,{children:"for"}),"."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`numbers = "3 14 15 92"
total = 0
for part in numbers.split():
    total += int(part)
print(total)
`})}),`
`,n.jsx(e.h2,{children:"Проверки содержимого"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`print("2026".isdigit(), "20.5".isdigit(), "-5".isdigit())
print("кот".isalpha(), "кот1".isalpha())
print("   ".isspace())
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"isdigit()"})," не считает числами отрицательные и дробные. Это ловушка, если ИИ использует его для проверки «это число?»."]}),`
`,n.jsx(r,{task:"bug-strip-lost"}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Методы строк возвращают новую строку, результат надо сохранить."}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"lower"}),", ",n.jsx(e.code,{children:"upper"}),", ",n.jsx(e.code,{children:"strip"}),", ",n.jsx(e.code,{children:"replace"}),", ",n.jsx(e.code,{children:"count"}),", ",n.jsx(e.code,{children:"find"}),", ",n.jsx(e.code,{children:"startswith"}),", ",n.jsx(e.code,{children:"endswith"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"find"})," возвращает ",n.jsx(e.code,{children:"-1"}),", если не нашёл."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"split"})," режет строку на список, ",n.jsx(e.code,{children:"sep.join(list)"})," склеивает."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"isdigit"})," не понимает минус и точку."]}),`
`]})]})}function a(i={}){const{wrapper:e}={...l(),...i.components};return e?n.jsx(e,{...i,children:n.jsx(d,{...i})}):d(i)}function c(i,e){throw new Error("Expected component `"+i+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
