# Mood — propuesta web conceptual

Demo no oficial para conversar con el equipo de Mood, una cafetería que el solicitante ubica en Cruz del Eje, Córdoba. Es una presentación visual, no un servicio operativo.

## Ver localmente

Desde este directorio:

```powershell
python -m http.server 8765 --directory dist
```

Abrir `http://localhost:8765/`. También se puede abrir `dist/index.html` directamente; el servidor facilita la prueba en navegador.

## Qué incluye

- Una página responsive con portada, esencia, momentos, espacio y datos de visita.
- Navegación por secciones y menú móvil accesible.
- Un botón de contacto de muestra que aclara que no hay canal conectado y no envía datos.
- Dos imágenes generadas para esta presentación, rotuladas como ilustrativas. No son fotografías del local.
- HTML, CSS y JavaScript sin dependencias de compilación.

## Qué falta validar con Mood

La búsqueda pública realizada el 29/11/2026 no permitió identificar con certeza una cuenta oficial, sitio o ficha de Maps de este local. El nombre y la ciudad provienen del pedido del usuario. La paleta borgoña, crema y café oscuro, los textos y el monograma son una propuesta creativa; no se presentan como identidad aprobada.

Antes de ofrecerla como web oficial, pedir al negocio: logo y colores, fotos autorizadas, carta y precios vigentes, dirección, horarios, enlaces de contacto y aprobación de textos. La dirección y horarios no se inventaron en la demo. No se cargaron formularios, reservas, pedidos, pagos ni analítica.

## Imágenes

Generadas con la herramienta integrada `image_gen` para esta demo. Prompts resumidos:

1. **Portada:** fotografía editorial realista de espresso en taza borgoña y pastelería sobre mesa de acero, interior cálido, espacio negativo para texto, sin logo ni personas.
2. **Interior:** fotografía editorial realista de interior de cafetería conceptual con banqueta borgoña, madera, mesas metálicas y luz de tarde, sin logo ni personas.

Se guardan en JPEG optimizado en `dist/assets/`. La imagen de portada tiene variante de 800 px para celular.

## Organización

- `dist/index.html`: contenido y estructura semántica.
- `dist/styles.css`: diseño responsive.
- `dist/main.js`: cierre del menú móvil y explicación del contacto de muestra.
- `dist/assets/`: imágenes y favicon.
- `.openai/hosting.json`: configuración de publicación privada en Sites.
