/**
 * Conversión a HTML del texto que viene de Sanity: párrafos sencillos (consejo de
 * las recetas) y texto con formato (textos legales: títulos, listas, negrita,
 * cursiva, enlaces y tablas, lo que permite el esquema `textoEnriquecido`).
 */
const escapar = (texto: string) =>
  texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Texto plano → párrafos (una línea en blanco separa párrafos). */
export const textoAHtml = (texto?: string): string =>
  (texto ?? '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${escapar(p).replace(/\n/g, '<br>')}</p>`)
    .join('\n');

/** Id de un título, igual que los que pone Astro en Markdown (estilo GitHub). */
function crearIds() {
  const usados = new Map<string, number>();
  return (texto: string) => {
    const base = texto.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/\s/g, '-');
    const n = usados.get(base) ?? 0;
    usados.set(base, n + 1);
    return n ? `${base}-${n}` : base;
  };
}

type Span = { _type: 'span'; text: string; marks?: string[] };
type MarkDef = { _key: string; _type: string; href?: string };
type Bloque = {
  _type: 'block';
  style?: string;
  listItem?: 'bullet' | 'number';
  children: Span[];
  markDefs?: MarkDef[];
};
type Tabla = { _type: 'tabla'; encabezado?: boolean; filas?: { celdas?: string[] }[] };
type Elemento = Bloque | Tabla | { _type: string };

function spans(bloque: Bloque): string {
  const defs = new Map((bloque.markDefs ?? []).map((d) => [d._key, d]));
  return bloque.children
    .map((s) => {
      let html = escapar(s.text ?? '').replace(/\n/g, '<br>');
      for (const marca of s.marks ?? []) {
        if (marca === 'strong') html = `<strong>${html}</strong>`;
        else if (marca === 'em') html = `<em>${html}</em>`;
        else {
          const def = defs.get(marca);
          if (def?._type === 'link' && def.href) {
            const externo = /^https?:/.test(def.href);
            html = `<a href="${escapar(def.href)}"${externo ? ' rel="noopener"' : ''}>${html}</a>`;
          }
        }
      }
      return html;
    })
    .join('');
}

function tabla(t: Tabla): string {
  const filas = (t.filas ?? []).map((f) => f.celdas ?? []);
  if (!filas.length) return '';
  const fila = (celdas: string[], etiqueta: 'th' | 'td') =>
    `<tr>${celdas.map((c) => `<${etiqueta}>${escapar(c)}</${etiqueta}>`).join('')}</tr>`;
  const [primera, ...resto] = filas;
  return t.encabezado !== false
    ? `<table><thead>${fila(primera, 'th')}</thead><tbody>${resto.map((f) => fila(f, 'td')).join('')}</tbody></table>`
    : `<table><tbody>${filas.map((f) => fila(f, 'td')).join('')}</tbody></table>`;
}

/** Portable Text → HTML. */
export function portableTextAHtml(elementos: Elemento[] = []): string {
  const salida: string[] = [];
  const idDe = crearIds();
  const abierta: { lista: { tipo: 'ul' | 'ol'; items: string[] } | null } = { lista: null };
  const cerrarLista = () => {
    const l = abierta.lista;
    if (l) salida.push(`<${l.tipo}>${l.items.join('')}</${l.tipo}>`);
    abierta.lista = null;
  };

  for (const el of elementos) {
    if (el._type === 'block') {
      const b = el as Bloque;
      if (b.listItem) {
        const tipo = b.listItem === 'number' ? 'ol' : 'ul';
        if (abierta.lista?.tipo !== tipo) {
          cerrarLista();
          abierta.lista = { tipo, items: [] };
        }
        abierta.lista!.items.push(`<li>${spans(b)}</li>`);
        continue;
      }
      cerrarLista();
      const etiqueta = b.style === 'h2' || b.style === 'h3' ? b.style : 'p';
      const contenido = spans(b);
      if (!contenido.trim()) continue;
      const id = etiqueta === 'p' ? '' : ` id="${escapar(idDe(b.children.map((c) => c.text ?? '').join('')))}"`;
      salida.push(`<${etiqueta}${id}>${contenido}</${etiqueta}>`);
    } else if (el._type === 'tabla') {
      cerrarLista();
      salida.push(tabla(el as Tabla));
    }
  }
  cerrarLista();
  return salida.join('\n');
}
