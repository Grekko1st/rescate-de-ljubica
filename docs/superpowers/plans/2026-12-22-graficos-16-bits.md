# Gráficos de 16 bits: plan

**Objetivo:** gráficos de 16 bits y cinco fallos corregidos, en un solo `index.html`.
**Diseño:** `docs/superpowers/specs/2026-12-22-graficos-16-bits-design.md`
**Arquitectura:** clase `Px` (lienzo de píxeles con luz, tramado y contorno). Con ella se generan sprites articulados con caché, fondos y suelo.
**Pruebas:** `node tests/juego.test.js` (Playwright).

## Riesgos a cubrir con pruebas
- Un jefe más grande que el salto: su caja de colisión no crece.
- Lobos bajos inalcanzables para espada, flecha o lanza de héroes más altos.
- Caché de sprites sin límite.
- Cuadros lentos en el teléfono.
- Contacto con un muro durante el empuje.

## Tareas
- [x] 1. Pruebas de los cinco fallos (deben fallar) y corrección.
- [x] 2. `Px` y personajes: `drawMan(x,y,o)`, `drawHorse`, `drawWolf`, `drawCrow`; tamaños nuevos en `CHARS` y `EK`.
- [x] 3. Fondos por capas `renderBG()` y suelo `renderTiles()` por tema.
- [x] 4. Objetos, luces, efectos, marcador, portada y menús.
- [x] 5. Revisión visual de los 7 niveles, rendimiento, README.
