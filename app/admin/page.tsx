'use client';
import Link from 'next/link';
import { useEffect, useState, useRef, type FormEvent } from 'react';
import {
  dayOf,
  items,
  productNames,
  period,
  shift,
  list,
  percentile,
  type Stats,
  type Bucket,
} from '@/lib/audience/model';
import { Graph, numeral, shortDate } from './graph';
import { External, gaLink, gscLink, Search } from './search';

const figures = [
  ['visits', 'Visites'],
  ['visitors', 'Visiteurs cumulés¹'],
  ['views', 'Pages vues'],
  ['sent', 'Demandes envoyées'],
] as const;
const assistants = ['ChatGPT', 'Claude', 'Perplexity', 'Gemini', 'Copilot'];
const sum = (v: number | undefined) => numeral(v || 0);
const pct = (x: number, y: number) => (y ? numeral(((x || 0) * 100) / y) + ' %' : '—');
const tabs = ['Audience', 'Expériences', 'Google et IA', 'Performance'];
function exportCsv(data: Stats, days: string[]) {
  const columns = Array.from(
    new Set([
      'visitors',
      'visits',
      'views',
      'contact',
      'start',
      'review',
      'sent',
      ...days.flatMap((day) => Object.keys(data.daily[day] || {})),
    ]),
  ).sort();
  const rows = [
    ['date', ...columns],
    ...days.filter((d) => d >= data.since).map((d) => [d, ...columns.map((k) => data.daily[d]?.[k] || 0)]),
  ];
  const blob = new Blob(['\ufeff' + rows.map((row) => row.join(';')).join('\r\n')], {
    type: 'text/csv;charset=utf-8',
  });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'obvious-' + days[0] + '_' + days[days.length - 1] + '.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function rankName(name: string) {
  const names: Record<string, string> = {
    desktop: 'Ordinateur',
    mobile: 'Mobile',
    tablet: 'Tablette',
    fr: 'Français',
    en: 'Anglais',
    ZZ: 'Non indiqué',
    Direct: 'Direct ou inconnu',
  };
  if (/^[A-Z]{2}$/.test(name) && name !== 'ZZ')
    return new Intl.DisplayNames(['fr'], { type: 'region' }).of(name) || name;
  return names[name] || name;
}
function Rows({
  label,
  data,
  measure,
  limit = 9,
}: {
  label: string;
  data: ReadonlyArray<readonly [string, number]>;
  measure: string;
  limit?: number;
}) {
  const total = data.reduce((n, r) => n + r[1], 0),
    max = Math.max(1, ...data.map((r) => r[1]));
  return (
    <section className="block">
      <div className="heading">
        <h2>{label}</h2>
        <small>{measure}</small>
      </div>
      {!total ? (
        <p className="note">Aucune donnée sur cette période.</p>
      ) : (
        data.slice(0, limit).map(([text, n]) => (
          <div className="row" key={text}>
            <span title={text}>{rankName(text)}</span>
            <div className="bar">
              <i style={{ width: (100 * n) / max + '%' }} />
            </div>
            <b>{sum(n)}</b>
            <small>{pct(n, total)}</small>
          </div>
        ))
      )}
    </section>
  );
}
function Products({ a }: { a: Bucket }) {
  const path = [
    ['contact', 'Ouvertures de la page contact'],
    ['start', 'Formulaires commencés'],
    ['review', 'Récapitulatifs atteints'],
    ['sent', 'Envois confirmés'],
  ];
  return (
    <>
      <div className="pair">
        <section className="block">
          <div className="heading">
            <h2>Parcours de contact</h2>
            <small>Événements</small>
          </div>
          {path.map(([k, label]) => (
            <div key={k} className="line">
              <span>{label}</span>
              <b>{sum(a[k])}</b>
            </div>
          ))}
          <p className="note">
            Les étapes sont comptées séparément. Un formulaire ouvert avant la période peut être envoyé
            pendant celle-ci.
          </p>
        </section>
        <section className="block">
          <div className="heading">
            <h2>Demandes</h2>
            <small>Par visite</small>
          </div>
          <div className="big">{pct(a.sent, a.visits)}</div>
          <p className="note">Demandes confirmées divisées par les visites mesurées.</p>
          <div className="line">
            <span>Départs estimés avant envoi</span>
            <b>{sum(Math.max(0, (a.start || 0) - (a.sent || 0)))}</b>
          </div>
          <div className="line">
            <span>Erreurs d’envoi</span>
            <b>{sum(a.error)}</b>
          </div>
        </section>
      </div>
      <section className="block">
        <div className="heading">
          <h2>Les trois expériences</h2>
        </div>
        <div className="tableWrap">
          <table>
            <thead>
              <tr>
                <th>Offre</th>
                <th>Pages vues</th>
                <th>Lectures</th>
                <th>Films vus à 50 %</th>
                <th>Films vus à 90 %</th>
                <th>Demandes</th>
              </tr>
            </thead>
            <tbody>
              {items.map((id) => (
                <tr key={id}>
                  <td>{productNames[id]}</td>
                  <td>{sum(a['product:' + id])}</td>
                  <td>{sum(a['play:' + id])}</td>
                  <td>{pct(a['half:' + id], a['play:' + id])}</td>
                  <td>{pct(a['end:' + id], a['play:' + id])}</td>
                  <td>{sum(a['sent:' + id])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="note">
          Une demande peut concerner plusieurs offres. {sum(a['sent:undecided'])} sans choix d’offre. Une
          lecture est comptée une fois par vidéo affichée et par chargement de page, y compris les démarrages
          automatiques. Les boucles ne s’additionnent pas.
        </p>
      </section>
      <div className="pair">
        <Rows label="Origine des demandes" measure="Envois" data={list(a, 'sentSource')} />
        <Rows label="Langue du formulaire" measure="Envois" data={list(a, 'sentLang')} />
      </div>
    </>
  );
}
function Speed({ a }: { a: Bucket }) {
  const definitions = {
    LCP: ['Affichage du contenu principal', 2500, 'ms'],
    INP: ['Délai de réaction', 200, 'ms'],
    CLS: ['Stabilité de la mise en page', 0.1, ''],
  } as const;
  return (
    <section className="block">
      <div className="heading">
        <h2>Expérience de navigation</h2>
        <small>75ᵉ percentile</small>
      </div>
      {(Object.keys(definitions) as (keyof typeof definitions)[]).map((k) => {
        const [label, goal, unit] = definitions[k],
          stat = percentile(a, k);
        return (
          <div key={k} className="speed">
            <div>
              <small>{k}</small>
              <h3>{label}</h3>
            </div>
            <b>
              {stat
                ? (stat.capped ? '≥ ' : '') +
                  stat.value.toLocaleString('fr-FR', { maximumFractionDigits: 2 }) +
                  ' ' +
                  unit
                : '—'}
            </b>
            <span>
              Objectif ≤ {numeral(goal)} {unit}
            </span>
            <small>{stat ? stat.count : 0} relevés</small>
          </div>
        );
      })}
      <p className="note">
        Mesures des navigateurs ayant accepté le suivi, par tranches de 100 ms pour le LCP, 20 ms pour l’INP
        et 0,01 pour le CLS. On conserve le premier relevé de chaque indicateur par chargement de page.
        L’INP nécessite une interaction. Un faible effectif appelle à la prudence.
      </p>
      <div className="links">
        {['fr', 'en'].map((l) => (
          <External
            key={l}
            to={
              'https://pagespeed.web.dev/analysis?url=' +
              encodeURIComponent('https://obvious-experiences.com/' + l)
            }
          >
            PageSpeed · {l.toUpperCase()}
          </External>
        ))}
        <External to="https://web.dev/articles/vitals?hl=fr">Seuils Google</External>
      </div>
    </section>
  );
}
function Board({ info }: { info: Stats }) {
  const [length, change] = useState(30),
    [metric, select] = useState<string>('visits'),
    [tab, show] = useState(0);
  const end = dayOf(),
    { days, total: a } = period(info.daily, end, length),
    { days: old, total: previous } = period(info.daily, shift(end, -length), length);
  const ai = assistants.map((k) => [k, a['source:' + k] || 0] as const).sort((a, b) => b[1] - a[1]);
  const before = old[0] >= info.since;
  return (
    <>
      <div className="headline">
        <div>
          <small>Obvious Experiences · Paris</small>
          <h1>{tabs[tab]}</h1>
        </div>
        <div className="ranges" role="group" aria-label="Période">
          {[7, 30, 90, 365].map((n) => (
            <button key={n} aria-pressed={length === n} onClick={() => change(n)}>
              {n} j
            </button>
          ))}
        </div>
      </div>
      <nav aria-label="Sections">
        {tabs.map((name, i) => (
          <button key={name} onClick={() => show(i)} aria-pressed={tab === i}>
            {name}
          </button>
        ))}
      </nav>
      <div className="sub">
        <span>
          {shortDate(days[0])} – {shortDate(end)} {end.slice(0, 4)} · aujourd’hui inclus
        </span>
        <button className="under" onClick={() => exportCsv(info, days)}>
          Exporter en CSV ↓
        </button>
      </div>
      {info.delayed && (
        <p role="alert">Mise à jour différée. Seuls les résultats déjà enregistrés sont affichés.</p>
      )}
      {info.pending && (
        <p role="status">Une partie des événements est encore en attente. Actualise pour continuer.</p>
      )}
      {tab === 0 && (
        <>
          <div className="figures">
            {figures.map(([k, label]) => {
              const n = a[k] || 0,
                prev = previous[k] || 0;
              return (
                <button key={k} aria-pressed={metric === k} onClick={() => select(k)}>
                  <span>{label}</span>
                  <strong>{sum(n)}</strong>
                  <small>
                    {before
                      ? prev
                        ? (n > prev ? '+' : '') + pct(n - prev, prev) + ' sur la période'
                        : 'Avant · ' + sum(prev)
                      : 'Historique partiel'}
                  </small>
                </button>
              );
            })}
          </div>
          <Graph
            daily={info.daily}
            days={days}
            old={old}
            since={info.since}
            label={figures.find((f) => f[0] === metric)![1]}
            metric={metric}
          />
          <div className="pair">
            <Rows label="Provenance" measure="Visites" data={list(a, 'source')} />
            <Rows label="Pages consultées" measure="Vues" data={list(a, 'path')} />
          </div>
          <div className="pair">
            <Rows label="Pays" measure="Visites" data={list(a, 'country')} />
            <div>
              <Rows label="Langues" measure="Vues" data={list(a, 'language')} />
              <Rows label="Écrans" measure="Visites" data={list(a, 'device')} />
            </div>
          </div>
          <p className="note">
            ¹ Somme des navigateurs comptés une fois par jour. Une même personne peut compter plusieurs jours.
            Une visite commence à la première page, après 30 minutes sans nouvelle page ou lors d’une nouvelle
            arrivée externe. La langue correspond à la page affichée.{' '}
            <External to={gaLink}>Villes et visiteurs dans Google Analytics</External>
          </p>
        </>
      )}
      {tab === 1 && <Products a={a} />}
      {tab === 2 && (
        <>
          <div className="pair">
            <Rows label="Visites depuis les IA" data={ai} measure="Visites" />
            <section className="block">
              <div className="heading">
                <h2>Part des IA</h2>
              </div>
              <div className="big">
                {pct(
                  ai.reduce((s, r) => s + r[1], 0),
                  a.visits,
                )}
              </div>
              <p className="note">
                Arrivées identifiées par le site référent ou le paramètre de campagne. Une recommandation sans
                clic reste invisible. Une visite directe peut avoir plusieurs origines.
              </p>
              <External to={gaLink}>Voir l’acquisition dans GA4</External>
            </section>
          </div>
          <Search />
        </>
      )}
      {tab === 3 && <Speed a={a} />}
      <footer>
        <span>
          Suivi depuis le {shortDate(info.since)} {info.since.slice(0, 4)} · mesure sur consentement
        </span>
        <span>
          {info.latest
            ? 'Dernier traitement le ' +
              new Date(info.latest).toLocaleString('fr-FR', {
                timeZone: 'Europe/Paris',
                day: 'numeric',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit',
              })
            : 'En attente des premières données'}
        </span>
        <div className="links">
          <External to={gaLink}>Google Analytics</External>
          <External to={gscLink}>Search Console</External>
        </div>
      </footer>
    </>
  );
}
export default function Admin() {
  const [logged, inSession] = useState<boolean | null>(null),
    [busy, toggle] = useState(true),
    [info, update] = useState<Stats | null>(null),
    [message, notify] = useState('');
  const lock = useRef(false);
  async function load(key?: string) {
    if (lock.current) return;
    lock.current = true;
    toggle(true);
    notify('');
    try {
      if (key) {
        const auth = await fetch('/api/admin/session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ key }),
        });
        if (!auth.ok) {
          notify(
            auth.status === 401 ? 'Code incorrect. Vérifie ton fichier d’accès.' : 'Connexion impossible.',
          );
          return;
        }
      }
      if (!key) {
        const auth = await fetch('/api/admin/session', { cache: 'no-store' });
        if (!auth.ok) throw Error();
        if (!(await auth.json()).authenticated) {
          inSession(false);
          update(null);
          return;
        }
      }
      const response = await fetch('/api/admin/report', { cache: 'no-store' });
      if (response.status === 401) {
        inSession(false);
        update(null);
        if (key) notify('Autorise les cookies de connexion puis réessaie.');
        return;
      }
      inSession(true);
      if (!response.ok) throw Error();
      update(await response.json());
    } catch {
      notify('Données indisponibles. Réessaie dans un instant.');
    } finally {
      lock.current = false;
      toggle(false);
    }
  }
  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        update(null);
        void load();
      }
    };
    window.addEventListener('pageshow', onShow);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pageshow', onShow);
    };
  }, []);
  async function logout() {
    toggle(true);
    notify('');
    try {
      const r = await fetch('/api/admin/session', { method: 'DELETE' });
      if (!r.ok) throw Error();
      update(null);
      inSession(false);
    } catch {
      notify('Déconnexion impossible. Réessaie.');
    } finally {
      toggle(false);
    }
  }
  function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const node = e.currentTarget;
    const value = String(new FormData(node).get('code') || '').trim();
    node.reset();
    if (value) void load(value);
  }
  return (
    <main className="dashboard">
      <header>
        <Link className="mark" href="/fr" prefetch={false}>
          OBVIOUS<span>EXPERIENCES</span>
        </Link>
        <div className="controls">
          {logged ? (
            <>
              <button disabled={busy} onClick={() => void load()}>
                {busy ? 'Actualisation…' : 'Actualiser'}
              </button>
              <button disabled={busy} onClick={() => void logout()}>
                Déconnexion
              </button>
            </>
          ) : (
            <small>Accès privé</small>
          )}
        </div>
      </header>
      {message && (
        <p role="alert">
          {message} {!busy && logged === null && <button onClick={() => void load()}>Réessayer</button>}
        </p>
      )}
      {logged === false ? (
        <div className="lock">
          <div className="intro">
            <small>Espace privé</small>
            <h1>
              Audience<span>.</span>
            </h1>
            <p>Visites, expériences et demandes de projet.</p>
          </div>
          <form onSubmit={login}>
            <input type="hidden" name="username" value="Obvious" autoComplete="username" />
            <label htmlFor="code">Code d’accès</label>
            <input
              id="code"
              name="code"
              required
              type="password"
              autoComplete="current-password"
              maxLength={100}
            />
            <button type="submit" className="enter" disabled={busy}>
              {busy ? 'Connexion…' : 'Ouvrir le tableau de bord'} <span>↗</span>
            </button>
          </form>
        </div>
      ) : info ? (
        <Board info={info} />
      ) : busy ? (
        <div className="loading" role="status" aria-label="Chargement des statistiques">
          <i />
          <i />
          <i />
        </div>
      ) : null}
    </main>
  );
}
