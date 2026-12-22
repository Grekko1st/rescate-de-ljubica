# Juego instalable: diseño

**Intención.** Instalar el juego con su icono en iPhone, iPad, Mac, Windows y Android, y jugarlo sin internet.

**Alternativas.** Aplicación web instalable (elegida por el usuario): gratis y para todos los equipos. Tiendas de aplicaciones: cuota y revisión.

**Decisiones**
- `manifest.webmanifest`: pantalla completa, horizontal, rutas relativas para funcionar en GitHub Pages.
- `sw.js`: abre desde la copia guardada y la renueva en segundo plano; una versión nueva aparece en la apertura siguiente. Solo guarda respuestas correctas.
- La letra va dentro de `index.html`, que sigue funcionando suelto.
- Icono: yelmo de Andrés sobre la luna, dibujado con el motor del juego.

**Fuera de alcance.** Tiendas, cuentas y sincronización de partidas.
