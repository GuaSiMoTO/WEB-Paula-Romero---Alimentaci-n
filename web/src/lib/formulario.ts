import { track } from './track';
import { esEmailOTelefono, MENSAJE_EMAIL_O_TELEFONO } from './validacion';

/** Campos marcados con data-valida="email-telefono": aceptan un email o un teléfono. */
function validarEmailOTelefono(form: HTMLFormElement): void {
  form.querySelectorAll<HTMLInputElement>('[data-valida="email-telefono"]').forEach((campo) => {
    const comprobar = () => {
      const valor = campo.value.trim();
      // Vacío lo resuelve «required»; aquí solo el formato.
      campo.setCustomValidity(valor === '' || esEmailOTelefono(valor) ? '' : MENSAJE_EMAIL_O_TELEFONO);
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
  validarEmailOTelefono(form);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    if (boton) { boton.disabled = true; boton.textContent = 'Enviando…'; }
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
        estado.textContent = '¡Gracias! He recibido tu mensaje y te responderé lo antes posible.';
      }
    } catch {
      estado?.classList.add('is-error');
      if (estado) estado.innerHTML = 'No se ha podido enviar. Inténtalo de nuevo o <a href="#whatsapp" data-wa-fallback>escríbeme por WhatsApp</a>.';
      const enlace = estado?.querySelector<HTMLAnchorElement>('[data-wa-fallback]');
      const wa = document.querySelector<HTMLAnchorElement>('.wa-fab');
      if (enlace && wa) { enlace.href = wa.href; enlace.target = '_blank'; enlace.rel = 'noopener'; }
    } finally {
      if (boton) { boton.disabled = false; boton.textContent = textoBoton; }
    }
  });
}
