/**
 * Validación del campo «Email o teléfono» de los formularios.
 * Acepta un email o un teléfono (español o internacional). El teléfono se valida
 * tras quitar los separadores habituales: espacios, puntos, guiones y paréntesis.
 */

/** Email práctico: algo@dominio.ext, sin espacios y con extensión de 2 letras o más. */
export const REGEX_EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

/** Teléfono español: 9 cifras empezando por 6, 7, 8 o 9, con prefijo +34 o 0034 opcional. */
export const REGEX_TELEFONO_ES = /^(?:(?:\+|00)34)?[6-9]\d{8}$/;

/** Teléfono internacional: +XX o 00XX y entre 8 y 15 cifras en total (formato E.164). */
export const REGEX_TELEFONO_INT = /^(?:\+|00)[1-9]\d{7,14}$/;

const SEPARADORES = /[\s.\-()]/g;

export function esEmail(valor: string): boolean {
  return REGEX_EMAIL.test(valor.trim());
}

export function esTelefono(valor: string): boolean {
  const limpio = valor.trim().replace(SEPARADORES, '');
  // Con prefijo de España, solo vale el formato español (no hay números que empiecen por 5, por ejemplo).
  if (/^(?:\+|00)34/.test(limpio)) return REGEX_TELEFONO_ES.test(limpio);
  return REGEX_TELEFONO_ES.test(limpio) || REGEX_TELEFONO_INT.test(limpio);
}

export function esEmailOTelefono(valor: string): boolean {
  return esEmail(valor) || esTelefono(valor);
}

export const MENSAJE_EMAIL_O_TELEFONO = 'Escribe un email (nombre@ejemplo.com) o un teléfono (612 345 678).';
export const MENSAJE_EMAIL_O_TELEFONO_EN = 'Enter an email (name@example.com) or a phone number (+44 7700 900123).';
