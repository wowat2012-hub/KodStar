(() => {
  const lessons = {
  "start": [
    [
      "Знакомство с Python и подготовка",
      "Что такое Python, где его применяют и как подготовить среду разработки.",
      0,
      "hW3mDG1KqDg"
    ],
    [
      "Установка Python и первая программа",
      "Установка инструментов и запуск первой программы print().",
      359,
      "hW3mDG1KqDg"
    ],
    [
      "Функция print(): вывод информации",
      "Отдельный урок о выводе текста, чисел и переменных в консоль.",
      0,
      "ki6mKMyiCWY"
    ],
    [
      "Ввод данных: input()",
      "Как получать ответы пользователя и использовать их в программе.",
      4560,
      "hW3mDG1KqDg"
    ]
  ],
  "data": [
    [
      "Переменные и присваивание",
      "Как сохранять значения в переменных и правильно давать им имена.",
      1015,
      "hW3mDG1KqDg"
    ],
    [
      "Числа и основные типы данных",
      "Разбираем int, float, строки и динамическую типизацию.",
      1342,
      "hW3mDG1KqDg"
    ],
    [
      "Строки и операции с ними",
      "Соединение строк, поиск, длина и базовые операции.",
      3650,
      "hW3mDG1KqDg"
    ],
    [
      "Преобразование и форматирование данных",
      "Преобразование типов, f-строки и работа с пользовательским вводом.",
      5067,
      "hW3mDG1KqDg"
    ]
  ],
  "logic": [
    [
      "Условие if",
      "Как заставить программу выполнять действие при выполнении условия.",
      13320,
      "hW3mDG1KqDg"
    ],
    [
      "Ветвление if / else / elif",
      "Несколько вариантов поведения программы и вложенные условия.",
      13667,
      "hW3mDG1KqDg"
    ],
    [
      "Цикл while",
      "Повторяем команды, пока условие остаётся истинным.",
      14952,
      "hW3mDG1KqDg"
    ],
    [
      "Цикл for и range()",
      "Перебираем последовательности и задаём количество повторений.",
      16680,
      "hW3mDG1KqDg"
    ]
  ],
  "functions": [
    [
      "Знакомство с функциями",
      "Зачем нужны функции и как создавать собственные блоки кода.",
      22767,
      "hW3mDG1KqDg"
    ],
    [
      "Параметры и аргументы",
      "Передаём функции данные и настраиваем её поведение.",
      23867,
      "hW3mDG1KqDg"
    ],
    [
      "Возвращаемое значение return",
      "Получаем результат работы функции и используем его дальше.",
      24057,
      "hW3mDG1KqDg"
    ]
  ],
  "practice": [
    [
      "Создаём мини-проект: логика программы",
      "Повторяем переменные, условия и циклы на практическом примере.",
      13320,
      "hW3mDG1KqDg"
    ],
    [
      "Практика: задачи с функциями",
      "Учимся разбивать программу на небольшие переиспользуемые части.",
      22767,
      "hW3mDG1KqDg"
    ],
    [
      "Большой курс: закрепление Python",
      "Продолжительный курс с примерами, практическими темами и заданиями.",
      0,
      "hW3mDG1KqDg"
    ]
  ]
}; 
  const grid = document.getElementById('video-grid');
  const tabs = [...document.querySelectorAll('.video-tab')];
  const openLink = document.getElementById('video-open-link');
  let activeCategory = 'start';
  function render(category) {
    activeCategory = category;
    const list = lessons[category] || [];
    grid.innerHTML = list.map((lesson, index) => {
      const [title, description, start, id] = lesson;
      const url = `https://www.youtube.com/watch?v=${id}&t=${start}s`;
      const thumb = `https://img.youtube.com/vi/${id}/mqdefault.jpg`;
      return `<article class="video-card">
        <a class="video-thumb" href="${url}" target="_blank" rel="noopener" aria-label="Открыть ${title} на YouTube">
          <img src="${thumb}" alt="" loading="lazy" onerror="this.style.display='none'">
          <span class="play-mark">▶</span>
        </a>
        <div class="video-info"><h3>${title}</h3><p>${description}</p><a href="${url}" target="_blank" rel="noopener">Смотреть урок ↗</a></div>
      </article>`;
    }).join('');
    if (list.length) openLink.href = `https://www.youtube.com/watch?v=${list[0][3]}&t=${list[0][2]}s`;
    tabs.forEach(tab => {
      const selected = tab.dataset.category === category;
      tab.classList.toggle('active', selected);
      tab.setAttribute('aria-selected', String(selected));
    });
  }
  tabs.forEach(tab => tab.addEventListener('click', () => render(tab.dataset.category)));
  render(activeCategory);
})();