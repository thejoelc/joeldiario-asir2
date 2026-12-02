# Joel Caranqui · ASIR2

Portafolio y diario semanal del curso **2026–2027** de **2º de ASIR** (Administración de Sistemas Informáticos en Red): seguimiento del **reto Ethazi** y de lo que voy trabajando en clase por módulos.

Está construido con **Next.js 16** (App Router + generación estática SSG), **React 19**, **TypeScript**, `gray-matter` y `marked`, sin librerías externas de animación.

---

## Requisitos y ejecución en local

Necesitas **Node.js** (incluye `npm`).

```bash
# 1. Instalar dependencias
npm install

# 2. Arrancar servidor de desarrollo (http://localhost:3000)
npm run dev
```

### Otros scripts útiles

```bash
# Comprobar tipos de TypeScript
npx tsc --noEmit

# Generar compilación de producción (SSG)
npm run build

# Servir la compilación de producción en local
npm run start

# Crear el archivo Markdown de la siguiente semana a partir de _plantilla.md
npm run nueva-semana
```

> **Nota sobre la intro:** La pantalla de introducción solo se reproduce una vez por sesión del navegador (`sessionStorage.getItem('intro')`). Para volver a verla en local, abre una pestaña de incógnito o ejecuta `sessionStorage.removeItem('intro')` en la consola del navegador y recarga. También se omite automáticamente si el sistema tiene activado `prefers-reduced-motion`.

---

## Qué incluye la web

### Portada (`/`)
- **Intro de entrada (`components/Intro.tsx`)**: animación SVG (~2,2 s + salida) que se puede saltar en cualquier momento con `Esc`, `Enter`, `Espacio` o el botón inferior.
- **Hero con terminal interactiva (`components/TerminalHero.tsx`)**: permite hacer clic en comandos rápidos o escribir directamente (con historial usando `↑` / `↓`). Comandos disponibles:
  - `help` — lista los comandos.
  - `whoami` / `status` — resumen de perfil, progreso y stack.
  - `reto` (o `ethazi`) — estado del Reto 3.
  - `asignaturas` (o `modulos`) — resumen de módulos al día y a reforzar.
  - `recientes` (o `ls`) — últimas semanas publicadas con enlace directo.
  - `open <num>` (o `cat <num>`, ej. `open 07`) — abre la página de esa semana.
  - `clear` — limpia la terminal.
- **Sobre mí en Bento Grid (`app/page.tsx`)**:
  - `sys.profile`: retrato SVG animado con nodos de red (`components/Avatar.tsx`) y presentación.
  - `host.specs`: ficha técnica de curso, origen (`DAW → ASIR2`), reto y estado del diario.
  - **Módulos 2º ASIR**: tarjetas con el balance actual (`SRI`, `IAW`, `ASO`, `SAD`, `GBD`, `FH`).
- **Diario (adelanto)**: barra de progreso con hitos del curso (`components/Progreso.tsx`), la última semana destacada a ancho completo y las dos anteriores debajo.

### Archivo completo (`/semanas`)
- Listado cronológico agrupado por meses en rejilla de 2 columnas, con barra de salto rápido por mes.
- Las semanas con `estado: pendiente` se agrupan al final en un bloque colapsable (`// calendario previsto`) para no llenar la vista principal de tarjetas vacías.

### Entrada semanal (`/semanas/[slug]`)
- Layout editorial a 2 columnas en escritorio:
  - **Columna principal**: contenido Markdown renderizado con botón **Copiar** en bloques `<pre>` y **lightbox** al hacer clic en cualquier imagen (`components/ProseEnhancer.tsx`).
  - **Barra lateral fija (`sticky`)**: semana, periodo, tiempo estimado de lectura, etiquetas (`#...`) e índice automático (`en esta semana`) cuando la entrada incluye encabezados `##` o `###`.
- Navegación inferior entre semana anterior y siguiente.

