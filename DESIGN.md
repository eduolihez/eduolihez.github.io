# Design System — Blue Team Hub

## Product Context
- **What this is:** Portal estático de herramientas de ciberseguridad (Astro + Tailwind CSS 4), 100% client-side.
- **Who it's for:** Analistas SOC, threat hunters, profesionales de Blue Team.
- **Space/industry:** Ciberseguridad / herramientas técnicas para operaciones de seguridad.
- **Project type:** Banco de trabajo con herramientas embebidas (dashboard-ligero con portada de entrada).
- **Lo único que debe recordarse:** rápido y sin fricción — pegas, te dice qué es, abres la herramienta con el texto ya cargado.

## Aesthetic Direction
- **Direction:** Maqueta B «Taller» — panel de trabajo claro/oscuro, barra lateral fija, esquinas suaves y un único azul de acción.
- **Decoration level:** minimal — superficies planas, bordes finos y una sombra mínima de 1px en paneles claros. Sin glassmorphism, sin blur, sin gradientes.
- **Mood:** Herramienta de trabajo tranquila y legible, más banco de taller que escaparate. Los datos (IOCs, CVEs, hashes) van en monoespaciada.
- **Navegación:** barra lateral fija (`w-60` en escritorio, cajón deslizante en móvil) y paleta de comandos `Ctrl K` ("Buscar o saltar"). Las herramientas se numeran en la barra porque el orden es una secuencia de trabajo real.
- **Portada:** caja de pegado con detector. Al pegar texto aparecen chips con el tipo reconocido y un botón «Abrir en …» que traspasa el contenido a la herramienta adecuada. Después, rejilla de herramientas y KEV Watch embebido en la misma página (`/tools/kev-watch` sigue apuntando a esa sección).
- **Sustituye a:** el sistema suizo B/N anterior (Geist, sin esquinas, rojo único, tema solo claro). Ver Decisions Log.

## Typography
- **Display/Hero:** Inter 800, `tracking-tight`, interlineado 1.05, `clamp(2rem, 4.6vw, 3.2rem)`.
- **Body / UI:** Inter 400/500/600/700; títulos de sección h2 `text-xl` (1.25rem) bold; cuerpo 1rem y `text-sm` (.875rem) en UI.
- **Data/Tables/Code:** JetBrains Mono 400/500/600 — CVEs, hashes, IOCs, cabeceras, números de la barra, chips, tablas KEV, `kbd`.
- **Fallbacks:** sans `'Helvetica Neue', Arial, sans-serif`; mono `'SFMono-Regular', Consolas, monospace`.
- **Loading:** Google Fonts — `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap`
- **Scale:** hero clamp(2rem, 4.6vw, 3.2rem) / h2 1.25rem / stat-number 1.25rem mono semibold / body 1rem / small .875rem / mono micro 11-12px / cabecera de tabla 11px mayúsculas con tracking.

## Color
- **Approach:** restrained — neutros fríos más un azul de acción; el rojo queda reservado a lo urgente. Dos temas completos mediante variables `--c-*` y `data-theme` en `<html>`; la elección se guarda en `localStorage` (`bth-theme`).
- **Nombres de token conservados** del sistema anterior (paper, ink, muted, rule-faint, stamp) para que las herramientas existentes se restilen solas; solo cambian los valores.

| Token | Claro | Oscuro | Uso |
|-------|-------|--------|-----|
| canvas | `#F3F4F6` | `#0F1218` | Fondo de página |
| paper | `#FFFFFF` | `#171B23` | Paneles y tarjetas |
| paper-dim | `#F3F4F6` | `#0F1218` | Campos dentro de un panel |
| side | `#FFFFFF` | `#12151C` | Barra lateral |
| ink | `#14181F` | `#E8EBF0` | Texto principal |
| ink-soft | `#3C4452` | `#B9C0CC` | Texto secundario fuerte |
| muted | `#6B7482` | `#8C95A4` | Texto terciario |
| muted-dim | `#8A93A1` | `#6A7585` | Placeholders, cuaternario |
| rule | `#CBD0D8` | `#323A48` | Bordes fuertes, cabecera de tabla |
| rule-faint | `#E2E5EA` | `#242A35` | Bordes de tarjeta y filas |
| accent | `#2B5FD9` | `#6E9BFF` | Acciones, foco, hover de enlaces y tarjetas, selección |
| accent-hover | `#1F4DB8` | `#8AB0FF` | Hover del botón de acción |
| accent-ink | `#FFFFFF` | `#0F1218` | Texto sobre accent |
| accent-tint | `#E8EFFD` | `#1A2540` | Fondo de chips detectados |
| stamp | `#C1291B` | `#FF7A6B` | SOLO urgente: CVE crítico, ransomware, plazos vigentes |
| stamp-tint | `#FDECEA` | `#3A1B18` | Fondo de badge urgente |
| online | `#1F7A4D` | `#58C48E` | Indicador «procesado en tu navegador» / estado en línea |

- **Regla del azul:** accent = lo accionable (botón Abrir, foco, hover de enlaces y tarjetas, chips detectados). No se usa como decoración.
- **Regla del rojo:** stamp conserva su significado de urgencia; nunca como acento de marca.

## Spacing
- **Base unit:** 4px (escala de Tailwind), con ritmo habitual en múltiplos de 4/8.
- **Density:** compacta en barra lateral y tablas; generosa en la portada (`pt-12 lg:pt-16`).
- **Observado:** paneles `p-4`/`p-5`, rejillas `gap-3`, secciones `py-12`, márgenes laterales `px-6 sm:px-7`.

