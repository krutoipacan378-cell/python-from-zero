import{j as n}from"./motion-BrjxoMnS.js";import{u as o}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function d(r){const e={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...o(),...r.components},{AiBug:i,Note:c}=e;return i||s("AiBug"),c||s("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:["Иногда цикл надо прервать досрочно («нашёл, дальше искать не нужно») или пропустить один круг («эта строка пустая, к следующей»). Для этого есть ",n.jsx(e.code,{children:"break"})," и ",n.jsx(e.code,{children:"continue"}),". Они работают и в ",n.jsx(e.code,{children:"for"}),", и в ",n.jsx(e.code,{children:"while"}),"."]}),`
`,n.jsx(e.h2,{children:"break: выйти из цикла"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`for n in [4, 7, 10, 13, 16]:
    if n % 5 == 0:
        print("первое кратное 5:", n)
        break
    print("проверил", n)
print("после цикла")
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"break"})," немедленно завершает цикл, и выполнение идёт к первой строке после него. Оставшиеся элементы не проверяются."]}),`
`,n.jsx(e.h2,{children:"continue: к следующему кругу"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`for word in ["кот", "", "пёс", "", "ёж"]:
    if word == "":
        continue
    print("обрабатываю", word)
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"continue"})," пропускает остаток тела и сразу переходит к следующему кругу. Это удобно для фильтрации: «неинтересное отбросить в начале, основная логика без лишней вложенности»."]}),`
`,n.jsx(e.h2,{children:"while True + break"}),`
`,n.jsx(e.p,{children:"Частый шаблон: бесконечный цикл с выходом из середины. Удобен, когда условие выхода проверяется после ввода."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python",children:`while True:
    command = input("> ")
    if command == "выход":
        break
    print("команда:", command)
print("пока")
`})}),`
`,n.jsxs(e.p,{children:["Это ровно та же логика, что и «ввод до стоп-слова», но без повторного ",n.jsx(e.code,{children:"input()"})," до цикла."]}),`
`,n.jsx(c,{tone:"ai",children:n.jsxs(e.p,{children:["В ",n.jsx(e.code,{children:"while True"})," единственная защита от вечного цикла это ",n.jsx(e.code,{children:"break"}),". На ревью найди все пути через тело и проверь, что хотя бы один ведёт к ",n.jsx(e.code,{children:"break"}),". Особенно опасно, если ",n.jsx(e.code,{children:"break"})," стоит после ",n.jsx(e.code,{children:"continue"}),": ",n.jsx(e.code,{children:"continue"})," может перепрыгивать его на каждом круге."]})}),`
`,n.jsx(i,{task:"bug-continue-skip"}),`
`,n.jsx(e.h2,{children:"else у цикла"}),`
`,n.jsxs(e.p,{children:["У циклов в Python есть редкая конструкция ",n.jsx(e.code,{children:"else"}),": он выполняется, если цикл закончился ",n.jsx(e.strong,{children:"сам"}),", без ",n.jsx(e.code,{children:"break"}),". Удобно для поиска: «если не нашли»."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`n = 29
for d in range(2, n):
    if n % d == 0:
        print(n, "делится на", d)
        break
else:
    print(n, "простое")
`})}),`
`,n.jsx(e.p,{children:"Многие программисты эту конструкцию не знают и путаются. Вместо неё часто используют флаг:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`n = 29
found = False
for d in range(2, n):
    if n % d == 0:
        found = True
        break
print("простое" if not found else "составное")
`})}),`
`,n.jsxs(e.p,{children:["Последняя строка использует ",n.jsx(e.strong,{children:"условное выражение"}),": ",n.jsx(e.code,{children:"A if условие else B"}),". Это ",n.jsx(e.code,{children:"if"})," в одну строку, который возвращает значение."]}),`
`,n.jsx(e.h2,{children:"break только из одного цикла"}),`
`,n.jsxs(e.p,{children:["Во вложенных циклах ",n.jsx(e.code,{children:"break"})," выходит только из ",n.jsx(e.strong,{children:"внутреннего"}),". Внешний продолжает работать."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`for i in range(3):
    for j in range(3):
        if j == 1:
            break
        print(i, j)
`})}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"break"})," завершает цикл, ",n.jsx(e.code,{children:"continue"})," переходит к следующему кругу."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"while True"})," + ",n.jsx(e.code,{children:"break"})," для циклов с выходом из середины."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"else"})," у цикла выполняется, если не было ",n.jsx(e.code,{children:"break"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"break"})," выходит только из ближайшего цикла."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"A if cond else B"})," условное выражение в одну строку."]}),`
`]})]})}function a(r={}){const{wrapper:e}={...o(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(d,{...r})}):d(r)}function s(r,e){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
