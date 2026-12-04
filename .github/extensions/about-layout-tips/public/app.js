const ALL = 'Alla';
const state = { tips: [], done: new Set(), filter: ALL, layouts: [], favoriteLayout: null };

const tipsList = document.getElementById('tips');
const filtersEl = document.getElementById('filters');
const statusEl = document.getElementById('status');
const progressBar = document.getElementById('progress-bar');
const layoutsEl = document.getElementById('layouts');
const BAR_WIDTHS = [100, 94, 98, 86, 96, 90, 72, 97, 88, 93, 80, 95];

function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === 'className') node.className = value;
    else if (key === 'text') node.textContent = value;
    else node.setAttribute(key, value);
  }
  for (const child of children) if (child) node.append(child);
  return node;
}

function updateProgress(message) {
  const total = state.tips.length;
  const done = state.tips.filter((tip) => state.done.has(tip.id)).length;
  progressBar.style.width = total ? `${(done / total) * 100}%` : '0';
  statusEl.textContent = message ?? `${done} av ${total} tips klara`;
}

function renderFilters() {
  const categories = [ALL, ...new Set(state.tips.map((tip) => tip.category))];
  filtersEl.replaceChildren(
    ...categories.map((category) => {
      const count =
        category === ALL
          ? state.tips.length
          : state.tips.filter((tip) => tip.category === category).length;
      const button = el('button', {
        type: 'button',
        'aria-pressed': String(state.filter === category),
        text: `${category} (${count})`,
      });
      button.addEventListener('click', () => {
        state.filter = category;
        renderFilters();
        renderTips();
      });
      return button;
    }),
  );
}

function renderTip(tip, index) {
  const isDone = state.done.has(tip.id);
  const checkboxId = `done-${tip.id}`;
  const headingId = `title-${tip.id}`;

  const checkbox = el('input', { type: 'checkbox', id: checkboxId, 'aria-describedby': headingId });
  checkbox.checked = isDone;
  checkbox.addEventListener('change', () => toggleTip(tip.id, checkbox.checked, checkbox));

  const details = el('dl', {}, [
    el('dt', { text: 'Nu' }),
    el('dd', { text: tip.problem }),
    el('dt', { text: 'Förslag' }),
    el('dd', { text: tip.suggestion }),
  ]);

  return el('li', { className: `tip${isDone ? ' is-done' : ''}` }, [
    el('article', { 'aria-labelledby': headingId }, [
      el('div', { className: 'tip-head' }, [
        el('h3', { id: headingId, text: `${index + 1}. ${tip.title}` }),
        el('span', { className: 'badge', text: tip.category }),
        el('span', { className: `badge prio-${tip.priority}`, text: `Prioritet: ${tip.priority}` }),
        el('label', { className: 'done-toggle', for: checkboxId }, [checkbox, document.createTextNode('Klar')]),
      ]),
      tip.file ? el('p', { className: 'tip-file' }, [el('code', { text: tip.file })]) : null,
      details,
      tip.code ? el('pre', {}, [el('code', { text: tip.code })]) : null,
    ]),
  ]);
}

function renderTips() {
  const visible = state.tips
    .map((tip, index) => ({ tip, index }))
    .filter(({ tip }) => state.filter === ALL || tip.category === state.filter);
  tipsList.replaceChildren(...visible.map(({ tip, index }) => renderTip(tip, index)));
  updateProgress();
}

function bars(count, offset = 0) {
  return Array.from({ length: count }, (_, i) => {
    const bar = el('div', { className: 'bar' });
    bar.style.width = `${BAR_WIDTHS[(i + offset) % BAR_WIDTHS.length]}%`;
    return bar;
  });
}

function renderBlock(name, spec, isMobile) {
  const shrink = (n, max) => (isMobile ? Math.min(n, max) : n);
  const label = el('span', { className: 'blk-label', text: spec.label });
  let className = 'blk';
  let children = [label];

  switch (spec.kind) {
    case 'photo':
      className += ' blk-photo';
      children = [label, el('div', { className: 'silhouette' })];
      break;
    case 'lead':
      className += ' blk-lead';
      children.push(...bars(shrink(spec.lines, 3), 2));
      break;
    case 'card':
      className += ' blk-card';
      children = [el('div', { className: 'card-dot' }), label, ...bars(shrink(spec.lines, 3), 4)];
      break;
    case 'circles':
    case 'group':
      children.push(
        el('div', { className: 'dots' }, Array.from({ length: shrink(spec.count, 6) }, () => el('span', { className: 'dot' }))),
      );
      break;
    case 'chips':
      children.push(
        el('div', { className: 'dots' }, Array.from({ length: shrink(spec.count, 6) }, () => el('span', { className: 'chip' }))),
      );
      break;
    case 'timeline':
      children.push(
        el(
          'div',
          { className: 'steps' },
          spec.steps.map((year, i) =>
            el('div', { className: 'step' }, [el('span', { className: 'step-year', text: year }), ...bars(isMobile ? 1 : 2, i * 3)]),
          ),
        ),
      );
      break;
    default:
      if (spec.narrow) className += ' blk-narrow';
      children.push(...bars(shrink(spec.lines, 4)));
  }

  const block = el('div', { className }, children);
  block.style.gridArea = name;
  return block;
}

