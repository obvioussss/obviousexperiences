'use client';
import type {Lang} from '@/lib/experience/content';
import LineField from './shader/LineField';
export default function HomeHero({lang}:{lang:Lang}){
 const fr=lang==='fr';
 return <section className="shader-hero" aria-labelledby="home-title" aria-describedby="shader-instructions" tabIndex={0}>
  <LineField lang={lang}/>
  <svg className="arrival-lines" preserveAspectRatio="none" viewBox="0 0 1000 700" aria-hidden="true"><path pathLength="1" d="M24 0V676H1000M0 24H976V700"/><path pathLength="1" d="M0 530H1000M740 0V700"/></svg>
  <svg className="arrival-marker" viewBox="0 0 20 20" aria-hidden="true"><circle pathLength="1" cx="10" cy="10" r="8"/></svg>
  <div className="shader-heading"><h1 id="home-title">Experiences</h1><span>by Obvious</span></div>
  <p id="shader-instructions" className="sr-only">{fr?' Au clavier, appuyez sur Entrée ou Espace pour déposer de l’encre. Échap efface le dessin.':' With the keyboard, press Enter or Space to release ink. Escape clears the drawing.'}</p>
  <div className="shader-bottom"><p>{fr?'Des expériences artistiques participatives avec l’IA, pour vos événements.':'Participatory AI art experiences for your events.'}</p><a href="#experience-overview">{fr?'Découvrir les expériences':'Explore the experiences'}<span aria-hidden="true">↓</span></a></div>
 </section>
}
