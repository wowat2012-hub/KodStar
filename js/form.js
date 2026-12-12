(() => {
  const form = document.getElementById('lead-form');
  const status = document.getElementById('lead-status');
  const button = document.getElementById('lead-submit');
  const endpoint = 'https://kodstar-telegram.wowat2012.workers.dev/api/lead';
  function show(message, kind) {
    status.textContent = message;
    status.className = `form-status ${kind || ''}`;
  }
  function validContact(value) {
    const v = value.trim();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || /^@?[A-Za-z0-9_]{5,32}$/.test(v) || /^\+?[0-9()\-\s]{7,20}$/.test(v);
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    data.name = (data.name || '').trim();
    data.contact = (data.contact || '').trim();
    data.message = (data.message || '').trim();
    if (data.name.length < 2) return show('Укажи имя (не менее 2 символов).', 'error');
    if (!validContact(data.contact)) return show('Проверь контакт: укажи корректный email, Telegram @username или телефон.', 'error');
    if (!data.topic) return show('Выбери интересующую тему.', 'error');
    button.disabled = true;
    button.textContent = 'Отправляем…';
    show('Проверяем доступность отправки…', '');
    try {
      const response = await fetch(endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, createdAt: new Date().toISOString() })
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 503 || response.status === 404) throw new Error('Серверная отправка пока не настроена. Заявка не отправлена. Попробуй позже или свяжись с администратором проекта.');
        throw new Error(body.error || 'Не удалось отправить заявку. Попробуй позже.');
      }
      show('Заявка успешно отправлена. Спасибо!', 'success');
      form.reset();
    } catch (error) {
      show(error.message || 'Не удалось связаться с сервером. Заявка не отправлена.', 'error');
    } finally {
      button.disabled = false;
      button.innerHTML = 'Отправить заявку <span>↗</span>';
    }
  });
})();
