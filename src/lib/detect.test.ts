import { describe, it, expect } from 'vitest';
import { detect } from './detect';

const kinds = (s: string) => detect(s).map((d) => d.kind);

describe('detect', () => {
  it('devuelve vacío con texto en blanco', () => {
    expect(detect('   \n ')).toEqual([]);
  });

  it('reconoce cabeceras de correo', () => {
    const h = 'Received: from mail.example.com\nFrom: a@b.com\nTo: c@d.com\nSubject: hola\nDate: Mon, 1 Jan 2026';
    expect(kinds(h)[0]).toBe('headers');
    expect(kinds(h)).not.toContain('ioc');
  });

  it('reconoce una regla YARA', () => {
    const y = 'rule Demo : tag {\n strings:\n $a = "x"\n condition:\n $a\n}';
    expect(kinds(y)).toEqual(['yara']);
  });

  it('reconoce CVEs y no los repite', () => {
    const d = detect('mira CVE-2024-3400 y cve-2024-3400 y CVE-2023-4966');
    expect(d[0].kind).toBe('cve');
    expect(d[0].count).toBe(2);
  });

  it('reconoce Base64 de PowerShell', () => {
    expect(kinds('powershell -enc SQBFAFgAIAAoAE4AZQB3AC0ATwBiAGoAZQBjAHQA')).toContain('encoded');
  });

  it('reconoce una cadena Base64 larga', () => {
    expect(kinds('SGVsbG8gd29ybGQgdGhpcyBpcyBhIHRlc3Q=')).toContain('encoded');
  });

  it('reconoce IOCs: IP, hash, URL desarmada', () => {
    const d = detect('8.8.8.8 hxxps://evil[.]com/a d41d8cd98f00b204e9800998ecf8427e');
    expect(d[0].kind).toBe('ioc');
    expect(d[0].count).toBeGreaterThanOrEqual(3);
  });

  it('no toma una frase normal por nada', () => {
    expect(detect('esto es una frase normal sin nada raro')).toEqual([]);
  });

  it('un hash MD5 no se confunde con Base64', () => {
    expect(kinds('d41d8cd98f00b204e9800998ecf8427e')).toEqual(['ioc']);
  });
});
