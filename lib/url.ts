/** Permite digitar só "site.com": completa com https:// quando falta o protocolo. */
export function completarUrl(texto: string): string {
  const url = texto.trim();
  return /^[a-z][a-z\d+.-]*:\/\//i.test(url) ? url : `https://${url}`;
}
