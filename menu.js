const categories = MOOD_MENU.categories;
const tabs = document.querySelector('#category-tabs');
const results = document.querySelector('#menu-results');
const search = document.querySelector('#menu-search');
const clear = document.querySelector('#clear-search');
const empty = document.querySelector('#empty-state');
const dialog = document.querySelector('#product-dialog');
const photos = new Set(['Baguette-Mood', 'Brunch-Saludable', 'Cafe-capuchino', 'Cookie-redvelvet', 'Croissant-frutosrojos', 'Limonada-frutos-rojos']);
const money = value => typeof value === 'number' ? new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(value) : value;
const normalize = value => (value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const initial = new URLSearchParams(location.search).get('categoria');
let active = categories.some(category => category.id === initial) ? initial : 'cafe';
let lastFocus;

function priceText(product) {
  if (product.s?.length) return `Desde ${money(product.s[0][1])}`;
  return product.p ? money(product.p) : 'Consultar';
}

function openProduct(product, section, category, trigger) {
  lastFocus = trigger;
  document.querySelector('#dialog-section').textContent = `${category.label} / ${section.t}`;
  document.querySelector('#dialog-title').textContent = product.n;
  const description = document.querySelector('#dialog-description');
  description.textContent = product.d || 'Consultá en el local por los detalles de esta opción.';
  const imageWrap = document.querySelector('#dialog-image-wrap');
  const photoName = product.ph?.replace(/\.png$/i, '');
  imageWrap.hidden = !photos.has(photoName);
  if (!imageWrap.hidden) {
    const image = document.querySelector('#dialog-image');
    image.src = `assets/${photoName}.webp`;
    image.alt = `${product.n}, foto publicada en la carta de Mood`;
  }
  const prices = document.querySelector('#dialog-prices');
  prices.replaceChildren();
  if (product.s?.length) {
    product.s.forEach(([size, price]) => {
      const row = document.createElement('div');
      const label = document.createElement('span');
      label.textContent = `Tamaño ${size}`;
      const value = document.createElement('strong');
      value.textContent = money(price);
      row.append(label, value);
      prices.append(row);
    });
  } else {
    const value = document.createElement('strong');
    value.textContent = priceText(product);
    prices.append(value);
  }
  dialog.showModal();
}

function productCard(product, section, category) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'product-card';
  const text = document.createElement('span');
  text.className = 'product-text';
  const name = document.createElement('strong');
  name.textContent = product.n;
  text.append(name);
  if (product.d) {
    const description = document.createElement('span');
    description.className = 'product-description';
    description.textContent = product.d;
    text.append(description);
  }
  const price = document.createElement('span');
  price.className = 'product-price';
  price.textContent = priceText(product);
  button.append(text, price);
  button.addEventListener('click', () => openProduct(product, section, category, button));
  return button;
}

function renderTabs() {
  tabs.replaceChildren();
  categories.forEach(category => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'category-tab';
    button.textContent = category.label;
    button.dataset.category = category.id;
    button.style.setProperty('--tab-color', category.bg);
    button.setAttribute('aria-pressed', String(category.id === active && !search.value.trim()));
    button.addEventListener('click', () => {
      active = category.id;
      search.value = '';
      history.replaceState(null, '', `?categoria=${encodeURIComponent(active)}`);
      render();
    });
    tabs.append(button);
  });
}

function render() {
  const query = normalize(search.value.trim());
  const selected = query ? categories : categories.filter(category => category.id === active);
  document.querySelector('#result-title').textContent = query ? 'Resultados de búsqueda' : selected[0].label;
  clear.hidden = !query;
  results.replaceChildren();
  let count = 0;
  selected.forEach(category => {
    category.subs.forEach(section => {
      const products = section.items.filter(product => !query || normalize(`${product.n} ${product.d} ${section.t} ${category.label}`).includes(query));
      if (!products.length) return;
      count += products.length;
      const group = document.createElement('section');
      group.className = 'menu-group';
      const header = document.createElement('div');
      header.className = 'menu-group-heading';
      const title = document.createElement('h3');
      title.textContent = section.t;
      const subtitle = document.createElement('span');
      subtitle.textContent = query ? category.label : section.note || '';
      header.append(title, subtitle);
      const grid = document.createElement('div');
      grid.className = 'product-grid';
      products.forEach(product => grid.append(productCard(product, section, category)));
      group.append(header, grid);
      results.append(group);
    });
  });
  document.querySelector('#result-count').textContent = `${count} ${count === 1 ? 'opción' : 'opciones'}`;
  empty.hidden = count !== 0;
  renderTabs();
}

search.addEventListener('input', render);
clear.addEventListener('click', () => { search.value = ''; search.focus(); render(); });
document.querySelector('#reset-search').addEventListener('click', () => {
  search.value = '';
  active = 'cafe';
  history.replaceState(null, '', '?categoria=cafe');
  render();
  document.querySelector('.category-tab').focus();
});
document.querySelector('#dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => lastFocus?.focus());
render();
