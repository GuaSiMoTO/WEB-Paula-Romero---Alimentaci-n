import { track } from './track';
import { esEmailOTelefono, MENSAJE_EMAIL_O_TELEFONO, MENSAJE_EMAIL_O_TELEFONO_EN } from './validacion';

/** Textos de estado del envío, según el idioma de la página (<html lang>). */
const TEXTOS = {
  es: {
    formato: MENSAJE_EMAIL_O_TELEFONO,
    enviando: 'Enviando…',
    gracias: '¡Gracias! He recibido tu mensaje y te responderé lo antes posible.',
    error: 'No se ha podido enviar. Inténtalo de nuevo o <a href="#whatsapp" data-wa-fallback>escríbeme por WhatsApp</a>.',
  },
  en: {
    formato: MENSAJE_EMAIL_O_TELEFONO_EN,
    enviando: 'Sending…',
    gracias: 'Thank you! I’ve received your message and will reply as soon as possible.',
    error: 'It couldn’t be sent. Please try again or <a href="#whatsapp" data-wa-fallback>message me on WhatsApp</a>.',
  },
};
const textos = () => (document.documentElement.lang === 'en' ? TEXTOS.en : TEXTOS.es);

/** Campos marcados con data-valida="email-telefono": aceptan un email o un teléfono. */
function validarEmailOTelefono(form: HTMLFormElement): void {
  form.querySelectorAll<HTMLInputElement>('[data-valida="email-telefono"]').forEach((campo) => {
    const comprobar = () => {
      const valor = campo.value.trim();
      // Vacío lo resuelve «required»; aquí solo el formato.
      campo.setCustomValidity(valor === '' || esEmailOTelefono(valor) ? '' : textos().formato);
    };
    campo.addEventListener('input', comprobar);
    campo.addEventListener('blur', comprobar);
  });
}

/**
 * Envía un formulario de Netlify Forms sin recargar la página.
 * Netlify detecta los formularios con data-netlify="true" en el HTML generado.
 * Si el envío falla (o se prueba en local, sin Netlify), se ofrece WhatsApp.
 * Con `alEnviar`, el agradecimiento lo muestra esa función (p. ej. un modal) en vez del texto bajo el botón.
 */
export function activarFormulario(form: HTMLFormElement, evento: string, alEnviar?: () => void): void {
  const estado = form.querySelector<HTMLElement>('[data-form-estado]');
  const boton = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const textoBoton = boton?.textContent ?? '';
  const t = textos();
  validarEmailOTelefono(form);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    if (boton) { boton.disabled = true; boton.textContent = t.enviando; }
    estado?.classList.remove('is-error');

    try {
      const cuerpo = new URLSearchParams(new FormData(form) as unknown as Record<string, string>);
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: cuerpo.toString() });
      if (!res.ok) throw new Error(String(res.status));
      track(evento);
      form.reset();
      if (alEnviar) {
        if (estado) estado.textContent = '';
        alEnviar();
      } else if (estado) {
        estado.textContent = t.gracias;
      }
    } catch {
      estado?.classList.add('is-error');
      if (estado) estado.innerHTML = t.error;
      const enlace = estado?.querySelector<HTMLAnchorElement>('[data-wa-fallback]');
      const wa = document.querySelector<HTMLAnchorElement>('.wa-fab');
      if (enlace && wa) { enlace.href = wa.href; enlace.target = '_blank'; enlace.rel = 'noopener'; }
    } finally {
      if (boton) { boton.disabled = false; boton.textContent = textoBoton; }
    }
  });
}
