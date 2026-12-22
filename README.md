# El Rescate de Ljubica

Juego de plataformas de acción al estilo de los clásicos góticos de 16 bits. Andrés, caballero medieval, debe rescatar a su esposa Ljubica y a sus dos hijos, raptados por la horda de Atila, liberando en el camino a los cautivos de los pueblos bárbaros más feroces de la historia.

Funciona en **iPhone, iPad y Mac** desde Safari (o cualquier navegador moderno): todo el juego está en `index.html`, que también funciona suelto.

## Cómo jugar

- Abre `index.html` en el navegador. En iPhone, gíralo en horizontal.
- También se puede instalar como app: ver «Instalar».

### Instalar

Con el juego publicado en una dirección web (por ejemplo GitHub Pages: *Settings → Pages → Deploy from a branch → main, / (root)*):

| Equipo | Cómo |
|---|---|
| iPhone y iPad | Safari → Compartir → Añadir a pantalla de inicio |
| Mac | Safari → Archivo → Añadir al Dock, o Chrome → Instalar |
| Windows y Android | Chrome o Edge → Instalar |

Tras la primera apertura funciona sin conexión. Las versiones nuevas llegan solas en la apertura siguiente.

### Controles

| Acción | Teclado (Mac) | Táctil |
|---|---|---|
| Moverse | ← → (o A / D) | Cruceta izquierda |
| Saltar | Espacio, Z o ↑ | SALTO |
| Atacar | X o J | GOLPE |
| Poder especial (gasta 1 de fe) | C o K | PODER |
| Bajar de una plataforma | ↓ | — |
| Pausa | Esc o P | Botón de pausa |

También acepta mando de juego (Start pausa).

## Los 7 niveles

| # | Nivel | Enemigos | Jefe | Rescate |
|---|---|---|---|---|
| 1 | La Aldea en Llamas | Visigodos | Alarico | — |
| 2 | El Bosque de Teutoburgo | Germanos | Arminio | — |
| 3 | El Fiordo Helado | Vikingos | Ivar el Deshuesado | Primer hijo (arquero) |
| 4 | Las Ruinas de Cartago | Vándalos | Genserico | — |
| 5 | La Estepa Infinita | Mongoles | Subotai | Segundo hijo (lancero) |
| 6 | El Paso de los Hunos | Hunos | Bleda | — |
| 7 | La Fortaleza del Azote de Dios | Horda de Atila | Atila | Ljubica |

Los hijos rescatados se pueden elegir como personaje antes de cada nivel. Romper las jaulas libera a los aldeanos (cada 3 liberados dan una vida extra). El progreso se guarda en el navegador.

## Personalizar

Los nombres de los personajes están al inicio del script en `index.html`:

```js
const NOMBRES={andres:'Andrés',hijo1:'Primer Hijo',hijo2:'Segundo Hijo',esposa:'Ljubica'};
```


## Gráficos y pruebas

Todo el arte es original y se genera por código al cargar: sprites articulados, fondos por capas y suelo propio de cada nivel. No hay imágenes externas.

Las pruebas usan Playwright:

```bash
node tests/juego.test.js
node tests/instalable.test.js
```
