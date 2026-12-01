'use client';
import {useEffect, useRef} from 'react';

export function InlineExampleVideo({src, poster, label}: {src: string; poster?: string; label: string}) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const update = () => {
      if (visible && !document.hidden && !reduced.matches) {
        void video.play().catch(() => {});
      } else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .25;
      update();
    }, {threshold: [0, .25]});
    observer.observe(video);
    document.addEventListener('visibilitychange', update);
    reduced.addEventListener('change', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
      reduced.removeEventListener('change', update);
      video.pause();
    };
  }, [src]);
  return <div className="inline-example-video">
    <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" aria-label={label}/>
  </div>;
}
