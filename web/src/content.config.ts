/**
 * Colecciones de contenido editable.
 * Hoy se leen de archivos en src/data/*; cuando Paula tenga su proyecto de Sanity,
 * basta con cambiar cada `loader` por el de Sanity manteniendo estos esquemas.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const recetas = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/data/recetas' }),
  schema: z.object({
    titulo: z.string(),
    descripcion: z.string(),
    tipo: z.enum(['Desayuno', 'Comida', 'Cena', 'Snack']),
    minutos: z.number().int().positive(),
    raciones: z.number().int().positive(),
    ingredientes: z.array(z.string()).min(1),
    pasos: z.array(z.string()).min(1),
    fecha: z.coerce.date(),
    destacada: z.boolean().default(false),
    publicada: z.boolean().default(true),
    ejemplo: z.boolean().default(false),
  }),
});

const recursos = defineCollection({
  loader: glob({ pattern: '**/[^_]*.json', base: './src/data/recursos' }),
  schema: z
    .object({
      titulo: z.string(),
      descripcion: z.string(),
      formato: z.string(),
      acceso: z.enum(['gratis', 'pago']),
      archivo: z.string().optional(),
      precio: z.number().positive().optional(),
      precioEjemplo: z.boolean().default(false),
      orden: z.number().default(100),
      publicado: z.boolean().default(true),
    })
    .refine((r) => (r.acceso === 'gratis' ? !!r.archivo : r.precio !== undefined), {
      message: 'Un recurso gratis necesita «archivo»; uno de pago necesita «precio».',
    }),
});

const ediciones = defineCollection({
  loader: glob({ pattern: '**/[^_]*.json', base: './src/data/move-space' }),
  schema: z.object({
    titulo: z.string(),
    fecha: z.coerce.date().optional(),
    fechaTexto: z.string().optional(),
    lugar: z.string(),
    descripcion: z.string(),
    plazas: z.number().int().positive().optional(),
    estado: z.enum(['proxima', 'abierta', 'completa', 'celebrada']),
    inscripcion: z.enum(['formulario', 'whatsapp']),
    colaboradores: z.array(z.string()).default([]),
  }),
});

const testimonios = defineCollection({
  loader: glob({ pattern: '**/[^_]*.json', base: './src/data/testimonios' }),
  schema: z.object({
    texto: z.string(),
    autor: z.string(),
    objetivo: z.string().optional(),
    meses: z.number().int().positive().optional(),
    autorizado: z.boolean(),
    orden: z.number().default(100),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/data/legal' }),
  schema: z.object({
    titulo: z.string(),
    descripcion: z.string(),
    orden: z.number(),
    revisado: z.boolean().default(false),
  }),
});

export const collections = { recetas, recursos, ediciones, testimonios, legal };
