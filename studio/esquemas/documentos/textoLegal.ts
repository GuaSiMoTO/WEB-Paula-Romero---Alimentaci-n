import {defineField, defineType} from 'sanity'

import {traduccion} from '../idioma'

export const textoLegal = defineType({
  name: 'textoLegal',
  title: 'Texto legal',
  type: 'document',
  fields: [
    defineField({name: 'titulo', title: 'Título', type: 'string', validation: (r) => r.required()}),
    defineField({
      name: 'slug',
      title: 'Dirección web',
      description: 'Parte final de la URL (/legal/…). No la cambies una vez publicada.',
      type: 'slug',
      options: {source: 'titulo', maxLength: 80},
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'descripcion',
      title: 'Descripción',
      type: 'text',
      rows: 2,
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'orden',
      title: 'Orden en el pie de página',
      type: 'number',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'revisado',
      title: 'Revisado por un profesional',
      description: 'Mientras esté desactivado, la página muestra el aviso de borrador.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'contenido',
      title: 'Contenido',
      type: 'textoEnriquecido',
      validation: (r) => r.required(),
    }),
    traduccion(
      [
        defineField({name: 'titulo', title: 'Title', type: 'string'}),
        defineField({
          name: 'slug',
          title: 'Dirección web en inglés',
          description: 'Parte final de la URL (/en/legal/…). No la cambies una vez publicada.',
          type: 'slug',
          options: {source: 'en.titulo', maxLength: 80},
        }),
        defineField({name: 'descripcion', title: 'Description', type: 'text', rows: 2}),
        defineField({
          name: 'revisado',
          title: 'Traducción revisada por un profesional',
          type: 'boolean',
          initialValue: false,
        }),
        defineField({name: 'contenido', title: 'Content', type: 'textoEnriquecido'}),
      ],
      {
        descripcion:
          'Rellénala para que el texto aparezca en la web en inglés. El orden se toma de la versión en español.',
        obligatorios: ['titulo', 'slug', 'descripcion', 'contenido'],
      },
    ),
  ],
  orderings: [{title: 'Orden', name: 'orden', by: [{field: 'orden', direction: 'asc'}]}],
  preview: {
    select: {title: 'titulo', revisado: 'revisado'},
    prepare: ({title, revisado}) => ({title, subtitle: revisado ? 'Revisado' : 'Borrador'}),
  },
})
