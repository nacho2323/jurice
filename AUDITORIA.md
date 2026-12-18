# Auditoría de Jurise Abogados

La compilación de producción pasó **27 de 27 pruebas**. Son nueve escenarios en tres configuraciones de Playwright. La revisión visual incluyó la portada, las áreas, las tarjetas del equipo, la secuencia de inteligencia artificial y el recorrido hasta preparar una consulta.

## Hallazgos y correcciones

| Qué ocurría | Qué cambió | Referencia |
| --- | --- | --- |
| Un enlace directo a una sección podía abrir la portada. | Se posiciona el destino cuando React termina de montar la página. | [src/App.tsx, línea 173](src/App.tsx#L173) |
| Al llegar a Contacto en pantallas altas, la barra podía seguir marcando Campus. | Se distingue el destino del enlace cuando ambas secciones comparten el final de la página. | [src/Masthead.tsx, línea 48](src/Masthead.tsx#L48) |
| Algunos enlaces perdían contraste sobre la foto de portada. | Se reforzó el fondo inicial y se usó un subrayado dorado para indicar la sección activa. Al bajar se mantiene la barra marfil translúcida. | [src/styles.css, línea 152](src/styles.css#L152) |
| Los números de etapas inactivas tenían un contraste de 3,40 a 1. | La opacidad se aplica al párrafo. Los números mantienen el dorado de marca y alcanzan 4,68 a 1. | [src/styles.css, línea 405](src/styles.css#L405) |
| Escape o el botón de cierre podían borrar un borrador por accidente. | Se pide confirmación y se permite volver al texto. Se rechazan los campos que solo tienen espacios. | [src/Consultation.tsx, línea 58](src/Consultation.tsx#L58) |
| Con poca altura, el foco podía quedar fuera de la vista al volver a Cerrar o abrir otra pregunta. | Se desplaza el diálogo hasta el control enfocado, se permite abrir varias respuestas y la barra deja de ser fija hasta 350 px de alto. | [src/Consultation.tsx, línea 68](src/Consultation.tsx#L68), [src/App.tsx, línea 108](src/App.tsx#L108), [src/styles.css, línea 635](src/styles.css#L635) |
| La portada descargaba la misma foto en pantallas pequeñas y grandes. | La versión de 840 px pesa 80 kB frente a los 290 kB de la de 1434 px. El navegador elige según el espacio disponible y la densidad de pantalla. | [src/Masthead.tsx, línea 146](src/Masthead.tsx#L146) |

## Verificación

- **Navegación y lectura.** Se comprobaron el menú, los enlaces directos, el carrusel con teclado y arrastre, las etapas al hacer scroll y las preguntas desplegables. En 390 × 844 y 1440 × 900 el lema y la acción principal se ven completos al abrir la página.
- **Accesibilidad.** Los controles automáticos de axe sobre la página y la consulta del Campus no detectaron infracciones en las reglas analizadas. Se verificó el foco con 320 × 200 y 640 × 400 píxeles de espacio disponible. La automatización no certifica conformidad completa con WCAG.
- **Consulta.** Se probaron la selección del tema, la edición, el cierre, la reapertura y la copia con el portapapeles simulado. Cuando el navegador deniega la copia, el texto queda seleccionado. La prueba comprueba que el formulario no envía datos.
- **Recursos.** Las ocho imágenes WebP compiladas no contienen EXIF. Las tipografías se sirven localmente. `npm audit` informó cero vulnerabilidades conocidas en las dependencias instaladas.
- **Diseño.** Se conservó la cursiva de «sin vueltas.» que marcó el detector de Impeccable. El énfasis reproduce la composición de la portada elegida y deja el resto del lema en redonda.

La [suite de pruebas](tests/jurise.spec.ts) usa Chromium en escritorio y móvil, y WebKit en móvil. Las configuraciones móviles son emuladas. Queda pendiente la revisión en dispositivos físicos y con lectores de pantalla.

## Antes de publicar

Jurise debe validar los textos subrayados en amarillo, el proceso de IA ilustrado y los datos de contacto. La consulta se prepara en el dispositivo y se puede copiar. El enlace a Google Maps se conserva del sitio anterior. El [listado para revisar con el cliente](README.md#revisión-con-el-cliente) incluye las fuentes de marca y los enlaces pendientes.
