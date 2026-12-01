/** Construye un enlace wa.me con mensaje predefinido. */
export function buildWaLink(numero: string, texto?: string): string {
  const digits = numero.replace(/\D/g, '');
  const base = `https://wa.me/${digits}`;
  return texto ? `${base}?text=${encodeURIComponent(texto)}` : base;
}

/** Mensajes predefinidos según contexto. */
export const mensajes = {
  plan: (nombre: string) => `Hola Paula, me interesa el plan ${nombre}. ¿Me cuentas cómo solicitar plaza?`,
  recurso: (titulo: string) => `Hola Paula, me interesa el recurso «${titulo}». ¿Cómo puedo conseguirlo?`,
};
