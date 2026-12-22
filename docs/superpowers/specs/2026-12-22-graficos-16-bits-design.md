# Gráficos de 16 bits: diseño

**Intención.** Que el juego se vea pulido y sombrío, cercano a Super Castlevania IV, y corregir los fallos hallados en la revisión.

**Objetivos**
- Héroes, Ljubica, 7 tribus, jefes y animales redibujados: contorno, volumen, luz, más poses y capa animada. Silueta propia por jefe.
- Personajes de unos 34 px de alto, con zona de impacto acorde.
- Fondos de 4 o 5 capas con niebla, nubes y luz; suelo propio por nivel.
- Antorchas que iluminan, efectos de golpe, marcador y portada góticos.
- Corregir: puntaje al reiniciar, pausa con mando, empuje contra muros, aldeanos sobre el vacío, agradecimiento con el nombre equivocado.

**Fuera de alcance.** Controles, mapas, historia, formato de guardado y música no cambian.

**Lo que sería un fracaso.** Copiar gráficos de Konami, perder fluidez en iPhone, dejar niveles imposibles o cambiar la dificultad.

**Restricciones.** Un solo `index.html`, sin dependencias, lienzo lógico de 480x270.

**Alternativas**
- Personajes al tamaño actual: combate idéntico, menor salto visual.
- Personajes grandes (elegida por el usuario): más detalle; obliga a reajustar ataques y proyectiles.

**Decisiones del constructor.** Los sprites se dibujan por código a resolución lógica en un lienzo auxiliar, con contorno automático y caché de cuadros. Fondos y suelo se prerenderizan al cargar el nivel.
