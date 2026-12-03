# Panel de edición (Sanity Studio)

Panel desde el que Paula editará el contenido de la web sin tocar código. Los esquemas reproducen los de `web/src/content.config.ts` y los datos de `web/src/data/`.

> **Estado:** esquemas y panel listos y validados. Falta el proyecto de Sanity a nombre de Paula, importar el contenido y que la web lea de Sanity (hoy sigue leyendo de `web/src/data/`).

## Qué puede editar Paula

| Menú | Tipo | Equivale a |
| --- | --- | --- |
| Recetas | colección | `recetas/*.md` (el cuerpo pasa a ser el campo «Consejo») |
| Recursos digitales | colección | `recursos/*.json` (el PDF se sube al panel) |
| Ediciones de Move Space | colección | `move-space/*.json` |
| Testimonios | colección | `testimonios/*.json` |
| Planes y precios | documento único | `planes.json` (Básico y Premium son fijos) |
| Preguntas frecuentes | documento único | `faq.json` |
| Páginas → Inicio, Sobre mí, Asesoramiento, Move Space | documentos únicos | Las secciones correspondientes de `site.json` |
| Textos legales | colección | `legal/*.md` (texto con formato y tablas) |
| Ajustes generales | documento único | Marca, SEO y contacto de `site.json` |

El **menú de navegación** (`nav` de `site.json`) se queda en el código, porque sus enlaces dependen de las rutas de la web.

## Uso

```bash
cd studio
npm install
cp .env.example .env     # y poner el id del proyecto de Paula
npm run dev              # http://localhost:3333
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Panel en local |
| `npm run validar` | Comprueba que los esquemas son correctos |
| `npm run build` | Compila el panel |
| `npm run deploy` | Publica el panel en `https://paularomero.sanity.studio` |
| `npm run migracion` | Genera `migracion/contenido.ndjson` a partir de `web/src/data/` |

## Puesta en marcha con la cuenta de Paula

1. Paula crea la cuenta y un proyecto en [sanity.io/manage](https://www.sanity.io/manage) (plan gratuito, dataset `production`) y te invita como administrador.
2. Pon el id del proyecto en `studio/.env`.
3. `npx sanity login`
4. Importa el contenido actual:
   ```bash
   npm run migracion
   npx sanity datasets import migracion/contenido.ndjson production --replace
   npx sanity documents validate -y
   ```
   Los ids son fijos, así que repetir la importación con `--replace` sobrescribe en lugar de duplicar.
5. `npm run deploy` para publicar el panel.
6. En **API → CORS origins**, añadir la dirección de la web y la de Netlify.

Después queda conectar la web: cambiar los `loader` de `web/src/content.config.ts` por consultas a Sanity y crear el webhook que relance el despliegue de Netlify al publicar.
