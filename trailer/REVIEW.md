# REVIEW · «Largo de piscina» v1

Revisión hecha con `npx hyperframes check --json` (0 errores) y fotogramas en 0,5 · 2,6 · 4,5 · 6,4 · 7,3 · 7,9 · 8,4 · 9,8 · 11,7 · 13,6 · 15,4 · 17,6 · 19,9 · 21,0 · 21,9 · 22,6 · 23,6 · 27,5 s.

## Corregido en esta pasada

- **La cámara de `calles` saltaba a la calle 3 en la revelación.** Los `fromTo` encadenados sobre `#calles-mundo` fijaban su posición de salida al crearse; ahora solo la primera bajada usa `immediateRender`.
- **Asomaban trozos de letra bajo las máscaras** (pilares y «Empieza tu cambio» antes de entrar). La máscara tiene más margen inferior y las palabras parten de `yPercent: 145`.
- **Zona segura:** el bloque del gancho, las calles y el cierre se subieron o encogieron para que todo el texto quede entre y 168 y 1330 px.
- **Mitad inferior vacía** en calles y cierre: corchera de textura a y 1560 (solo textura, sin texto).

## Avisos que se aceptan

- `outside_safe_zone` en las palabras de S2 y en las calles: salen en los fotogramas en que la cámara se mueve (el texto está en otra sección del «mundo»); en reposo todo queda en la banda segura.
- `contrast_aa_failure` en «puedes?» a 1,56 s: la palabra aún está oculta bajo su máscara; cuando aparece va sobre bloque salvia (tinta sobre salvia, contraste alto).
- `text_occluded` en S2 antes de que caigan las palabras: es intencionado.

## BANNED

Sin fondo oscuro con elementos flotando, sin brillos ni partículas, sin tarjetas en fila, logo centrado (no en esquina), sin precios, sin filtros CSS sobre las fotos (el desenfoque solo va en texto). Cumple.

## Pendiente

- Audio medido tras la exportación (`npx hyperframes audio`), objetivo −16 a −14 LUFS y pico ≤ −1 dB. Aún no está escuchado.
