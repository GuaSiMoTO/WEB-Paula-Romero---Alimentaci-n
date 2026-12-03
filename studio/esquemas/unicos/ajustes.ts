import {defineArrayMember, defineField, defineType} from 'sanity'

export const ajustes = defineType({
  name: 'ajustes',
  title: 'Ajustes generales',
  type: 'document',
  groups: [
    {name: 'marca', title: 'Marca', default: true},
    {name: 'contacto', title: 'Contacto'},
  ],
  fields: [
    defineField({
      name: 'marca',
      title: 'Nombre de marca',
      type: 'string',
      group: 'marca',
      validation: (r) => r.required(),
    }),
    defineField({name: 'submarca', title: 'Submarca', type: 'string', group: 'marca'}),
    defineField({
      name: 'nombreCompleto',
      title: 'Nombre completo',
      description: 'Se usa en el título de las páginas y en los datos para Google.',
      type: 'string',
      group: 'marca',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'eslogan',
      title: 'Eslogan',
      description: 'Cada línea se muestra en un renglón.',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      group: 'marca',
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: 'descripcionSeo',
      title: 'Descripción para Google',
      type: 'text',
      rows: 2,
      group: 'marca',
      validation: (r) => [
        r.required(),
        r.max(160).warning('Google suele cortar las descripciones de más de 160 caracteres.'),
      ],
    }),
    defineField({
      name: 'pieFrase',
      title: 'Frase del pie de página',
      type: 'string',
      group: 'marca',
    }),
    defineField({
      name: 'whatsapp',
      title: 'WhatsApp',
      type: 'object',
      group: 'contacto',
      fields: [
        defineField({
          name: 'numero',
          title: 'Número',
          description: 'Con prefijo de país y sin espacios ni «+». Por ejemplo: 34600000000.',
          type: 'string',
          validation: (r) =>
            r
              .required()
              .regex(/^\d{9,15}$/, {name: 'número internacional sin espacios'}),
        }),
        defineField({
          name: 'mensajeGeneral',
          title: 'Mensaje predefinido general',
          type: 'text',
          rows: 2,
          validation: (r) => r.required(),
        }),
      ],
    }),
    defineField({
      name: 'instagram',
      title: 'Instagram',
      type: 'object',
      group: 'contacto',
      fields: [
        defineField({name: 'usuario', title: 'Usuario', type: 'string'}),
        defineField({name: 'url', title: 'Enlace al perfil', type: 'url'}),
      ],
    }),
    defineField({
      name: 'email',
      title: 'Email de contacto',
      type: 'string',
      group: 'contacto',
      validation: (r) => r.email(),
    }),
  ],
  preview: {prepare: () => ({title: 'Ajustes generales'})},
})
