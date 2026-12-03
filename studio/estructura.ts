import type {StructureResolver} from 'sanity/structure'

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
      S.listItem().singleton('planes'),
      S.listItem().singleton('preguntasFrecuentes'),
      S.divider(),
      S.listItem()
        .title('Páginas')
        .id('paginas')
        .child(
          S.list()
            .title('Páginas')
            .items([
              S.listItem().singleton('paginaInicio'),
              S.listItem().singleton('paginaSobreMi'),
              S.listItem().singleton('paginaAsesoramiento'),
              S.listItem().singleton('paginaMoveSpace'),
            ]),
        ),
      S.documentTypeListItem('textoLegal').title('Textos legales'),
      S.divider(),
      S.listItem().singleton('ajustes'),
    ])
