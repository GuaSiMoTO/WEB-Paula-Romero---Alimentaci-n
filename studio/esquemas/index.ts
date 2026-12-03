import {edicionMoveSpace} from './documentos/edicionMoveSpace'
import {receta} from './documentos/receta'
import {recurso} from './documentos/recurso'
import {testimonio} from './documentos/testimonio'
import {textoLegal} from './documentos/textoLegal'
import {tabla} from './objetos/tabla'
import {textoEnriquecido} from './objetos/textoEnriquecido'
import {tituloTexto} from './objetos/tituloTexto'
import {ajustes} from './unicos/ajustes'
import {paginaAsesoramiento, paginaInicio, paginaMoveSpace, paginaSobreMi} from './unicos/paginas'
import {planes} from './unicos/planes'
import {preguntasFrecuentes} from './unicos/preguntasFrecuentes'

/** Documentos únicos: tienen un id fijo igual a su tipo y se editan en el sitio. */
export const UNICOS = [
  'ajustes',
  'paginaInicio',
  'paginaSobreMi',
  'paginaAsesoramiento',
  'paginaMoveSpace',
  'planes',
  'preguntasFrecuentes',
] as const

export const tiposDeEsquema = [
  // Objetos
  tituloTexto,
  tabla,
  textoEnriquecido,
  // Colecciones
  receta,
  recurso,
  edicionMoveSpace,
  testimonio,
  textoLegal,
  // Únicos
  ajustes,
  paginaInicio,
  paginaSobreMi,
  paginaAsesoramiento,
  paginaMoveSpace,
  planes,
  preguntasFrecuentes,
]
