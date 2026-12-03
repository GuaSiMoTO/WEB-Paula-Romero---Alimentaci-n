import {defineArrayMember, defineField, defineType} from 'sanity'

import {traduccion} from '../idioma'

const ESTADOS = [
  {title: 'Próxima (aún sin inscripción)', value: 'proxima'},
  {title: 'Inscripción abierta', value: 'abierta'},
  {title: 'Completa', value: 'completa'},
  {title: 'Celebrada (no se muestra)', value: 'celebrada'},
]

export const edicionMoveSpace = defineType({
  name: 'edicionMoveSpace',
  title: 'Edición de Move Space',
  type: 'document',
  fields: [
    defineField({name: 'titulo', title: 'Título', type: 'string', validation: (r) => r.required()}),
    defineField({
      name: 'fecha',
      title: 'Fecha',
      type: 'date',
      validation: (r) =>
        r.custom((valor, {document}) =>
          !valor && !document?.fechaTexto
            ? {
                message: 'Sin fecha ni «texto de fecha», la web no mostrará cuándo es.',
                level: 'warning',
              }
            : true,
        ),
    }),
    defineField({
      name: 'fechaTexto',
      title: 'Texto de fecha',
      description: 'Se muestra si no hay fecha. Por ejemplo: «Fecha por anunciar».',
      type: 'string',
    }),
    defineField({name: 'lugar', title: 'Lugar', type: 'string', validation: (r) => r.required()}),
    defineField({
      name: 'descripcion',
      title: 'Descripción',
      type: 'text',
      rows: 3,
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'plazas',
      title: 'Plazas',
      type: 'number',
      validation: (r) => r.integer().positive(),
    }),
    defineField({
      name: 'estado',
      title: 'Estado',
      type: 'string',
      options: {list: ESTADOS, layout: 'radio'},
      initialValue: 'proxima',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'inscripcion',
      title: 'Inscripción por',
      type: 'string',
      options: {
        list: [
          {title: 'Formulario de la web', value: 'formulario'},
          {title: 'WhatsApp', value: 'whatsapp'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'formulario',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'colaboradores',
      title: 'Colaboradores',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
    }),
    traduccion([
      defineField({name: 'titulo', title: 'Title', type: 'string'}),
      defineField({name: 'fechaTexto', title: 'Date text', type: 'string'}),
      defineField({name: 'lugar', title: 'Place', type: 'string'}),
      defineField({name: 'descripcion', title: 'Description', type: 'text', rows: 3}),
    ]),
  ],
  orderings: [{title: 'Fecha', name: 'fechaAsc', by: [{field: 'fecha', direction: 'asc'}]}],
  preview: {
    select: {title: 'titulo', fecha: 'fecha', fechaTexto: 'fechaTexto', estado: 'estado'},
    prepare: ({title, fecha, fechaTexto, estado}) => ({
      title,
      subtitle: [fecha ?? fechaTexto, ESTADOS.find((e) => e.value === estado)?.title]
        .filter(Boolean)
        .join(' · '),
    }),
  },
})