### Navegación y efectos globales
- **Menú superior (`components/NavMenu.tsx`)**: desplegable por meses con todas las semanas publicadas.
- **Efectos (`components/Effects.tsx`)**: halo sutil de puntero bajo demanda, efecto spotlight en tarjetas, tilt 3D suave en escritorio y barra superior de progreso de lectura.

---

## Cómo escribir y publicar semanas

Cada semana es un archivo Markdown dentro de `content/semanas/` (`semana-01.md`, `semana-02.md`, etc.).

### 1. Crear una nueva semana automáticamente

```bash
# Toma la última semana existente y suma 7 días a la fecha
npm run nueva-semana

# O indicando manualmente la fecha del lunes (AAAA-MM-DD)
npm run nueva-semana -- 2027-03-01
```

### 2. Estructura del archivo (frontmatter + Markdown)

```md
---
semana: 12
titulo: "Montando el servidor DNS"
fecha: 2026-11-30          # lunes de esa semana (AAAA-MM-DD)
estado: publicado          # "pendiente" = queda en el calendario previsto sin enlace
resumen: "Una o dos frases para la tarjeta y la cabecera."
etiquetas: [ethazi, dns, linux]
---

## Lo que hicimos en clase

Aquí puedes escribir en Markdown normal: listas, tablas, citas (`>`), bloques de código con triple comilla invertida o imágenes.

![Esquema de red](/imagenes/topologia.png)
```

- **Publicar / ocultar:** Solo las semanas con `estado: publicado` generan página propia (`/semanas/semana-XX`) y aparecen en el menú desplegable. Las que tienen `estado: pendiente` se muestran únicamente dentro del calendario previsto en `/semanas`.
- **Índice automático:** Si añades encabezados `##` o `###`, `lib/semanas.ts` genera automáticamente el índice en la barra lateral de la entrada.
- **Imágenes:** Guárdalas en `public/imagenes/` y enlázalas como `![descripción](/imagenes/archivo.png)`. Al hacer clic en ellas en la web se abrirán ampliadas en el lightbox.
- **Semanas ya creadas:** Están generadas de `semana-01.md` a `semana-21.md` (septiembre de 2026 a febrero de 2027, saltando las semanas de Navidad del 21 y 28 de diciembre), con las 10 primeras publicadas y el resto como `pendiente`.

---

## Estructura del proyecto

```text
app/
  globals.css                Estilos globales, tema, layout y animaciones
  icon.svg                   Favicon con monograma JC
  layout.tsx                 Layout raíz, fuentes (Syne, Manrope, JetBrains Mono), nav y footer
  not-found.tsx              Página 404 personalizada
  page.tsx                   Portada (Hero + Terminal + Bento Sobre mí + Diario)
  semanas/
    page.tsx                 Archivo completo por meses y calendario previsto
    [slug]/page.tsx          Vista de lectura de cada semana (SSG)
components/
  Avatar.tsx                 Retrato SVG animado con nodos de red
  Effects.tsx                Halo de puntero, spotlight, scroll reveal, tilt 3D y barra de progreso
  Intro.tsx                  Pantalla de introducción inicial
  NavMenu.tsx                Navegación superior con desplegable de semanas por mes
  Progreso.tsx               Barra de progreso del curso e hitos
  ProseEnhancer.tsx          Botón de copiar en bloques de código y lightbox de imágenes
  SemanaCard.tsx             Tarjeta de semana (normal, destacada y pendiente)
  TerminalHero.tsx           Terminal interactiva del Hero
content/semanas/
  _plantilla.md              Plantilla base para nuevas semanas
  semana-01.md ... 21.md     Entradas semanales en Markdown
lib/
  formato.ts                 Utilidades de formato de fechas y números (cliente/servidor)
  semanas.ts                 Lectura de Markdown, ordenación, tiempo de lectura y TOC
scripts/
  nueva-semana.mjs           Script CLI para generar el siguiente fichero de semana
```
