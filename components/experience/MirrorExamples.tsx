import {InlineExampleVideo} from './InlineExampleVideo';
import type {Lang} from '@/lib/experience/content';
import {mirrorExamples} from '@/lib/experience/mirror-examples';

export function MirrorExamples({lang}: {lang: Lang}) {
  const fr = lang === 'fr';
  return <section id="mirror-examples" className="mirror-examples section-pad" aria-labelledby="mirror-examples-title">
    <div className="portal-detail-intro">
      <p className="eyebrow">{fr ? 'UNE EXPÉRIENCE, VOS STYLES' : 'ONE EXPERIENCE, YOUR STYLES'}</p>
      <h2 id="mirror-examples-title" className="display">{fr ? 'Changer de regard.' : 'A different perspective.'}</h2>
      <p>{fr ? 'Aquarelle, sculpture de marbre, pixel art, cinéma noir… 20 styles sont disponibles dans un même menu. Choisissez un point de départ, puis faites évoluer le prompt. Cette vidéo est un exemple illustratif.' : 'Watercolour, marble sculpture, pixel art, film noir… 20 styles are available in one menu. Choose a starting point, then make the prompt your own. This video is an illustrative example.'}</p>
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
