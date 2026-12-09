"use client";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import type {MuralOrigin} from '@/lib/experience/mural-examples';
import type { Lang as Language } from '@/lib/experience/content';
const content = {
 fr: {viewerTitle:'Explorer la fresque',close:'Fermer',muralAlt:'Fresque collaborative : une ville illustrée, des personnages et des jardins.',drag:'Déplacez l’image pour explorer',zoom:'Zoom',reset:'Vue d’ensemble'},
 en: {viewerTitle:'Explore the mural',close:'Close',muralAlt:'Collaborative mural: an illustrated city, people and gardens.',drag:'Drag the image to explore',zoom:'Zoom',reset:'Full view'}
};
export default function ArtworkDialog({
  onClose,
  language,
  artwork,
}: {
  onClose: () => void;
  language: Language;
  artwork?: {src: string; title: string; alt: string; origin?: MuralOrigin};
}) {
  const dialog = useRef<HTMLDialogElement>(null),
    stage = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1),
    [pan, setPan] = useState({ x: 0, y: 0 });
  const pointer = useRef<{ id: number; x: number; y: number } | null>(null);
  const t = content[language];
  const origin = artwork ? artwork.origin : {x: 498, y: 451, boxWidth: 203, boxHeight: 203, width: 1265, height: 1010};
  const labelScale = (origin?.width ?? 1265) / 1265;
  useEffect(() => {
    const el = dialog.current,
      previous = document.activeElement as HTMLElement | null,
      overflow = document.body.style.overflow;
    el?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      el?.close();
      document.body.style.overflow = overflow;
      previous?.focus({ preventScroll: true });
    };
  }, []);
  function move(e: PointerEvent<HTMLDivElement>) {
    const start = pointer.current,
      bounds = stage.current?.getBoundingClientRect();
    if (!start || start.id !== e.pointerId || scale <= 1 || !bounds) return;
    const maxX = (bounds.width * (scale - 1)) / 2,
      maxY = (bounds.height * (scale - 1)) / 2;
    setPan({
      x: Math.max(-maxX, Math.min(maxX, e.clientX - start.x)),
      y: Math.max(-maxY, Math.min(maxY, e.clientY - start.y)),
    });
  }
  return (
    <dialog
      ref={dialog}
      className="mural-art-dialog"
      aria-labelledby="dialog-title"
      onCancel={onClose}
    >
      <div className="dialog-header">
        <p className="eyebrow" id="dialog-title">
          {artwork?.title ?? t.viewerTitle}
        </p>
        <button className="dialog-close" onClick={onClose} aria-label={t.close}>
          <span>{t.close}</span>
          <span aria-hidden>×</span>
        </button>
      </div>
      <div
        ref={stage}
        className="explorer-stage"
        onPointerDown={(e) => {
          if (scale > 1) {
            e.currentTarget.setPointerCapture(e.pointerId);
            pointer.current = {
              id: e.pointerId,
              x: e.clientX - pan.x,
              y: e.clientY - pan.y,
            };
          }
        }}
        onPointerMove={move}
        onPointerUp={() => {
          pointer.current = null;
        }}
        onPointerCancel={() => {
          pointer.current = null;
        }}
        style={{
          cursor: scale > 1 ? "grab" : "default",
          touchAction: scale > 1 ? "none" : "pan-y",
        }}
      >
        {origin ? <svg className="outlined-mural" viewBox={`0 0 ${origin.width} ${origin.height}`} role="img" aria-label={`${artwork?.alt ?? t.muralAlt} — ${language === 'fr' ? 'Image de départ encadrée en or' : 'Starting image outlined in gold'}`} style={{transform: `translate(${pan.x}px,${pan.y}px) scale(${scale})`}}>
          <image href={artwork?.src ?? '/media/fresques/mural.webp'} width={origin.width} height={origin.height}/>
          <rect x={origin.x} y={origin.y} width={origin.boxWidth} height={origin.boxHeight} fill="none" stroke="#111" strokeWidth="6" vectorEffect="non-scaling-stroke"/>
          <rect x={origin.x} y={origin.y} width={origin.boxWidth} height={origin.boxHeight} fill="none" stroke="#dfbc73" strokeWidth="3" vectorEffect="non-scaling-stroke"/>
          <rect x={origin.x} y={origin.y - 30 * labelScale} width={origin.boxWidth} height={30 * labelScale} fill="#dfbc73"/>
          <text x={origin.x + origin.boxWidth / 2} y={origin.y - 11 * labelScale} textAnchor="middle" fill="#111" fontFamily="Arial, sans-serif" fontWeight="600" fontSize={15 * labelScale}>{language === 'fr' ? 'IMAGE DE DÉPART' : 'STARTING IMAGE'}</text>
        </svg> : <img src={artwork?.src ?? '/media/fresques/mural.webp'} alt={artwork?.alt ?? t.muralAlt} draggable={false} style={{transform: `translate(${pan.x}px,${pan.y}px) scale(${scale})`}}/>}
      </div>
      <div className="explorer-controls">
        <span className="small-copy">{t.drag}</span>
        <label>
          {t.zoom}
          <input
            aria-label={t.zoom}
            type="range"
            min="1"
            max="3"
            step=".05"
            value={scale}
            onChange={(e) => {
              setScale(Number(e.target.value));
              setPan({ x: 0, y: 0 });
            }}
          />
        </label>
        <button
          className="text-link"
          onClick={() => {
            setScale(1);
            setPan({ x: 0, y: 0 });
          }}
        >
          {t.reset}
          <span aria-hidden>↙</span>
        </button>
      </div>
    </dialog>
  );
}
