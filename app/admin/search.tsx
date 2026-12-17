'use client';
import { useState } from 'react';
export const gaLink =
  'https://analytics.google.com/analytics/web/#/a112502875p570772551/reports/intelligenthome';
export const gscLink =
  'https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Aobvious-experiences.com';
export function External({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <a className="external" target="_blank" rel="noopener noreferrer" href={to}>
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}
function fields(s: string, sep: string) {
  const values: string[] = [];
  let v = '',
    quoted = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '"') {
      if (quoted && s[i + 1] === '"') {
        v += '"';
        i++;
      } else quoted = !quoted;
    } else if (c === sep && !quoted) {
      values.push(v);
      v = '';
    } else v += c;
  }
  return [...values, v];
}
type SearchRow = { term: string; clicks: number; impressions: number; rank: number };
function parse(text: string): SearchRow[] {
  const [line, ...body] = text.trim().split(/\r?\n/);
  const sep = line.includes(';') ? ';' : ',';
  const h = fields(line.toLowerCase(), sep);
  const c = h.findIndex((k) => /clic/.test(k)),
    im = h.findIndex((k) => /impression/.test(k)),
    pos = h.findIndex((k) => /position/.test(k));
  if (!/quer|requêtes?|requetes?/i.test(h[0]) || Math.min(c, im, pos) < 1) throw Error('csv');
  return body
    .map((l) => {
      const parts = fields(l, sep);
      return {
        term: parts[0],
        clicks: +parts[c],
        impressions: +parts[im],
        rank: Number(parts[pos]?.replace(',', '.')),
      };
    })
    .filter(
      (r) => r.term && Number.isFinite(r.clicks) && Number.isFinite(r.impressions) && Number.isFinite(r.rank),
    )
    .slice(0, 2000);
}
export function Search() {
  const [rows, set] = useState<SearchRow[]>([]),
    [query, filter] = useState(''),
    [msg, message] = useState('');
  async function read(file: File) {
    message('Lecture de l’export…');
    set([]);
    try {
      if (file.size > 5000000) throw Error('size');
      let csv = '';
      if (file.name.toLowerCase().endsWith('.zip')) {
        const { unzipSync } = await import('fflate');
        let found = false;
        const entries = unzipSync(new Uint8Array(await file.arrayBuffer()), {
          filter: (entry) => {
            if (
              found ||
              entry.originalSize > 2000000 ||
              !/^(?:.*\/)?(?:queries|requ.tes|principales requ.tes)\.csv$/i.test(entry.name)
            )
              return false;
            found = true;
            return true;
          },
        });
        csv = new TextDecoder().decode(Object.values(entries)[0]);
      } else csv = await file.text();
      const data = parse(csv);
      if (!data.length) throw Error('empty');
      set(data);
      message('Période de l’export Google · ' + file.name);
    } catch {
      message(
        'Choisis l’export ZIP de performances ou le CSV des requêtes en français ou en anglais, de moins de 5 Mo.',
      );
    }
  }
  const visible = rows.filter((r) => r.term.toLowerCase().includes(query.toLowerCase()));
  return (
    <section className="block">
      <div className="heading">
        <h2>Recherches Google</h2>
        <External to={gscLink}>Search Console</External>
      </div>
      <p className="note">
        Dans Performances, choisis tes dates puis « Exporter » et « Télécharger le fichier CSV ». Ouvre ici le
        ZIP ou le fichier des requêtes. Il reste dans ce navigateur le temps de la consultation.
      </p>
      <label className="import">
        Ouvrir un export
        <input
          type="file"
          accept=".csv,.zip"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void read(f);
            e.target.value = '';
          }}
        />
      </label>
      <p className="note" role="status">
        {msg}
      </p>
      {!!rows.length && (
        <>
          <input
            aria-label="Filtrer les mots-clés"
            placeholder="Filtrer les mots-clés"
            type="search"
            value={query}
            onChange={(e) => filter(e.target.value)}
          />
          <div className="tableWrap">
            <table>
              <thead>
                <tr>
                  <th>Requête</th>
                  <th>Clics</th>
                  <th>Impressions</th>
                  <th>CTR</th>
                  <th>Position moy.</th>
                </tr>
              </thead>
              <tbody>
                {visible.slice(0, 100).map((r, i) => (
                  <tr key={i}>
                    <td>{r.term}</td>
                    <td>{r.clicks}</td>
                    <td>{r.impressions}</td>
                    <td>{r.impressions ? ((100 * r.clicks) / r.impressions).toFixed(1) + ' %' : '—'}</td>
                    <td>{r.rank.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="note">
            {Math.min(visible.length, 100)} résultats affichés sur {visible.length}.
          </p>
        </>
      )}
    </section>
  );
}
