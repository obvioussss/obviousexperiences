'use client';
import {useState} from 'react';
import {createPortal} from 'react-dom';
import type {Lang} from '@/lib/experience/content';
import {muralExamples, type MuralExample} from '@/lib/experience/mural-examples';
import ArtworkDialog from './MuralDemo/ArtworkDialog';

export function MuralExamples({lang}: {lang: Lang}) {
  const [selected, setSelected] = useState<MuralExample | null>(null);
  const fr = lang === 'fr';
  return <section className="mural-examples section-pad" aria-labelledby="mural-examples-title">
    <div className="portal-detail-intro">
      <p className="eyebrow">{fr ? 'GALERIE À EXPLORER' : 'EXPLORE THE GALLERY'}</p>
      <h2 className="display" id="mural-examples-title">{fr ? 'À chaque fresque, son univers.' : 'Each mural, its own world.'}</h2>
      <p>{fr ? 'Ces fresques sont des exemples d’univers possibles. L’image de départ et la direction artistique sont imaginées avec vous pour votre événement. Ouvrez un exemple, zoomez et explorez ses détails.' : 'These murals are examples of possible creative worlds. The starting image and art direction are developed with you for your event. Open an example, zoom in and explore its details.'}</p>
    </div>
    <div className="mural-example-grid">{muralExamples.map((example, i) => <article className="mural-example" key={example.id}>
      <header><span className="mono">0{i + 1}</span><h3>{example.title[lang]}</h3></header>
      {example.artwork ? <button className="mural-example-preview" onClick={() => setSelected(example)} aria-label={`${fr ? 'Explorer' : 'Explore'} — ${example.title[lang]}`}>
        <img src={example.artwork.preview ?? example.artwork.src} alt={example.artwork.alt[lang]} loading="lazy" width="1280" height="1024"/>
        <span className="mural-example-open" aria-hidden="true">↗</span>
      </button> : <div className="mural-example-placeholder"><span className="mono">0{i + 1}</span><p>{fr ? 'Une nouvelle fresque à découvrir prochainement.' : 'A new mural to explore soon.'}</p></div>}
      {example.artwork ? <button className="text-link" onClick={() => setSelected(example)}>{fr ? 'Explorer la fresque' : 'Explore the mural'}<span aria-hidden="true">↗</span></button> : <p className="mural-example-pending mono">{fr ? 'À venir' : 'Coming soon'}</p>}
    </article>)}</div>
    {selected?.artwork && createPortal(<ArtworkDialog language={lang} onClose={() => setSelected(null)} artwork={{src: selected.artwork.src, origin: selected.artwork.origin, title: selected.title[lang], alt: selected.artwork.alt[lang]}}/>, document.body)}
  </section>;
}
