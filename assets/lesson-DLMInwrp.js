import{j as n}from"./motion-BrjxoMnS.js";import{u as l}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function i(c){const e={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...l(),...c.components},{AiBug:r,Note:s}=e;return r||d("AiBug"),s||d("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:["Где «живёт» переменная? Если в функции есть переменная ",n.jsx(e.code,{children:"total"}),", и снаружи тоже есть ",n.jsx(e.code,{children:"total"}),", это одна переменная или две? Ответ на этот вопрос называется ",n.jsx(e.strong,{children:"областью видимости"})," (scope), и непонимание её даёт очень запутанные баги."]}),`
`,n.jsx(e.h2,{children:"Локальные переменные"}),`
`,n.jsx(e.p,{children:"Переменные, созданные внутри функции, существуют только во время её вызова и не видны снаружи. Как записи на черновике, который выбрасывают после задачи."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`def calc():
    result = 42
    return result

calc()
print(result)
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"NameError: name 'result' is not defined"}),". ",n.jsx(e.code,{children:"result"})," жила только внутри ",n.jsx(e.code,{children:"calc"}),". Чтобы получить значение, надо его ",n.jsx(e.strong,{children:"вернуть"})," и сохранить: ",n.jsx(e.code,{children:"result = calc()"}),"."]}),`
`,n.jsx(e.p,{children:"Параметры функции тоже локальные переменные."}),`
`,n.jsx(e.h2,{children:"Чтение глобальных"}),`
`,n.jsxs(e.p,{children:["Функция ",n.jsx(e.strong,{children:"может читать"})," переменные, созданные снаружи на уровне модуля (глобальные):"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`TAX = 0.2

def with_tax(price):
    return price * (1 + TAX)

print(with_tax(100))
`})}),`
`,n.jsx(e.p,{children:"Константы так использовать нормально. Имена констант по соглашению пишут ЗАГЛАВНЫМИ."}),`
`,n.jsx(e.h2,{children:"Присваивание создаёт локальную"}),`
`,n.jsxs(e.p,{children:["А вот здесь начинается путаница. Если внутри функции есть ",n.jsx(e.strong,{children:"присваивание"})," имени, Python считает это имя локальным во всей функции:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`count = 0

def visit():
    count = 1
    print("внутри:", count)

visit()
print("снаружи:", count)
`})}),`
`,n.jsxs(e.p,{children:["Внутри создалась своя ",n.jsx(e.code,{children:"count"}),", глобальная не изменилась. Две разные переменные с одним именем: это называется ",n.jsx(e.strong,{children:"затенение"})," (shadowing)."]}),`
`,n.jsx(e.p,{children:"А если сначала прочитать, потом присвоить:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`count = 0

def visit():
    count = count + 1
    return count

visit()
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"UnboundLocalError: cannot access local variable 'count' where it is not associated with a value"}),". Из-за присваивания ",n.jsx(e.code,{children:"count"})," локальная во ",n.jsx(e.strong,{children:"всей"})," функции, а при чтении в правой части у неё ещё нет значения."]}),`
`,n.jsx(e.h2,{children:"global и почему его избегают"}),`
`,n.jsxs(e.p,{children:["Ключевое слово ",n.jsx(e.code,{children:"global"})," разрешает менять глобальную переменную:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`count = 0

def visit():
    global count
    count += 1

visit()
visit()
print(count)
`})}),`
`,n.jsx(e.p,{children:"Работает, но так делать стоит редко. Функция, которая тайно меняет внешние переменные, непредсказуема: результат зависит от того, сколько раз и в каком порядке её вызывали, и её трудно тестировать. Лучше передать значение и вернуть новое:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def visit(count):
    return count + 1

count = 0
count = visit(count)
count = visit(count)
print(count)
`})}),`
`,n.jsx(s,{tone:"ai",children:n.jsxs(e.p,{children:["ИИ часто «чинит» ",n.jsx(e.code,{children:"UnboundLocalError"}),", добавляя ",n.jsx(e.code,{children:"global"}),". Ошибка пропадает, но появляется скрытая зависимость. Правильное исправление обычно: передать значение параметром и вернуть результат."]})}),`
`,n.jsx(r,{task:"bug-shadow-builtin"}),`
`,n.jsx(e.h2,{children:"Затенение встроенных имён"}),`
`,n.jsxs(e.p,{children:["Встроенные функции (",n.jsx(e.code,{children:"list"}),", ",n.jsx(e.code,{children:"sum"}),", ",n.jsx(e.code,{children:"max"}),", ",n.jsx(e.code,{children:"input"}),", ",n.jsx(e.code,{children:"id"}),", ",n.jsx(e.code,{children:"type"}),") это тоже просто имена. Если назвать так переменную, встроенная функция пропадёт до конца области видимости:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`list = [1, 2, 3]
numbers = list("abc")
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"TypeError: 'list' object is not callable"}),". Имя ",n.jsx(e.code,{children:"list"})," теперь указывает на список, а не на функцию. Особенно коварно, когда это происходит в одной части большого файла, а ломается совсем другая."]}),`
`,n.jsx(e.h2,{children:"Изменение объекта против присваивания"}),`
`,n.jsxs(e.p,{children:["Важная тонкость. Без ",n.jsx(e.code,{children:"global"})," функция не может ",n.jsx(e.strong,{children:"переназначить"})," глобальное имя, но может ",n.jsx(e.strong,{children:"изменить объект"}),", на который оно указывает:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`cart = []

def add(item):
    cart.append(item)

add("хлеб")
print(cart)
`})}),`
`,n.jsx(e.p,{children:"Это не присваивание, а вызов метода у существующего объекта, поэтому работает. И это тоже скрытая зависимость, со всеми её проблемами."}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["Переменные внутри функции локальные и исчезают после вызова. Результат возвращай через ",n.jsx(e.code,{children:"return"}),"."]}),`
`,n.jsx(e.li,{children:"Функция может читать глобальные переменные."}),`
`,n.jsxs(e.li,{children:["Присваивание внутри функции делает имя локальным во всей функции. Отсюда ",n.jsx(e.code,{children:"UnboundLocalError"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"global"})," работает, но лучше параметр + ",n.jsx(e.code,{children:"return"}),"."]}),`
`,n.jsxs(e.li,{children:["Не называй переменные ",n.jsx(e.code,{children:"list"}),", ",n.jsx(e.code,{children:"sum"}),", ",n.jsx(e.code,{children:"input"}),", ",n.jsx(e.code,{children:"max"}),", ",n.jsx(e.code,{children:"id"}),"."]}),`
`]})]})}function a(c={}){const{wrapper:e}={...l(),...c.components};return e?n.jsx(e,{...c,children:n.jsx(i,{...c})}):i(c)}function d(c,e){throw new Error("Expected component `"+c+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
