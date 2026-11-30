const selection = MOOD_MENU.categories.flatMap(category =>
  category.subs.flatMap(section => section.items.map(product => ({ category, section, product })))
);
const grid = document.querySelector('#menu-results');
const dialog = document.querySelector('#product-dialog');
const money = value => typeof value === 'number'
  ? new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(value)
  : value;
let lastFocus;

function photoPath(product) {
  return `assets/${product.ph.replace(/\.png$/i, '-cutout.webp')}`;
}

function priceText(product) {
  return product.s?.length ? `Desde ${money(product.s[0][1])}` : product.p ? money(product.p) : 'Consultar';
}

function descriptionText(category, product) {
  if (product.d) return product.d;
  return category.id === 'frias'
    ? 'Limonada especial de frutos rojos y del bosque.'
    : 'Croissant dulce con crema texturizada y frutos del bosque.';
}

function openProduct(category, section, product, trigger) {
  lastFocus = trigger;
  const image = document.querySelector('#dialog-image');
  image.src = photoPath(product);
  image.alt = `${product.n}, recorte editado de la foto publicada por Mood`;
  document.querySelector('#dialog-section').textContent = category.label.toLowerCase() === section.t.toLowerCase()
    ? category.label
    : `${category.label} · ${section.t}`;
  document.querySelector('#dialog-title').textContent = product.n;
  document.querySelector('#dialog-description').textContent = descriptionText(category, product);
  const prices = document.querySelector('#dialog-prices');
  prices.replaceChildren();
  if (product.s?.length) {
    product.s.forEach(([size, price]) => {
      const row = document.createElement('div');
      const label = document.createElement('span');
      const value = document.createElement('strong');
      label.textContent = `Tamaño ${size}`;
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

selection.forEach(({ category, section, product }, index) => {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'product-card';
  card.id = category.id;
  card.setAttribute('aria-label', `Ver detalle de ${product.n}, ${category.label}`);

  const top = document.createElement('span');
  top.className = 'product-top';
  const label = document.createElement('span');
  label.className = 'product-eyebrow';
  label.textContent = category.label.toLowerCase() === section.t.toLowerCase()
    ? category.label
    : `${category.label} · ${section.t}`;
  const name = document.createElement('strong');
  name.className = 'product-name';
  name.textContent = product.n;
  const description = document.createElement('span');
  description.className = 'product-description';
  description.textContent = descriptionText(category, product);
  top.append(label, name, description);

  const imageWrap = document.createElement('span');
  imageWrap.className = 'product-image-wrap';
  const image = document.createElement('img');
  image.src = photoPath(product);
  image.alt = `${product.n}, recorte editado de la foto publicada por Mood`;
  image.loading = index === 0 ? 'eager' : 'lazy';
  image.decoding = 'async';
  imageWrap.append(image);

  const footer = document.createElement('span');
  footer.className = 'product-footer';
  const price = document.createElement('span');
  price.className = 'product-price';
  price.textContent = priceText(product);
  const more = document.createElement('span');
  more.className = 'product-more';
  more.textContent = 'Ver detalle';
  footer.append(price, more);
  card.append(top, imageWrap, footer);
  card.addEventListener('click', () => openProduct(category, section, product, card));
  grid.append(card);
});

document.querySelector('#dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => lastFocus?.focus());
if (location.hash) {
  requestAnimationFrame(() => document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView());
}
