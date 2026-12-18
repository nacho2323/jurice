# Jurise Abogados

Sitio en React, TypeScript y Vite. Radix UI aporta la navegación con pestañas, las preguntas desplegables y el diálogo de consulta. Los íconos son de Lucide.

## Vista local

Con Node 22.12 o superior, ejecutá `npm ci` al descargar el proyecto y `npm run dev` para iniciar la vista local. Para generar el sitio estático usá `npm run build`. Publicá únicamente el contenido de `dist/`. Vite excluye las fotografías originales del directorio `public/` de la compilación. Las versiones web están en `src/assets/`.

## Pruebas

Después de instalar las dependencias, descargá los navegadores de Playwright una vez con `npx playwright install chromium webkit`. Luego ejecutá `npm test`. El comando verifica los tipos de TypeScript, compila el sitio y ejecuta las pruebas contra la compilación servida en el puerto local 4184. Dejá libre ese puerto al comenzar.

Consultá [la auditoría](AUDITORIA.md) para conocer los resultados y los límites de la revisión.

## Revisión con el cliente

Los textos originales provienen del sitio en el commit `26bd791`. Los textos propuestos se ven con un subrayado amarillo grueso. Revisá todas las pestañas de áreas, el ejemplo de automatización y las preguntas desplegables. Los rótulos que describen controles y el estado del formulario son funcionales.

| Sección | Qué pedirle a Jurise | Dónde se corrige |
| --- | --- | --- |
| Áreas de práctica | Un caso representativo por cada una de las cinco áreas. Validar los ejemplos de despido, alquiler, citación, pagaré y expensas. | `areas[].example` en `src/content.ts` |
| Inteligencia artificial | Confirmar qué tarea automatizan, qué información se procesa y cómo interviene un abogado. La demostración del cambio de horario es ficticia. | `workflow` en `src/content.ts` |
| Equipo | Revisar la escritura de los nombres y los cargos de las seis tarjetas, tomados de los archivos de `marca/` en el commit `b8c110c`. | `src/Team.tsx` |
| Preguntas | Confirmar qué llevar a la consulta y compartir enlaces a contenidos reales. | `proposals` y `answers` |
| Campus Virtual | Confirmar público, oferta educativa y URL del campus independiente. | `proposals` y `Campus` |
| Contacto | Teléfono o correo oficial, dirección, horarios y enlace permanente de Maps. El enlace actual proviene del sitio previo. | `mapUrl`, `Contact` y `Consultation` |
| Tipografías | Archivos WOFF2 con licencia web de Adelle y Superstar Grotesk. | Declaraciones de fuentes en `src/styles.css` |

La marca y el isotipo son los trazados de las páginas 5 y 3 del manual. La paleta sigue las páginas 12 a 14. La página 15 especifica las tipografías. Se usan las alternativas locales Bitter y Figtree mientras se consiguen las fuentes.

La portada usa la nueva foto de `marca/equipo completo.png` en formato WebP a la derecha del lema. Al bajar por la página, la barra de navegación se compacta y queda centrada. El desenfoque del fondo empieza suave en el borde superior y se intensifica hacia abajo. El logo, los enlaces y el botón de contacto se mantienen nítidos.

En `src/Team.tsx`, cada entrada de `members` se presenta con el componente reutilizable `TeamCard`. El carrusel usa Embla y se puede recorrer con el dedo, el mouse o las flechas del teclado cuando los controles tienen el foco. Los tamaños y encuadres se definen en `src/team.css` y en las copias WebP en proporción 3:4.

Para aprobar una propuesta, reemplazá el texto en `src/content.ts` y revisá las apariciones de `Draft` en `src/App.tsx`, `src/Workflow.tsx` y `src/Consultation.tsx`. Si se aprueban varias entradas que comparten una plantilla, quitá el envoltorio y la leyenda solo cuando todas las entradas correspondientes hayan sido confirmadas.

La consulta se arma en memoria dentro del navegador y se descarta al cerrar el diálogo. El único traspaso de su contenido ocurre cuando el visitante lo copia. No hay conexión con un modelo de IA, gestión de expedientes ni envío a un servidor. El ejemplo de automatización está separado del formulario.

Las decisiones de producto están en [PRODUCT.md](PRODUCT.md). La guía visual y las reglas de los componentes están en [DESIGN.md](DESIGN.md).
