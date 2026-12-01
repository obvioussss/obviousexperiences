'use client';
import {useEffect,useRef} from 'react';
import {Film} from './Media';
import type {Lang} from '@/lib/experience/content';

/** A composition of our own media, built from lightweight CSS planes. */
export default function ArtStage({lang}:{lang:Lang}){
 const stage=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const el=stage.current;if(!el)return;
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame=0;let x=0;let y=0;
  const move=(event:PointerEvent)=>{if(motion.matches||event.pointerType!=='mouse')return;const rect=el.getBoundingClientRect();x=((event.clientX-rect.left)/rect.width-.5)*8;y=((event.clientY-rect.top)/rect.height-.5)*-6;if(!frame)frame=requestAnimationFrame(()=>{el.style.setProperty('--look-x',`${x}deg`);el.style.setProperty('--look-y',`${y}deg`);frame=0})};
  const reset=()=>{el.style.setProperty('--look-x','0deg');el.style.setProperty('--look-y','0deg')};
  const observer=new IntersectionObserver(([e])=>{el.classList.toggle('stage-active',e.isIntersecting)},{threshold:.05});observer.observe(el);
  el.addEventListener('pointermove',move);el.addEventListener('pointerleave',reset);
  return()=>{observer.disconnect();cancelAnimationFrame(frame);el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',reset)};
 },[]);
 return <div className="art-stage" ref={stage}>
  <div className="stage-light" aria-hidden="true"/>
  <div className="stage-object">
   <div className="metal-orbit orbit-back" aria-hidden="true"/>
   <div className="art-plane plane-back" aria-hidden="true"><img src="/media/collaborative-mural.webp" alt=""/></div>
   <div className="art-plane plane-main"><Film src="/media/portal-hero.mp4" poster="/media/portal-poster.jpg" lang={lang} hero/></div>
   <div className="metal-orbit orbit-front" aria-hidden="true"/>
   <div className="art-plane plane-shard" aria-hidden="true"><img src="/media/collaborative-mural.webp" alt=""/></div>
   <div className="chrome-strip strip-one" aria-hidden="true"/><div className="chrome-strip strip-two" aria-hidden="true"/>
  </div>
  <span className="stage-coordinate mono" aria-hidden="true">O—E / 01.02.03</span>
 </div>
}
