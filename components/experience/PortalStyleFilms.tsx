'use client';
import {useEffect,useRef,useState} from 'react';
import type {Lang} from '@/lib/experience/content';

// One decoded frame contains all three styles: no independent media clocks.
export function PortalStyleFilms({lang}:{lang:Lang}){
 const video=useRef<HTMLVideoElement>(null);
 const [layout,setLayout]=useState<'wide'|'tall'|null>(null);
 const [playing,setPlaying]=useState(false);
 const visible=useRef(false),manualPause=useRef(false),resumeAt=useRef(0);
 const activeLayout=useRef<'wide'|'tall'|null>(null);
 const labels=lang==='fr'?['Gestuel · rouge, blanc, bleu','Pictural · peinture à l’huile','Figuratif · lumière cinématographique']:['Gestural · red, white, blue','Painterly · oil painting','Figurative · cinematic light'];
 useEffect(()=>{
  const media=window.matchMedia('(max-width:767px)');
  const update=()=>{const next=media.matches?'tall':'wide';if(next===activeLayout.current)return;resumeAt.current=video.current?.currentTime||0;activeLayout.current=next;setLayout(next)};
  update();media.addEventListener('change',update);return()=>media.removeEventListener('change',update);
 },[]);
 useEffect(()=>{
  const v=video.current;if(!v)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const sync=()=>{if(visible.current&&!document.hidden&&!reduced.matches&&!manualPause.current)v.play().catch(()=>{});else v.pause()};
  const observer=new IntersectionObserver(([entry])=>{visible.current=entry.isIntersecting;sync()},{threshold:.15});
  observer.observe(v);document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);
  return()=>{observer.disconnect();document.removeEventListener('visibilitychange',sync);reduced.removeEventListener('change',sync);v.pause()};
 },[]);
 return <div className="portal-style-films">
  <div className="style-film-frame">
   <video ref={video} src={layout?`/media/portal/styles-${layout}.mp4`:undefined} poster={`/media/portal/styles-${layout||'wide'}.jpg`} muted loop playsInline preload="metadata" aria-label={lang==='fr'?'Trois styles Portal synchronisés : gestuel, pictural et figuratif':'Three synchronised Portal styles: gestural, painterly and figurative'} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onLoadedMetadata={()=>{const v=video.current;if(!v)return;v.currentTime=Math.min(resumeAt.current,v.duration||0);if(visible.current&&!manualPause.current&&!document.hidden&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)v.play().catch(()=>{})}}/>
   <div className="style-film-labels">{labels.map((label,i)=><span className="mono" key={label}>0{i+1} / {label}</span>)}</div>
  </div>
  <div className="style-film-footer"><p className="mono">{lang==='fr'?'Trois interprétations des mêmes sujets.':'Three interpretations of the same subjects.'}</p><button className="text-link mono" onClick={()=>{const v=video.current;if(!v)return;if(v.paused){manualPause.current=false;v.play().catch(()=>{})}else{manualPause.current=true;v.pause()}}}>{playing?(lang==='fr'?'Mettre en pause':'Pause'):(lang==='fr'?'Lire les trois styles':'Play all three styles')}<span aria-hidden="true">{playing?'Ⅱ':'▷'}</span></button></div>
 </div>
}
