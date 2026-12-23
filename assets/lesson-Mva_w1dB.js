import{j as e}from"./motion-BrjxoMnS.js";import{u as c}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function r(i){const n={code:"code",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...c(),...i.components},{AiBug:s,Note:d}=n;return s||l("AiBug"),d||l("Note"),e.jsxs(e.Fragment,{children:[e.jsxs(n.p,{children:["Искать и сортировать руками почти никогда не нужно: в Python есть ",e.jsx(n.code,{children:"in"}),", ",e.jsx(n.code,{children:"sorted"})," и ",e.jsx(n.code,{children:"bisect"}),". Но идея деления пополам пригодится тебе на хакатоне буквально: так за несколько минут находят коммит, который всё сломал. А ещё самописный двоичный поиск это место, где ошибаются и люди, и ИИ."]}),`
`,e.jsx(n.h2,{children:"Линейный и двоичный поиск"}),`
`,e.jsx(n.p,{children:"Загадай число от 1 до 100. Если спрашивать «это 1? это 2?», уйдёт до ста вопросов. Если спрашивать «больше 50?», хватит семи: каждый ответ отбрасывает половину."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`def find(items, target):
    lo, hi = 0, len(items) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        print(f"ищу с {lo} по {hi}, смотрю {items[mid]}")
        if items[mid] == target:
            return mid
        if items[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

print(find([2, 5, 8, 12, 16, 23, 38, 56], 23))
`})}),`
`,e.jsxs(n.p,{children:["Условие одно, но жёсткое: данные ",e.jsx(n.strong,{children:"отсортированы"}),". На неотсортированном списке двоичный поиск не упадёт, а спокойно ответит «не найдено»."]}),`
`,e.jsx(n.h3,{children:"Три места, где ошибаются"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Строка"}),e.jsx(n.th,{children:"Как ломают"}),e.jsx(n.th,{children:"Что выйдет"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"while lo <= hi"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"lo < hi"})}),e.jsx(n.td,{children:"не проверит последнего кандидата"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"hi = len(items) - 1"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"len(items)"})}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"IndexError"})," на числе больше всех"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"lo = mid + 1"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"lo = mid"})}),e.jsx(n.td,{children:"вечный цикл"})]})]})]}),`
`,e.jsx(n.p,{children:"Проверять такой код нужно на крайних случаях: пустой список, один элемент, первый, последний, отсутствующий. Если все пять проходят, поиск скорее всего верный."}),`
`,e.jsx(d,{tone:"ai",children:e.jsxs(n.p,{children:["Увидел самописный двоичный поиск в диффе, первым делом спроси: почему не ",e.jsx(n.code,{children:"bisect"})," или обычный словарь? Если ответа нет, замени. Если есть, прогони пять крайних случаев. Чтением такие ошибки ловятся плохо, тестом за минуту."]})}),`
`,e.jsx(s,{task:"bug-binary-last"}),`
`,e.jsx(n.h2,{children:"Готовый вариант: bisect"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"bisect"})," отвечает не «где элемент», а «",e.jsx(n.strong,{children:"куда вставить"}),", чтобы порядок сохранился». Это полезнее:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`from bisect import bisect_left, bisect_right, insort

ages = [18, 21, 21, 21, 30, 45]
print(bisect_left(ages, 21), bisect_right(ages, 21))
print("сколько 21:", bisect_right(ages, 21) - bisect_left(ages, 21))
print("младше 25:", bisect_left(ages, 25))

insort(ages, 25)
print(ages)
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"bisect_left"})," показывает место перед равными, ",e.jsx(n.code,{children:"bisect_right"})," после них. Если элемента нет, оба дают одно место."]}),`
`,e.jsx(n.p,{children:"Самое частое применение: найти, в какой промежуток попало число."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`from bisect import bisect_right

limits = [1000, 5000, 10000]
discounts = [0, 5, 10, 15]

for total in (500, 1000, 7000, 99999):
    print(total, "скидка", discounts[bisect_right(limits, total)])
`})}),`
`,e.jsxs(n.p,{children:["Вместо цепочки ",e.jsx(n.code,{children:"if/elif"})," получилась таблица. Значений всегда на одно больше, чем границ."]}),`
`,e.jsx(n.h2,{children:"Поиск ответа пополам"}),`
`,e.jsx(n.p,{children:"Деление пополам работает не только со списками. Нужно, чтобы ответы шли так: сначала все «нет», потом все «да». Например, версии программы: 1–6 работают, с 7-й сломано."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`def is_broken(version):
    print("проверяю версию", version)
    return version >= 7

lo, hi = 1, 100
while lo < hi:
    mid = (lo + hi) // 2
    if is_broken(mid):
        hi = mid
    else:
        lo = mid + 1

print("сломалось в версии", lo)
`})}),`
`,e.jsxs(n.p,{children:["Сто версий, семь проверок. Здесь ",e.jsx(n.code,{children:"hi = mid"}),", а не ",e.jsx(n.code,{children:"mid - 1"}),": версия ",e.jsx(n.code,{children:"mid"})," сломана и сама может быть ",e.jsx(n.strong,{children:"первой"})," сломанной, выбрасывать её нельзя. Поэтому и условие ",e.jsx(n.code,{children:"lo < hi"}),". Именно так работает команда ",e.jsx(n.code,{children:"git bisect"}),"."]}),`
`,e.jsx(n.h2,{children:"Сортировка"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"sorted"})," использует алгоритм Timsort, ",e.jsx(n.code,{children:"O(n log n)"}),", и написан на C. Писать свою сортировку в рабочем коде незачем, но идею слияния знать полезно: два отсортированных списка соединяются за один проход."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`def merge(a, b):
    result = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i])
            i += 1
        else:
            result.append(b[j])
            j += 1
    return result + a[i:] + b[j:]

print(merge([1, 4, 9], [2, 3, 10, 11]))
`})}),`
`,e.jsxs(n.p,{children:["Раздели список пополам, отсортируй половины так же, соедини слиянием. Это и есть сортировка слиянием. Строка ",e.jsx(n.code,{children:"+ a[i:] + b[j:]"})," забирает остаток: когда один список кончился, второй ещё нет."]}),`
`,e.jsx(n.h3,{children:"Устойчивость"}),`
`,e.jsxs(n.p,{children:["Сортировка в Python ",e.jsx(n.strong,{children:"устойчивая"}),": равные элементы сохраняют прежний порядок. Поэтому можно сортировать по очереди, от менее важного признака к более важному:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-python","data-meta":"run",children:`people = [("Вера", 30), ("Аня", 25), ("Борис", 30)]
people.sort(key=lambda p: p[0])
people.sort(key=lambda p: p[1], reverse=True)
print(people)
`})}),`
`,e.jsx(n.p,{children:"Сначала имена, потом возраст. Внутри возраста 30 имена остались по алфавиту."}),`
`,e.jsx(n.h2,{children:"Что выбрать"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Один раз проверить, есть ли элемент: ",e.jsx(n.code,{children:"in"}),"."]}),`
`,e.jsxs(n.li,{children:["Проверять много раз: ",e.jsx(n.code,{children:"set"})," или ",e.jsx(n.code,{children:"dict"}),"."]}),`
`,e.jsxs(n.li,{children:["Промежутки, «сколько меньше», «ближайшее»: отсортировать и ",e.jsx(n.code,{children:"bisect"}),"."]}),`
`,e.jsxs(n.li,{children:["Нужен только минимум или максимум: ",e.jsx(n.code,{children:"min"})," и ",e.jsx(n.code,{children:"max"}),", сортировать незачем."]}),`
`,e.jsxs(n.li,{children:["Нужны несколько лучших: ",e.jsx(n.code,{children:"heapq.nsmallest"})," или ",e.jsx(n.code,{children:"sorted(...)[:k]"}),"."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Итог"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Двоичный поиск делит пополам, ",e.jsx(n.code,{children:"O(log n)"}),", и требует сортировки."]}),`
`,e.jsx(n.li,{children:"Крайние случаи: пусто, один, первый, последний, отсутствует."}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"bisect_left"})," перед равными, ",e.jsx(n.code,{children:"bisect_right"})," после."]}),`
`,e.jsxs(n.li,{children:["Поиск первой сломанной версии: ",e.jsx(n.code,{children:"lo < hi"}),", ",e.jsx(n.code,{children:"hi = mid"}),", ",e.jsx(n.code,{children:"lo = mid + 1"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"sorted"})," быстрый и устойчивый, свой писать не нужно."]}),`
`]})]})}function j(i={}){const{wrapper:n}={...c(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(r,{...i})}):r(i)}function l(i,n){throw new Error("Expected component `"+i+"` to be defined: you likely forgot to import, pass, or provide it.")}export{j as default};
