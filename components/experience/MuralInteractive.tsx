"use client";
import {useState} from 'react';
import {createPortal} from 'react-dom';
import type {Lang} from '@/lib/experience/content';
import MuralDemo from './MuralDemo/MuralDemo';
import ArtworkDialog from './MuralDemo/ArtworkDialog';
export function MuralInteractive({lang}:{lang:Lang}) {
 const [explore,setExplore]=useState(false);
 return <div className="mural-interactive section-pad"><MuralDemo language={lang} onExplore={()=>setExplore(true)}/>{explore&&createPortal(<ArtworkDialog language={lang} onClose={()=>setExplore(false)}/>,document.body)}</div>;
}
