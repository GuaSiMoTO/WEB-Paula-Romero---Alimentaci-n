import {defineArrayMember, defineField, defineType} from 'sanity'

export const preguntasFrecuentes = defineType({
  name: 'preguntasFrecuentes',
  title: 'Preguntas frecuentes',
  type: 'document',
  fields: [
    defineField({
      name: 'preguntas',
      title: 'Preguntas',
      description: 'Arrastra para cambiar el orden.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'pregunta',
          title: 'Pregunta',
          type: 'object',
          fields: [
            defineField({
              name: 'pregunta',
              title: 'Pregunta',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'respuesta',
              title: 'Respuesta',
              type: 'text',
              rows: 4,
              validation: (r) => r.required(),
            }),
          ],
          preview: {select: {title: 'pregunta', subtitle: 'respuesta'}},
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Preguntas frecuentes'})},
})
