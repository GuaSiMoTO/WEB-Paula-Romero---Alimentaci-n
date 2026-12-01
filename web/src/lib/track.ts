/** Envía un evento anónimo a Umami si está cargado (en el prototipo no lo está: no hace nada). */
export function track(evento: string, datos?: Record<string, string>): void {
  const w = window as unknown as { umami?: { track: (e: string, d?: Record<string, string>) => void } };
  w.umami?.track(evento, datos);
}
