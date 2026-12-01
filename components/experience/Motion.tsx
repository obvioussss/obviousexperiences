'use client';
import {useEffect} from 'react';
export default function Motion(){
 useEffect(()=>{
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');if(motion.matches)return;
  const targets=document.querySelectorAll('.section-intro,.experience-heading,.experience-bottom,.process li,.about>div:last-child,.product-description,.journey li,.custom,.contact-cta>.eyebrow,.contact-cta>h2');
  const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('revealed');observer.unobserve(e.target)}},{threshold:.08,rootMargin:'0px 0px -25px 0px'});
  targets.forEach(el=>{el.classList.add('reveal-target');observer.observe(el)});
  const changed=()=>{if(motion.matches){targets.forEach(el=>el.classList.add('revealed'));observer.disconnect()}};motion.addEventListener('change',changed);
  return()=>{observer.disconnect();motion.removeEventListener('change',changed);targets.forEach(el=>el.classList.remove('reveal-target','revealed'))};
 },[]);return null
}
