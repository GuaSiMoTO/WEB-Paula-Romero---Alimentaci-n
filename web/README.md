# Web de Paula Romero Alimentación

Web de asesoramiento nutricional online hecha con [Astro](https://astro.build). Es un sitio estático: rápido, sin base de datos y sin cuota de alojamiento.

## Puesta en marcha

Requisitos: Node.js 24 o superior.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera la web en dist/
npm test         # pruebas del asistente y de los enlaces de WhatsApp
```

## Dónde se cambia cada cosa

| Qué | Archivo |
| --- | --- |
| Textos generales, menú, WhatsApp, Instagram, pasos, pilares | `src/data/site.json` |
| Planes, precios, prestaciones y condiciones | `src/data/planes.json` |
| Preguntas frecuentes | `src/data/faq.json` |
| Recetas (una por archivo) | `src/data/recetas/*.md` |
| Recursos gratis y de pago (uno por archivo) | `src/data/recursos/*.json` |
| Ediciones de Move Space | `src/data/move-space/*.json` |
| Testimonios (solo se publican con `"autorizado": true`) | `src/data/testimonios/*.json` |
| Textos legales | `src/data/legal/*.md` |
| PDF de los recursos gratuitos | `public/recursos/` |
| Colores y tipografía | `src/styles/base.css` (tokens) y `src/styles/tema.css` |

Los campos de recetas, recursos, ediciones y testimonios se validan al compilar (`src/content.config.ts`): si falta un dato obligatorio, la compilación avisa del archivo y el campo.

### Añadir una receta

Crea `src/data/recetas/nombre-de-la-receta.md` copiando una existente. El nombre del archivo es la dirección de la página (`/recetas/nombre-de-la-receta/`).

### Añadir un recurso

- **Gratis:** sube el PDF a `public/recursos/` y crea un `.json` con `"acceso": "gratis"` y `"archivo": "/recursos/tu-archivo.pdf"`.
- **De pago:** crea un `.json` con `"acceso": "pago"` y `"precio"`. La venta se gestiona por WhatsApp.

## Variables de entorno

Ver `.env.example`.

| Variable | Valor | Efecto |
| --- | --- | --- |
| `PUBLIC_INDEXAR` | `true` solo al publicar | Quita el `noindex`, abre `robots.txt` y oculta los testimonios de ejemplo |
| `PUBLIC_UMAMI_ID` | ID de Umami Cloud | Activa la analítica sin cookies |

## Despliegue en Netlify

1. Sube el proyecto a un repositorio de GitHub a nombre de Paula.
2. En Netlify, «Add new site» → importa el repositorio. `netlify.toml` (en la raíz) ya indica la carpeta `web`, el comando y la carpeta de salida.
3. En «Forms», activa la detección de formularios: aparecerán `contacto` y `move-space`. Configura la notificación por email.
4. Conecta el dominio y, el día del lanzamiento, cambia `PUBLIC_INDEXAR` a `true`.

## Eventos de analítica

`whatsapp_click` (con origen), `quiz_start`, `quiz_result`, `form_submit`, `move_space_signup`, `download`, `resource_request`, `cta_hero`, `cta_header`.

## Pendiente antes de publicar

- Logotipo en SVG o PNG transparente (ahora se usa el JPEG).
- Licencia web de la tipografía Kanile (Say Studio) y conversión de `public/fonts/*.ttf` a WOFF2.
- Fotografías propias (los recuadros «Foto propia» son marcadores).
- Número de WhatsApp profesional (`site.json` → `whatsapp.numero`).
- Biografía, credenciales, condiciones comerciales y textos legales revisados.
- Conectar Sanity como panel de edición (ver abajo).

## Panel de edición (Sanity)

Hoy el contenido vive en `src/data/`. Para que Paula edite desde un panel web:

1. Crear la cuenta y el proyecto de Sanity a nombre de Paula (`npm create sanity@latest`).
2. Recrear en Sanity los esquemas de `src/content.config.ts` (mismos campos).
3. Sustituir cada `loader` de `glob` por el cargador de Sanity y configurar un webhook de Sanity → Netlify para regenerar la web al publicar.
