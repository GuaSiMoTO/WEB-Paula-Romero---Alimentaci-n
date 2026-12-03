# SPEC · «Largo de piscina»

> Borrador. Los tiempos de SHOTS se recolocan sobre los golpes reales de la pista en cuanto esté elegida (`npx hyperframes beats`). Las fotos de Paula vienen de su Instagram; mientras no estén, cada hueco lleva un marcador con etiqueta.

```text
GOAL:    quien lo ve piensa «Paula me organiza la comida alrededor de mis entrenos, sin dietas
         raras» y le escribe por WhatsApp o pulsa el enlace de la bio.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps (reel de Instagram).
TIME:    28 s x 30 = 840 frames. Música a 120-128 bpm: a 124 bpm, 1 beat = 14,5 frames y
         1 compás = 58 frames. Cambio de plano o de disposición en cada compás.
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
  S1 gancho      0-75 f     Foto de Paula en el agua a sangre (escala 1,00 → 1,06). La corchera entra
                            en diagonal de abajo izquierda a arriba derecha (16 f). Lectura:
                            «¿Entrenas a tope…» (f 0-40) y «…y comes como puedes?» (f 36-75).
                            El fotograma 0 ya tiene la foto y la primera línea. Whoosh suave al
                            entrar la corchera.
  S2 tensión     75-180 f   La cámara baja siguiendo la corchera (y −1920 en 16 f). Fondo crema.
                            Cuatro palabras, una por beat: «Turnos», «Entrenos», «Tuppers», «Prisas»,
                            que chocan contra la corchera y la doblan (onda de 40 px). Pop en cada una.
  S3 revelación  180-270 f  La corchera se tensa recta (golpe) y un campo salvia sube desde
                            abajo y cubre la pantalla (14 f). Lectura: «Alimenta tus objetivos»
                            (2 líneas, 140 px). Mantener 40 f.
  S4 calles      270-630 f  Plano secuencia: la cámara baja una calle por compás (unos 90 f cada una).
                            Calle = foto de Paula (recorte de 1080 x 900, con empuje de 1,00 a 1,05)
                            + rótulo «CALLE n» + pilar (Kanile, 128 px) + una línea literal de la web
                            (Kanile Light, 56 px):
                              1  100 % online · «Estés donde estés»
                              2  Personalizado · «Tus horarios, tus entrenos»
                              3  Acompañamiento · «Cada mensaje lo contesto yo»
                              4  A tu ritmo · «Cambios sostenibles, sin dietas restrictivas»
                            Whoosh en cada bajada (3 tomas alternadas) y pop al aterrizar el pilar.
  S5 desenlace   630-720 f  Fondo tinta. «Sin dietas restrictivas» (blanco roto, 132 px) en un golpe;
                            un compás después, «Transforma tus hábitos». Un bloque salvia barre por
                            detrás de «hábitos», que pasa a tinta sobre salvia (la marca no usa la
                            salvia como color de texto). Subida en la música que cae aquí.
  S6 cierre      720-840 f  Los flotadores de la corchera se agrupan en una estrella de 4 puntas
                            (18 f) y la estrella se convierte en el monograma (12 f). Fondo blanco.
                            Después aparece el logo completo de una pasada de máscara (al 62 % del
                            ancho, centrado). Bajo el logo: «Empieza tu cambio» (Kanile, 84 px) y
                            «Escríbeme por WhatsApp · link en bio» (Inter 700, 36 px). Mantener
                            ≥ 60 f. Impacto en la llegada del logo y fundido de música de 1,5 s.
BANNED:  fondo oscuro con elementos pequeños flotando; glow, bloom, partículas y destellos;
         degradados morados o azules y tarjetas de cristal; papel crema con serif cursiva y
         etiquetas «01 / 02» en monoespaciada; todo centrado y apareciendo a la vez con fundido
         hacia arriba; texto que se mueve mientras se lee; marcos, esquinas y HUD; tres tarjetas
         en fila; logo en una esquina; precios de cualquier tipo; capturas de la web atenuadas
         con un título encima; filtros CSS sobre fotos.
QA:      f 0 (miniatura: foto + texto legibles), f 150 (palabras de la tensión), f 240 (revelación),
         f 320 / 410 / 500 / 590 (cada calle: pilar dentro de la banda segura y foto sin cortar la
         cara), f 690 (desenlace), f 800 (logo completo + llamada a la acción, todo dentro de
         y 168-1330), y el paso de una calle a otra (f 355-370) para comprobar que no salta.
```
