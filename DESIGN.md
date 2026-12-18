---
name: Jurise Abogados
description: Estudio jurídico de Mendoza con fotografía propia, títulos con remates y acciones en azul y dorado.
colors:
  blue: "#194768"
  gold: "#cbaf87"
  gold-hover: "#e2c9a7"
  on-gold: "#102d43"
  ink: "#313449"
  sand: "#e2ddd2"
  paper: "#f9f8f5"
  white: "#fffcf7"
  line: "rgb(25 71 104 / 22%)"
  muted: "#515767"
  review: "#ffdb19"
  error: "#8b3125"
  field-edge: "#7c8892"
typography:
  display:
    fontFamily: "Adelle, 'Bitter Variable', Georgia, serif"
    fontSize: "clamp(4.5rem, min(6.52vw, 11svh), 6rem)"
    fontWeight: 400
    lineHeight: 1.035
    letterSpacing: "-.037em"
  headline:
    fontFamily: "Adelle, 'Bitter Variable', Georgia, serif"
    fontSize: "clamp(2.45rem, 3.75vw, 4rem)"
    fontWeight: 435
    lineHeight: 1.07
    letterSpacing: "-.037em"
  title:
    fontFamily: "Adelle, 'Bitter Variable', Georgia, serif"
    fontSize: "clamp(1.45rem, 2.15vw, 2rem)"
    fontWeight: 435
    lineHeight: 1.2
    letterSpacing: "-.02em"
  body:
    fontFamily: "'Superstar Grotesk', 'Figtree Variable', Arial, sans-serif"
    fontSize: "clamp(1.05rem, 1.3vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "'Superstar Grotesk', 'Figtree Variable', Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 610
    lineHeight: 1.3
  nav:
    fontFamily: "'Superstar Grotesk', 'Figtree Variable', Arial, sans-serif"
    fontSize: ".99rem"
    fontWeight: 500
    lineHeight: 1.5
  field:
    fontFamily: "'Superstar Grotesk', 'Figtree Variable', Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  dialog-action:
    fontFamily: "'Superstar Grotesk', 'Figtree Variable', Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.35
rounded:
  control: "7px"
  panel: "16px"
  portrait: "16% / 12%"
  circle: "50%"
spacing:
  xs: ".5rem"
  sm: ".75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  gutter: "clamp(1.35rem, 6.8vw, 8rem)"
  section: "clamp(4.5rem, 7.5vw, 8rem)"
components:
  button-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.on-gold}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "1rem 1.55rem"
  button-gold-hover:
    backgroundColor: "{colors.gold-hover}"
  button-blue:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "1rem 1.55rem"
  button-blue-hover:
    backgroundColor: "{colors.ink}"
  text-link:
    textColor: "{colors.blue}"
    typography: "{typography.label}"
  nav-compact:
    textColor: "{colors.blue}"
    rounded: "{rounded.panel}"
    typography: "{typography.nav}"
    height: "64px"
  team-card:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.portrait}"
  team-arrow:
    textColor: "{colors.blue}"
    rounded: "{rounded.circle}"
    size: "46px"
  team-arrow-hover:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.white}"
  workflow-marker:
    textColor: "{colors.gold}"
    rounded: "{rounded.circle}"
    size: "3rem"
  workflow-marker-current:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
  consult-panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    width: "min(100%, 34rem)"
    padding: "clamp(1.25rem, 5vw, 2.25rem)"
  consult-field:
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    typography: "{typography.field}"
    padding: "12px"
  consult-primary:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    typography: "{typography.dialog-action}"
    padding: "12px clamp(12px, 4vw, 20px)"
  consult-primary-hover:
    backgroundColor: "{colors.ink}"
---

# Design System: Jurise Abogados

## Overview

**Creative North Star: "Derecho para la vida real, sin vueltas."**

Las fotos del estudio muestran quiénes atienden en Jurise. Las preguntas y las acciones usan el voseo habitual en Mendoza. Los títulos con remates, el azul profundo y el dorado identifican al estudio incluso cuando el logo queda fuera de la vista.

