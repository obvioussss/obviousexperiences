// Shared vocabulary. No arbitrary URL, visitor identifier or form contents.
export const sources = [
  'Google',
  'ChatGPT',
  'Claude',
  'Perplexity',
  'Gemini',
  'Copilot',
  'LinkedIn',
  'Instagram',
  'Facebook',
  'Bing',
  'Obvious',
  'E-mail',
  'Autre',
  'Direct',
] as const;
export type Source = (typeof sources)[number];
export const items = ['portal', 'fresques', 'magic-mirror'] as const;
export const productNames = { portal: 'Portal', fresques: 'Fresques', 'magic-mirror': 'Magic Mirror' };
export const pages = [
  '',
  'portal',
  'fresques',
  'magic-mirror',
  'trio',
  'contact',
  'guides',
  'guides/choisir-experience',
  'guides/preparer-installation',
  'guides/organiser-fresque',
  'confidentialite',
];
export const actions = [
  'view',
  'start',
  'review',
  'error',
  'play',
  'half',
  'end',
  'LCP',
  'INP',
  'CLS',
] as const;
export type Action = (typeof actions)[number];
export type Bucket = Record<string, number>;
export type Daily = Record<string, Bucket>;
export type Count = { day: string; keys: string[] };
export type Stats = { daily: Daily; since: string; latest: string; pending?: boolean; delayed?: boolean };
export const scales = { LCP: 100, INP: 20, CLS: 0.01 } as const;
export function dayOf(date = new Date()) {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Paris',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}
export function shift(day: string, n: number) {
  return new Date(Date.parse(day + 'T12:00:00Z') + n * 86400000).toISOString().slice(0, 10);
}
export function classify(host: string, utm: string | null): Source {
  const aliases: Record<string, Source> = {
    'chatgpt.com': 'ChatGPT',
    chatgpt: 'ChatGPT',
    'openai.com': 'ChatGPT',
    'claude.ai': 'Claude',
    'claude.com': 'Claude',
    claude: 'Claude',
    'perplexity.ai': 'Perplexity',
    perplexity: 'Perplexity',
    'gemini.google.com': 'Gemini',
    gemini: 'Gemini',
    'copilot.microsoft.com': 'Copilot',
    copilot: 'Copilot',
    'linkedin.com': 'LinkedIn',
    'lnkd.in': 'LinkedIn',
    linkedin: 'LinkedIn',
    'instagram.com': 'Instagram',
    instagram: 'Instagram',
    'facebook.com': 'Facebook',
    facebook: 'Facebook',
    'bing.com': 'Bing',
    google: 'Google',
    'obvious-art.com': 'Obvious',
    'portal-art.com': 'Obvious',
    newsletter: 'E-mail',
    email: 'E-mail',
  };
  for (const v of [utm, host]) {
    if (!v) continue;
    const name = v.toLowerCase().trim();
    for (const [k, val] of Object.entries(aliases))
      if (k === name || (k.includes('.') && name.endsWith('.' + k))) return val;
    if (/^(?:[a-z]+\.)?google\.(?:[a-z]{2,3}|co\.[a-z]{2}|com\.[a-z]{2})$/.test(name)) return 'Google';
  }
  return host || utm ? 'Autre' : 'Direct';
}
export function compileEvent(data: unknown, country: string | null, day = dayOf()): Count | null {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
  const d = data as Record<string, unknown>;
  if (
    !Object.keys(d).every((k) =>
      ['action', 'path', 'source', 'device', 'visit', 'first', 'value'].includes(k),
    )
  )
    return null;
  if (typeof d.path !== 'string' || !/^\/(fr|en)(?:\/[^?#]+)?$/.test(d.path)) return null;
  const lang = d.path.slice(1, 3),
    slug = d.path.slice(4);
  if (!pages.includes(slug) || !actions.includes(d.action as Action) || !sources.includes(d.source as Source))
    return null;
  const k = d.action as Action,
    keys: string[] = [];
  if (k === 'view') {
    if (
      !['mobile', 'desktop', 'tablet'].includes(String(d.device)) ||
      typeof d.device !== 'string' ||
      typeof d.first !== 'boolean' ||
      typeof d.visit !== 'boolean' ||
      (d.first && !d.visit)
    )
      return null;
    keys.push('views', 'path:' + d.path, 'language:' + lang);
    if (d.first) keys.push('visitors');
    if (d.visit)
      keys.push(
        'visits',
        'source:' + d.source,
        'device:' + d.device,
        'country:' + (country && /^[A-Z]{2}$/.test(country) ? country : 'ZZ'),
      );
    if (slug === 'contact') keys.push('contact');
    if (items.some((p) => p === slug)) keys.push('product', 'product:' + slug);
  } else if (k === 'start' || k === 'review' || k === 'error') {
    if (slug !== 'contact') return null;
    keys.push(k);
  } else if (k === 'play' || k === 'half' || k === 'end') {
    if (!items.some((p) => p === slug)) return null;
    keys.push(k, k + ':' + slug);
  } else {
    if (typeof d.value !== 'number' || !Number.isFinite(d.value) || d.value < 0) return null;
    const size = scales[k];
    keys.push(k + ':' + Math.min(200, Math.ceil(d.value / size)));
  }
  return { day, keys };
}
export function confirmed(products: string[], language: string, source: unknown, day = dayOf()): Count {
  const chosen = items.filter((k) => products.includes(k));
  return {
    day,
    keys: [
      'sent',
      'sentLang:' + (language === 'fr' ? 'fr' : 'en'),
      'sentSource:' + (sources.includes(source as Source) ? source : 'Direct'),
      ...(chosen.length ? chosen : ['undecided']).map((k) => 'sent:' + k),
    ],
  };
}
export function add(target: Bucket, values: Bucket) {
  for (const [k, n] of Object.entries(values)) target[k] = (target[k] || 0) + n;
  return target;
}
export function period(daily: Daily, end: string, length: number) {
  const total: Bucket = {};
  const days = Array.from({ length }, (_, i) => shift(end, i - length + 1));
  for (const day of days) add(total, daily[day] || {});
  return { total, days };
}
export function list(bucket: Bucket, prefix: string) {
  return Object.entries(bucket)
    .filter(([k]) => k.startsWith(prefix + ':'))
    .map(([k, n]) => [k.slice(prefix.length + 1), n] as const)
    .sort((a, b) => b[1] - a[1]);
}
export function percentile(bucket: Bucket, metric: keyof typeof scales) {
  const rows = list(bucket, metric).sort(([a], [b]) => +a - +b);
  const count = rows.reduce((n, r) => n + r[1], 0);
  let remain = Math.ceil(count * 0.75);
  for (const [k, n] of rows) {
    remain -= n;
    if (remain <= 0) return { count, value: Math.round(+k * scales[metric] * 100) / 100, capped: +k === 200 };
  }
  return null;
}
