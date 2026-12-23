import{j as n}from"./motion-BrjxoMnS.js";import{u as i}from"./index-B4eiCdmB.js";import"./react-5HMLp46k.js";function d(s){const e={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i(),...s.components},{AiBug:c,Note:r}=e;return c||l("AiBug"),r||l("Note"),n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:["До сих пор данные жили отдельно, а функции отдельно: словарь ",n.jsx(e.code,{children:"account"})," здесь, функция ",n.jsx(e.code,{children:"withdraw(account, amount)"})," там. ",n.jsx(e.strong,{children:"Класс"})," складывает их вместе: описывает, какие данные есть у вещи и что с ней можно делать. Claude пишет классы почти в каждом проекте, поэтому читать их нужно свободно."]}),`
`,n.jsx(e.h2,{children:"Зачем нужен класс"}),`
`,n.jsx(e.p,{children:"Счёт на словаре:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`account = {"owner": "Аня", "balance": 100}

def withdraw(account, amount):
    if amount > account["balance"]:
        raise ValueError("недостаточно денег")
    account["balance"] -= amount

withdraw(account, 30)
print(account["balance"])

account["balnce"] = 5000   # опечатка, и никто не возразил
print(account)
`})}),`
`,n.jsx(e.p,{children:"Словарь не знает, какие ключи в нём должны быть, а функция лежит где-то отдельно. Тот же счёт классом:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def withdraw(self, amount):
        if amount > self.balance:
            raise ValueError("недостаточно денег")
        self.balance -= amount

acc = Account("Аня", 100)
acc.withdraw(30)
print(acc.owner, acc.balance)
`})}),`
`,n.jsx(e.p,{children:"Разбор по словам:"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Слово"}),n.jsx(e.th,{children:"Что значит"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"class Account:"})}),n.jsx(e.td,{children:"чертёж: как устроен любой счёт"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:'Account("Аня", 100)'})}),n.jsxs(e.td,{children:["создание ",n.jsx(e.strong,{children:"объекта"})," (экземпляра) по чертежу"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"__init__"})}),n.jsx(e.td,{children:"метод, который Python сам вызывает при создании объекта"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"self"})}),n.jsx(e.td,{children:"тот объект, с которым сейчас работают"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"self.balance"})}),n.jsxs(e.td,{children:[n.jsx(e.strong,{children:"атрибут"}),": данные внутри объекта"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"withdraw"})}),n.jsxs(e.td,{children:[n.jsx(e.strong,{children:"метод"}),": функция внутри класса"]})]})]})]}),`
`,n.jsxs(e.p,{children:["Имена классов пишут с большой буквы и без подчёркиваний: ",n.jsx(e.code,{children:"BankAccount"}),", ",n.jsx(e.code,{children:"TodoList"}),"."]}),`
`,n.jsx(e.h2,{children:"Что такое self"}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"self"})," это не магия, а обычный первый параметр. Вызовы ",n.jsx(e.code,{children:"rex.bark()"})," и ",n.jsx(e.code,{children:"Dog.bark(rex)"})," делают одно и то же:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`class Dog:
    def __init__(self, name):
        self.name = name

    def bark(self):
        print(f"{self.name}: гав")

rex = Dog("Рекс")
bob = Dog("Боб")

rex.bark()
Dog.bark(rex)
bob.bark()
`})}),`
`,n.jsxs(e.p,{children:["Когда ты пишешь ",n.jsx(e.code,{children:"rex.bark()"}),", Python превращает это в ",n.jsx(e.code,{children:"Dog.bark(rex)"}),": объект слева от точки становится ",n.jsx(e.code,{children:"self"}),". Поэтому один метод работает с разными объектами. Нажми «По шагам» и посмотри, на что указывает ",n.jsx(e.code,{children:"self"})," в каждом вызове."]}),`
`,n.jsxs(e.p,{children:["Отсюда самая частая ошибка новичка. Забыли ",n.jsx(e.code,{children:"self"})," в параметрах:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`class Dog:
    def bark():
        print("гав")

Dog().bark()
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"takes 0 positional arguments but 1 was given"}),". Скобки пустые, а аргумент «один»: это и есть объект, который Python подставил сам. Увидел такое сообщение, ищи метод без ",n.jsx(e.code,{children:"self"}),"."]}),`
`,n.jsx(e.h2,{children:"self.x и просто x"}),`
`,n.jsxs(e.p,{children:["Внутри метода ",n.jsx(e.code,{children:"name"})," это обычная локальная переменная, она исчезнет в конце вызова. ",n.jsx(e.code,{children:"self.name"})," останется в объекте."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run error",children:`class User:
    def __init__(self, name):
        name = name.strip()

user = User("  Аня ")
print(user.name)
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"AttributeError: 'User' object has no attribute 'name'"}),". В ",n.jsx(e.code,{children:"__init__"})," присвоили локальную переменную, а в объект ничего не положили. Должно быть ",n.jsx(e.code,{children:"self.name = name.strip()"}),"."]}),`
`,n.jsx(e.h2,{children:"Объект передаётся по ссылке"}),`
`,n.jsx(e.p,{children:"Как и список, объект не копируется при присваивании и при передаче в функцию:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`class Counter:
    def __init__(self):
        self.value = 0

    def add(self):
        self.value += 1

a = Counter()
b = a
c = Counter()

b.add()
b.add()
print(a.value, b.value, c.value)
print(a is b, a is c)
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"a"})," и ",n.jsx(e.code,{children:"b"})," это два имени одного объекта. ",n.jsx(e.code,{children:"c"})," создан отдельным вызовом ",n.jsx(e.code,{children:"Counter()"}),", поэтому живёт сам по себе."]}),`
`,n.jsx(e.h2,{children:"Атрибут класса и атрибут объекта"}),`
`,n.jsxs(e.p,{children:["Переменная, записанная прямо в теле класса, ",n.jsx(e.strong,{children:"одна на всех"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`class Player:
    max_hp = 100          # атрибут класса, общий

    def __init__(self, name):
        self.name = name  # атрибут объекта, свой у каждого
        self.hp = Player.max_hp

p = Player("Аня")
q = Player("Борис")
p.hp -= 40
print(p.hp, q.hp, p.max_hp, q.max_hp)
`})}),`
`,n.jsx(e.p,{children:"Для констант это удобно. Для списков и словарей это ловушка:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`class Team:
    members = []          # один список на ВСЕ команды

    def add(self, name):
        self.members.append(name)

red = Team()
blue = Team()
red.add("Аня")
print(blue.members)
`})}),`
`,n.jsxs(e.p,{children:["Аню добавили к красным, а она появилась и у синих. Список создан один раз, когда Python читал класс. Правильно создавать его в ",n.jsx(e.code,{children:"__init__"}),": ",n.jsx(e.code,{children:"self.members = []"}),"."]}),`
`,n.jsx(r,{tone:"ai",children:n.jsxs(e.p,{children:["Это родственник изменяемого аргумента по умолчанию из модуля «Функции». Проверяя класс от ИИ, первым делом смотри на строки между ",n.jsx(e.code,{children:"class X:"})," и первым ",n.jsx(e.code,{children:"def"}),". Если там ",n.jsx(e.code,{children:"[]"}),", ",n.jsx(e.code,{children:"{}"})," или ",n.jsx(e.code,{children:"set()"}),", почти наверняка это баг: в тесте с одним объектом он не виден, а с двумя данные смешаются."]})}),`
`,n.jsx(c,{task:"bug-shared-cart"}),`
`,n.jsx(e.h2,{children:"Договорённость про подчёркивание"}),`
`,n.jsxs(e.p,{children:["Имя с ",n.jsx(e.code,{children:"_"})," в начале значит «внутреннее, снаружи не трогай». Python этого не запрещает, это знак для людей:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`class Wallet:
    def __init__(self):
        self._money = 0

    def put(self, amount):
        if amount <= 0:
            raise ValueError("сумма должна быть положительной")
        self._money += amount

w = Wallet()
w.put(50)
print(w._money)   # сработает, но так не делают
`})}),`
`,n.jsxs(e.p,{children:["Смысл в том, что ",n.jsx(e.code,{children:"put"})," проверяет сумму, а запись ",n.jsx(e.code,{children:"w._money = -100"})," проверку обходит."]}),`
`,n.jsx(e.h2,{children:"@property: вычисляемый атрибут"}),`
`,n.jsx(e.p,{children:"Метод, который читается как атрибут, без скобок:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`class Rect:
    def __init__(self, w, h):
        self.w = w
        self.h = h

    @property
    def area(self):
        return self.w * self.h

r = Rect(3, 4)
print(r.area)
r.w = 10
print(r.area)
`})}),`
`,n.jsxs(e.p,{children:["Площадь не хранится, а считается при каждом обращении, поэтому не может устареть. Если бы в ",n.jsx(e.code,{children:"__init__"})," стояло ",n.jsx(e.code,{children:"self.area = w * h"}),", после ",n.jsx(e.code,{children:"r.w = 10"})," площадь осталась бы старой."]}),`
`,n.jsxs(e.p,{children:["Свойству можно добавить ",n.jsx(e.strong,{children:"setter"}),", который проверит значение при записи:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`class Product:
    def __init__(self, price):
        self.price = price      # уже проходит через setter

    @property
    def price(self):
        return self._price

    @price.setter
    def price(self, value):
        if value < 0:
            raise ValueError("цена не может быть отрицательной")
        self._price = value

p = Product(100)
p.price = 80
print(p.price)
try:
    p.price = -5
except ValueError as e:
    print("ошибка:", e)
`})}),`
`,n.jsxs(e.p,{children:["Обрати внимание: само значение лежит в ",n.jsx(e.code,{children:"_price"}),". Если в setter написать ",n.jsx(e.code,{children:"self.price = value"}),", он вызовет сам себя, и получится ",n.jsx(e.code,{children:"RecursionError"}),"."]}),`
`,n.jsx(e.h2,{children:"@classmethod и @staticmethod"}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"@classmethod"})," получает не объект, а класс (",n.jsx(e.code,{children:"cls"}),"). Чаще всего это запасной способ создать объект:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-python","data-meta":"run",children:`class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    @classmethod
    def from_string(cls, text):
        x, y = text.split(",")
        return cls(int(x), int(y))

    @staticmethod
    def is_valid(text):
        return text.count(",") == 1

print(Point.is_valid("3,4"))
p = Point.from_string("3,4")
print(p.x, p.y)
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"@staticmethod"})," не получает ни объекта, ни класса. Это обычная функция, которую положили в класс, потому что она относится к теме."]}),`
`,n.jsx(e.h2,{children:"Когда класс не нужен"}),`
`,n.jsxs(e.p,{children:["Класс полезен, когда есть ",n.jsx(e.strong,{children:"данные, которые меняются, и правила, как их менять"}),". Если в классе только ",n.jsx(e.code,{children:"__init__"})," и один метод, скорее всего, хватило бы функции."]}),`
`,n.jsx(r,{tone:"ai",children:n.jsxs(e.p,{children:["ИИ любит обернуть простую задачу в ",n.jsx(e.code,{children:"DataProcessorManager"})," с одним методом ",n.jsx(e.code,{children:"process"}),". Это не баг, но лишний код, который тебе потом читать. Смело проси: «перепиши обычной функцией»."]})}),`
`,n.jsx(e.h2,{children:"Итог"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"class"})," это чертёж, ",n.jsx(e.code,{children:"Account(...)"})," создаёт объект, ",n.jsx(e.code,{children:"__init__"})," заполняет его."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"obj.method()"})," это ",n.jsx(e.code,{children:"Class.method(obj)"}),". Забытый ",n.jsx(e.code,{children:"self"})," даёт «takes 0 positional arguments but 1 was given»."]}),`
`,n.jsxs(e.li,{children:["Данные объекта всегда через ",n.jsx(e.code,{children:"self."}),". Просто ",n.jsx(e.code,{children:"x = ..."})," внутри метода исчезнет."]}),`
`,n.jsxs(e.li,{children:["Изменяемые значения создавай в ",n.jsx(e.code,{children:"__init__"}),", а не в теле класса."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"@property"})," для вычисляемых значений и проверок, ",n.jsx(e.code,{children:"@classmethod"})," для запасных конструкторов."]}),`
`]})]})}function h(s={}){const{wrapper:e}={...i(),...s.components};return e?n.jsx(e,{...s,children:n.jsx(d,{...s})}):d(s)}function l(s,e){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}export{h as default};
