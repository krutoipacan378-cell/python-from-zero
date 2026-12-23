import{j as n}from"./motion-BrjxoMnS.js";import{u as l}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function c(d){const e={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l(),...d.components},{AiBug:s,Note:r}=e;return s||i("AiBug"),r||i("Note"),n.jsxs(n.Fragment,{children:[n.jsx(e.p,{children:"Код от ИИ почти всегда работает на трёх записях из примера. На хакатоне в него приходят настоящие данные, тысяч двадцать строк, и страница «зависает». Ошибки нет, результат верный, просто ждать его нужно минуту. Этот урок о том, как увидеть такой код глазами, не запуская."}),`
`,n.jsx(e.h2,{children:"Считаем шаги, а не секунды"}),`
`,n.jsx(e.p,{children:"Секунды зависят от компьютера. Число шагов зависит только от кода, поэтому сравнивают его:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def has_pair(nums, target):
    steps = 0
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            steps += 1
            if nums[i] + nums[j] == target:
                return steps
    return steps

for n in (5, 10, 20):
    print(n, "чисел:", has_pair(list(range(n)), -1), "шагов")
`})}),`
`,n.jsxs(e.p,{children:["Данных стало вдвое больше, а шагов примерно вчетверо. Это и есть главный вопрос: ",n.jsx(e.strong,{children:"во сколько раз вырастет работа, если данных станет вдвое больше?"})]}),`
`,n.jsx(e.h2,{children:"Big-O: имена для скорости роста"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Запись"}),n.jsx(e.th,{children:"Если данных вдвое больше"}),n.jsx(e.th,{children:"Пример"}),n.jsx(e.th,{children:"Шагов на 1 000 000"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"O(1)"})}),n.jsx(e.td,{children:"столько же работы"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"d[key]"}),", ",n.jsx(e.code,{children:"x in set"}),", ",n.jsx(e.code,{children:"items[5]"})]}),n.jsx(e.td,{children:"1"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"O(log n)"})}),n.jsx(e.td,{children:"на один шаг больше"}),n.jsx(e.td,{children:"двоичный поиск"}),n.jsx(e.td,{children:"20"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"O(n)"})}),n.jsx(e.td,{children:"вдвое"}),n.jsxs(e.td,{children:["один цикл, ",n.jsx(e.code,{children:"sum"}),", ",n.jsx(e.code,{children:"max"})]}),n.jsx(e.td,{children:"миллион"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"O(n log n)"})}),n.jsx(e.td,{children:"чуть больше чем вдвое"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"sorted"})}),n.jsx(e.td,{children:"20 миллионов"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"O(n²)"})}),n.jsx(e.td,{children:"вчетверо"}),n.jsx(e.td,{children:"цикл в цикле"}),n.jsx(e.td,{children:"триллион"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"O(2ⁿ)"})}),n.jsx(e.td,{children:"каждый новый элемент удваивает работу"}),n.jsx(e.td,{children:"перебор всех вариантов"}),n.jsx(e.td,{children:"не дождёшься"})]})]})]}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"n"})," это размер данных. Константы отбрасывают: два цикла подряд это всё ещё ",n.jsx(e.code,{children:"O(n)"}),", потому что рост тот же. Цикл ",n.jsx(e.strong,{children:"внутри"})," цикла по тем же данным уже ",n.jsx(e.code,{children:"O(n²)"}),"."]}),`
`,n.jsxs(e.p,{children:["Ориентир для Python: примерно 10 миллионов простых шагов в секунду. Для тысячи записей ",n.jsx(e.code,{children:"O(n²)"})," это миллион шагов, терпимо. Для ста тысяч это уже десять миллиардов, минуты ожидания."]}),`
`,n.jsx(e.h2,{children:"Спрятанные циклы"}),`
`,n.jsx(e.p,{children:"Опаснее всего циклы, которых не видно. Эти операции сами обходят весь список:"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Выглядит как одно действие"}),n.jsx(e.th,{children:"На деле"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"x in список"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"O(n)"})})]}),n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:[n.jsx(e.code,{children:"список.count(x)"}),", ",n.jsx(e.code,{children:"список.index(x)"})]}),n.jsx(e.td,{children:n.jsx(e.code,{children:"O(n)"})})]}),n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:[n.jsx(e.code,{children:"список.insert(0, x)"}),", ",n.jsx(e.code,{children:"список.pop(0)"})]}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"O(n)"}),": сдвигаются все элементы"]})]}),n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:[n.jsx(e.code,{children:"max(...)"}),", ",n.jsx(e.code,{children:"sum(...)"}),", ",n.jsx(e.code,{children:"список[:k]"})]}),n.jsx(e.td,{children:n.jsx(e.code,{children:"O(n)"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"sorted(...)"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"O(n log n)"})})]}),n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:[n.jsx(e.code,{children:"x in множество"}),", ",n.jsx(e.code,{children:"d[key]"}),", ",n.jsx(e.code,{children:"список.append(x)"})]}),n.jsx(e.td,{children:n.jsx(e.code,{children:"O(1)"})})]})]})]}),`
`,n.jsxs(e.p,{children:["Поставь любую из первых пяти строк внутрь цикла, и получишь ",n.jsx(e.code,{children:"O(n²)"})," или хуже, хотя вложенного ",n.jsx(e.code,{children:"for"})," в коде нет."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`class Watched(int):
    checks = 0

    def __eq__(self, other):
        Watched.checks += 1
        return int(self) == int(other)

    __hash__ = int.__hash__

ids = [Watched(n) for n in range(100)]

print(99 in ids, "проверок в списке:", Watched.checks)

Watched.checks = 0
print(99 in set(ids), "проверок во множестве:", Watched.checks)
`})}),`
`,n.jsxs(e.p,{children:["Класс ",n.jsx(e.code,{children:"Watched"})," здесь только считает сравнения. Список проверяет всех подряд, множество сразу идёт в нужное место."]}),`
`,n.jsx(e.h2,{children:"Почему словарь такой быстрый"}),`
`,n.jsxs(e.p,{children:["Словарь и множество вычисляют от ключа число, ",n.jsx(e.strong,{children:"хеш"}),", и по нему сразу знают, в какой ячейке лежит значение. Как гардероб: по номерку идут к одному крючку, а не проверяют все пальто. Отсюда правила, которые ты уже видел: ключ должен быть неизменяемым (иначе номерок перестанет подходить), поэтому список ключом быть не может."]}),`
`,n.jsxs(e.p,{children:["Отсюда же главный приём ускорения: ",n.jsx(e.strong,{children:"один раз построй словарь или множество, потом много раз спрашивай у него"}),"."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`orders = [{"user_id": 2, "sum": 300}, {"user_id": 1, "sum": 50}]
users = [{"id": 1, "name": "Аня"}, {"id": 2, "name": "Борис"}]

by_id = {u["id"]: u for u in users}

for order in orders:
    print(by_id[order["user_id"]]["name"], order["sum"])
`})}),`
`,n.jsxs(e.p,{children:["Вместо «для каждого заказа ищем пользователя перебором», то есть ",n.jsx(e.code,{children:"O(заказы × пользователи)"}),", получилось ",n.jsx(e.code,{children:"O(заказы + пользователи)"}),"."]}),`
`,n.jsx(r,{tone:"ai",children:n.jsxs(e.p,{children:["При ревью ищи внутри каждого цикла: ",n.jsx(e.code,{children:"in"})," по списку, ",n.jsx(e.code,{children:".count("}),", ",n.jsx(e.code,{children:".index("}),", ",n.jsx(e.code,{children:"max("}),", ",n.jsx(e.code,{children:"sorted("}),", а ещё запрос к базе или API. Спроси себя, меняется ли результат на каждом шаге. Не меняется, значит вынеси перед циклом. Нужен поиск, значит построй ",n.jsx(e.code,{children:"set"})," или ",n.jsx(e.code,{children:"dict"}),"."]})}),`
`,n.jsx(s,{task:"bug-slow-in-loop"}),`
`,n.jsx(e.h2,{children:"Повторная работа и память"}),`
`,n.jsx(e.p,{children:"Рекурсия может незаметно считать одно и то же много раз:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from functools import cache

calls = 0

def fib(n):
    global calls
    calls += 1
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(12), "вызовов:", calls)

calls = 0

@cache
def fast_fib(n):
    global calls
    calls += 1
    return n if n < 2 else fast_fib(n - 1) + fast_fib(n - 2)

print(fast_fib(12), "вызовов:", calls)
`})}),`
`,n.jsxs(e.p,{children:["Без памяти ",n.jsx(e.code,{children:"fib(40)"})," сделает больше 300 миллионов вызовов, с памятью 41. Запоминать готовые ответы называют ",n.jsx(e.strong,{children:"мемоизацией"}),". Платим памятью, выигрываем время."]}),`
`,n.jsx(e.h2,{children:"Когда не нужно ускорять"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Данных мало и больше не станет. Для 50 строк разницы никто не заметит."}),`
`,n.jsx(e.li,{children:"Узкое место в другом. Один запрос в сеть длится дольше, чем миллион шагов цикла."}),`
`,n.jsx(e.li,{children:"Быстрая версия заметно сложнее, а скорости и так хватает."}),`
`]}),`
`,n.jsxs(e.p,{children:["Сначала правильно, потом понятно, и только потом быстро. Если сомневаешься, измерь: ",n.jsx(e.code,{children:"time.perf_counter()"})," до и после."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from time import perf_counter

data = list(range(100_000))
start = perf_counter()
print(99_999 in data)
print("мс:", round((perf_counter() - start) * 1000, 2))
`})}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Спрашивай: данных вдвое больше, а работы?"}),`
`,n.jsxs(e.li,{children:["Цикл в цикле по тем же данным это ",n.jsx(e.code,{children:"O(n²)"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"in"}),", ",n.jsx(e.code,{children:"count"}),", ",n.jsx(e.code,{children:"index"}),", ",n.jsx(e.code,{children:"max"}),", ",n.jsx(e.code,{children:"pop(0)"})," у списка это спрятанный цикл."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"set"})," и ",n.jsx(e.code,{children:"dict"})," отвечают за ",n.jsx(e.code,{children:"O(1)"}),": построй один раз, спрашивай много."]}),`
`,n.jsx(e.li,{children:"То, что не меняется, вынеси из цикла."}),`
`,n.jsxs(e.li,{children:["Повторные вычисления убирает память, например ",n.jsx(e.code,{children:"@cache"}),"."]}),`
`]})]})}function j(d={}){const{wrapper:e}={...l(),...d.components};return e?n.jsx(e,{...d,children:n.jsx(c,{...d})}):c(d)}function i(d,e){throw new Error("Expected component `"+d+"` to be defined: you likely forgot to import, pass, or provide it.")}export{j as default};