Las franjas de color separan temas. Dentro de cada franja, las líneas finas y el espacio entre columnas permiten comparar áreas o recorrer preguntas. Los retratos ocupan todo el ancho disponible y dejan ver parte de las fotos vecinas.

**Key Characteristics:**

- Retratos reales con el nombre y el cargo de cada integrante al pie de la foto.
- Títulos con remates y controles de lectura rápida en una tipografía sin remates.
- Dorado para destacar acciones sobre azul y amarillo para señalar textos por confirmar.

## Colors

### Primary

- **Azul institucional** (`blue`). Identifica títulos sobre marfil, controles y franjas con texto claro.

### Secondary

- **Dorado** (`gold`). Aparece en el logo original, la cursiva del lema, la acción de consulta y la etapa activa. El botón usa letras azul oscuro (`on-gold`) y un dorado más claro al pasar el puntero (`gold-hover`).
- **Amarillo de revisión** (`review`). Solo aparece en el subrayado de borradores y en la muestra que acompaña «Texto por confirmar».
- **Rojo de error** (`error`). Une el aviso de validación con el borde del campo que requiere atención.

### Neutral

- **Marfil** (`paper`) para el fondo y el diálogo. **Blanco cálido** (`white`) para la lectura sobre fondos oscuros. **Arena** (`sand`) para Campus y divisores del formulario.
- **Tinta** (`ink`) para texto principal y la franja del estudio. **Gris pizarra** (`muted`) para explicaciones secundarias en superficies claras.
- **Azul translúcido** (`line`) para divisores de contenido. **Gris azulado** (`field-edge`) para delimitar campos editables.

**Regla del subrayado.** El trazo amarillo grueso significa que Jurise debe validar la redacción. En navegación, el trazo dorado fino identifica el enlace actual o bajo el puntero.

## Typography

El sitio incluye **Bitter Variable** y **Figtree Variable**. Adelle y Superstar Grotesk encabezan sus respectivas listas de fuentes, pero el proyecto no distribuye esos archivos. Georgia y Arial completan las alternativas.

- **Lema.** Peso regular (400), líneas próximas y cierre en cursiva dorada (415). En móvil el tamaño se ajusta al ancho con `clamp(2.75rem, 12.45vw, 4.45rem)`.
- **Títulos.** Las secciones y áreas comparten peso (435). «Nuestro equipo» ocupa una sola línea centrada en negrita (700) y lleva un punto dorado.
- **Párrafos.** El texto base crece de 1,05 a 1,25 rem. En las etapas, el ancho máximo de 46 caracteres (`46ch`) y el interlineado de 1,8 dejan espacio para subrayar varias líneas.
- **Controles.** La navegación usa peso medio (500) y los botones principales, seminegrita (610). Los nombres de los retratos (660) se distinguen del cargo en peso regular.

**Regla de las preguntas.** Las citas de la sección de áreas llevan remates. Las preguntas que abren una respuesta usan la misma familia sin remates que los demás controles.

## Layout

Las franjas ocupan el ancho de la pantalla. El contenido se centra hasta un máximo de 1440 px. Los márgenes laterales y el espacio vertical de sección crecen con la pantalla. En escritorio, Tecnología y Preguntas reservan un 36 % para la introducción y un 10 % para la separación entre columnas.

- **Hasta 1180 px**, los márgenes pasan a 5,5 vw y se reduce la separación entre enlaces.
- **Hasta 960 px**, los enlaces del encabezado se agrupan en un menú. Contacto sigue visible.
- **Hasta 740 px**, las columnas se apilan con 2 rem entre bloques. Las secciones principales llevan 3,75 rem de espacio vertical por lado y el margen lateral es `max(1.25rem, 6vw)`. La foto grupal pasa de la derecha del lema a debajo de las acciones. El borde difuminado cambia del lateral izquierdo al superior.
- **Carrusel.** Cada posición ocupa un 23 % del ancho. Pasa al 30 %, 44 % y 76 % al bajar de 1080, 800 y 540 px, respectivamente. El espacio sobrante se reparte entre los extremos.

