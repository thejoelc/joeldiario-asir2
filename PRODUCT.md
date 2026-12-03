# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Principal: el profesorado de 2º de ASIR (por ejemplo, Itziar), que abre la web mediante un enlace privado para seguir y evaluar el progreso semanal de Joel en el Reto Ethazi y en los módulos del curso. La leen como evaluadores: quieren ver, semana a semana, qué se hizo, qué se decidió y qué se aprendió.

Secundario: el propio Joel, que escribe una entrada en Markdown cada semana y usa la web como registro personal del curso.

## Product Purpose

Un portafolio personal y diario semanal del curso 2026–2027 de 2º de ASIR (Administración de Sistemas Informáticos en Red). Recoge el Reto Ethazi y el trabajo de clase por módulos.

El éxito al terminar el curso es doble:

1. **Entregable del curso:** una secuencia completa y al día de entradas semanales que el profesorado pueda evaluar.
2. **Escaparate:** la propia web demuestra que Joel sabe construir y publicar un proyecto web, una habilidad que trae de DAW.

## Positioning

Un diario en primera persona escrito por alguien que viene de DAW y ahora aprende sistemas y redes, construido a mano como proyecto web real y no como un documento o una plantilla de blog. El contenido del diario trata de redes, servidores y el reto Ethazi, y la forma en que está construida la web también forma parte de la prueba.

## Operating Context

- El contenido vive en `content/semanas/semana-XX.md` (frontmatter: `semana`, `titulo`, `fecha` como el lunes de la semana, `estado` `publicado|pendiente`, `resumen`, `etiquetas`). Las semanas nuevas se crean con `npm run nueva-semana` a partir de `_plantilla.md`.
- Solo las semanas `publicado` tienen página propia; las `pendiente` aparecen únicamente en el calendario previsto de `/semanas`.
- Las imágenes van en `public/imagenes/` y se enlazan desde el Markdown.
- El profesorado llega a la web mediante un enlace compartido, no por buscadores.
- El idioma de la web es el español (`lang="es"`), escrito con la voz informal y en primera persona de Joel.

## Capabilities and Constraints

- Next.js 16 App Router con generación estática completa (SSG), React 19, TypeScript, `gray-matter` y `marked`; sin librerías externas de animación.
- Rutas: `/` (intro, hero con terminal interactiva, bento «Sobre mí» con perfil, ficha técnica y balance de módulos, adelanto del diario con progreso del curso), `/semanas` (archivo agrupado por meses, calendario previsto colapsable), `/semanas/[slug]` (vista de lectura con barra lateral fija, índice automático, copiar código y lightbox de imágenes), 404 personalizada.
- Comandos de la terminal: `help`, `whoami`/`status`, `reto`/`ethazi`, `asignaturas`/`modulos`, `recientes`/`ls`, `open <num>`/`cat <num>`, `clear`.
- Módulos del curso: SRI, IAW, ASO, SAD, GBD, FH.
- Calendario: semanas 01–21, de septiembre de 2026 a febrero de 2027, saltando las semanas de Navidad del 21 y 28 de diciembre.
- **La privacidad es una regla firme:** la web nunca debe indexarse. `robots.ts` lo bloquea todo, se envía `X-Robots-Tag: noindex, nofollow, noarchive, noimageindex` en cada respuesta y los metadatos marcan `robots` como noindex. Cualquier cambio futuro debe conservar las tres cosas.
- La intro se reproduce una vez por sesión del navegador y se omite con `prefers-reduced-motion`.

## Brand Commitments

- Nombre e identidad: «Joel Caranqui · ASIR2», nombre completo Joel Alexander Caranqui Cancino, monograma «JC» (`app/icon.svg`), estilo de usuario `joel.caranqui`.
- Voz: español informal, honesto y en primera persona («Buenas. Soy Joel…»), contando trabajo real, dudas y decisiones.

## Evidence on Hand

- Entradas semanales en `content/semanas/` (semanas 01–10 publicadas en el momento de escribir esto; el resto pendientes).
- El balance de módulos y el estado del Reto 3 están escritos en `app/page.tsx`.
- `public/imagenes/` existe pero todavía no tiene imágenes. No inventar capturas, diagramas, notas, comentarios del profesorado ni resultados que no aparezcan en las entradas.

## Product Principles

1. **La entrada semanal es el producto.** Todo lo demás sirve para que el profesorado llegue a las entradas, las lea y las evalúe rápido.
2. **Registro honesto antes que pulido.** Mostrar lo que pasó de verdad cada semana, incluidos problemas y cambios de plan; nunca inventar progreso.
3. **La construcción también es prueba.** La calidad técnica y el acabado de la web cuentan como demostración de habilidad, así que debe funcionar sin fallos.
4. **Privada por defecto.** Acceso solo por enlace, sin indexación, nunca.
5. **Escribir debe seguir siendo fácil.** Publicar una semana es editar un archivo Markdown; los cambios de diseño no deben añadir pasos a ese proceso.
