const menu = document.querySelector('.mobile-menu');

menu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menu.open = false;
  });
});

document.querySelector('#demo-contact')?.addEventListener('click', () => {
  const note = document.querySelector('.contact-note');
  if (note) {
    note.textContent = 'Esta es una demo: el contacto real se agrega cuando Mood lo apruebe.';
    note.setAttribute('role', 'status');
  }
});
