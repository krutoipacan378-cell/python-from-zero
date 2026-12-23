import{j as n}from"./motion-BrjxoMnS.js";import{u as l}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function d(r){const e={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l(),...r.components},{AiBug:s,Note:t}=e;return s||i("AiBug"),t||i("Note"),n.jsxs(n.Fragment,{children:[n.jsx(e.p,{children:"Большинство «алгоритмических» мест в обычных проектах это четыре приёма: словарь увиденного, два указателя, скользящее окно, слияние промежутков. Ограничить частоту запросов, найти пересечение встреч, посчитать среднее за неделю: всё это они. Зная приём, ты видишь в чужом коде рисунок, а не двадцать загадочных строк."}),`
`,n.jsx(e.h2,{children:"Приём 1. Словарь увиденного"}),`
`,n.jsxs(e.p,{children:["Задача: найти два числа с нужной суммой. Перебор всех пар это ",n.jsx(e.code,{children:"O(n²)"}),". Вместо этого для каждого числа спрашиваем: ",n.jsx(e.strong,{children:"видел ли я уже его пару?"})]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:
            return seen[need], i
        seen[x] = i
    return None

print(two_sum([8, 3, 11, 4], 7))
print(two_sum([5, 1], 10))
`})}),`
`,n.jsx(e.p,{children:"Один проход. Порядок строк важен: сначала проверили, потом записали. Наоборот, и число 5 найдёт парой само себя."}),`
`,n.jsxs(e.p,{children:["Вторая форма того же приёма: придумать ",n.jsx(e.strong,{children:"ключ"}),", одинаковый у того, что нужно собрать вместе. У слов-анаграмм («кот» и «ток») одинаковы отсортированные буквы:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from collections import defaultdict

groups = defaultdict(list)
for word in ["кот", "ток", "лес", "сел", "дом"]:
    groups["".join(sorted(word))].append(word)
print(list(groups.values()))
`})}),`
`,n.jsx(s,{task:"bug-self-pair"}),`
`,n.jsx(e.h2,{children:"Приём 2. Два указателя"}),`
`,n.jsx(e.p,{children:"Два индекса идут навстречу друг другу или друг за другом. Так проверяют палиндром, не создавая копий:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def is_palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True

print(is_palindrome("казак"), is_palindrome("кабан"))
`})}),`
`,n.jsx(e.p,{children:"Слияние двух лент из прошлого урока тоже два указателя. Признак приёма: данные отсортированы или симметричны, и каждый шаг навсегда отбрасывает один элемент."}),`
`,n.jsx(e.h2,{children:"Приём 3. Скользящее окно"}),`
`,n.jsxs(e.p,{children:["Нужна лучшая сумма трёх дней подряд. Считать каждую тройку заново не надо: при сдвиге окна один день ",n.jsx(e.strong,{children:"вошёл"}),", один ",n.jsx(e.strong,{children:"вышел"}),"."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def best_days(sales, k):
    window = sum(sales[:k])
    best = window
    for i in range(k, len(sales)):
        window += sales[i] - sales[i - k]
        print(f"дни {i - k + 1}-{i}: {window}")
        best = max(best, window)
    return best

print("лучшая сумма:", best_days([5, 1, 9, 2, 8, 3], 3))
`})}),`
`,n.jsx(e.p,{children:"Бывает окно переменного размера: правый край растёт, а левый подтягивается, пока условие нарушено. Типичный случай, «не больше трёх запросов за 10 секунд»:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from collections import deque

recent = deque()

def allow(now):
    while recent and recent[0] <= now - 10:
        recent.popleft()
    if len(recent) >= 3:
        return False
    recent.append(now)
    return True

for t in (0, 1, 2, 3, 10, 11, 30):
    print(t, allow(t))
`})}),`
`,n.jsxs(e.p,{children:["Цикл ",n.jsx(e.code,{children:"while"})," внутри ",n.jsx(e.code,{children:"for"})," выглядит как ",n.jsx(e.code,{children:"O(n²)"}),", но это не так. Каждый момент времени один раз вошёл в очередь и один раз вышел, всего ",n.jsx(e.code,{children:"O(n)"}),"."]}),`
`,n.jsx(t,{tone:"ai",children:n.jsxs(e.p,{children:["В коде с окном проверь три вещи. С чего начинается ",n.jsx(e.code,{children:"best"}),": с нуля или с первого окна? Ноль врёт, когда все числа отрицательные. Что, если данных меньше размера окна? И граница: ",n.jsx(e.code,{children:"<"})," или ",n.jsx(e.code,{children:"<="}),", входит ли запрос ровно десятисекундной давности?"]})}),`
`,n.jsx(e.h2,{children:"Приём 4. Промежутки"}),`
`,n.jsxs(e.p,{children:["Встречи в календаре: ",n.jsx(e.code,{children:"(9, 10)"}),", ",n.jsx(e.code,{children:"(9, 12)"}),", ",n.jsx(e.code,{children:"(14, 15)"}),". Когда человек занят? Сортируем по началу, и тогда каждый следующий промежуток либо задевает последний собранный, либо начинает новый."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`def merge(meetings):
    result = []
    for start, end in sorted(meetings):
        if result and start <= result[-1][1]:
            result[-1][1] = max(result[-1][1], end)
        else:
            result.append([start, end])
    return result

print(merge([(14, 15), (9, 12), (10, 11), (12, 13)]))
`})}),`
`,n.jsxs(e.p,{children:["Здесь всё держится на двух мелочах: ",n.jsx(e.code,{children:"sorted"})," в начале и ",n.jsx(e.code,{children:"max"})," внутри. Встреча ",n.jsx(e.code,{children:"(10, 11)"})," лежит целиком внутри ",n.jsx(e.code,{children:"(9, 12)"}),", и без ",n.jsx(e.code,{children:"max"})," конец сдвинулся бы назад, с 12 на 11."]}),`
`,n.jsx(e.h2,{children:"Накопленные суммы"}),`
`,n.jsx(e.p,{children:"Если много раз спрашивают «сумма с дня a по день b», один раз посчитай остатки нарастающим итогом, и каждый ответ станет вычитанием:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`from itertools import accumulate

sales = [5, 1, 9, 2, 8]
total = [0, *accumulate(sales)]
print(total)
print("дни 1-3:", total[4] - total[1], "проверка:", sum(sales[1:4]))
`})}),`
`,n.jsx(e.p,{children:"Лишний ноль в начале избавляет от особого случая «с самого первого дня»."}),`
`,n.jsx(e.h2,{children:"Как узнать приём"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"В задаче слышно"}),n.jsx(e.th,{children:"Приём"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"«есть ли пара», «уже встречалось», «сгруппировать одинаковые»"}),n.jsx(e.td,{children:"словарь"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"отсортированные данные, симметрия, две ленты"}),n.jsx(e.td,{children:"два указателя"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"«подряд», «за последние N секунд», «самый длинный кусок»"}),n.jsx(e.td,{children:"окно"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"встречи, брони, смены"}),n.jsx(e.td,{children:"промежутки: сортировка по началу"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"много вопросов про суммы кусков"}),n.jsx(e.td,{children:"накопленные суммы"})]})]})]}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Словарь увиденного: сначала проверь, потом запиши."}),`
`,n.jsx(e.li,{children:"Окно: добавь вошедшее, убери вышедшее, не считай заново."}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"best"})," начинай с первого настоящего значения, а не с нуля."]}),`
`,n.jsxs(e.li,{children:["Промежутки: сортировка по началу и ",n.jsx(e.code,{children:"max"})," для конца."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"while"})," внутри ",n.jsx(e.code,{children:"for"})," не всегда ",n.jsx(e.code,{children:"O(n²)"}),": посчитай, сколько раз движется каждый указатель."]}),`
`]})]})}function a(r={}){const{wrapper:e}={...l(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(d,{...r})}):d(r)}function i(r,e){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