## Layout
- **Approach:** barra lateral fija + contenido centrado. Barra `lg:w-60` sticky a pantalla completa; en móvil, cajón `w-64` con fondo oscurecido.
- **Max content width:** 1040px.
- **Estructura de página (home):** caja de pegado con detector → flujo típico (Extraer IOCs → Defang → OSINT Hub → Informe) → Herramientas (rejilla de 2 columnas) → KEV Watch (4 estadísticas, filtro, tabla de CVEs).

## Shapes
- **Radio base:** `--radius: 10px` en paneles, tarjetas, campos, botones y entradas de la barra. La regla global `.border` aplica ese radio a las herramientas existentes.
- **Excepciones:** chips detectados en píldora (`rounded-full`); pasos del flujo `rounded-md`; badge de ransomware `rounded`; marca de la barra `rounded-[3px]`; `kbd` `rounded`.
- **Bordes:** 1px, `rule-faint` en tarjetas, `rule` en la caja de pegado y cabecera de tabla.

## Elevation & Depth
- **Claro:** `--shadow-panel: 0 1px 2px rgba(20,24,31,0.06)` en paneles `.border` con padding `p-4` a `p-8`.
- **Oscuro:** `--shadow-panel: none`; la profundidad la da el tono (canvas más oscuro que paper).
- **Estado activo de la barra:** anillo interior `inset 0 0 0 1px var(--c-rule-faint)` sobre fondo paper.

## Motion
- **Approach:** minimal-functional. Transiciones de color de 150ms en enlaces, tarjetas y botones; cajón lateral con `transform` 200ms.
- **Reduced motion:** `prefers-reduced-motion: reduce` reduce animaciones y transiciones a 0.01ms y desactiva el scroll suave.
- **Foco:** `:focus-visible` con contorno 2px `accent` y desplazamiento 2px.

## Components
- **Barra lateral:** marca con cuadrito accent, botón «Buscar o saltar» con `kbd` `Ctrl K`, grupos Banco / Herramientas / Vigilancia con enlaces numerados en mono (`00`, `01`…), enlace activo con fondo paper y anillo; pie con conmutador de tema (`#themeToggle`) y nota de privacidad.
- **Caja de pegado:** panel paper con borde `rule`, textarea mono sobre `canvas`, foco con borde accent, chips de detección (accent-tint, borde accent, píldora) y botón primario «Abrir en …» (accent / accent-ink, hover accent-hover, radio 10px).
- **Tarjeta de herramienta:** paper, borde `rule-faint`, hover borde accent, título semibold, descripción `ink-soft`, línea «acepta:» en mono 11px.
- **Tarjeta de estadística:** paper, mono semibold 1.25rem, etiqueta 11px mayúsculas muted; stamp en cifras urgentes.
- **Tabla KEV:** mono `text-sm`, cabecera con borde `rule`, filas con borde `rule-faint`, plazo vigente en stamp, badge «Ransomware» stamp sobre stamp-tint.
- **Paleta de comandos:** componente `CommandPalette`, abierto con `Ctrl K` o desde el botón de la barra.

## Do's and Don'ts
### Do:
- **Do** definir color solo mediante los tokens `--c-*` para que claro y oscuro funcionen sin duplicar clases.
- **Do** usar JetBrains Mono para todo dato técnico e Inter para el resto.
- **Do** reservar `accent` para lo accionable y `stamp` para lo urgente.
- **Do** aplicar `--radius` (10px) a paneles, campos y botones nuevos.
- **Do** mantener `:focus-visible` con contorno accent y respetar `prefers-reduced-motion`.

### Don't:
- **Don't** usar blur, gradientes ni sombras más allá de `--shadow-panel`.
- **Don't** usar stamp ni accent como decoración.
- **Don't** hardcodear hex en componentes; pasa siempre por tokens.
- **Don't** volver a esquinas rectas ni a Geist: pertenecen al sistema suizo descartado.

## Defectos conocidos (no canonizados)
- La línea mono pequeña con punto verde sobre el titular de la portada («● Todo se procesa en tu navegador») es un kicker que la build arrastra; no es regla para superficies nuevas.
- Inter se usa por decisión del usuario (ver Decisions Log), no por ser un valor por defecto recomendado.

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-09-03 | Descartada la propuesta "industrial/terminal" (mono en titulares, ámbar) | El usuario la sintió como cliché hacker; no encajaba con el tono deseado. |
| 2026-09-03 | Descartada la propuesta "editorial refinado" (tinta cálida, serif Fraunces, rojo-sello sobre fondo oscuro) | El usuario pidió minimalismo explícito en blanco y negro en su lugar. |
| 2026-09-03 | Aprobada dirección "minimalismo suizo B/N + rojo único" | Coincide con "rápido y sin fricción": sin decoración que compita con la lectura de datos. |
| 2026-09-03 | KEV Watch se integra en la portada en vez de vivir solo en `/tools/kev-watch` | Petición explícita del usuario: no quiere que se sienta como una app externa/separada. |
| 2026-12-19 | Edu aprobó la dirección B «Taller» tras comparar tres maquetas; se descarta el suizo B/N (Geist, sin esquinas) | Panel claro/oscuro con barra lateral y paleta Ctrl+K, portada de caja de pegado con detector, azul de acción, Inter + JetBrains Mono y radio de 10px. |
