---
name: Joel Caranqui · ASIR2
description: Diario semanal y portafolio de 2º ASIR con estética de consola nocturna.
colors:
  noche-tinta: "#07080d"
  noche-panel: "#0d1018"
  cristal-noche: "rgba(13, 16, 26, 0.72)"
  codigo-fondo: "#0a0912"
  menu-solido: "#08070e"
  texto-luna: "#eeedf7"
  texto-lavanda-gris: "#a19eba"
  texto-apagado: "#8580a2"
  linea-tenue: "rgba(255, 255, 255, 0.08)"
  linea-media: "rgba(255, 255, 255, 0.16)"
  lavanda-clara: "#c4b5fd"
  violeta-fosforo: "#a78bfa"
  indigo-pantalla: "#818cf8"
  azul-enlace: "#60a5fa"
  cian-prompt: "#22d3ee"
  indigo-hielo: "#c7d2fe"
  verde-online: "#34d399"
  ambar-aviso: "#fbbf24"
typography:
  display:
    fontFamily: "Syne, sans-serif"
    fontSize: "min(10vw, 8.2rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Syne, sans-serif"
    fontSize: "clamp(2.4rem, 7vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.4vw, 3.1rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  card-title:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.95rem + 0.2vw, 1.08rem)"
    fontWeight: 400
    lineHeight: 1.65
  prose:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.03rem"
    fontWeight: 400
    lineHeight: 1.78
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.8rem"
    fontWeight: 400
    letterSpacing: "0.08em"
  mono-small:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.72rem"
    fontWeight: 400
rounded:
  xs: "6px"
  sm: "10px"
  md: "12px"
  lg: "14px"
  xl: "16px"
  panel: "20px"
  pill: "999px"
spacing:
  xs: "0.35rem"
  sm: "0.7rem"
  md: "1rem"
  lg: "1.35rem"
  page-pad: "clamp(1.25rem, 4vw, 3.5rem)"
  section: "clamp(5rem, 12vh, 9rem)"
  max-width: "1240px"
components:
  button-primary:
    backgroundColor: "{colors.texto-luna}"
    textColor: "{colors.noche-tinta}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.5rem"
  button-cta:
    textColor: "{colors.texto-luna}"
    rounded: "{rounded.md}"
    padding: "1.6rem clamp(1.3rem, 3vw, 2.2rem)"
  card:
    backgroundColor: "rgba(13, 16, 26, 0.88)"
    textColor: "{colors.texto-luna}"
    rounded: "{rounded.md}"
    padding: "1.35rem 1.35rem 1.2rem"
  card-pendiente:
    textColor: "{colors.texto-apagado}"
    rounded: "{rounded.md}"
    padding: "1.35rem 1.35rem 1.2rem"
  chip-semana:
    backgroundColor: "rgba(129, 140, 248, 0.14)"
    textColor: "{colors.indigo-hielo}"
    typography: "{typography.mono-small}"
    rounded: "{rounded.xs}"
    padding: "0.22rem 0.6rem"
  chip-etiqueta:
    textColor: "{colors.texto-lavanda-gris}"
    typography: "{typography.mono-small}"
    rounded: "7px"
    padding: "0.2rem 0.55rem"
  pill-ok:
    backgroundColor: "rgba(52, 211, 153, 0.08)"
    textColor: "{colors.verde-online}"
    rounded: "{rounded.pill}"
    padding: "0.14rem 0.5rem"
  pill-aviso:
    backgroundColor: "rgba(251, 191, 36, 0.08)"
    textColor: "{colors.ambar-aviso}"
    rounded: "{rounded.pill}"
    padding: "0.14rem 0.5rem"
  nav-link:
    textColor: "{colors.texto-lavanda-gris}"
    rounded: "{rounded.pill}"
    padding: "0.45rem 0.95rem"
  nav-link-hover:
    backgroundColor: "rgba(255, 255, 255, 0.06)"
    textColor: "{colors.texto-luna}"
  terminal:
    backgroundColor: "{colors.cristal-noche}"
    textColor: "{colors.texto-luna}"
    typography: "{typography.label}"
    rounded: "{rounded.xl}"
---

# Design System: Joel Caranqui · ASIR2

