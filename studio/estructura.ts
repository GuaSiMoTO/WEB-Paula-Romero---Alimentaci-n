import type {StructureBuilder, StructureResolver} from 'sanity/structure'

import {SUFIJO_EN} from './esquemas/idioma'

/** Un documento único con su versión en español y en inglés. */
const bilingue = (S: StructureBuilder, id: string, titulo: string) =>
  S.listItem()
    .title(titulo)
    .id(id)
    .child(
      S.list()
        .title(titulo)
        .items([
          S.listItem().singleton(id).title('Español'),
          S.listItem().singleton(`${id}${SUFIJO_EN}`).title('English'),
        ]),
    )

/** Menú lateral del panel, ordenado como lo usará Paula. */
export const estructura: StructureResolver = (S) =>
  S.list()
    .title('Contenido')
    .items([
      S.documentTypeListItem('receta').title('Recetas'),
      S.documentTypeListItem('recurso').title('Recursos digitales'),
      S.documentTypeListItem('edicionMoveSpace').title('Ediciones de Move Space'),
      S.documentTypeListItem('testimonio').title('Testimonios'),
      S.divider(),
      bilingue(S, 'planes', 'Planes y precios'),
      bilingue(S, 'preguntasFrecuentes', 'Preguntas frecuentes'),
      S.divider(),
      S.listItem()
        .title('Páginas')
        .id('paginas')
        .child(
          S.list()
            .title('Páginas')
            .items([
              bilingue(S, 'paginaInicio', 'Inicio'),
              bilingue(S, 'paginaSobreMi', 'Sobre mí'),
              bilingue(S, 'paginaAsesoramiento', 'Asesoramiento'),
              bilingue(S, 'paginaMoveSpace', 'Move Space'),
            ]),
        ),
      S.documentTypeListItem('textoLegal').title('Textos legales'),
      S.divider(),
      bilingue(S, 'ajustes', 'Ajustes generales'),
    ])
