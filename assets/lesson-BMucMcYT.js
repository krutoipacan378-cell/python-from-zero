import{j as e}from"./motion-BrjxoMnS.js";import{u as t}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function i(r){const n={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...t(),...r.components},{AiBug:s,Note:d}=n;return s||c("AiBug"),d||c("Note"),e.jsxs(e.Fragment,{children:[e.jsx(n.p,{children:"Функции можно вызывать гибко: передавать аргументы по позиции или по имени, пропускать необязательные, передавать сколько угодно значений. Всё это постоянно встречается в коде библиотек и в коде от ИИ."}),`
`,e.jsx(n.h2,{children:"Позиционные и именованные аргументы"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`def order(item, count, size):
    return f"{count} x {item} ({size})"

print(order("кофе", 2, "L"))
print(order(item="чай", size="M", count=1))
print(order("сок", size="S", count=3))
`})}),`
`,e.jsxs(n.p,{children:["По позиции значения раскладываются по порядку. По имени (",e.jsx(n.code,{children:'size="M"'}),") порядок неважен, и вызов читается понятнее. Можно смешивать, но позиционные идут ",e.jsx(n.strong,{children:"первыми"}),"."]}),`
`,e.jsx(n.h2,{children:"Значения по умолчанию"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`def greet(name, greeting="Привет"):
    return f"{greeting}, {name}!"

print(greet("Аня"))
print(greet("Борис", "Здравствуй"))
print(greet("Вика", greeting="Хай"))
`})}),`
`,e.jsxs(n.p,{children:["Параметры со значением по умолчанию необязательны при вызове. Ты уже видел такие у встроенных функций: ",e.jsx(n.code,{children:'print(..., sep=" ", end="\\n")'}),", ",e.jsx(n.code,{children:"sorted(..., reverse=False)"}),", ",e.jsx(n.code,{children:"round(x, ndigits=None)"}),"."]}),`
`,e.jsx(n.h2,{children:"Ловушка: изменяемое значение по умолчанию"}),`
`,e.jsx(n.p,{children:"Это один из самых знаменитых багов Python, и ИИ его регулярно воспроизводит."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`def add_item(item, cart=[]):
    cart.append(item)
    return cart

print(add_item("яблоко"))
print(add_item("груша"))
`})}),`
`,e.jsxs(n.p,{children:["Ожидали ",e.jsx(n.code,{children:"['груша']"}),", получили ",e.jsx(n.code,{children:"['яблоко', 'груша']"}),". Значение по умолчанию вычисляется ",e.jsx(n.strong,{children:"один раз"}),", когда Python читает ",e.jsx(n.code,{children:"def"}),". Все вызовы без ",e.jsx(n.code,{children:"cart"})," работают с одним и тем же списком, и он копит данные между вызовами. Представь корзину в магазине, которую не освобождают между покупателями."]}),`
`,e.jsxs(n.p,{children:["Правильный приём: ",e.jsx(n.code,{children:"None"})," по умолчанию и новый список внутри."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`def add_item(item, cart=None):
    if cart is None:
        cart = []
    cart.append(item)
    return cart

print(add_item("яблоко"))
print(add_item("груша"))
`})}),`
`,e.jsx(d,{tone:"ai",children:e.jsxs(n.p,{children:["На ревью ищи в ",e.jsx(n.code,{children:"def"})," значения по умолчанию ",e.jsx(n.code,{children:"[]"}),", ",e.jsx(n.code,{children:"{}"}),", ",e.jsx(n.code,{children:"set()"}),". Это почти всегда баг. Неизменяемые значения (",e.jsx(n.code,{children:"0"}),", ",e.jsx(n.code,{children:'""'}),", ",e.jsx(n.code,{children:"None"}),", ",e.jsx(n.code,{children:"True"}),", кортежи) безопасны."]})}),`
`,e.jsx(s,{task:"bug-mutable-default-cart"}),`
`,e.jsx(n.h2,{children:"*args: сколько угодно позиционных"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`def total(*prices):
    print(type(prices), prices)
    return sum(prices)

print(total(100, 250))
print(total())
`})}),`
`,e.jsxs(n.p,{children:["Звёздочка собирает все лишние позиционные аргументы в ",e.jsx(n.strong,{children:"кортеж"}),". Имя ",e.jsx(n.code,{children:"args"})," это соглашение, важна звёздочка."]}),`
`,e.jsx(n.h2,{children:"**kwargs: сколько угодно именованных"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`def make_user(name, **extra):
    user = {"name": name}
    user.update(extra)
    return user

print(make_user("Аня", age=17, city="Казань"))
`})}),`
`,e.jsxs(n.p,{children:["Две звёздочки собирают именованные аргументы в ",e.jsx(n.strong,{children:"словарь"}),"."]}),`
`,e.jsx(n.h2,{children:"Звёздочки при вызове"}),`
`,e.jsx(n.p,{children:"Обратная операция: разложить список или словарь в аргументы."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`def area(width, height):
    return width * height

size = [3, 4]
print(area(*size))
params = {"width": 2, "height": 5}
print(area(**params))
print(*[1, 2, 3], sep=" | ")
`})}),`
`,e.jsx(n.h2,{children:"Аргументы передаются по ссылке на объект"}),`
`,e.jsxs(n.p,{children:["Функция получает ",e.jsx(n.strong,{children:"тот же объект"}),", а не копию. Если функция меняет список, изменение видно снаружи:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`def add_bonus(scores):
    for i in range(len(scores)):
        scores[i] += 10

my_scores = [50, 70]
add_bonus(my_scores)
print(my_scores)
`})}),`
`,e.jsxs(n.p,{children:["Иногда это то, что нужно. Но чаще неожиданно: вызвал «посчитать», а функция испортила исходные данные. Хорошая привычка: функции, которые возвращают результат, ",e.jsx(n.strong,{children:"не меняют"})," аргументы, а создают новые объекты."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`def with_bonus(scores):
    return [s + 10 for s in scores]

my_scores = [50, 70]
new_scores = with_bonus(my_scores)
print(my_scores, new_scores)
`})}),`
`,e.jsx(n.h2,{children:"Итог"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Аргументы по позиции и по имени, позиционные первыми."}),`
`,e.jsx(n.li,{children:"Параметр со значением по умолчанию необязателен."}),`
`,e.jsxs(n.li,{children:["Никогда ",e.jsx(n.code,{children:"def f(x=[])"}),": используй ",e.jsx(n.code,{children:"None"})," и создавай объект внутри."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"*args"})," собирает кортеж, ",e.jsx(n.code,{children:"**kwargs"})," словарь. При вызове ",e.jsx(n.code,{children:"*"})," и ",e.jsx(n.code,{children:"**"})," раскладывают."]}),`
`,e.jsx(n.li,{children:"Функция получает тот же объект: изменения списка видны снаружи."}),`
`]})]})}function h(r={}){const{wrapper:n}={...t(),...r.components};return n?e.jsx(n,{...r,children:e.jsx(i,{...r})}):i(r)}function c(r,n){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{h as default};
