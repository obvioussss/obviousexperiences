import {InlineExampleVideo} from './InlineExampleVideo';
import type {Lang} from '@/lib/experience/content';
import {mirrorExamples} from '@/lib/experience/mirror-examples';

export function MirrorExamples({lang}: {lang: Lang}) {
  const fr = lang === 'fr';
  return <section id="mirror-examples" className="mirror-examples section-pad" aria-labelledby="mirror-examples-title">
    <div className="portal-detail-intro">
      <p className="eyebrow">{fr ? 'EXEMPLES DE TRANSFORMATIONS' : 'TRANSFORMATION EXAMPLES'}</p>
      <h2 id="mirror-examples-title" className="display">{fr ? 'Changer de regard.' : 'A different perspective.'}</h2>
      <p>{fr ? 'Toute l’image, les personnages principaux ou leurs costumes : choisissez ce que la technologie transforme.' : 'The whole image, the main characters or their costumes: choose what the technology transforms.'}</p>
    </div>
    <div className="mirror-example-grid">{mirrorExamples.map((example, i) => <article className="mirror-example" key={example.id}>
      <header><span className="mono">0{i+1}</span><h3>{example.title[lang]}</h3></header>
      <div className="mirror-example-media">{example.media ? example.media.type === 'video' ?
        <InlineExampleVideo src={example.media.src} poster={example.media.poster} label={example.media.alt[lang]}/> :
        <img src={example.media.src} alt={example.media.alt[lang]} loading="lazy"/> :
        <div className="mirror-example-placeholder"><span aria-hidden="true">0{i+1}</span><p className="mono">{fr ? 'Exemple à venir' : 'Example coming soon'}</p></div>}
      </div>
      <p className="mirror-example-description">{example.description[lang]}</p>
    </article>)}</div>
  </section>;
}
