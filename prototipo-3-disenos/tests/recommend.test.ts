import { describe, expect, it } from 'vitest';
import { recomendar, mensajeWhatsApp, type Respuestas } from '../src/lib/recommend';
import { buildWaLink, mensajes } from '../src/lib/whatsapp';

const revs = ['1', '2', 'nose'] as const;
const grupos = ['si', 'no', 'igual'] as const;
const acomp = ['autonomia', 'cercano', 'nose'] as const;

describe('recomendar', () => {
  it('Premium si quiere dos revisiones', () => {
    expect(recomendar({ revisiones: '2', grupo: 'no', acompanamiento: 'autonomia' }).plan).toBe('premium');
  });
  it('Premium si quiere el grupo exclusivo aunque elija una revisión', () => {
    expect(recomendar({ revisiones: '1', grupo: 'si', acompanamiento: 'autonomia' }).plan).toBe('premium');
  });
  it('Premium si prefiere seguimiento cercano', () => {
    expect(recomendar({ revisiones: 'nose', grupo: 'igual', acompanamiento: 'cercano' }).plan).toBe('premium');
  });
  it('Básico con una revisión, sin grupo y autonomía', () => {
    const r = recomendar({ revisiones: '1', grupo: 'no', acompanamiento: 'autonomia' });
    expect(r.plan).toBe('basico');
    expect(r.motivos.length).toBe(3);
  });
  it('Indeciso si no hay preferencias claras', () => {
    expect(recomendar({ revisiones: 'nose', grupo: 'igual', acompanamiento: 'nose' }).plan).toBe('indeciso');
    expect(recomendar({ revisiones: 'nose', grupo: 'no', acompanamiento: 'nose' }).plan).toBe('indeciso');
  });

  it('cubre las 27 combinaciones de forma coherente con las reglas', () => {
    for (const revisiones of revs) for (const grupo of grupos) for (const acompanamiento of acomp) {
      const resp: Respuestas = { revisiones, grupo, acompanamiento };
      const { plan, motivos } = recomendar(resp);
      const quierePremium = revisiones === '2' || grupo === 'si' || acompanamiento === 'cercano';
      const quiereBasico = revisiones === '1' || acompanamiento === 'autonomia';
      const esperado = quierePremium ? 'premium' : quiereBasico ? 'basico' : 'indeciso';
      expect(plan, JSON.stringify(resp)).toBe(esperado);
      expect(motivos.length).toBeGreaterThan(0);
    }
  });
});

describe('mensajes de WhatsApp', () => {
  it('incluye plan y objetivo', () => {
    const msg = mensajeWhatsApp({ plan: 'premium', motivos: [] }, 'habitos');
    expect(msg).toContain('plan Premium');
    expect(msg).toContain('mejorar mis hábitos');
  });
  it('mensaje de dudas cuando está indeciso', () => {
    expect(mensajeWhatsApp({ plan: 'indeciso', motivos: [] })).toContain('dudas');
  });
  it('codifica correctamente el enlace wa.me', () => {
    const url = buildWaLink('+34 600 00 00 00', mensajes.recurso('Guía «batch» & más'));
    expect(url.startsWith('https://wa.me/34600000000?text=')).toBe(true);
    const texto = decodeURIComponent(url.split('?text=')[1]);
    expect(texto).toBe('Hola Paula, me interesa el recurso «Guía «batch» & más». ¿Cómo puedo conseguirlo?');
    expect(url).not.toMatch(/\s/);
  });
  it('sin texto devuelve el enlace base', () => {
    expect(buildWaLink('34600000000')).toBe('https://wa.me/34600000000');
  });
});
