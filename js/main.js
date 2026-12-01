(function () {
  'use strict';

  const grid = document.getElementById('toolsGrid');
  const toast = document.getElementById('toast');
  const loadMoreBtn = document.getElementById('loadMoreBtn');

  if (!grid) return;

  const tools = Array.isArray(window.TOOLS) ? window.TOOLS : [];

  // ---------- Утилиты ----------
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

  // ---------- Рендер карточки ----------
  function cardHTML(tool, index) {
    // Задержка «дыхания» для визуального разнообразия
    const delay = ((index * 0.7) % 6).toFixed(2) + 's';
    return `
      <article class="tool-card"
               data-id="${escapeHtml(tool.id)}"
               style="--float-delay:${delay}"
               role="link"
               tabindex="0"
               aria-label="${escapeHtml(tool.title)}">
        <div class="tool-icon" aria-hidden="true">${escapeHtml(tool.icon || '🔧')}</div>
        <h3>${escapeHtml(tool.title)}</h3>
        <p>${escapeHtml(tool.description)}</p>
        <span class="tool-arrow" aria-hidden="true">→</span>
      </article>
    `;
  }

  function render(list) {
    grid.innerHTML = list.map(cardHTML).join('');
  }

  // ---------- Навигация по карточке ----------
  function openTool(card) {
    const id = card.dataset.id;
    const tool = tools.find(t => t.id === id);
    if (!tool || !tool.url) {
      showToast('Инструмент недоступен');
      return;
    }
    window.location.href = tool.url;
  }

  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.tool-card');
    if (card) openTool(card);
  });

  grid.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.tool-card');
    if (card) {
      e.preventDefault();
      openTool(card);
    }
  });

  // ---------- Показ ещё (демо) ----------
  let expanded = false;
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      expanded = !expanded;
      showToast(expanded
        ? 'Скоро здесь появятся новые инструменты'
        : 'Показаны все доступные инструменты');
    });
  }

  // ---------- Инициализация ----------
  render(tools);

  // Приветственный тост (один раз за сессию)
  if (!sessionStorage.getItem('toolbox_hello')) {
    sessionStorage.setItem('toolbox_hello', '1');
    setTimeout(() => showToast('Добро пожаловать в Toolbox'), 600);
  }
})();
