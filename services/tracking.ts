// Repassa os parâmetros UTM da URL da LP para o checkout Hotmart e
// adiciona sck=<utm_content> para a venda ser identificada por peça
// nos relatórios da Hotmart. Sem UTM na URL, o link fica exatamente
// como estava (tráfego orgânico não é alterado).
const TRACKING_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
] as const;

export function withTrackingParams(checkoutUrl: string): string {
  if (typeof window === 'undefined') return checkoutUrl;

  const pageParams = new URLSearchParams(window.location.search);
  const present = TRACKING_PARAMS.filter((key) => pageParams.get(key));
  if (present.length === 0) return checkoutUrl;

  const url = new URL(checkoutUrl);
  for (const key of present) {
    url.searchParams.set(key, pageParams.get(key) as string);
  }
  const content = pageParams.get('utm_content');
  if (content) {
    url.searchParams.set('sck', content);
  }
  return url.toString();
}
