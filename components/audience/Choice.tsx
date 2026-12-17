'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { choice, preference, observe } from '@/lib/audience/browser';
import ui from './Choice.module.css';
export function PrivacyChoices({ fr }: { fr: boolean }) {
  return (
    <button
      className={ui.settings}
      type="button"
      onClick={() => window.dispatchEvent(new Event('obv:choice'))}
    >
      {fr ? 'Gérer les cookies' : 'Cookie settings'}
    </button>
  );
}
export function Audience({ fr }: { fr: boolean }) {
  const path = usePathname();
  const [show, setShow] = useState(false),
    [accepted, setAccepted] = useState(false);
  useEffect(() => {
    const open = () => setShow(true);
    const sync = () => {
      const v = choice();
      setShow(!v && !path.endsWith('/confidentialite'));
      setAccepted(v === 'yes');
    };
    sync();
    window.addEventListener('obv:choice', open);
    window.addEventListener('pageshow', sync);
    return () => {
      window.removeEventListener('obv:choice', open);
      window.removeEventListener('pageshow', sync);
    };
  }, [path]);
  useEffect(() => {
    if (accepted)
      try {
        return observe();
      } catch {}
  }, [accepted, path]);
  function choose(value: boolean) {
    preference(value);
    setAccepted(value && choice() === 'yes');
    setShow(false);
  }
  if (!show) return null;
  return (
    <aside
      className={ui.notice}
      data-obvious-choice=""
      aria-label={fr ? 'Mesure d’audience' : 'Website analytics'}
    >
      <p>
        {fr
          ? 'Avec votre accord, Obvious et Google Analytics utilisent des cookies pour mesurer les visites, les lectures vidéo et les demandes de projet.'
          : 'With your permission, Obvious and Google Analytics use cookies to measure visits, video plays and project enquiries.'}{' '}
        <a href={fr ? '/fr/confidentialite#mesure' : '/en/confidentialite#mesure'}>
          {fr ? 'En savoir plus' : 'Learn more'}
        </a>
      </p>
      <div>
        <button type="button" onClick={() => choose(false)}>
          {fr ? 'Refuser' : 'Decline'}
        </button>
        <button type="button" onClick={() => choose(true)}>
          {fr ? 'Accepter' : 'Accept'}
        </button>
      </div>
    </aside>
  );
}
