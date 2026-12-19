// Detecta qué tipo de cosa ha pegado el usuario. Puro y sin DOM: se prueba con Vitest.
// Devuelve las coincidencias ordenadas de más a menos probable; la primera decide
// a qué herramienta se envía el texto.

export type DetectKind = 'headers' | 'encoded' | 'cve' | 'yara' | 'ioc';

export interface Detection {
  kind: DetectKind;
  label: string;
  /** Herramienta a la que se manda. */
  toolId: string;
  href: string;
  /** Cuántos elementos se han reconocido (IOCs, CVEs…), si aplica. */
  count?: number;
}

const RE_IPV4 = /\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)(?:\[?\.\]?)){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/g;
const RE_HASH = /\b(?:[a-fA-F0-9]{64}|[a-fA-F0-9]{40}|[a-fA-F0-9]{32})\b/g;
const RE_URL = /\b(?:hxxps?|https?|ftp):\/\/[^\s<>"']+/gi;
const RE_DOMAIN = /\b(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\[?\.\]?))+(?:com|net|org|io|ru|cn|info|biz|xyz|top|tk|cc|co|es|cat|eu|de|uk|us|me|online|site|club|shop|app|dev|ly|to)\b/gi;
const RE_CVE = /\bCVE-\d{4}-\d{4,7}\b/gi;

function count(re: RegExp, s: string): number {
  return (s.match(re) ?? []).length;
}

function isEmailHeaders(s: string): boolean {
  const lines = s.split(/\r?\n/).slice(0, 80);
  const names = [
    'received', 'from', 'to', 'subject', 'date', 'message-id', 'return-path',
    'authentication-results', 'received-spf', 'dkim-signature', 'mime-version', 'x-mailer', 'reply-to',
  ];
  let hits = 0;
  for (const l of lines) {
    const m = /^([A-Za-z][A-Za-z0-9-]{1,40}):/.exec(l);
    if (m && names.includes(m[1].toLowerCase())) hits++;
  }
  return hits >= 3;
}

function isYara(s: string): boolean {
  return /\brule\s+[A-Za-z_]\w*\s*(?::\s*[\w\s]+)?\{/.test(s) && /\bcondition\s*:/.test(s);
}

function isEncoded(s: string): boolean {
  const t = s.trim();
  if (/powershell[^\n]*-(?:e|enc|encodedcommand)\b/i.test(t)) return true;
  if (/(?:%[0-9A-Fa-f]{2}){4,}/.test(t)) return true;
  if (/(?:\\x[0-9A-Fa-f]{2}){4,}/.test(t)) return true;
  const compact = t.replace(/\s+/g, '');
  // Base64 largo y sin espacios entre palabras: poca ambigüedad con texto normal.
  const mixed = /[A-Z]/.test(compact) && /[a-z]/.test(compact) && /\d|[+/=]/.test(compact);
  if (mixed && compact.length >= 24 && /^[A-Za-z0-9+/_-]+={0,2}$/.test(compact) && !/^[a-fA-F0-9]+$/.test(compact)) {
    return t.split(/\s+/).length <= 3 || t.length / t.split(/\s+/).length > 20;
  }
  return false;
}

export function detect(input: string): Detection[] {
  const s = input.trim();
  if (!s) return [];
  const out: Detection[] = [];

  if (isEmailHeaders(s)) {
    out.push({ kind: 'headers', label: 'Cabeceras de correo', toolId: 'email-analyzer', href: '/tools/email-analyzer' });
  }
  if (isYara(s)) {
    out.push({ kind: 'yara', label: 'Regla YARA', toolId: 'yara-generator', href: '/tools/yara-generator' });
  }
  const cves = new Set((s.match(RE_CVE) ?? []).map((c) => c.toUpperCase()));
  if (cves.size > 0) {
    out.push({ kind: 'cve', label: cves.size === 1 ? 'CVE' : 'CVEs', toolId: 'kev-watch', href: '/#kev-watch', count: cves.size });
  }
  if (!out.some((d) => d.kind === 'headers') && isEncoded(s)) {
    out.push({ kind: 'encoded', label: 'Base64 / URL / PowerShell', toolId: 'decoder', href: '/tools/decoder' });
  }

  // Los dominios dentro de URLs ya cuentan como URL: se quitan antes de contar.
  const sinUrls = s.replace(RE_URL, ' ');
  const iocs = count(RE_IPV4, s) + count(RE_HASH, s) + count(RE_URL, s) + count(RE_DOMAIN, sinUrls);
  if (iocs > 0 && !out.some((d) => d.kind === 'headers' || d.kind === 'yara')) {
    out.push({ kind: 'ioc', label: 'Indicadores (IOCs)', toolId: 'defanger', href: '/tools/defanger', count: iocs });
  }
  return out;
}
