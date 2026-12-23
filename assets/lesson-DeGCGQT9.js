import{j as e}from"./motion-BrjxoMnS.js";import{u as i}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function s(d){const n={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i(),...d.components},{AiBug:r,Note:c}=n;return r||l("AiBug"),c||l("Note"),e.jsxs(e.Fragment,{children:[e.jsxs(n.p,{children:["У каждого значения в Python есть ",e.jsx(n.strong,{children:"тип"}),": что это за данные и что с ними можно делать. Число можно делить, строку нельзя. Строку можно перевести в верхний регистр, число нельзя. Тип как вид посуды: в кружку наливают, на тарелку кладут. Перепутал, получил беду."]}),`
`,e.jsx(n.h2,{children:"Четыре базовых типа"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Тип"}),e.jsx(n.th,{children:"Что хранит"}),e.jsx(n.th,{children:"Примеры"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"int"})}),e.jsx(n.td,{children:"целые числа"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"0"}),", ",e.jsx(n.code,{children:"42"}),", ",e.jsx(n.code,{children:"-7"})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"float"})}),e.jsx(n.td,{children:"дробные числа"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"3.14"}),", ",e.jsx(n.code,{children:"-0.5"}),", ",e.jsx(n.code,{children:"2.0"})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"str"})}),e.jsx(n.td,{children:"текст"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:'"кот"'}),", ",e.jsx(n.code,{children:'""'}),", ",e.jsx(n.code,{children:'"42"'})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"bool"})}),e.jsx(n.td,{children:"истина или ложь"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"True"}),", ",e.jsx(n.code,{children:"False"})]})]})]})]}),`
`,e.jsxs(n.p,{children:["Узнать тип значения можно функцией ",e.jsx(n.code,{children:"type()"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`print(type(42))
print(type(3.14))
print(type("42"))
print(type(True))
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"42"})," и ",e.jsx(n.code,{children:'"42"'})," выглядят похоже, но это разные вещи: число и текст из двух символов."]}),`
`,e.jsx(n.h2,{children:"Операции зависят от типа"}),`
`,e.jsx(n.p,{children:"Один и тот же знак делает разное для разных типов:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`print(2 + 3)        # сложение чисел
print("2" + "3")    # склейка строк
print("ab" * 3)     # повтор строки
print(7 / 2)        # деление всегда даёт float
`})}),`
`,e.jsx(n.p,{children:"А некоторые сочетания запрещены. Сложить строку с числом Python не может, потому что не знает, что ты хотел: склеить или сложить."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run error",children:`age = 17
print("Мне " + age + " лет")
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:'TypeError: can only concatenate str (not "int") to str'}),": склеивать можно только строку со строкой. Варианты исправления: ",e.jsx(n.code,{children:"str(age)"})," или передать через запятую в ",e.jsx(n.code,{children:"print"}),"."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`age = 17
print("Мне " + str(age) + " лет")
print("Мне", age, "лет")
`})}),`
`,e.jsx(n.h2,{children:"Преобразование типов"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Функция"}),e.jsx(n.th,{children:"Что делает"}),e.jsx(n.th,{children:"Пример"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"int(x)"})}),e.jsx(n.td,{children:"в целое"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:'int("12")'})," это ",e.jsx(n.code,{children:"12"}),", ",e.jsx(n.code,{children:"int(3.9)"})," это ",e.jsx(n.code,{children:"3"})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"float(x)"})}),e.jsx(n.td,{children:"в дробное"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:'float("2.5")'})," это ",e.jsx(n.code,{children:"2.5"}),", ",e.jsx(n.code,{children:"float(3)"})," это ",e.jsx(n.code,{children:"3.0"})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"str(x)"})}),e.jsx(n.td,{children:"в строку"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"str(10)"})," это ",e.jsx(n.code,{children:'"10"'})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"bool(x)"})}),e.jsx(n.td,{children:"в True/False"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"bool(0)"})," это ",e.jsx(n.code,{children:"False"})]})]})]})]}),`
`,e.jsx(c,{tone:"warn",children:e.jsxs(n.p,{children:[e.jsx(n.code,{children:"int(3.9)"})," даёт ",e.jsx(n.code,{children:"3"}),", а не ",e.jsx(n.code,{children:"4"}),": дробная часть ",e.jsx(n.strong,{children:"отбрасывается"}),", а не округляется. Для округления есть ",e.jsx(n.code,{children:"round(3.9)"}),", он даёт ",e.jsx(n.code,{children:"4"}),"."]})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`print(int(3.9), round(3.9))
print(int(-3.9), round(-3.9))
print(float("1e3"))
`})}),`
`,e.jsx(n.h2,{children:"bool и «истинность»"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"True"})," и ",e.jsx(n.code,{children:"False"})," получаются из сравнений, о них подробно в уроке про условия. Полезно знать уже сейчас: при превращении в ",e.jsx(n.code,{children:"bool"})," пустые и нулевые значения дают ",e.jsx(n.code,{children:"False"}),", остальные ",e.jsx(n.code,{children:"True"}),"."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`print(bool(0), bool(0.0), bool(""))
print(bool(5), bool(-1), bool("0"), bool(" "))
print(5 > 3, 2 == 3)
`})}),`
`,e.jsxs(n.p,{children:["Строка ",e.jsx(n.code,{children:'"0"'})," даёт ",e.jsx(n.code,{children:"True"}),": она не пустая, в ней есть символ."]}),`
`,e.jsx(n.h2,{children:"float неточен"}),`
`,e.jsx(n.p,{children:"Дробные числа хранятся в двоичном виде, и многие десятичные дроби в нём записываются только приблизительно. Как 1/3 в десятичной записи: 0.3333... без конца."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
print(round(0.1 + 0.2, 2))
`})}),`
`,e.jsxs(n.p,{children:["Это не баг Python, так работают дробные числа почти во всех языках. Отсюда правило: ",e.jsxs(n.strong,{children:["не сравнивай float через ",e.jsx(n.code,{children:"=="})]}),". Округляй или сравнивай с допуском."]}),`
`,e.jsx(r,{task:"bug-type-concat"}),`
`,e.jsx(n.h2,{children:"Итог"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Основные типы: ",e.jsx(n.code,{children:"int"}),", ",e.jsx(n.code,{children:"float"}),", ",e.jsx(n.code,{children:"str"}),", ",e.jsx(n.code,{children:"bool"}),". Проверка: ",e.jsx(n.code,{children:"type(x)"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"+"})," складывает числа и склеивает строки, но строку с числом сложить нельзя."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"int()"}),", ",e.jsx(n.code,{children:"float()"}),", ",e.jsx(n.code,{children:"str()"}),", ",e.jsx(n.code,{children:"bool()"})," преобразуют значения."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"int()"})," отбрасывает дробную часть, ",e.jsx(n.code,{children:"round()"})," округляет."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"0.1 + 0.2"})," не равно ",e.jsx(n.code,{children:"0.3"}),", float сравнивают с округлением."]}),`
`]})]})}function x(d={}){const{wrapper:n}={...i(),...d.components};return n?e.jsx(n,{...d,children:e.jsx(s,{...d})}):s(d)}function l(d,n){throw new Error("Expected component `"+d+"` to be defined: you likely forgot to import, pass, or provide it.")}export{x as default};
