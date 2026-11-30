# Mood — propuesta web no oficial

Propuesta conceptual no oficial para Mood, cafetería de especialidad en Cruz del Eje. La web une una portada editorial con una selección visual de cinco productos. No recibe pedidos, reservas, pagos ni datos personales.

## Fuentes y alcance

Se consultaron el 29/11/2026 el [menú público de Mood](https://menu-mood.vercel.app/) y su [Instagram](https://www.instagram.com/moodcafecde/). El menú publicado ya ofrecía búsqueda, categorías, precios, fotos de productos y datos de visita. Esta propuesta usa una selección de esa información en un sitio más editorial para escritorio y celular. No se afirma una mejora cuantificada.

La selección local contiene **cinco productos con foto**, uno por categoría, tomados del menú público y guardados en `dist/menu-data.js`. La demo enlaza al menú original para ver la carta completa. Los precios son una **captura fechada**, no datos sincronizados: revisar con Mood antes de mostrarla como web oficial. La dirección y los horarios también se tomaron del menú público. El botón de Maps abre una búsqueda de la dirección, no una ficha verificada.

El logo y el ícono proceden del menú público. Las cinco imágenes de productos son **recortes editados con IA a partir de sus fotos**, con fondo transparente y variantes WebP optimizadas; no se presentan como fotografías sin alterar. Las originales se conservan en el historial Git anterior a esta edición. La imagen de portada fue creada para esta presentación y está rotulada como ilustrativa. Se necesita autorización del negocio para usar sus materiales y aprobación de imágenes, textos, precios y horarios antes de publicar una web oficial.

## Ver localmente

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory dist
```

Abrir `http://127.0.0.1:8765/` y `http://127.0.0.1:8765/carta.html`.

## Organización

- `dist/index.html`, `dist/home.css`: portada, secciones y destacados.
- `dist/carta.html`, `dist/carta.css`, `dist/menu.js`: selección fotográfica y detalles de los cinco productos.
- `dist/menu-data.js`: única fuente local de nombres, descripciones y precios.
- `dist/styles.css`, `dist/main.js`: diseño y comportamiento compartidos.
- `dist/assets/`: logo, ícono, recortes transparentes optimizados y portada ilustrativa.
- `.openai/hosting.json`: configuración de Sites.

La portada combina Cormorant Garamond y DM Sans. La carta usa Manrope para una lectura más limpia y una jerarquía más sobria. Sin dependencias de compilación. La selección y los destacados necesitan JavaScript; hay un enlace al menú original para el caso sin JavaScript.

## Demo pública

[Ver la propuesta en GitHub Pages](https://fix996.github.io/mood-cafe-demo/). Es una demo no oficial; los materiales, precios y horarios requieren aprobación de Mood antes de usarla como su web oficial.
