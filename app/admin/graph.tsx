'use client';
import { useState } from 'react';
import { type Daily } from '@/lib/audience/model';
export const numeral = (n: number) => new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 }).format(n);
export const shortDate = (day: string) =>
  new Date(day + 'T12:00Z').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
type Point = { date: string; value: number | null; prev: number | null };
export function Graph({
  daily,
  days,
  old,
  metric,
  since,
  label,
}: {
  daily: Daily;
  days: string[];
  old: string[];
  metric: string;
  since: string;
  label: string;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const value = (d: string) => (d < since ? null : daily[d]?.[metric] || 0);
  const pts: Point[] = days.map((date, i) => ({ date, value: value(date), prev: value(old[i]) }));
  const highest = Math.max(0, ...pts.flatMap((p) => [p.value || 0, p.prev || 0]));
  const top = Math.max(4, 4 * Math.ceil(highest / 4));
  const x = (i: number) => (i * 1000) / (days.length - 1);
  const y = (n: number) => 194 - (n * 184) / top;
  function line(field: 'value' | 'prev') {
    let path = '';
    pts.forEach((p, i) => {
      const amount = p[field];
      if (amount !== null) path += (path ? 'L' : 'M') + x(i) + ' ' + y(amount);
    });
    return path;
  }
  const currentIndex = hover === null ? days.length - 1 : Math.min(hover, days.length - 1);
  const current = pts[currentIndex];
  const first = pts.findIndex((p) => p.value !== null);
  return (
    <section className="graphblock">
      <div className="heading">
        <h2>{label}</h2>
        <div className="legend">
          <span>Cette période</span>
          <span>Précédente</span>
        </div>
      </div>
      {highest > 0 ? (
        <>
          <div
            className="plot"
            role="slider"
            aria-label={label + ' par jour'}
            tabIndex={0}
            aria-valuemin={1}
            aria-valuemax={days.length}
            aria-valuenow={currentIndex + 1}
            aria-valuetext={shortDate(current.date) + ' · ' + (current.value ?? 'indisponible')}
            onKeyDown={(e) => {
              if (['ArrowRight', 'ArrowLeft'].includes(e.key)) {
                e.preventDefault();
                setHover(
                  Math.min(days.length - 1, Math.max(0, currentIndex + (e.key === 'ArrowRight' ? 1 : -1))),
                );
              }
            }}
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setHover(
                Math.min(
                  days.length - 1,
                  Math.max(0, Math.round(((e.clientX - r.left) / r.width) * (days.length - 1))),
                ),
              );
            }}
            onPointerLeave={() => setHover(null)}
            onBlur={() => setHover(null)}
          >
            {[0, 1, 2, 3, 4].map((i) => (
              <span className="tick" key={i} style={{ top: y((i * top) / 4) / 2 + '%' }}>
                {numeral((i * top) / 4)}
              </span>
            ))}
            <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
              <path
                d={line('prev')}
                fill="none"
                stroke="#969a98"
                strokeWidth="1.7"
                strokeDasharray="4 5"
                vectorEffect="non-scaling-stroke"
              />
              {first !== -1 && (
                <path d={line('value') + 'L1000 194L' + x(first) + ' 194Z'} fill="#467eaa10" />
              )}
              <path
                d={line('value')}
                fill="none"
                stroke="var(--blue)"
                strokeWidth="2.3"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            {current.value !== null && (
              <b
                className="point"
                style={{ left: x(currentIndex) / 10 + '%', top: y(current.value) / 2 + '%' }}
              />
            )}
            {hover !== null && (
              <div
                className="bubble"
                style={{ left: 'clamp(72px,' + x(currentIndex) / 10 + '%,100% - 72px)' }}
              >
                <strong>{shortDate(current.date)}</strong>
                <br />
                {current.value ?? '—'} · avant {current.prev ?? '—'}
              </div>
            )}
          </div>
          <div className="axis">
            {[0, 0.25, 0.5, 0.75, 1].map((t) => (
              <span key={t}>{shortDate(days[Math.round(t * (days.length - 1))])}</span>
            ))}
          </div>
        </>
      ) : (
        <div className="noData">
          <strong>Aucune mesure pour cette période</strong>
          <span>Les visites apparaissent après acceptation de la mesure et actualisation des données.</span>
        </div>
      )}
    </section>
  );
}
