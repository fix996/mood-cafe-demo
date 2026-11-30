const mobileMenu = document.querySelector('.mobile-menu');
mobileMenu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { mobileMenu.open = false; }));

const featuredGrid = document.querySelector('#featured-grid');
if (featuredGrid && typeof MOOD_MENU !== 'undefined') {
  const featured = [
    ['cafe', 'Café capuchino', 'Cafe-capuchino-cutout.webp', 'Café de especialidad'],
    ['pan', 'Baguetín Mood', 'Baguette-Mood-cutout.webp', 'Un favorito salado'],
    ['dulces', 'Con crema texturizada y frutos del bosque', 'Croissant-frutosrojos-cutout.webp', 'Croissant dulce'],
  ];
  const money = value => typeof value === 'number' ? new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(value) : value;
  featured.forEach(([categoryId, name, imageName, eyebrow]) => {
    const category = MOOD_MENU.categories.find(item => item.id === categoryId);
    const product = category?.subs.flatMap(sub => sub.items).find(item => item.n === name);
    if (!product) return;
    const card = document.createElement('article');
    card.className = 'featured-card';
    const image = document.createElement('img');
    image.src = `assets/${imageName}`;
    image.alt = `${product.n}, recorte editado de la foto de Mood`;
    image.loading = 'lazy';
    image.decoding = 'async';
    const copy = document.createElement('div');
    copy.className = 'featured-copy';
    const label = document.createElement('p');
    label.className = 'section-kicker';
    label.textContent = eyebrow;
    const heading = document.createElement('h3');
    heading.textContent = product.n;
    const price = document.createElement('p');
    price.className = 'featured-price';
    price.textContent = product.s ? `Desde ${money(product.s[0][1])}` : money(product.p);
    const description = document.createElement('p');
    description.textContent = product.d || 'Descubrilo en la selección.';
    copy.append(label, heading, price, description);
    card.append(image, copy);
    featuredGrid.append(card);
  });
}