## Overview

**Creative North Star: "La Consola Nocturna"**

La web es la pantalla de un administrador de sistemas trabajando de noche: un fondo casi negro con una rejilla tenue, tres manchas de luz violeta, azul y cian que se desplazan muy despacio, y encima, superficies oscuras donde el texto brilla como en un monitor. El vocabulario es el de la terminal: prompts, `## ` delante de los títulos, `// snippet` sobre el código, `sys.profile // joel@asir2`, un LED verde que late con «2º ASIR». No es decoración temática pegada encima; es el idioma en el que la web habla de redes, servidores y del reto Ethazi.

La estructura es plana con brillos: las superficies descansan oscuras y quietas, y la luz aparece como respuesta (un halo que sigue al ratón, un borde que se enciende en cian, una flecha que gira, una barra que se llena con el degradado). La densidad es media: secciones amplias con mucho aire en la portada y una lectura cómoda a dos columnas en cada semana. La tipografía hace el trabajo pesado del carácter: Syne enorme en mayúsculas para el nombre y las secciones, Manrope para leer y JetBrains Mono para todo lo que es «dato del sistema».

**Key Characteristics:**
- Fondo noche (#07080d) con rejilla de 48px enmascarada, ruido sutil y tres blobs desenfocados en movimiento lento.
- Un único degradado de marca, lavanda → índigo → azul → cian, usado en marca, progreso y texto destacado.
- Etiquetas y metadatos en mono, a menudo en mayúsculas con tracking amplio, con sintaxis de terminal.
- Superficies planas y oscuras; la luz (halo, borde cian, sombra de color) solo aparece al interactuar.
- Movimiento con una curva de salida suave (`cubic-bezier(0.22, 1, 0.36, 1)`) y respeto total a `prefers-reduced-motion`.

## Colors

Una noche fría casi negra, texto lunar ligeramente lavanda y un espectro violeta → cian que actúa como luz de pantalla.

### Primary
- **Índigo Pantalla** (#818cf8): el color de acento central. Fondo de los chips de número de semana, selección de texto, sombra de las tarjetas al pasar el ratón, halo del spotlight del hero, estado activo del menú. Casi siempre aparece translúcido (0.08–0.3 de opacidad), rara vez sólido.
- **Degradado de marca** (`linear-gradient(110deg, #c4b5fd 0%, #818cf8 35%, #60a5fa 65%, #22d3ee 100%)`): el monograma JC, la barra de progreso del curso, la barra de lectura superior y el texto `.grad-text` (joel@asir2). Es la firma visual: una sola instancia relevante por pantalla.

### Secondary
- **Cian Prompt** (#22d3ee): voz del sistema. Kickers de sección («01 — Perfil & Módulos»), el `## ` de los h2 de la prosa, comandos en la terminal, el anillo de foco y el borde que se enciende en las tarjetas de cristal.
- **Violeta Fósforo** (#a78bfa): siglas de módulo, viñetas de listas, borde izquierdo de las citas, cursor parpadeante y el halo interior de las tarjetas.

### Tertiary
- **Azul Enlace** (#60a5fa): enlaces dentro de la prosa, subrayados.
- **Verde Online** (#34d399): estado «correcto»: LED pulsante, módulos al día, hitos cumplidos, botón «copiado», `ok` en la terminal.
- **Ámbar Aviso** (#fbbf24): módulos a reforzar y avisos de la terminal. Siempre en pareja con un texto que lo explica.

### Neutral
- **Noche Tinta** (#07080d): fondo de página y color del texto sobre botones claros.
- **Noche Panel** (#0d1018) y **Cristal Noche** (rgba(13, 16, 26, 0.72)): superficies de tarjetas, terminal y paneles.
- **Fondo de Código** (#0a0912) y **Menú Sólido** (#08070e): bloques `pre` y el desplegable de semanas, opacos a propósito.
- **Texto Luna** (#eeedf7): texto principal y botón primario.
- **Lavanda Gris** (#a19eba): texto secundario, entradillas, enlaces de navegación en reposo.
- **Texto Apagado** (#8580a2): fechas, metadatos, semanas pendientes.
- **Línea Tenue** (rgba(255,255,255,0.08)) y **Línea Media** (rgba(255,255,255,0.16)): bordes en reposo y en hover; divisores.

### Named Rules
**La Regla de la Luz Prestada.** Los acentos casi nunca son sólidos: se usan como luz translúcida (0.08–0.3) sobre la noche. Un acento al 100% está reservado para texto pequeño, puntos de estado y el degradado de marca.

**La Regla del Semáforo Honesto.** Verde y ámbar solo comunican estado real (al día / a reforzar, copiado, online). Nunca como decoración.

## Typography

**Display Font:** Syne (con sans-serif)
**Body Font:** Manrope (con system-ui, sans-serif)
**Label/Mono Font:** JetBrains Mono (con ui-monospace, monospace)

**Character:** Syne, ancha y extravagante en peso 800, da el golpe de cartel nocturno al nombre y a las secciones; Manrope es limpia y legible para el diario; JetBrains Mono convierte cualquier metadato en salida de consola.

### Hierarchy
- **Display** (Syne 800, min(10vw, 8.2rem), 0.88, -0.045em, mayúsculas): solo el nombre del hero. La primera línea va en contorno (`-webkit-text-stroke` 1.5px) y se rellena al pasar el ratón.
- **Headline** (Syne 800, clamp(2.4rem, 7vw, 5.5rem), 0.95, -0.035em): títulos de sección de la portada y del archivo. También el número gigante en contorno detrás del título de cada semana y el 404.
- **Title** (Manrope 800, clamp(2rem, 4.4vw, 3.1rem), 1.08, -0.03em): título de cada entrada semanal.
- **Card title** (Manrope 700, 1.2rem, 1.25, -0.02em): títulos de tarjetas de semana; crece hasta clamp(1.35rem, 2.2vw, 1.7rem) en la destacada.
- **Body** (Manrope 400, clamp(1rem, 0.95rem + 0.2vw, 1.08rem), 1.65): texto general. Las entradillas van en Lavanda Gris a 1.1rem con 52–56ch de ancho máximo.
- **Prose** (Manrope 400, 1.03rem, 1.78): lectura de las semanas; h2 a 1.55rem con filete superior y prefijo `## ` cian en mono; h3 a 1.2rem.
- **Label** (JetBrains Mono, 0.8rem, 0.08em, mayúsculas): kickers, cabeceras de bento, metadatos de progreso. En tamaño pequeño (0.68–0.76rem) para fechas, etiquetas, chips y la barra de la terminal.

### Named Rules
**La Regla de las Tres Voces.** Syne grita (nombre, secciones, números), Manrope cuenta (títulos de semana, prosa) y Mono informa (todo dato, estado o etiqueta). Un texto nunca toma la voz de otra familia.

**La Regla de la Sintaxis.** Los prefijos de terminal (`## `, `// `, `joel@asir2`, `sys.`) son tipografía, no ornamento: van en mono, en Cian Prompt o Texto Apagado, y siempre acompañan contenido real.

## Layout

Contenedor centrado de 1240px máximo con padding lateral fluido `clamp(1.25rem, 4vw, 3.5rem)`; la lectura de cada semana se estrecha a 860px (unos 75 caracteres por línea). Las secciones respiran con `clamp(5rem, 12vh, 9rem)` arriba y abajo, separadas por un divisor técnico (línea que se desvanece a ambos lados de una etiqueta mono).

- **Portada:** hero a pantalla completa (100svh) con el nombre arriba y, abajo, una rejilla `1fr / 440px` con la entradilla y la terminal. «Sobre mí» es un bento de `1.35fr 1fr` con la tarjeta de módulos a ancho completo (rejilla de 3 columnas).
- **Archivo:** cada mes es una fila `250px / 1fr` con la etiqueta del mes pegajosa (`top: 100px`) y tarjetas a 2 columnas.
- **Entrada semanal:** una sola columna de lectura: cabecera, índice en línea (si hay 2+ secciones `##`), panel de prosa y navegación anterior/siguiente.
- **Ritmo:** huecos de 1rem entre tarjetas, 0.85rem dentro del bento, 1.15rem entre bloques internos.

Responsive: a 960px todo pasa a una columna (los meses ponen la etiqueta en línea). A 640px las tarjetas y módulos van a 1 columna, el nav esconde el texto del logo y el estado, y el desplegable ocupa todo el ancho con objetivos táctiles más grandes.

## Elevation & Depth

Plano con brillos. Las superficies descansan oscuras sobre el fondo vivo, separadas por bordes de 1px (Línea Tenue) y por tono, no por sombras. La profundidad aparece como respuesta: el borde pasa a Línea Media, surge una sombra de color índigo, se enciende un halo radial que sigue al ratón o el borde cian. Las únicas sombras fijas son las de piezas que flotan de verdad: la terminal, el nav al hacer scroll y el desplegable.

El cristal (`backdrop-filter: blur(18px) saturate(140%)`) se limita a las piezas grandes y escasas (bento, terminal, nav); las tarjetas del archivo usan un fondo casi opaco (rgba(13,16,26,0.88)) sin blur para mantener 60fps.

### Shadow Vocabulary
- **Flotante profunda** (`box-shadow: 0 30px 80px -20px rgba(0, 0, 0, 0.7)`): terminal y desplegable (0.95 en este).
- **Nav en scroll** (`box-shadow: 0 12px 40px -12px rgba(0, 0, 0, 0.9), inset 0 1px 0 rgba(255, 255, 255, 0.05)`): la cápsula del nav cuando la página ya no está arriba.
- **Hover índigo** (`box-shadow: 0 24px 48px -22px rgba(99, 102, 241, 0.4)`): tarjetas de semana enlazadas al pasar el ratón.
- **Brillo de marca** (`box-shadow: 0 0 24px rgba(129, 140, 248, 0.45)`): monograma JC; 20px/0.6 en la barra de progreso.

### Named Rules
**La Regla de la Pantalla Apagada.** En reposo, nada brilla salvo la marca y el LED de estado. Cualquier otro halo, sombra de color o borde encendido es respuesta a una acción del usuario.

## Shapes

Esquinas suavemente curvas y consistentes: 12px para tarjetas, paneles, prosa y botón grande; 10px para módulos y el monograma; 14px para bloques de código y citas; 16px para la terminal; 20px para el desplegable. Las piezas pequeñas (chips, botones de la terminal, código en línea) usan 6–7px. Todo lo que es navegación o acción primaria es una cápsula (999px): el nav entero, sus enlaces, el botón primario y las píldoras de estado. Los círculos se reservan para las flechas de acción y los puntos de estado.

Las semanas pendientes usan borde discontinuo y un rayado diagonal muy tenue: la forma dice «todavía no existe».

## Components

### Buttons
Técnicos y vivos: cápsulas claras y una tarjeta-botón grande que reacciona con luz.
- **Shape:** cápsula (999px) para el primario; 12px para el CTA grande.
- **Primary:** fondo Texto Luna, texto Noche Tinta, 600, padding 0.8rem 1.5rem. Se usa en el 404.
- **Hover / Focus:** sube 3px con la curva de salida; el foco es un anillo cian de 2px a 3px de distancia.
- **CTA grande («Ver todas»):** bloque a ancho completo, borde Línea Media, fondo degradado translúcido violeta → cian, título Manrope 800 y un círculo claro de 58px con flecha. Al pasar el ratón sube 3px, el borde se vuelve violeta, aparece un halo radial bajo el ratón y la flecha gira -45°.
- **Botones de terminal y copiar:** mono 0.72rem, borde Línea Tenue, fondo blanco al 3–5%; en hover el borde pasa a violeta; «copiado» se vuelve verde.

### Chips
- **Número de semana:** mono 700, 0.72rem, tracking 0.1em, fondo índigo al 14%, texto Índigo Hielo, 6px.
- **Etiquetas (#tag):** mono 0.72rem, solo borde Línea Tenue, texto Lavanda Gris, 7px.
- **Píldoras de estado:** cápsula con borde y fondo del color de estado al 8% (verde «al día», ámbar «a reforzar»).

### Cards / Containers
- **Corner Style:** 12px.
- **Background:** rgba(13,16,26,0.88) en tarjetas de semana; Cristal Noche con blur en bento; la destacada lleva un degradado violeta al 10% que se funde en noche.
- **Shadow Strategy:** ninguna en reposo; Hover índigo al pasar el ratón (ver Elevation).
- **Border:** 1px Línea Tenue → Línea Media en hover; la destacada usa índigo al 28%; la pendiente, discontinuo.
- **Internal Padding:** 1.35rem (tarjetas), clamp(1.2rem, 2.5vw, 1.7rem) (bento), 1.25rem (barra lateral).
- **Detalle vivo:** flecha circular de 34px que en hover gira -45° y se invierte a fondo claro. Las tarjetas de cristal tienen spotlight: halo violeta interior y borde cian que siguen al ratón.

### Inputs / Fields
- **Style:** el único campo es la línea de comandos de la terminal: sin borde ni fondo, mono, texto Luna, placeholder Texto Apagado, precedida por el prompt y con cursor violeta parpadeante.
- **Focus:** el contexto de la terminal hace de foco; sin anillo dentro del campo.

### Navigation
- **Estilo:** cápsula flotante centrada (fija, 14px desde arriba, ancho del contenedor). Transparente arriba; al hacer scroll se vuelve casi negra (rgba(6,5,10,0.9)) con borde, blur y sombra.
- **Tipografía:** logo en mono con monograma JC en degradado; enlaces Manrope 0.92rem en Lavanda Gris.
- **Estados:** hover → texto Luna y fondo blanco al 6%; página actual → fondo índigo al 16% con anillo interior índigo al 30%.
- **Desplegable de semanas:** panel sólido de 640px y 20px de radio, agrupado por meses; el chevron gira 180° al abrir.
- **Móvil:** se oculta el texto del logo y el estado; el panel ocupa el ancho del nav con scroll propio.

### Terminal (componente firma)
Ventana de 16px de radio con barra superior de tres puntos (rojo, amarillo, verde) y título en mono, cuerpo de 205–240px con scroll, salida coloreada por estado (cian comando, violeta ejecución, verde ok, ámbar aviso) y una fila de comandos rápidos en botones. Es la puerta de entrada interactiva a los datos del diario.

### Entrada semanal
Kicker «Semana NN de 21 · periodo». Número de semana gigante en Syne con contorno índigo al 25% (14% en móvil) detrás del título; índice en línea con las secciones `##`; prosa en un panel de 12px con h2 precedidos de `## ` cian, citas con borde violeta y fondo índigo al 8%, y bloques de código opacos con la etiqueta `// snippet` y botón «Copiar». Barra superior de 2px con el degradado como progreso de lectura. Los huecos de la navegación inferior (primera semana, última escrita) se rellenan con una tarjeta discontinua de hito: «inicio del diario» o «semana NN · pendiente · Prevista: fechas». Al imprimir, la página pasa a papel blanco con solo el contenido y una línea de autoría.

## Do's and Don'ts

### Do:
- **Do** mantener el fondo en Noche Tinta (#07080d) con la rejilla, el ruido y los blobs detrás de todo; el contenido nunca va sobre un fondo claro.
- **Do** usar el degradado de marca (lavanda → índigo → azul → cian) para la marca, el progreso y un único texto destacado por pantalla.
- **Do** escribir metadatos, fechas, etiquetas y kickers en JetBrains Mono, con sintaxis de terminal cuando aporte (`## `, `// `, `joel@asir2`).
- **Do** dejar las superficies planas en reposo y reservar halos, bordes cian y sombras índigo para el hover y el foco.
- **Do** usar la curva `cubic-bezier(0.22, 1, 0.36, 1)` para transiciones y apariciones (0.3–0.65s), y desactivar el movimiento con `prefers-reduced-motion`.
- **Do** mantener el anillo de foco cian de 2px con 3px de separación en todo elemento interactivo.

### Don't:
- **Don't** usar los acentos como fondos sólidos grandes; van translúcidos (0.08–0.3).
- **Don't** usar verde o ámbar para decorar; solo para estado real.
- **Don't** aplicar `backdrop-filter` a listas largas de tarjetas; usa el fondo casi opaco.
- **Don't** mezclar familias: Syne no va en párrafos ni Manrope en metadatos de sistema.
- **Don't** añadir sombras negras genéricas a tarjetas en reposo.
