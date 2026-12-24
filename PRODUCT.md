# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Reclutadores IT y clientes freelance. Llegan al portfolio para evaluar rápido si el perfil técnico de Agustin matchea con sus necesidades. Buscan señales de competencia real (proyectos, tecnologías, experiencia concreta) y confianza profesional. Deciden en segundos si vale la pena contactarlo.

## Product Purpose

Portfolio profesional de Agustin Gigena — desarrollador .NET Full Stack, con PHP como segunda área fuerte y experiencia en AWS/DevOps. Comunica expertise técnica, capacidad de liderazgo y perfil resolutivo para generar oportunidades laborales y colaboraciones freelance. El éxito del sitio es convertir visitantes en contactos.

## Positioning

.NET Full Stack como base, con Rust/Android (JumpVoice) y DevOps como diferenciadores.

La evidencia es verificable fuera del sitio: 6+ años de experiencia independiente (desde 2020) y 2 años de trayectoria profesional en Alephoo (2024–presente), proyectos propios publicados en GitHub (JumpVoice con core portable en Rust y app Android, Clavely como secret broker para agentes de código, RugbyEngine con 50+ usuarios activos, features publicadas en GHCR) y responsabilidad sobre infraestructura AWS, CI/CD y cumplimiento ISO 27001.

## Operating Context

- Los visitantes evalúan el sitio publicado en agigena.com (GitHub Pages), en escritorio y móvil, y suelen cruzarlo con el perfil de GitHub.
- El contacto ocurre por el formulario del sitio (Web3Forms), email o LinkedIn.
- El contenido es bilingüe ES/EN con conmutador de idioma; el tema claro/oscuro respeta la preferencia del sistema.
- El proyecto es un sitio estático: `index.html`, `css/styles.css` y TypeScript compilado con `npm run build` (`ts/*.ts` → `ts/*.js`).
- Los cambios de contenido sobre Agustin se validan contra el vault `obsidian/Portfolio/`, que es la fuente de verdad.

## Capabilities and Constraints

- Sitio de una página con secciones: Hero, Sobre mí, Experiencia, Skills, Educación, Certificaciones, Proyectos y Contacto.
- Proyectos presentados: JumpVoice, Clavely, RugbyEngine, GameOfLife y devcontainer-features; colaboraciones en terceros en una subsección separada.
- Capacidades bilingües ES/EN (atributos `data-es`/`data-en` y `data-src-es`/`data-src-en`), tema claro/oscuro y formulario de contacto sin backend propio.
- Restricción de hosting estático: sin backend ni base de datos; cualquier funcionalidad dinámica depende de servicios externos o del navegador.
- Restricción factual: no inventar ni exagerar habilidades, experiencia o métricas; lo que no está registrado en el vault no se publica.
- Las capturas de JumpVoice y Clavely se cargan desde GitHub raw; si el recurso remoto falla, la imagen no se muestra.
- El alcance de trabajo actual está centrado en el portfolio; no hay decisiones tomadas sobre futuros case studies, testimonios o contenido adicional.

## Brand Commitments

- **Nombre y dominio:** Agustin Gigena — agigena.com.
- **Personalidad:** Técnico, Confiable, Preciso, Creativo, Resolutivo. Voz profesional sin ser fría — muestra expertise sin jargon innecesario. Comunica confianza a través de claridad y precisión, no de adornos.
- **Anti-references:**
  - Sitios template o prefabricados (Bootstrap genérico, themes de WordPress). Nada que se sienta heredado.
  - Diseño estridente o recargado. El foco es el contenido técnico, no la decoración.
  - Portfolios que priorizan la forma sobre la sustancia — animaciones sin propósito, layouts que esconden la información.

## Evidence on Hand

- **GitHub público:** cuenta `Agustin-Gigena` con repositorios como JumpVoice, Clavely, RugbyEngine, devcontainer-features, GameOfLife y Portfolio.
- **JumpVoice:** README y guías de uso ES/EN con capturas (`docs/assets/user-guide/01-onboarding.png` a `08-internet-p2p.png`), gráficos de Play Store ES/EN y especificación de diseño/planes de implementación.
- **Clavely:** README, guía de usuario, skill para agentes y banner SVG (`assets/banner.svg`) en el repositorio público.
- **Assets del sitio:** `img/profile.png`, `img/certificado-iso27001.png`, `img/og-image.png`, `img/favicon.svg`.
- **Vault de conocimiento:** `obsidian/Portfolio/` con notas de conocimientos, experiencia (Alephoo y Desarrollo Independiente), formación, certificaciones y proyectos.
- **Ausencias a respetar:** no hay testimonios de clientes, case studies formales ni métricas de tráfico; no fabricarlos.

## Product Principles

- **El código habla primero.** La identidad técnica es el mensaje central. Cada elemento visual debe reforzar la percepción de expertise sin necesidad de explicación.
- **Confianza sin ruido.** Profesionalismo a través de claridad, espaciado generoso, tipografía legible. Nada decorativo sin función.
- **Propio, no template.** Cada decisión de diseño debe sentirse intencional y específica a esta identidad — no heredada de un patrón genérico.
- **Precisión en los detalles.** Tipografía protagonista, motion sutil con propósito, paleta controlada. La excelencia está en lo que no se nota a primera vista pero se siente.

## Accessibility & Inclusion

- WCAG AA como objetivo.
- Contraste suficiente en todos los modos (claro y oscuro).
- Soporte para `prefers-reduced-motion`.
- Navegación por teclado funcional.
- Modo oscuro por respeto a preferencia del sistema.
