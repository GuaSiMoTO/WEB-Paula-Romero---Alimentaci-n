import {defineArrayMember, defineType} from 'sanity'

/** Texto con formato (títulos, listas, negrita, enlaces y tablas) para los textos legales. */
export const textoEnriquecido = defineType({
  name: 'textoEnriquecido',
  title: 'Texto con formato',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        {title: 'Normal', value: 'normal'},
        {title: 'Título', value: 'h2'},
        {title: 'Subtítulo', value: 'h3'},
      ],
      lists: [
        {title: 'Viñetas', value: 'bullet'},
        {title: 'Numerada', value: 'number'},
      ],
      marks: {
        decorators: [
          {title: 'Negrita', value: 'strong'},
          {title: 'Cursiva', value: 'em'},
        ],
        annotations: [
          {
            name: 'link',
            title: 'Enlace',
            type: 'object',
            fields: [
              {
                name: 'href',
                title: 'Dirección',
                type: 'url',
                validation: (r) =>
                  r.uri({allowRelative: true, scheme: ['http', 'https', 'mailto', 'tel']}),
              },
            ],
          },
        ],
      },
    }),
    defineArrayMember({type: 'tabla'}),
  ],
})
