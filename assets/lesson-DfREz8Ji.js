import{j as e}from"./motion-BrjxoMnS.js";import{u as t}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function c(r){const n={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t(),...r.components},{AiBug:s,Note:d}=n;return s||i("AiBug"),d||i("Note"),e.jsxs(e.Fragment,{children:[e.jsxs(n.p,{children:["До сих пор исключения бросал Python. Теперь будешь бросать их сам. Это нужно, когда функция получила данные, с которыми не может работать, и должна ",e.jsx(n.strong,{children:"громко"})," сообщить об этом, а не вернуть что-то странное."]}),`
`,e.jsx(n.h2,{children:"raise"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run error",children:`def set_age(age):
    if age < 0:
        raise ValueError(f"возраст не может быть отрицательным: {age}")
    return age

print(set_age(17))
print(set_age(-5))
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:'raise ТипИсключения("сообщение")'})," немедленно прерывает функцию, так же как это сделал бы Python. Вызывающий код может поймать его через ",e.jsx(n.code,{children:"try/except"}),", а если не поймает, программа упадёт с твоим понятным сообщением."]}),`
`,e.jsxs(n.p,{children:["Хорошее сообщение говорит, ",e.jsx(n.strong,{children:"что не так и какое значение пришло"}),". Сравни ",e.jsx(n.code,{children:"ValueError: bad input"})," и ",e.jsx(n.code,{children:"ValueError: возраст не может быть отрицательным: -5"}),"."]}),`
`,e.jsx(n.h2,{children:"Какой тип выбрать"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Тип"}),e.jsx(n.th,{children:"Когда"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"ValueError"})}),e.jsx(n.td,{children:"тип правильный, значение недопустимо: отрицательный возраст, пустая строка"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"TypeError"})}),e.jsx(n.td,{children:"передан объект не того типа: строка вместо числа"})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.code,{children:"KeyError"})," / ",e.jsx(n.code,{children:"IndexError"})]}),e.jsx(n.td,{children:"нет ключа или индекса"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"RuntimeError"})}),e.jsx(n.td,{children:"что-то пошло не так и подходящего типа нет"})]})]})]}),`
`,e.jsx(n.h2,{children:"Почему raise лучше, чем вернуть -1 или None"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`def find_index_bad(items, target):
    for i, x in enumerate(items):
        if x == target:
            return i
    return -1

items = ["a", "b", "c"]
i = find_index_bad(items, "z")
print(items[i])
`})}),`
`,e.jsxs(n.p,{children:["«Не нашли» вернулось как ",e.jsx(n.code,{children:"-1"}),", а ",e.jsx(n.code,{children:"items[-1]"})," это последний элемент. Программа молча выдала ",e.jsx(n.code,{children:"c"}),". Специальное значение легко забыть проверить, исключение забыть нельзя: программа остановится."]}),`
`,e.jsxs(n.p,{children:["Возвращать ",e.jsx(n.code,{children:"None"})," нормально, когда «нет результата» это ",e.jsx(n.strong,{children:"обычный"})," ответ (поиск пользователя, которого может не быть). Бросать исключение правильно, когда это ",e.jsx(n.strong,{children:"ошибка"}),": неверные данные, нарушенное условие."]}),`
`,e.jsx(n.h2,{children:"Свои исключения"}),`
`,e.jsx(n.p,{children:"Для своих ошибок предметной области можно создать свой тип. Это одна строка (классы подробно в модуле ООП):"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`class InsufficientFunds(Exception):
    pass

def withdraw(balance, amount):
    if amount > balance:
        raise InsufficientFunds(f"нужно {amount}, есть {balance}")
    return balance - amount

try:
    withdraw(100, 500)
except InsufficientFunds as e:
    print("отказ:", e)
`})}),`
`,e.jsxs(n.p,{children:["Свой тип позволяет ловить ",e.jsx(n.strong,{children:"именно эту"})," ситуацию, не путая её с другими ",e.jsx(n.code,{children:"ValueError"}),"."]}),`
`,e.jsx(n.h2,{children:"Повторный raise"}),`
`,e.jsx(n.p,{children:"Иногда нужно отреагировать на ошибку (записать в лог) и пропустить её дальше:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run error",children:`def load(data, key):
    try:
        return data[key]
    except KeyError:
        print(f"[лог] нет ключа {key!r}")
        raise

load({}, "token")
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"raise"})," без аргументов внутри ",e.jsx(n.code,{children:"except"})," бросает то же исключение дальше. Ошибка не спрятана, но залогирована."]}),`
`,e.jsx(n.h2,{children:"raise from: сменить тип, сохранив причину"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run error",children:`def parse_port(text):
    try:
        return int(text)
    except ValueError as e:
        raise ValueError(f"порт должен быть числом, получено {text!r}") from e

parse_port("80a")
`})}),`
`,e.jsx(n.p,{children:"В traceback будут обе ошибки: исходная и новая, со словами «The above exception was the direct cause». Так сообщение становится понятнее, а причина не теряется."}),`
`,e.jsx(d,{tone:"ai",children:e.jsxs(n.p,{children:["ИИ часто делает две ошибки с исключениями. Первая: возвращает «магические» значения (",e.jsx(n.code,{children:"-1"}),", ",e.jsx(n.code,{children:'""'}),", ",e.jsx(n.code,{children:"0"}),", ",e.jsx(n.code,{children:"False"}),") вместо ",e.jsx(n.code,{children:"raise"}),", и ошибка тихо уходит дальше. Вторая: перехватывает исключение и бросает новое ",e.jsx(n.strong,{children:"без"})," ",e.jsx(n.code,{children:"from e"})," или с сообщением вроде «Something went wrong». Исходная причина теряется, и отладка превращается в гадание."]})}),`
`,e.jsx(s,{task:"bug-magic-value"}),`
`,e.jsx(n.h2,{children:"assert"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:'assert условие, "сообщение"'})," бросает ",e.jsx(n.code,{children:"AssertionError"}),", если условие ложно. Это проверка для ",e.jsx(n.strong,{children:"разработчика"}),": «здесь такого быть не может». Её используют в тестах и для внутренних проверок, а не для проверки пользовательского ввода (при запуске Python с флагом ",e.jsx(n.code,{children:"-O"})," все ",e.jsx(n.code,{children:"assert"})," выключаются)."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run error",children:`def average(nums):
    assert len(nums) > 0, "average вызвана с пустым списком"
    return sum(nums) / len(nums)

print(average([2, 4]))
print(average([]))
`})}),`
`,e.jsx(n.h2,{children:"Итог"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:'raise ValueError("что не так: значение")'})," громко сообщает об ошибке."]}),`
`,e.jsxs(n.li,{children:["Исключение лучше магического ",e.jsx(n.code,{children:"-1"}),": его нельзя случайно проигнорировать."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"class МояОшибка(Exception): pass"})," создаёт свой тип."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"raise"})," без аргументов в ",e.jsx(n.code,{children:"except"})," пробрасывает ошибку дальше."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"raise Новая(...) from e"})," сохраняет исходную причину."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"assert"})," для внутренних проверок и тестов, не для ввода пользователя."]}),`
`]})]})}function h(r={}){const{wrapper:n}={...t(),...r.components};return n?e.jsx(n,{...r,children:e.jsx(c,{...r})}):c(r)}function i(r,n){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{h as default};
