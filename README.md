# Mood — propuesta web privada

Propuesta conceptual no oficial para Mood, cafetería de especialidad en Cruz del Eje. La web une una portada editorial con una carta navegable. No recibe pedidos, reservas, pagos ni datos personales.

## Fuentes y alcance

Se consultaron el 29/11/2026 el [menú público de Mood](https://menu-mood.vercel.app/) y su [Instagram](https://www.instagram.com/moodcafecde/). El menú publicado ya ofrecía búsqueda, categorías, precios, fotos de productos y datos de visita. Esta propuesta incorpora esa información en un sitio más amplio y adapta el recorrido a escritorio y celular. No se afirma una mejora cuantificada.

La carta local contiene 115 productos en cinco categorías, transcritos del menú público en `dist/menu-data.js`. Los precios son una **captura fechada**, no datos sincronizados: revisar con Mood antes de mostrarla como web oficial. La dirección y los horarios también se tomaron del menú público. El botón de Maps abre una búsqueda de la dirección, no una ficha verificada.

El logo, el ícono y seis fotos de productos proceden del menú público. La imagen de portada fue creada para esta presentación y está rotulada como ilustrativa. Se necesita autorización del negocio para usar sus materiales y aprobación de textos, precios y horarios antes de publicar una web oficial.

## Ver localmente

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory dist
```

Abrir `http://127.0.0.1:8765/` y `http://127.0.0.1:8765/carta.html`.

## Organización

- `dist/index.html`, `dist/home.css`: portada, secciones y destacados.
- `dist/carta.html`, `dist/carta.css`, `dist/menu.js`: navegación, búsqueda y detalles de la carta.
- `dist/menu-data.js`: única fuente local de nombres, descripciones y precios.
- `dist/styles.css`, `dist/main.js`: diseño y comportamiento compartidos.
- `dist/assets/`: logo, ícono y fotos del menú público; portada ilustrativa optimizada.
- `.openai/hosting.json`: configuración de Sites.

Sin dependencias de compilación. La carta y los destacados necesitan JavaScript; hay un enlace al menú original para el caso sin JavaScript. La propuesta se mantiene en acceso privado de su propietario.
