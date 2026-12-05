(() => {
  const questions = [
    { title: 'Насколько хорошо ты знаешь программирование?', answers: ['Пока совсем не знаю', 'Знаю основы', 'Уже умею писать программы'] },
    { title: 'Что тебе интереснее?', answers: ['Создавать игры', 'Разрабатывать сайты', 'Создавать приложения', 'Изучать Python'] },
    { title: 'Изучал ли ты Python?', answers: ['Нет', 'Немного', 'Да'] },
    { title: 'Сколько времени готов уделять обучению?', answers: ['До 30 минут', 'Около часа', 'Больше часа'] },
    { title: 'Какой уровень обучения тебе нужен?', answers: ['Начальный', 'Средний', 'Продвинутый'] }
  ];
  const form = document.getElementById('quiz-form');
  const holder = document.getElementById('quiz-questions');
  const back = document.getElementById('quiz-back');
  const next = document.getElementById('quiz-next');
  const submit = document.getElementById('quiz-submit');
  const result = document.getElementById('quiz-result');
  const stepLabel = document.getElementById('quiz-step-label');
  const progress = document.getElementById('quiz-progress-bar');
  let step = 0;
  const answers = Array(questions.length).fill(null);

  function draw() {
    const q = questions[step];
    stepLabel.textContent = `ВОПРОС ${String(step + 1).padStart(2, '0')} / 05`;
    progress.style.width = `${(step + 1) * 20}%`;
    holder.innerHTML = `<fieldset style="border:0;padding:0;margin:0"><legend class="question-title">${q.title}</legend><div class="answer-list">${q.answers.map((answer, i) => `<label class="answer-option ${answers[step] === i ? 'selected' : ''}"><input type="radio" name="q${step}" value="${i}" ${answers[step] === i ? 'checked' : ''}><span>${answer}</span></label>`).join('')}</div></fieldset>`;
    holder.querySelectorAll('input').forEach(input => input.addEventListener('change', () => {
      answers[step] = Number(input.value);
      holder.querySelectorAll('.answer-option').forEach((el, i) => el.classList.toggle('selected', i === answers[step]));
    }));
    back.disabled = step === 0;
    next.hidden = step === questions.length - 1;
    submit.hidden = step !== questions.length - 1;
  }
  back.addEventListener('click', () => { if (step > 0) { step--; draw(); } });
  next.addEventListener('click', () => {
    if (answers[step] === null) { alert('Выбери один из вариантов ответа.'); return; }
    if (step < questions.length - 1) { step++; draw(); }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (answers.some(answer => answer === null)) { alert('Ответь, пожалуйста, на все вопросы.'); return; }
    const knowledge = answers[0];
    const python = answers[2];
    const requested = answers[4];
    let level = 'Начальный';
    if (knowledge === 2 && python === 2) level = 'Продвинутый';
    else if ((knowledge === 1 || python === 1) && requested !== 0) level = 'Средний';
    const interest = ['Создание игр', 'Разработка сайтов', 'Создание приложений', 'Изучение Python'][answers[1]];
    let recommendation = 'Начало работы с Python';
    if (interest === 'Создание игр') recommendation = 'Практика и создание игр';
    else if (interest === 'Разработка сайтов') recommendation = 'Основы Python, затем веб-разработка';
    else if (interest === 'Создание приложений') recommendation = 'Переменные, функции и мини-приложения';
    else if (level === 'Продвинутый') recommendation = 'Функции и практические проекты';
    const payload = { answers: questions.map((q, i) => ({ question: q.title, answer: q.answers[answers[i]] })), level, recommendation, interest, createdAt: new Date().toISOString() };
    try { sessionStorage.setItem('kodstartQuizResult', JSON.stringify(payload)); } catch (_) {}
    holder.hidden = true; form.querySelector('.quiz-controls').hidden = true;
    result.hidden = false;
    result.innerHTML = `<span class="result-label">ТВОЙ РЕЗУЛЬТАТ</span><h3>${level} уровень</h3><p>Тебе интересно направление: <strong>${interest}</strong>.</p><p>Рекомендуем начать с раздела: <strong>${recommendation}</strong>.</p><p>Ответы сохранены в этой вкладке и готовы для будущей интеграции. Отправка в Telegram пока не подключена.</p><button type="button" class="btn btn-ghost" id="quiz-restart">Пройти ещё раз ↻</button>`;
    result.querySelector('#quiz-restart').addEventListener('click', () => {
      answers.fill(null); step = 0; holder.hidden = false; form.querySelector('.quiz-controls').hidden = false; result.hidden = true; draw();
    });
    // Endpoint reserved for future backend. No false success message is shown.
    window.kodStartQuizPayload = payload;
  });
  draw();
})();