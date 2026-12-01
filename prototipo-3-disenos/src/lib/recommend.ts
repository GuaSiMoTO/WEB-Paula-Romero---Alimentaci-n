/**
 * Lógica del asistente «Encuentra tu plan».
 * Reglas del briefing: Básico = una revisión mensual; Premium = dos revisiones
 * o interés en el grupo exclusivo. Si hay dudas, se ofrece contacto directo.
 * No hace diagnósticos ni pide datos de salud, y no guarda respuestas.
 */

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

export const OBJETIVO_LABEL: Record<Objetivo, string> = {
  habitos: 'mejorar mis hábitos',
  organizar: 'organizar mi alimentación',
  composicion: 'trabajar mi composición corporal',
  entrenamiento: 'adaptar mi alimentación a mi entrenamiento',
};

export function recomendar(r: Respuestas): Resultado {
  const premium: string[] = [];
  if (r.revisiones === '2') premium.push('Quieres dos revisiones al mes para ajustar tu plan con más frecuencia.');
  if (r.grupo === 'si') premium.push('Te interesa formar parte del grupo exclusivo de WhatsApp.');
  if (r.acompanamiento === 'cercano') premium.push('Prefieres un seguimiento más cercano.');
  if (premium.length > 0) return { plan: 'premium', motivos: premium };

  const basico: string[] = [];
  if (r.revisiones === '1') basico.push('Con una revisión al mes tienes el seguimiento que buscas.');
  if (r.acompanamiento === 'autonomia') basico.push('Te organizas bien con una guía clara y avanzas con autonomía.');
  if (basico.length > 0) {
    if (r.grupo === 'no') basico.push('El grupo exclusivo no es imprescindible para ti.');
    return { plan: 'basico', motivos: basico };
  }

  return {
    plan: 'indeciso',
    motivos: ['Los dos planes pueden encajar contigo. Lo mejor es que lo hablemos y te ayudo a elegir.'],
  };
}

export function mensajeWhatsApp(res: Resultado, objetivo?: Objetivo): string {
  const obj = objetivo ? ` Mi objetivo es ${OBJETIVO_LABEL[objetivo]}.` : '';
  if (res.plan === 'indeciso') {
    return `Hola Paula, he hecho el test de la web y tengo dudas entre el plan Básico y el Premium.${obj} ¿Me ayudas a elegir?`;
  }
  const nombre = res.plan === 'premium' ? 'Premium' : 'Básico';
  return `Hola Paula, he hecho el test de la web y me recomienda el plan ${nombre}.${obj} Me gustaría solicitar plaza.`;
}
