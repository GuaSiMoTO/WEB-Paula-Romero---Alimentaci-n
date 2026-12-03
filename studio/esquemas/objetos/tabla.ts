import {defineArrayMember, defineField, defineType} from 'sanity'

/** Tabla sencilla para los textos legales. La primera fila puede ser la cabecera. */
export const tabla = defineType({
  name: 'tabla',
  title: 'Tabla',
  type: 'object',
  fields: [
    defineField({
      name: 'encabezado',
      title: 'La primera fila es la cabecera',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'filas',
      title: 'Filas',
      type: 'array',
      validation: (r) => r.required().min(1),
      of: [
        defineArrayMember({
          name: 'fila',
          title: 'Fila',
          type: 'object',
          fields: [
            defineField({
              name: 'celdas',
              title: 'Celdas',
              type: 'array',
              of: [defineArrayMember({type: 'string'})],
              validation: (r) => r.required().min(1),
            }),
          ],
          preview: {
            select: {celdas: 'celdas'},
            prepare: ({celdas}) => ({title: (celdas ?? []).join(' · ') || 'Fila vacía'}),
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {filas: 'filas'},
    prepare: ({filas}) => ({
      title: 'Tabla',
      subtitle: `${filas?.length ?? 0} filas`,
    }),
  },
})
