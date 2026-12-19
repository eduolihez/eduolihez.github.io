// Catálogo único de herramientas: lo usan la barra lateral, la paleta Ctrl+K,
// la portada y el detector de entrada. Las rutas /tools/* no se tocan nunca:
// hay marcadores, enlaces externos y datos estructurados que dependen de ellas.

export type InputKind = 'headers' | 'ioc' | 'encoded' | 'cve' | 'yara';

export interface Tool {
  id: string;
  title: string;
  short: string;
  href: string;
  /** Qué tipos de entrada sabe consumir (vacío: no recibe texto pegado). */
  accepts: InputKind[];
  /** Texto de ayuda bajo la tarjeta, en el tono "acepta: …". */
  acceptsLabel: string;
  group: 'tools' | 'watch';
}

export const tools: Tool[] = [
  {
    id: 'defanger',
    title: 'IOC Defanger',
    short: 'Desarma, rearma y extrae indicadores de compromiso.',
    href: '/tools/defanger',
    accepts: ['ioc'],
    acceptsLabel: 'IPs, URLs, correos, hashes',
    group: 'tools',
  },
  {
    id: 'email-analyzer',
    title: 'Cabeceras de correo',
    short: 'SPF, DKIM, DMARC y línea de saltos entre servidores.',
    href: '/tools/email-analyzer',
    accepts: ['headers'],
    acceptsLabel: '.eml o cabeceras crudas',
    group: 'tools',
  },
  {
    id: 'decoder',
    title: 'Payload Decoder',
    short: 'Base64 (UTF-8 y UTF-16LE), URL, hex y PowerShell ofuscado.',
    href: '/tools/decoder',
    accepts: ['encoded'],
    acceptsLabel: 'cadenas codificadas u ofuscadas',
    group: 'tools',
  },
  {
    id: 'osint-hub',
    title: 'OSINT Hub',
    short: 'Enlaza IPs, dominios y hashes con VirusTotal, AbuseIPDB y más.',
    href: '/tools/osint-hub',
    accepts: ['ioc'],
    acceptsLabel: 'IPs, dominios, hashes',
    group: 'tools',
  },
  {
    id: 'yara-generator',
    title: 'Generador YARA',
    short: 'Reglas de detección con linter en vivo.',
    href: '/tools/yara-generator',
    accepts: [],
    acceptsLabel: 'strings y condición (asistente)',
    group: 'tools',
  },
  {
    id: 'playbooks',
    title: 'Playbooks',
    short: 'Árboles de decisión para phishing, malware y fuerza bruta.',
    href: '/tools/playbooks',
    accepts: [],
    acceptsLabel: 'guía paso a paso',
    group: 'tools',
  },
  {
    id: 'kev-watch',
    title: 'KEV Watch',
    short: 'Vulnerabilidades con explotación activa confirmada (CISA KEV).',
    href: '/#kev-watch',
    accepts: [],
    acceptsLabel: 'catálogo actualizado cada 3 horas',
    group: 'watch',
  },
];

export const externalProjects = [
  {
    title: 'Password Sentinel',
    short: 'Extensión de Chrome para auditar contraseñas con Have I Been Pwned.',
    href: 'https://eduolihez.com/projects/passwdcentinel/',
  },
  {
    title: 'FollowGuard OSINT',
    short: 'Detección de perfiles falsos y bots en redes sociales (en desarrollo).',
    href: 'https://eduolihez.com/projects/followguard/',
  },
];
