---
name: Portfolio Agustin Gigena
description: Portfolio profesional de Agustin Gigena — desarrollador .NET Full Stack con foco en Rust, Android y DevOps
colors:
  violet-signal: "#7c3aed"
  violet-signal-hover: "#6d28d9"
  violet-signal-bright: "#a78bfa"
  violet-glow: "#8b5cf6"
  violet-mist: "#c4b5fd"
  violet-ink: "#5b21b6"
  violet-wash: "#ede9fe"
  violet-deep: "#2e1065"
  violet-contrast: "#08090b"
  blue-secondary: "#2563eb"
  blue-secondary-bright: "#3b82f6"
  amber-tertiary: "#f59e0b"
  amber-bright: "#fbbf24"
  amber-text: "#b45309"
  ink: "#1a1a1a"
  muted: "#666666"
  night: "#0a0a0a"
  night-text: "#f0f0f0"
  night-muted: "#999999"
  paper: "#ffffff"
  paper-soft: "#f8f9fa"
  line: "#e5e7eb"
  line-strong: "#cbd5e1"
  input-line: "#d7dce3"
  night-line: "#2a2a2a"
  night-line-strong: "#3a3a3a"
  success: "#15803d"
  success-bright: "#4ade80"
  danger: "#b91c1c"
  danger-bright: "#fca5a5"
typography:
  display:
    fontFamily: "\"Geist Pixel\", \"Geist Mono\", monospace"
    fontSize: "clamp(3.2rem, 8.7vw, 6.9rem)"
    fontWeight: 400
    lineHeight: 0.88
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "\"Geist Pixel\", \"Geist Mono\", monospace"
    fontSize: "clamp(2.2rem, 4.5vw, 3.45rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  title:
    fontFamily: "\"Geist Mono\", ui-monospace, monospace"
    fontSize: "0.95rem"
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: "\"Geist Mono\", ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "\"Geist Mono\", ui-monospace, monospace"
    fontSize: "0.7rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.1em"
rounded:
  xs: "3px"
  sm: "4px"
  md: "5px"
  pill: "50%"
spacing:
  xs: "0.5rem"
  sm: "1rem"
  md: "1.5rem"
  lg: "2rem"
  xl: "5rem"
components:
  button-primary:
    backgroundColor: "{colors.violet-signal}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "13px 18px"
  button-primary-hover:
    backgroundColor: "{colors.violet-signal-hover}"
  chip:
    backgroundColor: "{colors.violet-wash}"
    textColor: "{colors.violet-ink}"
    rounded: "{rounded.xs}"
    padding: "4px 8px"
  card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "18px 18px 18px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 14px"
---

# Design System: Portfolio Agustin Gigena

## Overview

**Creative North Star: "El Directorio Neón"**