function renderMockup(layout, isMobile) {
  const grid = isMobile ? layout.mobile : layout.desktop;
  const mockGrid = el(
    'div',
    { className: 'mock-grid' },
    Object.entries(layout.areas).map(([name, spec]) => renderBlock(name, spec, isMobile)),
  );
  mockGrid.style.gridTemplateColumns = grid.columns;
  mockGrid.style.gridTemplateAreas = grid.template;

  return el('figure', { className: 'mockup' }, [
    el('div', { className: `device${isMobile ? ' is-mobile' : ''}`, role: 'img', 'aria-label': `${layout.name}, ${isMobile ? 'mobil' : 'desktop'}: ${grid.template}` }, [mockGrid]),
    el('figcaption', { text: isMobile ? 'Mobil' : 'Desktop' }),
  ]);
}

function renderLayouts() {
  layoutsEl.replaceChildren(
    ...state.layouts.map((layout) => {
      const isFavorite = state.favoriteLayout === layout.id;
      const headingId = `layout-${layout.id}`;
      const button = el('button', {
        type: 'button',
        id: `fav-${layout.id}`,
        className: 'fav-button',
        'aria-pressed': String(isFavorite),
        'aria-describedby': headingId,
        text: isFavorite ? '★ Favorit' : '☆ Välj som favorit',
      });
      button.addEventListener('click', () => chooseFavorite(isFavorite ? null : layout.id));

      return el('article', { className: `layout-card${isFavorite ? ' is-favorite' : ''}`, 'aria-labelledby': headingId }, [
        el('div', { className: 'layout-head' }, [el('h3', { id: headingId, text: layout.name }), button]),
        el('p', { className: 'layout-summary', text: layout.summary }),
        el('div', { className: 'mockups' }, [renderMockup(layout, false), renderMockup(layout, true)]),
        el('div', { className: 'layout-body' }, [
          el('div', {}, [el('h4', { text: 'Fördelar' }), el('ul', {}, layout.pros.map((text) => el('li', { text })))]),
          el('div', {}, [el('h4', { text: 'Nackdelar' }), el('ul', {}, layout.cons.map((text) => el('li', { text })))]),
        ]),
        el('details', { className: 'layout-css' }, [
          el('summary', { text: 'Visa CSS för Content' }),
          el('pre', {}, [el('code', { text: layout.css })]),
        ]),
      ]);
    }),
  );
}

async function chooseFavorite(layoutId) {
  const focusedId = document.activeElement?.id;
  try {
    const response = await fetch('api/favorite-layout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ layoutId }),
    });
    if (!response.ok) throw new Error((await response.json()).error ?? response.statusText);
    state.favoriteLayout = (await response.json()).favoriteLayout;
    renderLayouts();
    const chosen = state.layouts.find((layout) => layout.id === state.favoriteLayout);
    updateProgress(chosen ? `Favorit: ${chosen.name}` : 'Ingen favorit vald');
    if (focusedId) document.getElementById(focusedId)?.focus();
  } catch (error) {
    updateProgress(`Kunde inte spara favorit: ${error.message}`);
  }
}

async function toggleTip(tipId, done, checkbox) {
  try {
    const response = await fetch(`api/tips/${encodeURIComponent(tipId)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ done }),
    });
    if (!response.ok) throw new Error((await response.json()).error ?? response.statusText);
    const body = await response.json();
    state.done = new Set(body.done);
    renderTips();
    checkbox?.ownerDocument.getElementById(checkbox.id)?.focus();
  } catch (error) {
    checkbox.checked = !done;
    updateProgress(`Kunde inte spara: ${error.message}`);
  }
}

async function load() {
  try {
    const response = await fetch('api/state');
    if (!response.ok) throw new Error(response.statusText);
    const body = await response.json();
    state.tips = body.tips;
    state.done = new Set(body.done);
    state.layouts = body.layouts;
    state.favoriteLayout = body.favoriteLayout;
    renderLayouts();
    renderFilters();
    renderTips();
  } catch (error) {
    updateProgress(`Kunde inte ladda tipsen: ${error.message}`);
  }
}

const events = new EventSource('events');
events.addEventListener('state', (event) => {
  const focusedId = document.activeElement?.id;
  const data = JSON.parse(event.data);
  state.done = new Set(data.done);
  if (data.favoriteLayout !== state.favoriteLayout) {
    state.favoriteLayout = data.favoriteLayout;
    renderLayouts();
  }
  renderTips();
  if (focusedId) document.getElementById(focusedId)?.focus();
});

load();
