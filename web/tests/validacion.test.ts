import { describe, expect, it } from 'vitest';
import { esEmail, esTelefono, esEmailOTelefono } from '../src/lib/validacion';

describe('esEmail', () => {
  it.each(['paula@gmail.com', 'nombre.apellido+web@empresa.co.uk', ' hola@dominio.es '])('acepta %s', (v) => {
    expect(esEmail(v)).toBe(true);
  });
  it.each(['paula', 'paula@', 'paula@gmail', '@gmail.com', 'paula @gmail.com', 'paula@gmail.c', 'paula@@gmail.com'])('rechaza %s', (v) => {
    expect(esEmail(v)).toBe(false);
  });
});

describe('esTelefono', () => {
  it.each(['612345678', '612 345 678', '612-34-56-78', '+34 612 345 678', '0034612345678', '912.345.678', '(+34) 712 345 678', '+44 20 7946 0958', '+33 6 12 34 56 78'])('acepta %s', (v) => {
    expect(esTelefono(v)).toBe(true);
  });
  it.each(['12345', '512345678', '61234567', '6123456789', '+34 512 345 678', 'seis uno dos', '+0 123 456 789'])('rechaza %s', (v) => {
    expect(esTelefono(v)).toBe(false);
  });
});

describe('esEmailOTelefono', () => {
  it('acepta un email o un teléfono', () => {
    expect(esEmailOTelefono('hola@dominio.es')).toBe(true);
    expect(esEmailOTelefono('612 345 678')).toBe(true);
  });
  it('rechaza lo que no es ninguno de los dos', () => {
    expect(esEmailOTelefono('mañana te llamo')).toBe(false);
    expect(esEmailOTelefono('')).toBe(false);
  });
});
