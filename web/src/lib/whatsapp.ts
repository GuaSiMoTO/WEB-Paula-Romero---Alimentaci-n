import type { Idioma } from '../i18n/rutas';

/** Construye un enlace wa.me con mensaje predefinido. */
export function buildWaLink(numero: string, texto?: string): string {
  const digits = numero.replace(/\D/g, '');
  const base = `https://wa.me/${digits}`;
  return texto ? `${base}?text=${encodeURIComponent(texto)}` : base;
}

const MENSAJES = {
  es: {
    plan: (nombre: string) => `Hola Paula, me interesa el plan ${nombre}. ¿Me cuentas cómo solicitar plaza?`,
    recurso: (titulo: string) => `Hola Paula, me interesa el recurso «${titulo}». ¿Cómo puedo conseguirlo?`,
  },
  en: {
    plan: (nombre: string) => `Hi Paula, I’m interested in the ${nombre} plan. Could you tell me how to request a place?`,
    recurso: (titulo: string) => `Hi Paula, I’m interested in the resource “${titulo}”. How can I get it?`,
  },
} satisfies Record<Idioma, Record<string, (x: string) => string>>;

/** Mensajes predefinidos según contexto e idioma. */
export const mensajesDe = (idioma: Idioma) => MENSAJES[idioma];

/** Mensajes en español (compatibilidad con el código y las pruebas existentes). */
export const mensajes = MENSAJES.es;
