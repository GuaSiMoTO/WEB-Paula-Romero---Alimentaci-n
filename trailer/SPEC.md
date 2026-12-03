# SPEC · «Largo de piscina»

> Versión 1 montada. Música: pista A del catálogo de HeyGen (`assets/audio/musica.wav`), 128 bpm; golpe k en 0,485 + 0,46875·k s; compases en 0,015 · 1,885 · 3,765 · 5,635 · 7,515 · 9,385 · 11,26 · 13,135 · 15,01 · 16,885 · 18,76 · 20,635 · 22,51 · 24,385 · 26,265 s. Subidas de energía en 7,5 y 15,0 s.
> Fotos: `paula-salto.jpg` (gancho), platos 16 / 11 / 09 / 14 (calles) y `paula-retrato.png` (cierre).

```text
GOAL:    quien lo ve piensa «Paula me organiza la comida alrededor de mis entrenos, sin dietas
         raras» y le escribe por WhatsApp o pulsa el enlace de la bio.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps (reel de Instagram).
TIME:    28 s x 30 = 840 frames. Música a 128 bpm: 1 beat = 14,06 frames y
         1 compás = 56,25 frames. Cambio de plano o de disposición en cada compás.
LOOK:    fondo #FFFFFF (sin grano); campos de color: salvia #C3D19D y crema #F5F1E6.
         Tinta #1E0A02 para todo lo que se lee y blanco roto #FFFDF8 sobre tinta o foto.
         Acento salvia: nunca en texto, solo en campos, la estrella y los flotadores.
         Verde #4A5A28 solo en el flotador marcador de la corchera (1 de cada 8).
         Titulares: Kanile Regular, 128-150 px (6,7-7,8 % del alto), tracking -1 %, interlineado 0,95.
         Subtítulos: Kanile Light, 64 px. Rótulos de calle: Inter 700, MAYÚSCULAS, 34 px,
         tracking 0,22 em (el mismo tratamiento que «ALIMENTACIÓN» en el logo).
         Medio: fotografías de Paula a sangre o en recortes rectangulares sin radio (la web usa
         radio 0) más la corchera de la web: puntos salvia de 32 px cada 40 px con un punto
         verde cada 320 px.
         Luz y profundidad: sin sombras ni viñeta; la profundidad la dan las capas (la foto
         detrás, la corchera delante y el texto encima).
OBJECTS: corchera de piscina = fila de flotadores circulares (salvia y uno verde de cada 8), con
         un ligero vaivén vertical de 6 px, como en el agua.
         Estrella norte = path de 4 puntas de Star.astro (M50 0 57 43 100 50 …), en salvia.
         Logo = logo-completo.jpg y monograma.png, los archivos reales, nunca redibujados.
         Calle = franja horizontal a pantalla completa con su número (CALLE 1…4) y dos
         corcheras que la delimitan arriba y abajo.
MOTION:  entrar: power3.out, 12-16 frames. Mover cámara: power2.inOut, 14-18 frames, con 4 frames
         de blur de movimiento (scaleY 1,04) en el recorrido. Salir: power2.in, 8-10 frames.
         Texto: entra palabra a palabra con máscara (clip), escalonado 3 frames; una vez colocado,
         no se mueve.
         Golpes: tl.set a 0 ms sobre el beat; los movimientos que caen en golpe empiezan
         2-5 frames antes.
         Una acción principal por plano; las secundarias recorren un 60 % y empiezan 4 frames después.
SHOTS:   (zona segura de texto: y 168-1330 px; nada de texto bajo x 900 a la derecha a partir de y 900)
  gancho     0-7,515 s     S1 · paula-salto a lo ancho (1080 x 1621, empuje 1,00 → 1,05). «¿Entrenas
             (compositions/  a tope…» en bloques de tinta desde el fotograma 0; «…y comes como puedes?»
              gancho.html)   en bloques salvia en el golpe de 1,89 s. Corchera entra en 0,25 s.
                           Cámara baja 1920 px en 3,62-4,15 s (chapoteo).
                           S2 · fondo crema: «Turnos», «Entrenos», «Tuppers», «Prisas» caen y se apilan
                           sobre la corchera en 4,23 · 5,17 · 6,11 · 7,05 s (pop + la corchera rebota).
                           Campo salvia sube y cubre en 7,07-7,515 s.
  calles     7,515-17,2 s  Revelación «Alimenta tus objetivos» (140 px) en 7,55 s. Plano secuencia:
             (calles.html)  la cámara baja una calle por compás (llegadas en 9,39 · 11,26 · 13,14 ·
                           15,01 s, whoosh alternado). Calle = corchera arriba y abajo + plato
                           (1080 x 720, empuje 1,00 → 1,05) + «CALLE n» + pilar (108 px) + frase:
                             1  plato-16 · 100 % online · «Estés donde estés»
                             2  plato-11 · Personalizado · «Tus horarios, tus entrenos»
                             3  plato-09 · Acompañamiento · «Cada mensaje lo contesto yo»
                             4  plato-14 · A tu ritmo · «Cambios sostenibles»
  desenlace  16,885-20,6 s La tinta sube sobre la calle 4 (whoosh). «Sin dietas restrictivas» (132 px)
             (desenlace.html) palabra a palabra; en 18,76 s «Transforma tus hábitos»; en 19,2 s un
                           bloque salvia barre por detrás de «hábitos», que pasa a tinta.
  cierre     20,635-28 s   Los 10 flotadores se juntan en el centro, nace la estrella y se convierte en
             (cierre.html)  el monograma; el monograma sube a su sitio y el logo completo se abre en el
                           golpe de 22,51 s (subida + impacto). El retrato de Paula baja como un telón
                           (1080 x 900, hasta la camiseta), «Empieza tu cambio» (84 px), «Escríbeme por WhatsApp · link en
                           bio» (Inter 700, 30 px) y la corchera vuelve abajo. Se mantiene hasta 28 s
                           con fundido de música de 1,5 s.
BANNED:  fondo oscuro con elementos pequeños flotando; glow, bloom, partículas y destellos;
         degradados morados o azules y tarjetas de cristal; papel crema con serif cursiva y
         etiquetas «01 / 02» en monoespaciada; todo centrado y apareciendo a la vez con fundido
         hacia arriba; texto que se mueve mientras se lee; marcos, esquinas y HUD; tres tarjetas
         en fila; logo en una esquina; precios de cualquier tipo; capturas de la web atenuadas
         con un título encima; filtros CSS sobre fotos.
QA:      0 s (miniatura: foto + texto legibles), 6,4 s (palabras apiladas), 7,9 s (revelación),
         9,8 / 11,7 / 13,6 / 15,4 s (cada calle), 19,9 s (desenlace), 22,0 s (monograma),
         23,6 y 27,5 s (logo + retrato + llamada a la acción, todo dentro de y 168-1330).
```
