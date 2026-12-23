import{j as n}from"./motion-BrjxoMnS.js";import{u as c}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function l(s){const e={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...c(),...s.components},{AiBug:r,Note:i}=e;return r||d("AiBug"),i||d("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"Наследование"})," позволяет сказать «этот класс как тот, но с отличиями». ",n.jsx(e.strong,{children:"Композиция"})," говорит «внутри этого объекта есть другой объект». Первое ты встретишь в любом фреймворке (",n.jsx(e.code,{children:"class MyForm(Form)"}),"), вторым чаще пользуешься сам. Разберём оба и научимся понимать, где что уместно."]}),`
`,n.jsx(e.h2,{children:"Родитель и наследник"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "..."

    def intro(self):
        return f"{self.name} говорит {self.speak()}"

class Dog(Animal):
    def speak(self):
        return "гав"

class Fish(Animal):
    pass

print(Dog("Рекс").intro())
print(Fish("Немо").intro())
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"class Dog(Animal)"}),": в скобках стоит ",n.jsx(e.strong,{children:"родитель"}),". ",n.jsx(e.code,{children:"Dog"})," получил от него ",n.jsx(e.code,{children:"__init__"})," и ",n.jsx(e.code,{children:"intro"}),", а ",n.jsx(e.code,{children:"speak"})," ",n.jsx(e.strong,{children:"переопределил"}),"."]}),`
`,n.jsxs(e.p,{children:["Посмотри внимательно на ",n.jsx(e.code,{children:"intro"}),". Он написан в ",n.jsx(e.code,{children:"Animal"}),", но для собаки вызвал ",n.jsx(e.code,{children:"speak"})," из ",n.jsx(e.code,{children:"Dog"}),". Правило поиска одно: Python ищет метод, начиная с ",n.jsx(e.strong,{children:"настоящего класса объекта"}),", и поднимается к родителям, пока не найдёт. Объект здесь ",n.jsx(e.code,{children:"Dog"}),", поэтому поиск начинается с ",n.jsx(e.code,{children:"Dog"}),"."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`class Animal:
    pass

class Dog(Animal):
    pass

d = Dog()
print(isinstance(d, Dog), isinstance(d, Animal))
print(type(d) == Animal)
print([c.__name__ for c in Dog.__mro__])
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"isinstance"})," учитывает родителей, а сравнение через ",n.jsx(e.code,{children:"type(d) =="})," нет. Поэтому проверяют почти всегда через ",n.jsx(e.code,{children:"isinstance"}),". ",n.jsx(e.code,{children:"__mro__"})," показывает порядок поиска методов. Последним всегда идёт ",n.jsx(e.code,{children:"object"}),", общий предок всех классов."]}),`
`,n.jsx(e.h2,{children:"super(): дополнить, а не заменить"}),`
`,n.jsxs(e.p,{children:["Если наследник пишет свой ",n.jsx(e.code,{children:"__init__"}),", родительский ",n.jsx(e.strong,{children:"не вызывается сам"}),". Его нужно вызвать через ",n.jsx(e.code,{children:"super()"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`class User:
    def __init__(self, name):
        self.name = name
        self.posts = []

class Admin(User):
    def __init__(self, name, level):
        super().__init__(name)
        self.level = level

a = Admin("Аня", 3)
print(a.name, a.posts, a.level)
`})}),`
`,n.jsx(e.p,{children:"Забыли эту строку, и половины атрибутов нет:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`class User:
    def __init__(self, name):
        self.name = name
        self.posts = []

class Admin(User):
    def __init__(self, name, level):
        self.level = level

a = Admin("Аня", 3)
print(a.level)
print(a.name)
`})}),`
`,n.jsxs(e.p,{children:["Коварство в том, что падает не создание, а первое обращение к атрибуту, иногда совсем в другом файле. Увидел ",n.jsx(e.code,{children:"AttributeError: 'Admin' object has no attribute 'name'"}),", хотя в родителе он есть? Проверь ",n.jsx(e.code,{children:"super().__init__"})," в наследнике."]}),`
`,n.jsx(r,{task:"bug-no-super"}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"super()"})," работает и в обычных методах:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`class Report:
    def lines(self):
        return ["Отчёт"]

class SalesReport(Report):
    def lines(self):
        return super().lines() + ["Продажи: 100"]

print(SalesReport().lines())
`})}),`
`,n.jsx(e.h2,{children:"Полиморфизм: один вызов, разное поведение"}),`
`,n.jsxs(e.p,{children:["Вместо цепочки ",n.jsx(e.code,{children:"if"})," по типу каждый класс сам знает, как выполнить действие:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`class Circle:
    def __init__(self, r):
        self.r = r

    def area(self):
        return 3.14 * self.r ** 2

class Square:
    def __init__(self, side):
        self.side = side

    def area(self):
        return self.side ** 2

shapes = [Circle(1), Square(2), Square(3)]
for s in shapes:
    print(type(s).__name__, s.area())
print(sum(s.area() for s in shapes))
`})}),`
`,n.jsxs(e.p,{children:["Заметь, что общего родителя здесь нет. Python не спрашивает, кто ты по происхождению, ему достаточно метода ",n.jsx(e.code,{children:"area"}),". Это называют ",n.jsx(e.strong,{children:"утиной типизацией"}),": «если крякает как утка, значит утка»."]}),`
`,n.jsxs(e.p,{children:["Новая фигура это новый класс, а цикл менять не нужно. Со связкой ",n.jsx(e.code,{children:"if isinstance(s, Circle) ... elif ..."})," пришлось бы искать и править каждое такое место."]}),`
`,n.jsx(e.h2,{children:"Абстрактный класс: список обязанностей"}),`
`,n.jsx(e.p,{children:"Иногда хочется гарантировать, что наследник не забудет нужный метод:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`from abc import ABC, abstractmethod

class Storage(ABC):
    @abstractmethod
    def save(self, key, value):
        ...

    @abstractmethod
    def load(self, key):
        ...

class MemoryStorage(Storage):
    def __init__(self):
        self.data = {}

    def save(self, key, value):
        self.data[key] = value

s = MemoryStorage()
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"TypeError: Can't instantiate abstract class MemoryStorage without an implementation for abstract method 'load'"}),". Ошибка появляется сразу при создании, а не когда-нибудь потом при вызове ",n.jsx(e.code,{children:"load"}),". Многоточие ",n.jsx(e.code,{children:"..."})," это просто «здесь пусто», как ",n.jsx(e.code,{children:"pass"}),"."]}),`
`,n.jsx(e.h2,{children:"Композиция: «состоит из»"}),`
`,n.jsxs(e.p,{children:["Машина ",n.jsx(e.strong,{children:"не является"})," двигателем, у неё ",n.jsx(e.strong,{children:"есть"})," двигатель:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`class Engine:
    def __init__(self, power):
        self.power = power

    def start(self):
        return f"мотор {self.power} л.с. работает"

class Car:
    def __init__(self, model, engine):
        self.model = model
        self.engine = engine

    def start(self):
        return f"{self.model}: {self.engine.start()}"

car = Car("Нива", Engine(83))
print(car.start())
car.engine = Engine(150)
print(car.start())
`})}),`
`,n.jsxs(e.p,{children:["Двигатель заменили на ходу. С наследованием ",n.jsx(e.code,{children:"class Car(Engine)"})," так не выйдет."]}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Вопрос"}),n.jsx(e.th,{children:"Ответ"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:["«X ",n.jsx(e.strong,{children:"является"})," Y»? (админ это пользователь)"]}),n.jsx(e.td,{children:"наследование"})]}),n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:["«у X ",n.jsx(e.strong,{children:"есть"})," Y»? (у заказа есть товары)"]}),n.jsx(e.td,{children:"композиция"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Сомневаешься"}),n.jsx(e.td,{children:"композиция, её проще менять"})]})]})]}),`
`,n.jsx(e.h2,{children:"Чем опасно наследование от list и dict"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`class UniqueList(list):
    def append(self, item):
        if item not in self:
            super().append(item)

u = UniqueList()
u.append(1)
u.append(1)
print(u)
u.extend([1, 1])
u += [1]
print(u)
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"append"})," переопределили, а ",n.jsx(e.code,{children:"extend"}),", ",n.jsx(e.code,{children:"+="}),", ",n.jsx(e.code,{children:"insert"})," и запись по индексу работают по-старому, в обход проверки. Надёжнее класс, у которого список ",n.jsx(e.strong,{children:"внутри"}),", и наружу выставлены только нужные методы."]}),`
`,n.jsx(i,{tone:"ai",children:n.jsx(e.p,{children:"Когда ИИ приносит иерархию из четырёх классов, задай два вопроса. Какие методы реально переопределены? Есть ли у родителя больше одного наследника? Если переопределять нечего, а наследник один, иерархия ничего не даёт, и её можно попросить упростить."})}),`
`,n.jsx(e.h2,{children:"Своя ошибка это тоже наследование"}),`
`,n.jsxs(e.p,{children:["Ты уже писал ",n.jsx(e.code,{children:"class NotEnoughMoney(Exception)"}),". Теперь понятно, почему ",n.jsx(e.code,{children:"except"})," по родителю ловит и наследников, и почему порядок важен:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`class AppError(Exception):
    pass

class NetworkError(AppError):
    pass

def handle(error):
    try:
        raise error
    except NetworkError:
        return "повторить позже"
    except AppError:
        return "показать сообщение"

print(handle(NetworkError()))
print(handle(AppError()))
`})}),`
`,n.jsxs(e.p,{children:["Если поставить ",n.jsx(e.code,{children:"except AppError"})," первым, до ",n.jsx(e.code,{children:"NetworkError"})," дело не дойдёт никогда. То же с цепочкой ",n.jsx(e.code,{children:"isinstance"}),": сначала частное, потом общее."]}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Метод ищется с настоящего класса объекта вверх по родителям."}),`
`,n.jsxs(e.li,{children:["Свой ",n.jsx(e.code,{children:"__init__"})," в наследнике значит, что нужен ",n.jsx(e.code,{children:"super().__init__(...)"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"isinstance"})," учитывает родителей. Сначала проверяй наследника, потом родителя."]}),`
`,n.jsx(e.li,{children:"Опечатка в имени метода не переопределяет его, и ошибки при этом нет."}),`
`,n.jsx(e.li,{children:"«Является» это наследование, «есть» это композиция. Сомневаешься, бери композицию."}),`
`]})]})}function h(s={}){const{wrapper:e}={...c(),...s.components};return e?n.jsx(e,{...s,children:n.jsx(l,{...s})}):l(s)}function d(s,e){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}export{h as default};
