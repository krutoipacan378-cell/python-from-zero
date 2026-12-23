# Python с нуля

Сайт: https://krutoipacan378-cell.github.io/python-from-zero/

Учебный сайт: Python в браузере (Pyodide в Web Worker), уроки в MDX, задачи с тестами в YAML, прогресс в IndexedDB.

```
npm install        # заодно копирует Pyodide в public/pyodide
npm run dev        # http://localhost:5173
npm run verify     # прогон всего контента в настоящем Python
npm run build
```

## Как добавить урок

Создай папку `content/modules/<NN-модуль>/<NN-урок>/` с двумя файлами.

**`lesson.mdx`**: теория. Блок ` ```python run ` превращается в запускаемый пример. Если пример должен упасть, пиши ` ```python run error `. Без `run` код просто подсвечивается. Заметки:

```mdx
<Note>обычная заметка</Note>
<Note tone="ai">блок «Ревью ИИ-кода»</Note>
<Note tone="warn">осторожно</Note>
```

**`tasks.yaml`**: метаданные, задачи и квиз. Образец: `content/modules/02-basics/07-for-loops/tasks.yaml`. Виды задач:

| kind | поля |
|---|---|
| `code` | `prompt`, `starter`, `solution`, `hints` (ровно 3), `tests`, `wrong` (неверные решения, которые обязаны падать) |
| `predict` | `code`, `output`, `explanation` |
| `findbug` | `prompt`, `code`, `bugLines`, `alsoOk`, `explanation`, `solution`, `hints`, `tests` |

Тест содержит `name` и хотя бы одно из полей `output` или `code`:

```yaml
- name: пустая строка
  hidden: true          # скрытый тест
  stdin: [""]           # строки для input()
  output: "0"           # ожидаемый вывод (пробелы в конце строк не важны)
  code: |               # или/и проверки после запуска решения
    expect_eq(total([1, 2]), 3, "total([1, 2])")
    assert "max(" not in SOURCE, "без max()"
  explain: что показать, если тест упал
```

В `code` доступны все имена из решения, а также `expect_eq(got, expected, what)`, `OUTPUT` (весь вывод), `SOURCE` (код решения) и `printed()`.

После правок запусти `npm run verify`. Он проверяет, что эталон проходит все тесты, каждое `wrong` и каждый код с багом падают, ответы «предскажи вывод» совпадают с реальным выводом, а примеры из MDX не падают.
