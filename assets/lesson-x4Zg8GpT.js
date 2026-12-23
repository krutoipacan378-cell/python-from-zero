import{j as n}from"./motion-BrjxoMnS.js";import{u as c}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function d(s){const e={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...c(),...s.components},{AiBug:r,Note:i}=e;return r||t("AiBug"),i||t("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:["Код читают намного чаще, чем пишут. Через неделю ты сам не вспомнишь, что принимает функция ",n.jsx(e.code,{children:"process(data, mode)"}),". Две вещи делают функцию понятной без чтения её тела: ",n.jsx(e.strong,{children:"docstring"})," (описание) и ",n.jsx(e.strong,{children:"аннотации типов"})," (что принимает и что возвращает). В коде от ИИ они есть почти всегда, и важно уметь проверять, ",n.jsx(e.strong,{children:"правду ли они говорят"}),"."]}),`
`,n.jsx(e.h2,{children:"Docstring"}),`
`,n.jsxs(e.p,{children:["Строка в тройных кавычках сразу после ",n.jsx(e.code,{children:"def"})," это документация функции:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def bmi(weight, height):
    """Индекс массы тела.

    weight: вес в килограммах.
    height: рост в метрах (не в сантиметрах!).
    Возвращает число, округлённое до одного знака.
    """
    return round(weight / height ** 2, 1)

print(bmi(70, 1.75))
print(bmi.__doc__.splitlines()[0])
`})}),`
`,n.jsxs(e.p,{children:["Docstring видят редакторы кода при наведении на функцию и функция ",n.jsx(e.code,{children:"help()"}),". Хороший docstring говорит ",n.jsx(e.strong,{children:"что"})," делает функция, что значат параметры (особенно единицы измерения и допустимые значения) и что она возвращает. Как именно она это делает, видно из кода."]}),`
`,n.jsx(e.h2,{children:"Аннотации типов"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def greet(name: str, times: int = 1) -> str:
    return ", ".join([f"Привет, {name}"] * times)

print(greet("Аня", 2))
`})}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"name: str"})," значит «ожидается строка»."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"-> str"})," значит «возвращает строку»."]}),`
`,n.jsxs(e.li,{children:["Значение по умолчанию пишется после типа: ",n.jsx(e.code,{children:"times: int = 1"}),"."]}),`
`]}),`
`,n.jsx(e.p,{children:"Частые записи:"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Аннотация"}),n.jsx(e.th,{children:"Значит"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:[n.jsx(e.code,{children:"int"}),", ",n.jsx(e.code,{children:"float"}),", ",n.jsx(e.code,{children:"str"}),", ",n.jsx(e.code,{children:"bool"})]}),n.jsx(e.td,{children:"простые типы"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"list[int]"})}),n.jsx(e.td,{children:"список целых"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"dict[str, float]"})}),n.jsx(e.td,{children:"словарь строка → число"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"tuple[int, int]"})}),n.jsx(e.td,{children:"кортеж из двух целых"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"str | None"})}),n.jsxs(e.td,{children:["строка или ",n.jsx(e.code,{children:"None"})]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"-> None"})}),n.jsx(e.td,{children:"ничего не возвращает"})]})]})]}),`
`,n.jsx(e.h2,{children:"Python не проверяет типы"}),`
`,n.jsxs(e.p,{children:["Самое важное: аннотации это ",n.jsx(e.strong,{children:"подсказки"}),", Python при запуске их игнорирует."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def double(x: int) -> int:
    return x * 2

print(double("ab"))
print(double([1]))
`})}),`
`,n.jsxs(e.p,{children:["Никакой ошибки. Проверяют типы отдельные инструменты (mypy, pyright, встроенные в редактор), а не сам Python. Поэтому аннотации в коде от ИИ надо читать критически: они говорят о ",n.jsx(e.strong,{children:"намерении"})," автора, а не о том, что код делает на самом деле."]}),`
`,n.jsx(i,{tone:"ai",children:n.jsxs(e.p,{children:["ИИ пишет красивые docstring и аннотации, и они могут врать. Функция с ",n.jsx(e.code,{children:"-> int"})," может вернуть ",n.jsx(e.code,{children:"None"})," в одной из веток. Docstring «возвращает отсортированный список» может описывать функцию, которая сортирует на месте и возвращает ",n.jsx(e.code,{children:"None"}),". На ревью сверяй обещание с телом функции: все ли ветки возвращают заявленный тип?"]})}),`
`,n.jsx(r,{task:"bug-type-lies"}),`
`,n.jsx(e.h2,{children:"Optional: может быть None"}),`
`,n.jsxs(e.p,{children:["Если функция иногда возвращает ",n.jsx(e.code,{children:"None"}),", это надо честно указать, а вызывающий код обязан это обработать:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def find_user(users: dict[str, int], name: str) -> int | None:
    """Возраст пользователя или None, если такого нет."""
    return users.get(name)

users = {"аня": 17}
age = find_user(users, "борис")
if age is None:
    print("не найден")
else:
    print(age + 1)
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"-> int | None"})," в сигнатуре это предупреждение: «проверь на ",n.jsx(e.code,{children:"None"}),", прежде чем складывать»."]}),`
`,n.jsx(e.h2,{children:"Хорошая функция"}),`
`,n.jsx(e.p,{children:"Собираем всё вместе:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def average(numbers: list[float]) -> float | None:
    """Среднее арифметическое. Для пустого списка возвращает None."""
    if not numbers:
        return None
    return sum(numbers) / len(numbers)

print(average([2, 4]), average([]))
`})}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Имя говорит, что функция делает."}),`
`,n.jsx(e.li,{children:"Типы говорят, что входит и выходит."}),`
`,n.jsx(e.li,{children:"Docstring объясняет краевые случаи."}),`
`,n.jsx(e.li,{children:"Функция возвращает результат, а не печатает."}),`
`,n.jsx(e.li,{children:"Она не меняет аргументы и не трогает глобальные переменные."}),`
`]}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["Docstring это строка в тройных кавычках сразу после ",n.jsx(e.code,{children:"def"}),": что делает, параметры, результат."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"def f(x: int) -> str:"})," аннотирует параметры и результат."]}),`
`,n.jsx(e.li,{children:"Python не проверяет аннотации при запуске."}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"X | None"})," честно говорит, что может прийти ",n.jsx(e.code,{children:"None"}),"."]}),`
`,n.jsx(e.li,{children:"Обещания в docstring и типах сверяй с кодом: ИИ может написать красивую неправду."}),`
`]})]})}function x(s={}){const{wrapper:e}={...c(),...s.components};return e?n.jsx(e,{...s,children:n.jsx(d,{...s})}):d(s)}function t(s,e){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}export{x as default};