El portfolio se comporta como un directorio técnico de una sola página: la misma claridad de catálogo de [itsfree.dev](https://itsfree.dev/es) — barra fija de tres columnas, retícula de proyectos, filas de datos, bordes de 1px y etiquetas `//` — traducida a una terminal editorial violeta. El visitante no entra a una landing decorativa: entra a un índice curado de evidencia profesional.

La paleta actual toma el violeta como señal principal y deja el azul apenas como profundidad secundaria; el ámbar queda reservado para metadata temporal. El neón no es un adorno genérico: es la firma pedida explícitamente para esta iteración, aplicada con disciplina sobre acciones, bordes estructurales, títulos display y chips, nunca sobre párrafos de lectura.

El sistema rechaza el template de portfolio, el glassmorphism, las tarjetas con sombras suaves y la tipografía sans genérica. Geist Pixel se reserva para el nombre y los títulos de sección; Geist Mono carga todo el cuerpo, controles y metadata para conservar el aire de terminal.

**Key Characteristics:**
- Lienzo oscuro `#0a0a0a` como modo principal y alternancia clara `#ffffff` con la misma gramática.
- Violeta como señal primaria (botones, enlaces, foco, números y neón); azul solo como profundidad residual; ámbar solo para fechas y metadata.
- Geist Pixel en display y títulos; Geist Mono variable en cuerpo, controles, etiquetas y chips.
- Bordes de 1px, radios de 3–5px y separadores de sección con gradiente neón violeta.
- Sin sombras neutras ni scroll reveal: el movimiento vive en transiciones cortas y en el resplandor estable del sistema.

## Colors

Paleta de señal violeta sobre papel y noche, con ámbar de testigo y un azul secundario mínimo para dar profundidad ambiental.

### Primary
- **Violeta Señal** (`#7c3aed` en claro, `#a78bfa` en oscuro): señal principal en botones, enlaces, foco, iconos, números de métricas y glows. Es el único color que puede llevar una acción primaria.
- **Violeta Señal Hover** (`#6d28d9` en claro, `#c4b5fd` en oscuro): estado hover/focus de la señal primaria.
- **Violeta Mist** (`#c4b5fd`): texto de chips en oscuro y contrapunto claro del neón.
- **Violeta Glow** (`#8b5cf6`): base de los halos `box-shadow` y `text-shadow` en oscuro.
- **Violeta Contraste** (`#08090b`): tinta sobre botones violeta en oscuro, para mantener contraste AA.

### Secondary
- **Azul Residual** (`#2563eb` en claro, `#3b82f6` en oscuro): señal secundaria limitada a profundidad ambiental y al token `--accent-2`; no lidera acciones ni títulos después del ajuste "menos azul, más violeta".

### Tertiary
- **Ámbar Testigo** (`#f59e0b` / `#fbbf24`): fechas de experiencia, educación y certificaciones; nunca acciones.
- **Ámbar Texto** (`#b45309`): variante accesible del ámbar en modo claro.

### Neutral
- **Night** (`#0a0a0a`): fondo principal oscuro.
- **Ink** (`#1a1a1a`): tinta principal en claro y superficie de tarjetas en oscuro.
- **Night Text** (`#f0f0f0`): texto principal en oscuro.
- **Muted** (`#666666`) y **Night Muted** (`#999999`): texto secundario con contraste ≥ 4.5:1.
- **Paper** (`#ffffff`) y **Paper Soft** (`#f8f9fa`): fondo y superficie clara.
- **Line** (`#e5e7eb`), **Line Strong** (`#cbd5e1`), **Night Line** (`#2a2a2a`) y **Night Line Strong** (`#3a3a3a`): bordes de 1px.
- **Violet Wash / Violet Ink** (`#ede9fe` / `#5b21b6`): chips de skills y proyectos en claro.
- **Violet Deep / Violet Mist** (`#2e1065` / `#c4b5fd`): chips en oscuro.
- **Success / Danger** (`#15803d` / `#b91c1c` en claro; `#4ade80` / `#fca5a5` en oscuro): estados de formulario.
- **Input Line** (`#d7dce3`): borde base de campos en claro antes del foco neón.

### Named Rules
**La Regla del Neón Intencional.** El resplandor violeta marca jerarquía, foco o interactividad: títulos display, acciones, chips, bordes de panel y estados hover. El cuerpo de texto y los párrafos largos no llevan glow.

**La Regla del Azul Residual.** El azul nunca es color de acción principal; solo aparece en profundidad ambiental y como token secundario. Si una acción se ve azul, está mal asignada.

**La Regla del Ámbar Testigo.** El ámbar solo aparece en fechas y metadata temporal. No se usa en botones, enlaces ni métricas de acento.

## Typography

**Display / Headline Fonts:** `"Geist Pixel", "Geist Mono", monospace` — pixel geométrico de Vercel, usado en el nombre del hero y en los títulos de sección para el gesto de terminal pixelada.

**Body / Label Font:** `"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — monoespaciada variable (`100–900`), usada en todo el resto del sitio para mantener el ritmo de directorio técnico.

### Hierarchy
- **Display** (Geist Pixel 400, `clamp(3.2rem, 8.7vw, 6.9rem)`, line-height `0.88`, tracking `-0.04em`): nombre "Agustin Gigena" en dos líneas; "Gigena" en Violeta Señal con glow.
- **Headline** (Geist Pixel 400, `clamp(2.2rem, 4.5vw, 3.45rem)`, line-height `0.95`, tracking `-0.04em`): títulos de sección en Geist Pixel con resplandor violeta suave.
- **Title** (Geist Mono 600, `0.95rem`, line-height `1.35`): nombres de proyectos, empresas y roles; chips y monogramas usan Geist Mono 500–600.
- **Body** (Geist Mono 400, `0.875rem`, line-height `1.65`; párrafos largos `1.85`): descripciones, bullets, formularios y navegación.
- **Label** (Geist Mono 500, `0.7rem` mínimo, line-height `1.4`, tracking `0.1em`, mayúsculas): kickers, fechas, etiquetas de formulario y metadata. Ningún texto funcional baja de 11px.

### Named Rules
**La Regla del Píxel en la Cabecera.** Geist Pixel vive en el nombre del hero y en los títulos de sección; nunca en cuerpo, inputs, chips ni navegación.

**La Regla del Mono Legible.** Geist Mono es la voz de todo lo que se lee o se opera: cuerpo, listas, descripciones y controles. Las etiquetas funcionales no bajan de `0.7rem` (11.2px).

## Layout

- Contenedor de sección: `max-width: 1160px`, padding vertical `5rem` y horizontal `2rem` (en móvil `4rem 1.25rem`).
- Barra fija de tres columnas: marca a la izquierda, navegación centrada y controles cuadrados a la derecha; `64px` de alto (`58px` en móvil), con menú desplegable bajo el header por debajo de `900px`.
- Hero centrado con `max-width: 1080px`, padding `8.5rem 2rem 5rem`, aura radial violeta detrás del título y franja de cuatro métricas segmentadas (`max-width: 820px`).
- Secciones en flujo vertical separadas por líneas neón de 1px; encabezado en dos columnas (título pixel a la izquierda, subtítulo mono con prefijo `//` a la derecha).
- About en dos columnas (texto `1.55fr`, panel de perfil + aptitudes `0.75fr`); en `900px` pasa a una columna con aside en dos columnas y en `640px` a una sola.
- Experiencia y educación en filas de dos columnas (`180px` metadata / contenido); skills como tabla de filas (`170px` categoría / chips).
- Proyectos: grid de 4 columnas; JumpVoice ocupa toda la fila como tarjeta horizontal 1.25fr imagen / 1fr contenido. Bajo `1040px` pasa a 2 columnas y bajo `760px` a una columna apilada.
- Contacto en dos columnas (formulario `1.2fr`, enlaces `0.8fr`); bajo `900px` se apila.
- Breakpoints activos: `1040px`, `900px`, `760px`, `640px`.

## Elevation & Depth

El sistema es plano en reposo y usa el neón como única profundidad: no hay sombras neutras difusas ni glassmorphism decorativo. Los paneles se separan con borde de 1px y resplandor violeta estable; el hover intensifica el glow y eleva 2px como confirmación.

**Shadow Vocabulary:**
- `--glow-soft`: resplandor de reposo muy tenue en tarjetas (`0 0 14px rgba(139,92,246,.12)` en oscuro).
- `--glow-panel`: halo de paneles, formulario, certificación y perfil (`0 0 16px rgba(139,92,246,.24)` + capa lejana + inset en oscuro).
- `--glow-card`: hover de tarjeta de proyecto con borde de 1px y doble halo violeta.
- `--glow-card-featured`: halo permanente de la tarjeta destacada JumpVoice.
- `--glow-button`: resplandor de CTA primario y botón de envío.
- `--glow-accent` / `--glow-accent-strong`: resplandor de iconos, chips, valores de métricas, marcas y foco.
- `--glow-warm`: resplandor ámbar de fechas.
- `--glow-title` / `--glow-title-accent`: text-shadow del nombre en dos líneas.
- `--glow-heading`: text-shadow de títulos de sección.
- `--glow-nav`: halo de la barra de navegación y su línea inferior.
- `--glow-filter`: `drop-shadow` de iconos SVG e imagen de perfil.

### Named Rules
**La Regla del Glow Funcional.** Cuanto más importante es la acción o el dato, más capa de glow recibe; el texto corrido queda limpio. Un glow sin rol de señal se elimina.

**La Regla del Foco Visible.** Todo control lleva borde o glow al foco (`outline` violeta de 2px con offset 3px); nunca se elimina el indicador de teclado.

## Shapes

- Radios cortos y consistentes: `3px` para marcas, chips, iconos y controles cuadrados; `4px` para botones, inputs, paneles y filas destacadas; `5px` para tarjetas de proyecto.
- El punto de estado (`signal-dot`) es circular de `6px` (`pill: 50%`); la foto de perfil se recorta en círculo mediante su propio asset PNG.
- Bordes siempre de 1px; los separadores de sección y footer usan gradiente horizontal `transparent → violeta → transparent` con resplandor.
- Sin bordes laterales decorativos, sin píldoras grandes ni esquinas de 12–16px.

## Components

- **Navbar / marca:** barra fija con fondo translúcido + blur, línea inferior neón. Marca `AG` en cuadrado violeta (`28px`, radio 3px, glow); nombre en Geist Mono. Links con subrayado violeta animado; controles de idioma y tema en cuadrados de `34px` con borde neón y glow al hover.
- **Buttons:** primario violeta sólido (texto Paper en claro, tinta `#08090b` en oscuro), radio 4px, padding `0.82rem 1.15rem`, glow de botón; hover cambia a Violeta Señal Hover y aumenta glow. Secundario fantasma con borde neón, texto claro y resplandor interior; hover violeta con glow. Estado disabled al 70% y cursor progress.
- **Chips:** etiquetas de skills, aptitudes y tags de proyecto en Geist Mono 500 `0.7rem`, radio 3px, fondo Violeta Wash/Deep, texto Violeta Ink/Mist, borde neón 1px, glow de chip leve.
- **Project Cards:** tarjeta borde 1px, radio 5px, fondo Ink/Paper; en reposo borde neón tenue + glow suave; hover borde violeta, glow de tarjeta y `translateY(-2px)`. Cabecera con monograma cuadrado y nombre; descripción en mono; tags; link con borde superior y flecha SVG con glow. La destacada JumpVoice lleva imagen horizontal a la izquierda (relación 1024/500), borde neón permanente y glow destacado.
- **Inputs / Formulario:** panel con borde neón y glow de panel; labels mono mayúsculas de `0.7rem`; campos con fondo del tema, borde neón tenue, radio 4px, glow interior; foco violeta con glow y outline accesible. Errores y estados de éxito usan colores semánticos con glow de texto.
- **Timeline / Credenciales:** filas con borde inferior de 1px y metadata ámbar con glow; bullets marcados con `+` violeta; panel de certificación con imagen enmarcada en neón y glow.
- **Section dividers / Kicker:** sin kicker sobre el heading; el subtítulo a la derecha lleva el prefijo `//` en violeta con glow. El separador de sección es una línea gradiente neon de 1px.
- **Footer:** misma línea neón que las secciones, marca `AG`, enlaces en mono muted que pasan a violeta con text-shadow y copyright pequeño.

## Do's and Don'ts

### Do:
- **Do** usar el violeta (`#7c3aed` / `#a78bfa`) como señal principal en acciones, enlaces, foco, valores y glow.
- **Do** reservar Geist Pixel para el nombre del hero y los títulos de sección.
- **Do** mantener Geist Mono en cuerpo, listas, formularios, chips y navegación.
- **Do** aplicar el neón con capas y jerarquía: borde + glow de panel en reposo, glow más intenso en hover/foco.
- **Do** conservar el ámbar únicamente en fechas y metadata.
- **Do** mantener ambos temas con contraste AA y texto funcional ≥ 11.2px.
- **Do** respetar `prefers-reduced-motion` y conservar el foco visible de teclado.

### Don't:
- **Don't** volver al azul (`#2563eb` / `#3b82f6`) como color de acción principal; es solo profundidad residual.
- **Don't** usar Inter, sans-serif de sistema ni una segunda familia display.
- **Don't** poner glow en párrafos de lectura ni en textos largos.
- **Don't** usar glassmorphism decorativo, sombras neutras suaves, `linear-gradient` en texto ni bordes laterales acentuados.
- **Don't** usar esquinas de 12–16px, tarjetas apiladas con sombra ni layouts de template genérico.
- **Don't** usar emojis como iconos de controles; usar SVG de trazo consistente.
- **Don't** añadir scroll reveal, animaciones infinitas decorativas ni pulsos en puntos estáticos.
- **Don't** inventar métricas, testimonios o skills; toda cifra debe venir del vault o del perfil confirmado.
