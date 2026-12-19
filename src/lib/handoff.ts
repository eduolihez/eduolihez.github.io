// Traspaso de texto entre herramientas. Vive en sessionStorage: se borra al
// cerrar la pestaña y nunca sale del navegador.

const KEY = 'bth-handoff';

/** Id del campo de entrada de cada herramienta que acepta texto pegado. */
export const INPUT_BY_PATH: Record<string, string> = {
  '/tools/defanger': 'iocInput',
  '/tools/email-analyzer': 'headerInput',
  '/tools/decoder': 'payloadInput',
  '/tools/osint-hub': 'iocInput',
};

export interface Handoff {
  text: string;
  from: string;
}

export function sendHandoff(text: string, from = 'portada'): void {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ text, from } satisfies Handoff));
  } catch {
    /* almacenamiento bloqueado: la herramienta se abre vacía */
  }
}

/** Lee y borra el traspaso pendiente (se consume una sola vez). */
export function takeHandoff(): Handoff | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    sessionStorage.removeItem(KEY);
    const v = JSON.parse(raw) as Handoff;
    return typeof v.text === 'string' ? v : null;
  } catch {
    return null;
  }
}

/** Normaliza la ruta para buscarla en INPUT_BY_PATH. */
export function normPath(p: string): string {
  return p.replace(/\/$/, '') || '/';
}
