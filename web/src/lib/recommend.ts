/**
 * Lógica del asistente «Encuentra tu plan».
 * Reglas del briefing: Básico = una revisión mensual; Premium = dos revisiones
 * o interés en el grupo exclusivo. Si hay dudas, se ofrece contacto directo.
 * No hace diagnósticos ni pide datos de salud, y no guarda respuestas.
 */
import type { Idioma } from '../i18n/rutas';

export type Objetivo = 'habitos' | 'organizar' | 'composicion' | 'entrenamiento';
export type Revisiones = '1' | '2' | 'nose';
export type Grupo = 'si' | 'no' | 'igual';
export type Acompanamiento = 'autonomia' | 'cercano' | 'nose';

export interface Respuestas {
  objetivo?: Objetivo;
  revisiones?: Revisiones;
  grupo?: Grupo;
  acompanamiento?: Acompanamiento;
}

export type PlanRecomendado = 'basico' | 'premium' | 'indeciso';

export interface Resultado {
  plan: PlanRecomendado;
  motivos: string[];
}

const TEXTOS = {
  es: {
    objetivo: {
      habitos: 'mejorar mis hábitos',
      organizar: 'organizar mi alimentación',
      composicion: 'trabajar mi composición corporal',
      entrenamiento: 'adaptar mi alimentación a mi entrenamiento',
    },
    dosRevisiones: 'Quieres dos revisiones al mes para ajustar tu plan con más frecuencia.',
    grupo: 'Te interesa formar parte del grupo exclusivo de WhatsApp.',
    cercano: 'Prefieres un seguimiento más cercano.',
    unaRevision: 'Con una revisión al mes tienes el seguimiento que buscas.',
    autonomia: 'Te organizas bien con una guía clara y avanzas con autonomía.',
    sinGrupo: 'El grupo exclusivo no es imprescindible para ti.',
    indeciso: 'Los dos planes pueden encajar contigo. Lo mejor es que lo hablemos y te ayudo a elegir.',
    planes: { basico: 'Básico', premium: 'Premium' },
    miObjetivo: (o: string) => ` Mi objetivo es ${o}.`,
    waIndeciso: (obj: string) =>
      `Hola Paula, he hecho el test de la web y tengo dudas entre el plan Básico y el Premium.${obj} ¿Me ayudas a elegir?`,
    waPlan: (nombre: string, obj: string) =>
      `Hola Paula, he hecho el test de la web y me recomienda el plan ${nombre}.${obj} Me gustaría solicitar plaza.`,
  },
  en: {
    objetivo: {
      habitos: 'improve my habits',
      organizar: 'organise my eating',
      composicion: 'work on my body composition',
      entrenamiento: 'fit my eating around my training',
    },
    dosRevisiones: 'You want two check-ins a month to adjust your plan more often.',
    grupo: 'You’re interested in joining the exclusive WhatsApp group.',
    cercano: 'You prefer closer follow-up.',
    unaRevision: 'One check-in a month gives you the follow-up you’re looking for.',
    autonomia: 'You do well with clear guidance and make progress independently.',
    sinGrupo: 'The exclusive group isn’t essential for you.',
    indeciso: 'Either plan could suit you. It’s best if we talk it through and I’ll help you choose.',
    planes: { basico: 'Basic', premium: 'Premium' },
    miObjetivo: (o: string) => ` My goal is to ${o}.`,
    waIndeciso: (obj: string) =>
      `Hi Paula, I’ve taken the quiz on your website and I’m torn between the Basic and Premium plans.${obj} Could you help me choose?`,
    waPlan: (nombre: string, obj: string) =>
      `Hi Paula, I’ve taken the quiz on your website and it recommends the ${nombre} plan.${obj} I’d like to request a place.`,
  },
};

/** Etiquetas de los objetivos en español (compatibilidad). */
export const OBJETIVO_LABEL: Record<Objetivo, string> = TEXTOS.es.objetivo;

export function recomendar(r: Respuestas, idioma: Idioma = 'es'): Resultado {
  const t = TEXTOS[idioma];
  const premium: string[] = [];
  if (r.revisiones === '2') premium.push(t.dosRevisiones);
  if (r.grupo === 'si') premium.push(t.grupo);
  if (r.acompanamiento === 'cercano') premium.push(t.cercano);
  if (premium.length > 0) return { plan: 'premium', motivos: premium };

  const basico: string[] = [];
  if (r.revisiones === '1') basico.push(t.unaRevision);
  if (r.acompanamiento === 'autonomia') basico.push(t.autonomia);
  if (basico.length > 0) {
    if (r.grupo === 'no') basico.push(t.sinGrupo);
    return { plan: 'basico', motivos: basico };
  }

  return { plan: 'indeciso', motivos: [t.indeciso] };
}

export function mensajeWhatsApp(res: Resultado, objetivo?: Objetivo, idioma: Idioma = 'es'): string {
  const t = TEXTOS[idioma];
  const obj = objetivo ? t.miObjetivo(t.objetivo[objetivo]) : '';
  if (res.plan === 'indeciso') return t.waIndeciso(obj);
  return t.waPlan(t.planes[res.plan], obj);
}
