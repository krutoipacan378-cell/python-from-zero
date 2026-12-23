import{j as n}from"./motion-BrjxoMnS.js";import{u as o}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function c(r){const e={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...o(),...r.components},{AiBug:s,Note:d}=e;return s||i("AiBug"),d||i("Note"),n.jsxs(n.Fragment,{children:[n.jsx(e.p,{children:"Строка это последовательность символов. Представь бусы: каждая бусина символ, и у каждой есть порядковый номер. Python умеет брать бусину по номеру, отрезать кусок бус и считать их длину."}),`
`,n.jsx(e.h2,{children:"Длина и индексы"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`word = "python"
print(len(word))
print(word[0], word[1], word[5])
`})}),`
`,n.jsxs(e.p,{children:["Номер символа называется ",n.jsx(e.strong,{children:"индекс"}),", и он начинается с ",n.jsx(e.strong,{children:"нуля"}),". У строки из 6 символов индексы от 0 до 5. Индекс ",n.jsx(e.code,{children:"6"})," уже за краем:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`word = "python"
print(word[6])
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"IndexError: string index out of range"}),". Это значит «номер вне диапазона». Самая частая причина: забыли, что последний индекс это ",n.jsx(e.code,{children:"len(word) - 1"}),"."]}),`
`,n.jsx(e.h2,{children:"Отрицательные индексы"}),`
`,n.jsxs(e.p,{children:["С конца удобно считать минусом: ",n.jsx(e.code,{children:"-1"})," последний символ, ",n.jsx(e.code,{children:"-2"})," предпоследний."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`word = "python"
print(word[-1], word[-2])
print(word[len(word) - 1])
`})}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{children:` p   y   t   h   o   n
 0   1   2   3   4   5
-6  -5  -4  -3  -2  -1
`})}),`
`,n.jsx(e.h2,{children:"Срезы"}),`
`,n.jsxs(e.p,{children:["Срез ",n.jsx(e.code,{children:"s[start:stop]"})," вырезает кусок от ",n.jsx(e.code,{children:"start"})," ",n.jsx(e.strong,{children:"до"})," ",n.jsx(e.code,{children:"stop"}),", не включая ",n.jsx(e.code,{children:"stop"}),". Ровно как ",n.jsx(e.code,{children:"range"}),"."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`s = "хакатон"
print(s[0:4])
print(s[4:7])
print(s[:3])    # с начала
print(s[3:])    # до конца
print(s[-3:])   # последние три
`})}),`
`,n.jsxs(e.p,{children:["Третий параметр шаг: ",n.jsx(e.code,{children:"s[::2]"})," каждый второй символ, ",n.jsx(e.code,{children:"s[::-1]"})," строка задом наперёд."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`s = "abcdefg"
print(s[::2])
print(s[::-1])
`})}),`
`,n.jsxs(e.p,{children:["У срезов есть приятное свойство: они ",n.jsx(e.strong,{children:"не падают"})," при выходе за границу, а просто возвращают сколько есть."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`s = "кот"
print(s[1:100])
print(s[10:20] == "")
`})}),`
`,n.jsx(d,{tone:"ai",children:n.jsx(e.p,{children:"Из-за этого срез может молча вернуть пустую строку там, где индекс упал бы с ошибкой. Если ИИ использует срез с вычисленными границами, проверь их на коротких строках."})}),`
`,n.jsx(e.h2,{children:"Строки неизменяемы"}),`
`,n.jsx(e.p,{children:"Поменять символ внутри строки нельзя. Можно только собрать новую строку."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`s = "кот"
s[0] = "р"
`})}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`s = "кот"
s = "р" + s[1:]
print(s)
`})}),`
`,n.jsx(e.h2,{children:"Операции со строками"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`print("ab" + "cd")        # склейка
print("-" * 20)           # повтор
print("кот" in "котлета") # есть ли подстрока
print("Кот" in "котлета") # регистр важен
`})}),`
`,n.jsxs(e.p,{children:["Строки можно обходить циклом ",n.jsx(e.code,{children:"for"}),", это ты видел в уроке про циклы. А ",n.jsx(e.code,{children:"len"})," работает для любой строки, включая пустую: ",n.jsx(e.code,{children:'len("") == 0'}),"."]}),`
`,n.jsx(s,{task:"bug-last-char"}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["Индексы с нуля, последний ",n.jsx(e.code,{children:"len(s) - 1"})," или ",n.jsx(e.code,{children:"-1"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"s[i]"})," вне диапазона это ",n.jsx(e.code,{children:"IndexError"}),", срез вне диапазона просто короче."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"s[a:b]"})," не включает ",n.jsx(e.code,{children:"b"}),". ",n.jsx(e.code,{children:"s[::-1]"})," разворачивает строку."]}),`
`,n.jsx(e.li,{children:"Строки неизменяемы, изменение это новая строка."}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"in"})," проверяет вхождение подстроки."]}),`
`]})]})}function a(r={}){const{wrapper:e}={...o(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(c,{...r})}):c(r)}function i(r,e){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