## Elevation & Depth

Las franjas y los retratos se apoyan directamente sobre el fondo. En la cabecera, una capa de desenfoque suave (4 px) se combina con otra más intensa (18 px) cuya máscara aumenta hacia abajo. El logo y los controles quedan por encima de ambas capas.

**Regla de las sombras.** Reservá las sombras para las superficies que pasan por encima de la página. La barra compacta proyecta una sombra corta, el menú móvil una más amplia y el diálogo de consulta la más profunda.

## Shapes

Los campos, los botones de acción y las pestañas móviles comparten esquinas suaves (7 px). La barra compacta y el diálogo tienen curvas más amplias (16 px). Las flechas del carrusel y los números de etapa van en círculos. Los retratos verticales (3:4) usan radios proporcionales (16 % horizontal y 12 % vertical) para conservar la misma curva al cambiar de escala.

## Components

- **Navegación.** La barra azul inicial se aclara al desplazarse y muestra el logo y los enlaces en azul. Al bajar se centra y se compacta en 280 ms, hasta 64 px de alto en escritorio y 58 px en móvil. Al subir se expande. El enlace actual lleva un subrayado dorado de 2 px.
- **Acciones.** El botón dorado abre la consulta sobre fondos oscuros. El azul se usa en Campus y dentro del diálogo. Los botones de página miden al menos 56 px de alto, salvo el de portada móvil (51 px). Los enlaces de texto combinan el verbo y una flecha que indica la dirección.
- **Áreas y preguntas.** La pestaña activa tiene una línea azul de 3 px en escritorio y fondo azul con texto claro en móvil. Al consultar desde un área, el diálogo conserva el tema. Las preguntas se despliegan de forma independiente y el signo de suma gira 45 grados al abrir.
- **Equipo.** El nombre y el cargo quedan sobre un degradado oscuro al pie de la foto. El carrusel admite gestos, arrastre, controles circulares de 46 px y las flechas del teclado cuando tiene el foco.
- **Etapas del ejemplo de IA.** Una línea vertical de 2 px se llena en dorado al desplazarse. Cada número se activa al cruzar la zona de lectura, al 43 % de la altura de la ventana con un mínimo de 144 px desde arriba. Cada título enlaza a su etapa. El ejemplo se identifica como pendiente de validación.
- **Borradores.** El texto conserva su color y lleva subrayado continuo de grosor `max(5px, .22em)`, separado de la línea base por `.11em`. La indicación «Texto por confirmar» también se anuncia a lectores de pantalla.
- **Consulta privada.** El diálogo centrado presenta tema, relato y resumen con una barra de progreso de tres pasos. Los campos blancos admiten varias líneas. Si ambos quedan vacíos, el borde rojo acompaña un mensaje de error. El último paso permite editar o copiar el resumen. Al cerrar con texto sin copiar, se pide confirmar el descarte.
- **Foco y movimiento.** El contorno de teclado mide 3 px, azul en superficies claras y dorado en oscuras. Se separa 5 px del control y 3 px dentro del diálogo. Con movimiento reducido se desactivan animaciones y transiciones y el carrusel cambia de posición de inmediato.

## Do's and Don'ts

### Do

- **Usá** los trazados de marca y los retratos originales de Jurise. Comprobá que los cinco rostros de la foto grupal sigan visibles en móvil.
- **Mantené** el voseo y nombrá la acción que ocurrirá al pulsar cada control.
- **Conservá** la leyenda de revisión mientras queden ejemplos pendientes en el bloque.

### Don't

- **No uses** amarillo de revisión para destacar enlaces, selecciones o llamadas a la acción.
- **No apliques** desenfoque al logo, al texto ni a los controles de la barra.
- **No presentes** el ejemplo de IA como una operación del formulario ni la copia local como un envío al estudio.
