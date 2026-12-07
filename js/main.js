(function () {
  'use strict';

  const grid = document.getElementById('toolsGrid');
  const toast = document.getElementById('toast');

  if (!grid) return;

  const tools = Array.isArray(window.TOOLS) ? window.TOOLS : [];

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  function cardHTML(tool, index) {
    const delay = ((index * 0.7) % 6).toFixed(2) + 's';
    
    // Формируем стиль фона
    let bgStyle = '';
    if (tool.image) {
      bgStyle = `background-image: url('${escapeHtml(tool.image)}');`;
    } else {
      bgStyle = `background: linear-gradient(135deg, var(--c-mid), var(--c-deep));`;
    }

    // Собираем HTML по кусочкам, чтобы избежать проблем с переносами
    return '<article class="tool-card" ' +
      `data-id="${escapeHtml(tool.id)}" ` +
      `style="${bgStyle} --float-delay:${delay}" ` +
      'role="link" tabindex="0" ' +
      `aria-label="${escapeHtml(tool.title)}">` +
      
      '<div class="tool-content">' +
        `<h3>${escapeHtml(tool.title)}</h3>` +
        `<p>${escapeHtml(tool.description)}</p>` +
        '<span class="tool-arrow" aria-hidden="true">→</span>' +
      '</div>' +
    '</article>';
  }

  function render(list) {
    grid.innerHTML = list.map(cardHTML).join('');
  }

  function openTool(card) {
    const id = card.dataset.id;
    const tool = tools.find(t => t.id === id);
    
    if (!tool || !tool.url) {
      showToast('Инструмент в разработке');
      return;
    }
    
    window.location.href = tool.url;
  }

  // Обработка кликов
  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.tool-card');
    if (card) {
      openTool(card);
    }
  });

  // Обработка клавиатуры (Enter и Space)
  grid.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.tool-card');
    if (card) {
      e.preventDefault();
      openTool(card);
    }
  });

  // Запуск
  render(tools);

  // Приветствие
  if (!sessionStorage.getItem('toolbox_hello')) {
    sessionStorage.setItem('toolbox_hello', '1');
    setTimeout(() => showToast('Добро пожаловать в Toolbox'), 600);
  }
})();
